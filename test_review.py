import json
import unittest
from unittest.mock import AsyncMock, patch
from aiohttp.test_utils import TestClient, TestServer
from aiohttp import CookieJar
import server
from core.camp_auth import CampAccount
from core.models import MatchRecord

class Tests(unittest.IsolatedAsyncioTestCase):
    async def test_roundtrip(self):
        c=TestClient(TestServer(server.app), cookie_jar=CookieJar(unsafe=True))
        await c.start_server()
        try:
            self.assertEqual((await c.post('/api/status')).status,403)
            for p in ('/','/app.css','/app.js'):
                res=await c.get(p)
                self.assertEqual(res.status,200)
                self.assertEqual(res.headers['Cache-Control'],'no-store')
                await res.read()
            async def call(p):
                return await (await c.post('/api/'+p,headers={'X-Review':'1'})).json()
            self.assertEqual((await call('status'))['state'],'idle')
            with patch('server.check_camp',AsyncMock(side_effect=server.Notice('503'))):
                self.assertEqual((await call('start'))['error'],'503')
            review=server.review
            await review.store.upsert(CampAccount(user_id='PRIVATE_UID',user_key='PRIVATE_KEY',token='PRIVATE_TOKEN'))
            self.assertEqual((await call('status'))['state'],'ready')
            review.api.get_profile=AsyncMock(return_value={'roleList':[{'roleId':'PRIVATE_ROLE'}]})
            review.api.fetch_battles=AsyncMock(return_value={'list':[{'heroName':'钟馗','gameSeq':'PRIVATE_SEQ','gameResult':1,'battleType':1}]})
            listing = await call('list')
            self.assertEqual(listing['matches'][0]['result'],'win')
            self.assertNotIn('PRIVATE_',json.dumps(listing))
            self.assertEqual(review.role,'PRIVATE_ROLE')
            review.rows=[MatchRecord(game_seq='PRIVATE_SEQ',game_svr='s',relay_svr='s',battle_type=1,hero_name='钟馗')]
            review.api.get_battle_detail=AsyncMock(return_value={'blueRoles':[{'basicInfo':{'roleId':review.role,'roleName':'PRIVATE_NAME','playerId':'PRIVATE_PLAYER','usedHero':{'heroName':'钟馗'}},'battleStats':{'buildingDamage':314,'joinGamePercent':.72}}]})
            review.api.get_battle_replay=AsyncMock(return_value={'matchInfo':[{'playerId':'PRIVATE_PLAYER','acntCamp':1,'roleName':'PRIVATE_NAME'}],'reportData':{'playerPosInfo':[{'playerID':'PRIVATE_PLAYER','posArr':[[0,0],None,[12,7]]}]}})
            d=await call('0')
            self.assertNotIn('PRIVATE_',json.dumps(d))
            self.assertTrue(d['tracks'])
            self.assertEqual(d['players'][0]['points'][:2],[[0,50,50],[1,None,None]])
            self.assertEqual(d['players'][0]['stats']['participation'],72)
            self.assertEqual(d['players'][0]['stats']['building_damage'],314)
            review.owner='another-session'
            self.assertIn('error',await call('0'))
            review.owner=''
            await call('clear')
            self.assertEqual(len(review.store.rows),0)
        finally:
            await c.close()

if __name__=='__main__':
    unittest.main()
