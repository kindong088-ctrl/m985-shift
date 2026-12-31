# SPDX-License-Identifier: AGPL-3.0-or-later
"""Private single-user Codespace adapter for astrbot_plugin_gok v2.5.4."""
import asyncio
import logging
import secrets
import sys
import time
import types
from pathlib import Path

from aiohttp import web, ClientSession, ClientTimeout, ClientError

# The upstream Camp client needs only the host's logger. Do not log user data.
logger = logging.getLogger("camp")
logger.disabled = True
sys.modules["astrbot"] = types.ModuleType("astrbot")
sys.modules["astrbot.api"] = types.SimpleNamespace(logger=logger)
from core.http import HttpClient
from core.camp_login import CampLoginManager
from core.camp_client import CampClient, CampApiError
from core.camp_api import CampDataApi
from core.camp_auth import CampAuthStore
from core.login_protocol import CAMP_BASE_URL
from core.models import parse_profile, parse_battle_row, parse_battle_detail, parse_battle_replay

HERE = Path(__file__).parent
STATS = ("kills deaths assists money hero_damage damage_taken tower_count score "
         "control_seconds minions healing building_damage participation").split()


class Memory(CampAuthStore):
    def __init__(self):
        super().__init__(Path("/dev/null"))
        self.rows = []

    def _read_sync(self):
        return self.rows.copy()

    def _write_sync(self, accounts):
        self.rows = list(accounts)


class Notice(Exception):
    pass


def brief(m):
    return dict(hero=m.hero_name, result=m.result, time=m.played_at_text,
                mode=m.mode_name, rank=m.rank_name, duration=m.duration_sec,
                kda=[m.kills, m.deaths, m.assists], score=m.score)


def pack(m, detail, replay):
    # Only allow-listed game metrics. Never return role IDs, nicknames or raw payloads.
    out = dict(match=brief(m), players=[], events=[], towers=[], economy=[], tracks=False)
    roster = detail["blue"] + detail["red"]
    ids = {p["player_id"]:i for i,p in enumerate(roster) if p.get("player_id")}
    paths = {p["player_id"]:p for p in replay.get("players", [])}
    for i,r in enumerate(roster):
        path = paths.get(r.get("player_id")) or {}
        player = dict(slot=i, camp=1 if i < len(detail["blue"]) else 2,
                      me=r["is_target"], hero=r["hero_name"],
                      spell=r["skill"]["name"], items=[e["name"] for e in r["equipment"]],
                      stats={k:r.get(k) for k in STATS},
                      deaths=path.get("deaths", []), revives=path.get("revives", []),
                      points=[])
        for pt in path.get("points", []):
            pos = pt.get("position")
            player["points"].append([pt["time_seconds"],round(pos["x"],2),round(pos["y"],2)]
                                    if pos else [pt["time_seconds"],None,None])
            if pos and player["me"]:
                out["tracks"] = True
        out["players"].append(player)
    for e in replay.get("events", []):
        event = {k:e[k] for k in ("time_seconds","end_time_seconds","type","camp",
                 "position","object_camp","object_name","participant_counts","kills") if k in e}
        for key in ("killer", "victim"):
            if key+"_player_id" in e:
                event[key] = ids.get(e[key+"_player_id"])
        out["events"].append(event)
    out["towers"] = [{k:t.get(k) for k in ("camp","road","tier","position","destroyed_at")}
                     for t in replay.get("towers", [])]
    out["economy"] = replay.get("economy", [])
    return out


async def check_camp():
    try:
        async with ClientSession(timeout=ClientTimeout(total=9)) as client:
            async with client.get(CAMP_BASE_URL+"/user/login",allow_redirects=False) as r:
                if r.status >= 500 or r.status in (403,429):
                    raise Notice(f"营地登录服务返回 {r.status}，未启动扫码。请稍后重试。")
    except (ClientError, asyncio.TimeoutError):
        raise Notice("这台云主机连不上营地登录服务，未启动扫码。")


