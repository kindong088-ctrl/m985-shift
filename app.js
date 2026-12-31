"use strict";
const $=s=>document.getElementById(s);
const say=s=>{$("status").textContent=s};
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const fmt=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
const label=m=>m.hero+" · "+({win:"胜",lose:"负"}[m.result]||"未知")+" · "+m.kda.join("/");
let matches=[], results=[], gen=0, game, timer, speed=4;
function node(tag,text){let el=document.createElement(tag);el.textContent=text;return el}
async function api(path){
  const res=await fetch("/api/"+path,{method:"POST",headers:{"X-Review":"1"},cache:"no-store",signal:AbortSignal.timeout(55000)});
  if(!res.headers.get("content-type")?.includes("application/json"))throw Error("请从 GitHub 重新打开私有端口 8181。");
  const data=await res.json();
  if(data.error)throw Object.assign(Error(data.error),{stop:data.stop});
  return data;
}
function fail(e){
  say(e.message||"连接失败，请重试。");$("start").disabled=false;
  $("code").hidden=true;$("qr").removeAttribute("src");
}
async function connect(action){
  const id=++gen;
  $("start").disabled=true;
  say(action==="start"?"正在检查营地连接并准备二维码…":"正在检查会话…");
  try{
    while(gen===id){
      const a=await api(action);
      if(id!==gen)return;
      if(a.state==="idle"){say("请先获取登录码。");$("start").disabled=false;return}
      $("exit").hidden=false;
      if(a.state==="ready"){
        $("entry").hidden=true;$("games").hidden=false;$("qr").removeAttribute("src");
        await refresh();return;
      }
      if(a.qr){
        if($("code").hidden)$("qr").src="data:image/png;base64,"+a.qr;
        $("code").hidden=false;
        say(a.state==="scanned"?"请在 QQ 中确认登录。":"等待 QQ 扫码…");
      }
      action="status";await sleep(1700);
    }
  }catch(e){if(id===gen)fail(e)}
}
$("start").onclick=()=>connect("start");
$("exit").onclick=async()=>{gen++;stop();try{await api("clear");location.reload()}catch(e){fail(e)}};
function boxes(){return [...document.querySelectorAll("#rows input")]}
function chosen(){return boxes().filter(b=>b.checked).map(b=>Number(b.value))}
function update(){
  const n=chosen().length;
  $("read").textContent="读取 "+n+" 局";$("read").disabled=!n||n>15;
}
function pick(fn){
  let n=0;
  boxes().forEach((b,i)=>{b.checked=n<15&&fn(matches[i]);if(b.checked)n++});
  update();
}
$("all").onclick=()=>pick(()=>true);
$("none").onclick=()=>pick(()=>false);
$("pick").onclick=()=>pick(m=>["刘禅","钟馗","墨子","张良","东皇太一"].includes(m.hero));
async function refresh(){
  say("正在读取当前角色战绩…");$("refresh").disabled=true;
  try{
    const data=await api("list");
    if(!data.matches)throw Error("会话已过期，请刷新网页重新扫码。");
    matches=data.matches;$("rows").replaceChildren();
    matches.forEach((m,i)=>{
      const row=node("label",""), box=document.createElement("input");
      box.type="checkbox";box.value=i;
      box.onchange=()=>{if(chosen().length>15){box.checked=false;say("每次最多选择 15 局。")}update()};
      const text=node("span",m.hero+"　"+m.kda.join("/"));
      text.append(node("small",m.time.slice(5)+"  ·  "+(m.rank||m.mode)+"  ·  "+fmt(m.duration)));
      const score=node("b",({win:"胜",lose:"负"}[m.result]||"—")+"  "+m.score);
      score.className=m.result;row.append(box,text,score);$("rows").append(row);
    });
    $("pick").click();if(!chosen().length)$("all").click();
    say(matches.length?"已读取 "+matches.length+" 场。勾选后点击底部按钮。":"没有近期战绩，请检查角色和战绩权限。");
  }catch(e){fail(e)}finally{$("refresh").disabled=false}
}
$("refresh").onclick=refresh;
$("read").onclick=async()=>{
  const indexes=chosen(), id=gen;
  if(!indexes.length||indexes.length>15)return;
  stop();results=[];$("save").hidden=true;$("viewer").hidden=true;
  $("games").querySelectorAll("input,button").forEach(el=>el.disabled=true);

  let last="";
  for(const i of indexes){
    if(id!==gen)return;
    $("read").textContent="读取中 "+(indexes.indexOf(i)+1)+" / "+indexes.length;
    try{
      let r=await api(i);
      if(!r.match){last="会话过期，请重新登录。";break}
      results.push(r);
    }catch(e){last=e.message;if(e.stop)break}
    if(i!==indexes.at(-1))await sleep(1200);
  }
  $("games").querySelectorAll("input,button").forEach(el=>el.disabled=false);
  update();
  let info="已读取 "+results.length+" / "+indexes.length+" 局，其中 "+results.filter(r=>r.tracks).length+" 局有本人轨迹。";
  if(last)info+=" "+last;
  say(info);$("status").scrollIntoView({block:"start"});
  if(!results.length)return;
  $("save").hidden=false;$("viewer").hidden=false;
  $("which").replaceChildren(...results.map((r,i)=>new Option(label(r.match),i)));
  show();$("summary").textContent=info+" 可下载文件交给 ChatGPT 分析。";
  $("viewer").scrollIntoView({block:"start"});
};
$("save").onclick=()=>{
  const url=URL.createObjectURL(new Blob([JSON.stringify({format:"hok-v1",coordinates:"[second,x%,y%] from top left; null = missing; full map, not player vision",matches:results})],{type:"application/json"}));
  const a=document.createElement("a");a.href=url;a.download="review-"+results.length+".json";
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
};
$("export").onclick=()=>$("save").click();
function stop(){clearInterval(timer);timer=null;$("play").textContent="播放"}
function show(){
  stop();game=results[+$("which").value];$("slider").max=game.match.duration||1;$("slider").value=0;
  $("summary").textContent=game.tracks?"拖动进度条，或点击事件回看前 10 秒。":"该局缺少本人轨迹，已保留能读取的对局数据。";
  const names=game.players.map(p=>p.hero);
  $("events").replaceChildren(...game.events.map(e=>{
    const title=e.type==="kill"&&e.victim!=null?(names[e.killer]||"未知")+" 击败 "+(names[e.victim]||"未知"):
      e.object_name||({battle:"团战",fight:"团战",tower:"建筑事件",resource:"野区资源",kill:"击杀事件",dragon:"远古生物"}[e.type]||"地图事件");
    const btn=node("button",fmt(e.time_seconds)+"　"+title);
    btn.onclick=()=>{stop();$("slider").value=Math.max(0,Math.floor(e.time_seconds)-10);draw()};
    return btn;
  }));draw();
}
$("which").onchange=show;
$("slider").oninput=draw;
$("play").onclick=()=>{
  if(timer)return stop();
  if(+$("slider").value>=+$("slider").max)$("slider").value=0;
  $("play").textContent="暂停";
  timer=setInterval(()=>{$("slider").value=+$("slider").value+1;draw();if(+$("slider").value>=+$("slider").max)stop()},1000/speed);
};
$("speed").onclick=()=>{speed=speed===8?1:speed*2;$("speed").textContent=speed+"×";if(timer){stop();$("play").click()}};
function draw(){
  const t=+$("slider").value,c=$("map").getContext("2d");
  $("clock").textContent=fmt(t)+" / "+fmt(+$("slider").max);
  c.fillStyle="#112533";c.fillRect(0,0,760,760);
  c.strokeStyle="#26414c";c.lineWidth=2;
  for(let n=0;n<=760;n+=76){c.strokeRect(n,0,76,760);c.strokeRect(0,n,760,76)}
  c.strokeStyle="#25556a";c.lineWidth=34;c.beginPath();c.moveTo(0,0);c.lineTo(760,760);c.stroke();
  c.lineWidth=10;c.strokeStyle="#557379";c.strokeRect(85,85,590,590);
  c.beginPath();c.moveTo(85,675);c.lineTo(675,85);c.stroke();
  const color=camp=>camp===1?"#73d9ff":"#ff9970";
  for(const tower of game.towers){
    if(!tower.position||(tower.destroyed_at!=null&&tower.destroyed_at<=t))continue;
    c.strokeStyle=color(tower.camp);c.lineWidth=4;
    c.strokeRect(tower.position.x*7.6-9,tower.position.y*7.6-9,18,18);
  }
  for(const p of [...game.players].sort((a,b)=>+a.me- +b.me)){
    const dead=s=>p.deaths.some(d=>d.time_seconds<=s&&(p.revives.length?
      !p.revives.some(r=>r.time_seconds>d.time_seconds&&r.time_seconds<=s):s-d.time_seconds<1));
    const cur=p.points.find(a=>a[0]===t);
    if(!cur||cur[1]==null||dead(t))continue;
    c.strokeStyle=p.me?"#ffe287":color(p.camp);c.lineWidth=p.me?7:3;c.beginPath();
    let prev=null;
    for(const [s,x,y] of p.points){
      if(s<t-15||s>t)continue;
      if(x==null||dead(s)){prev=null;continue}
      if(!prev||Math.hypot(prev[0]-x,prev[1]-y)>12)c.moveTo(x*7.6,y*7.6);
      else c.lineTo(x*7.6,y*7.6);
      prev=[x,y];
    }
    c.stroke();const x=cur[1]*7.6,y=cur[2]*7.6;
    c.fillStyle=color(p.camp);c.beginPath();c.arc(x,y,14,0,Math.PI*2);c.fill();if(p.me)c.stroke();
    c.textAlign="center";c.font="bold 23px sans-serif";c.lineWidth=6;c.strokeStyle="#09131e";
    const pos=[Math.min(705,Math.max(55,x)),y<42?y+41:y-23];
    c.strokeText(p.hero,...pos);c.fillStyle=p.me?"#ffe287":"#fff";c.fillText(p.hero,...pos);
  }
}
connect("status");