class Review:
    def __init__(self):
        self.lock = asyncio.Lock()
        self.owner = self.task = self.role = ""
        self.last = 0
        self.rows = []
        self.store = Memory()
        self.http = HttpClient(timeout=18)
        self.login = CampLoginManager(self.http, auth_store=self.store)
        self.api = CampDataApi(CampClient(self.http, self.store))

    async def clear(self):
        await self.login.close()
        await self.http.close()
        self.store.rows.clear()
        self.owner = self.task = self.role = ""
        self.rows.clear()

    async def read(self, i):
        if not 0 <= i < len(self.rows):
            raise Notice("请先读取战绩，再选一场。")
        m = self.rows[i]
        args = dict(game_seq=m.game_seq, game_svr=m.game_svr, relay_svr=m.relay_svr)
        if not all(args.values()) or not m.battle_type:
            raise Notice("这局缺少对局标识。")
        detail = parse_battle_detail(await self.api.get_battle_detail(
            **args, battle_type=m.battle_type, target_role_id=self.role), self.role)
        me = detail.get("target") or {}
        if not me:
            raise Notice("没有找到登录角色的对局详情。")
        replay = {}
        if me.get("player_id"):
            pid = me["player_id"]
            try:
                raw = await self.api.get_battle_replay(**args, player_id=pid)
                replay = parse_battle_replay(raw,pid,m.duration_sec,detail["blue"]+detail["red"])
            except CampApiError as e:
                if e.code in ("auth", "rate_limit") or e.retryable:
                    raise
        return pack(m,detail,replay)

    async def act(self, action, sid):
        if self.owner and self.owner != sid:
            raise Notice("另一个浏览器正在使用这次会话，请回到原来的窗口。")
        self.last = time.monotonic()
        if action == "clear":
            await self.clear()
            return {}
        if action == "start":
            await self.clear()
            await check_camp()
            self.owner = sid
            session, _ = await self.login.create_session("qq")
            if not session:
                raise Notice("无法创建扫码会话，请重新尝试。")
            self.task = session.task_id
        if self.store.rows:
            if action == "list":
                uid = self.store.rows[0].user_id
                profile = parse_profile(await self.api.get_profile(uid), uid)
                if not profile.role_id:
                    raise Notice("该账号未返回游戏角色，请确认营地已绑定 QQ 区角色。")
                matches = await self.api.fetch_battles(uid, max_matches=50)
                self.role = profile.role_id
                self.rows = [parse_battle_row(row,i) for i,row in enumerate(matches["list"])]
                return {"matches":[brief(m) for m in self.rows]}
            if action.isdecimal() and len(action)<4:
                return await self.read(int(action))
            return {"state":"ready"}
        if not self.task:
            return {"state":"idle"}
        result = await self.login.poll(self.task)
        status = result.get("status")
        if status == "success":
            self.login.drop_session(self.task)
            self.task = ""
            return {"state":"ready"}
        if result.get("terminal") or status in ("error","expired","canceled"):
            await self.clear()
            raise Notice("二维码失效或授权未完成，请重新获取。" if status != "error"
                         else "腾讯登录未完成。请确认 QQ 允许扫码授权，或稍后重试。")
        session = self.login.get_session(self.task)
        return {"state":status, "qr":session.qrcode_base64 if session else ""}


async def lifetime(app):
    async def cleanup():
        while True:
            await asyncio.sleep(30)
            async with review.lock:
                if review.owner and time.monotonic()-review.last>900:
                    await review.clear()
    timer = asyncio.create_task(cleanup())
    yield
    timer.cancel()
    await asyncio.gather(timer,return_exceptions=True)
    await review.clear()


@web.middleware
async def protect(req, handler):
    response = await handler(req)
    response.headers.update({"Cache-Control":"no-store","Referrer-Policy":"no-referrer",
        "X-Content-Type-Options":"nosniff","X-Frame-Options":"DENY",
        "Content-Security-Policy":"default-src 'none'; script-src 'self'; style-src 'self'; img-src data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"})
    return response


async def asset(req):
    path = {"/":"index.html","/app.js":"app.js","/app.css":"app.css"}[req.path]
    res = web.Response(body=(HERE/path).read_bytes(),content_type={
        "html":"text/html","js":"application/javascript","css":"text/css"}[path.split(".")[-1]],charset="utf-8")
    if req.path == "/" and not req.cookies.get("review_sid"):
        res.set_cookie("review_sid",secrets.token_urlsafe(32),httponly=True,samesite="Lax",
                       secure=req.host.split(":")[0] not in ("localhost","127.0.0.1"))
    return res


async def api(req):
    sid = req.cookies.get("review_sid","")
    if len(sid)<32 or req.headers.get("X-Review") != "1":
        return web.json_response({"error":"请在独立浏览器窗口打开复盘页面。"},status=403)
    try:
        async with review.lock:
            return web.json_response(await review.act(req.match_info["action"],sid))
    except Notice as e:
        problem = str(e)
    except CampApiError as e:
        problem = {"auth":"授权失效，请退出后重新扫码。","rate_limit":"营地限制了请求频率，请稍后再试。"}.get(e.code,"营地暂时没有返回可用数据。")
        return web.json_response({"error":problem,"stop":e.retryable or e.code in ("auth","rate_limit")})
    except Exception:
        problem = "读取失败，可能是连接异常或上游数据格式变化。"
    return web.json_response({"error":problem})


review = Review()
app = web.Application(middlewares=[protect],client_max_size=1024)
app.cleanup_ctx.append(lifetime)
for path in ("/","/app.js","/app.css"):
    app.router.add_get(path,asset)
app.router.add_post("/api/{action}",api)
if __name__=="__main__":
    web.run_app(app,host="127.0.0.1",port=8181,access_log=None)
