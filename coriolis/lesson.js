const durations=[28, 26, 31, 25, 32, 26, 29, 26, 23, 26, 27, 20],lessons=[
["转盘一动，还能接住吗？","你站在圆心，瞄准盘边的同学。球一离手，转盘就开始逆时针转。","想象你站在游乐场的转盘正中间，朋友就站在正前方。你把球笔直地传给她。就在球离手时，转盘开始转了。先猜一猜，她还接得到吗？","从场外看，小球仍沿原来的直线飞。接球的人跟着转盘移到了左边，所以球从她右边飞过。再把转盘停住，试一次。"],
["同一球，两条路？","切换相机，看看谁在转。两台相机记录的是同一次传球。","先站在场外，盯住球留下的虚线。然后把相机固定到转盘上。注意，球没有重新扔，是我们换了观察的位置。","站在场外看，盘在转，球走直线。跟着盘转，接球的人在画面上不动，球的路线却向右弯了。我们站在自转的地球上，也像站在转盘上。"],
["地球上，为什么南北相反？","地球一直自西向东转。换到另一个极点上空，看看旋转方向。","拿一支笔当作地轴，从笔的两头看同一次转动，你看到的方向刚好相反。从北极上空看，地球逆时针转。从南极上空看，就成了顺时针。","站在地面看，水平运动的空气，在北半球会向运动方向的右侧偏，在南半球向左偏。这种由地球自转引起的偏转效应，我们用地转偏向力来描述。"],
["你说的右，是谁的右？","站到箭头起点，面朝它指的方向。点「跟着人看」换个视角。","想象你正沿着箭头走。北半球要看自己的右手。你向北走时，右手指东。转过身向南走，右手就指向西了。","判断偏向力，要看此刻的运动方向，再向对应的一侧转九十度。注意，偏向力跟速度垂直，不代表物体马上拐了九十度。"],
["深圳和北京，哪里偏得强？","保持风速相同，比较地转偏向加速度。再把纬度拖到赤道。","两股空气以同样的速度，分别经过深圳和北京。北京离赤道更远，地转偏向作用也更强。把纬度拖到零度，看看还剩多少。","在同一纬度，风速越大，地转偏向作用越强。但偏向力总是垂直于速度，只改变方向。好比你从侧面轻推一只正在滑行的球，只要推力始终垂直于速度，它就不做功。"],
["空气为什么会动？","把同一高度上气压相等的点连起来，就得到等压线。","先忘掉偏转。看图上的数字，上面气压低，下面气压高。空气最初受到一个推力，垂直于等压线，从高压指向低压。","这个推力叫水平气压梯度力，它是形成风的直接原因。空气还没动时，地转偏向力为零。风吹起来以后，才会发生偏转。"],
["高空的风为什么沿线吹？","先看起风，再看风向改变，最后看平直等压线下的稳定状态。","北半球的空气刚向北运动，右侧就是东。风开始向东偏。随着风向改变，地转偏向力也跟着转，始终指向风吹去方向的右侧。","看稳定时的两支力箭头。一个向北，一个向南，大小相等。合力为零，说明风速和方向不再改变，不是风停了。风就沿着等压线继续吹。"],
["落到地面，风又斜了","拖动摩擦强弱，对比相同气压梯度下的稳定风向。","到了近地面，地面摩擦会阻碍空气运动，摩擦力的方向跟风吹去的方向相反。风速减小，地转偏向力也跟着减小。","要重新平衡，风就得斜穿等压线，吹向低压一侧。试着加大摩擦，观察风和等压线的夹角。做题时别把这个夹角背成一个固定数。"],
["等压线弯了，怎么画风？","北半球近地面。过 P 点画一条切线，再一步步判断风向。","曲线看着麻烦，只盯住题目给的那个点。先过这个点画切线，再垂直于切线，从高压指向低压。","这是北半球近地面。风向右偏，还要保留吹向低压的分量。最后别忘了，风的名字看它从哪边来。吹向东北，叫西南风。"],
["甲、乙两地，哪边风更大？","同一张图，相邻两条等压线相差 4 百帕。其他条件相同。","比较风力时，别只看哪边的气压数值大。用一样长的尺子，比较同样的气压差，在哪边走的距离更短。","等压线越密，单位距离内气压变化越大，水平气压梯度力越大。其他条件相同，风通常更强。要是换了地图，记得先检查比例尺和等压距。"],
["台风东侧，吹的是什么风？","先看北半球低压，再换半球或气压中心，比较近地面的气流。","台风中心气压低。先看它东侧的空气，气压梯度力指向中心，也就是向西。北半球向右偏，这时候右边是北。","近地面还有摩擦，风会斜着吹向中心。东侧的风大致吹向西北，来自东南。把各处的箭头连起来，就会看到逆时针向内旋转的气流。"],
["读图挑战","先自己判断，答完再看图解。","第一步，看半球。第二步，找运动方向，或者从高压向低压画出气压梯度力。第三步，分清高空和近地面。","题目问的是风的名称时，要从箭头尖转过身，看看风从哪边吹来。"]
]
;
const $=s=>document.querySelector(s),V=$('canvas'),c=V.getContext('2d'),W=$('#work'),L=$('.tags'),dlg=$('dialog'),audio=new Audio(),say=$('#listen'),seek=$('#wave input')
const pi=Math.PI,rad=pi/180,{cos,sin,abs,round}=Math,hot='#ffb669',ice='#6be6ff',snow='#eef8ff',mut='#a6c0d6',pink='#ff849e',mint='#81f4d2'
const glyph=(s,w=19)=>'<svg viewBox="0 0 24 24" width="'+w+'" height="'+w+'"><path d="'+s+'"/></svg>'
const left=glyph('M14 5l-7 7 7 7'),right=glyph('M9 5l7 7-7 7'),phones=glyph('M3 14v-2a9 9 0 0 1 18 0v2M3 13h4v7H5q-2 0-2-2zM21 13h-4v7h2q2 0 2-2z',18)
const pad=n=>('0'+n).slice(-2),mm=t=>Math.floor(t/60)+':'+pad(Math.floor(t%60)),dirs=['北','东北','东','东南','南','西南','西','西北'],idx=n=>(n+80)%8
const names=['转盘实验','地球上的偏转','风的形成','读图应用','读图挑战'],sec=[0,0,1,1,1,2,2,2,3,3,3,4]
let motion=false, page=0,played=0,pred=-1,spin=1,cam=0,hemi=1,dir=4,face=false,lat=23,speed=10,level=0,drag=2,trial=-1,curve=0,chosen=-1,sys=1,site=1,pressed=false
let p=0,t0=0,run=false,tick=0,frame=0,quizN=0,checked=-1,score=0,miss=[],order=[]
const timerBar=Array.from({length:38},(_,i)=>'<i style="height:'+round(4+17*abs(sin(i*3.7)*cos(i*.3))+4*sin(i)**2)+'px"></i>').join('')
$('#wave').insertAdjacentHTML('afterbegin',timerBar)
function showAudio(){say.innerHTML=audio.paused?phones+(audio.ended?'再听一遍':audio.currentTime?'继续讲解':'听老师讲'):glyph('M8 5v14M16 5v14')+'暂停讲解'
const n=audio.duration||durations[page];$('#clock').textContent=mm(audio.currentTime||n);seek.value=1000*audio.currentTime/n;document.querySelectorAll('#wave i').forEach((s,i)=>s.style.background=i<38*audio.currentTime/n?hot:'')}
audio.ontimeupdate=audio.onended=audio.onplay=audio.onpause=audio.onloadedmetadata=showAudio
seek.oninput=()=>{if(audio.duration)audio.currentTime=audio.duration*seek.value/1000}
say.onclick=async()=>{if(!audio.paused){audio.pause();return}try{await audio.play()}catch(e){if(e.name!=='AbortError')transcript('语音未加载，先看讲稿')}}
function pop(title,body){$('dialog h2').textContent=title;$('#body').innerHTML=body;dlg.showModal();dlg.scrollTop=0}
function transcript(title='本节讲稿'){pop(title,'<h3>'+lessons[page][0]+'</h3>'+lessons[page].slice(2).map(s=>'<p>'+s+'</p>').join(''))}
$('#caption').onclick=()=>transcript()
$('#menu').onclick=()=>pop('课程目录','<small>高一地理 · 大气的水平运动</small>'+lessons.map((a,i)=>(sec[i]!==sec[i-1]?'<h3>'+names[sec[i]]+'</h3>':'')+'<button class="jump '+(i===page?'sel':'')+'" onclick="dlg.close();go('+i+')"><span>'+pad(i+1)+'</span>'+a[0]+'</button>').join('')+
'<details><summary>课本对照与资料</summary><p>参照人教版高中地理必修第一册第二章第二节。图 2.14 对应起风，图 2.15 对应高空风，图 2.16 对应近地面风，图 2.17 的读图活动改编为第 9、10 节。转盘、纬度与气旋是拓展实验。</p><p>实验采用局地水平面近似，偏转已放大。稳定风的受力图使用平直等压线模型。风向按来向命名。</p><small>演示参考 <a href="https://www.youtube.com/watch?v=dt_XJp77-mk">MIT 转盘实验</a> · <a href="https://www.douyin.com/video/7437498406731255098">风向判读</a><br>地球贴图 © <a href="https://www.solarsystemscope.com/textures/">Solar System Scope</a>，已调色和缩放，<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>。中文合成语音。</small></details>')
function go(n){
 page=n;run=false;p=0;audio.pause();audio.src=typeof embedded!=='undefined'?embedded[n]:pad(n)+'.mp3';audio.preload='metadata';showAudio()
 $('#steps').innerHTML=lessons.map((l,i)=>'<button aria-label="'+l[0]+'" onclick="go('+i+')" class="'+(n==i?'here':i<n?'done':'')+'"></button>').join('')
 $('#meta').innerHTML=names[sec[n]]+' <span>'+pad(n+1)+' / 12</span>'+(n>=5&&n<=7?' · 图 2.'+(n+9):'')
 $('h1').textContent=lessons[n][0];$('#intro').textContent=lessons[n][1];V.setAttribute('aria-label',lessons[n][0])
 V.style.touchAction=[3,8].includes(n)?'none':'pan-y'
 if(n===0){played=0;pred=-1;spin=1;cam=0}
 if(n===1){spin=1;cam=1}
 if(n===2)hemi=1;
 if(n===3){motion=false;dir=4;hemi=1;face=false}
 if(n===4){lat=23;speed=10}
 if(n===6){level=0;hemi=1}
 if(n===7){drag=2;hemi=1}
 if(n===8){curve=0;chosen=-1}
 if(n===9)trial=-1
 if(n===10){sys=1;site=1;hemi=1}
 if(n===11&&!order.length)restart(false)
 viewUI()
 if([1,3].includes(n))replay()
 scrollTo(0,0)
}
function replay(){p=0;run=true;t0=performance.now();request()}
function serve(n,mode=1){pred=n;spin=mode;played=1;replay();viewUI()}
function setView(n){cam=n;viewUI()}
function setSpin(n){spin=n? -1:1;replay();viewUI()}
function north(n){hemi=n?-1:1;if(page===3)replay();viewUI()}
function turn(n){dir=idx(n);replay();viewUI()}
function followBall(){motion=!motion;replay();viewUI()}
function forceStage(n){level=n;replay();viewUI()}
function pick(n){chosen=n;viewUI()}
function flow(n){sys=n?-1:1;viewUI()}
function locate(n){site=n;viewUI()}
const tag=(t,col)=>'<span><i style="background:'+col+'"></i>'+t+'</span>'
const seg=(opts,k,fn)=>'<div class="group">'+opts.map((s,j)=>'<button class="'+(j==k?'sel':'')+'" aria-pressed="'+(j==k)+'" onclick="'+fn+'('+j+')">'+s+'</button>').join('')+'</div>'
const pair=(a,b,fa,fb)=>'<div class="pair"><button onclick="'+fa+'">'+a+'</button><button onclick="'+fb+'">'+b+'</button></div>'
const btn=(s,f)=>'<button class="softbtn" onclick="'+f+'">'+s+'</button>'
const hemiButtons=()=>seg(['北半球','南半球'],hemi<0?1:0,'north')
const hint=s=>'<p class="hint">'+s+'</p>'
const detail=(t,s)=>'<details><summary>'+t+'</summary><p>'+s+'</p></details>'
const range=(s,id,a,b,n,f)=>'<label class="range">'+s+'<input type="range" min="'+a+'" max="'+b+'" value="'+n+'" oninput="'+f+'"><b id="'+id+'"></b></label>'
const choices=(arr,ans,real,fun)=>'<div class="answers">'+arr.map((s,i)=>'<button class="'+(ans<0?'':i===real?'win':ans===i?'lose':'')+'" '+(ans<0?'':'disabled')+' onclick="'+fun+'('+i+')"><span class="number">'+'ABCD'[i]+'</span>'+s+'</button>').join('')+'</div>'
const titles=['换个视角看','换到地球上','练左右判断','比较偏转强弱','风从哪里来','看高空风','加上摩擦力','试画风向','比较风速','体验台风','开始闯关','']
const sideName=()=>hemi>0?'右':'左'
function viewUI(){
 let chunk='',tags='',label=titles[page],next=()=>go(page+1)
 if(page===0){
 tags=tag('你在圆心',hot)+tag('接球人',mint)+tag('瞄准方向',snow)
 if(!played)chunk='<h2>同学不挪步，球能传到她手里吗？</h2>'+pair('能接到','接不到','serve(0)','serve(1)')+hint('选一个答案，马上试投。')
 else {chunk='<p id="result" aria-live="polite">'+(run?'看住球，再看看接球人的位置。':resultText())+'</p>'+pair('停盘对照','转动重试','serve(-1,0)','serve(-1,1)')
 chunk+=hint(run?"固定相机 · 从场外俯视":"同一个方向投球，改变的是接球人的位置。")}
 }
 if(page===1){
 tags=tag('球的轨迹',hot)+tag('接球人',mint)+tag('最初瞄准线',snow)
 chunk=seg(['场外相机','盘上相机'],cam,'setView')+'<div class="row">'+seg(['逆时针 ↺','顺时针 ↻'],spin===1?0:1,'setSpin')+btn('重放','replay()')+'</div>'+range('回放','pct',0,100,round(p*100),'seekDemo(+this.value)')+'<p>'+(cam?'接球人在画面里不动。相机也跟着盘转，球看起来向<strong>'+(spin>0?'右':'左')+'弯</strong>。':'相机固定在地上。球沿<strong>直线</strong>飞出，接球人却被转盘带走了。')+'</p>'
 }
 if(page===2){
 tags=tag('自转方向',mint)+tag('相对地面运动',hot)
 chunk=seg(['北极上空','南极上空'],hemi===1?0:1,'north')+'<p>从'+(hemi>0?'北':'南')+'极上空看，地球<strong>'+(hemi===1?'逆':'顺')+'时针</strong>自转。站在地面看，水平运动的物体向自身的<strong>'+sideName()+'侧</strong>偏。我们用地转偏向力描述这种偏转。</p>'+detail('离开极点，为什么也会偏？','地球上各处每天都转一圈，但纬线周长不同。以北半球为例，低纬地面向东转得快。空气向北运动时，保留了较大的向东速度，相对高纬地面偏东。向南运动时则落在当地地面后面，偏西。两次都是右偏。')
 }
 if(page===3){
 tags=tag('速度方向',hot)+tag('地转偏向力',pink)+(motion?tag('走过的路',mint):'')
 chunk=hemiButtons()+seg(['北','东','南','西'],dir/2,'aim')+'<div class="row">'+btn(face?'地图朝北':'跟着人看','face=!face;viewUI()')+btn(motion?'回到起点':'播放转弯','followBall()')+'</div><p>起初朝<strong>'+dirs[dir]+'</strong>走，'+sideName()+'手指<strong>'+dirs[idx(dir+hemi*2)]+'</strong>。'+(motion?'速度沿弧线的切线方向，偏向力一直在它的'+sideName()+'侧。':'力与速度垂直，物体会逐渐转弯。点罗盘可换方向。')+'</p>'
 }
 if(page===4){
 tags=tag('当前纬度',hot)+tag('同风速下的相对强度',ice)
 chunk=seg(['赤道','深圳','北京','南纬 60°'],[0,23,40,-60].indexOf(lat),'preset')+range('纬度','lat',-90,90,lat,'changeLat(+this.value)')+range('风速','speed',0,40,speed,'speed=+this.value;updateReadings()')+'<p id="amount"></p>'+detail('进阶 · 为什么只转向，不加速？','水平偏向加速度大小为 2Ωv |sin φ|。Ω 是地球自转角速度，v 是水平速度，φ 是纬度。偏向力始终与速度垂直，不做功。实际风速可以被气压梯度力和摩擦力改变。')
 }
 if(page===5){
 tags=tag('水平气压梯度力',ice)+tag('等压线',mut)
 chunk=seg(['间距大','间距小'],compact,'spacing')+'<p>相邻两条等压线相差 <strong>4 hPa</strong>。水平气压梯度力垂直等压线，从高压指向低压。空气从静止开始运动，这就有了风。</p>'+hint('切换间距，比较蓝色力箭头的长度。')
 }
 if(page===6){
 tags=tag('气压梯度力',ice)+tag('地转偏向力',pink)+tag('风',hot)
 chunk=seg(['① 刚起风','② 转向','③ 平衡'],level,'forceStage')+hemiButtons()+'<p>'+['空气刚开始向北运动，风速还很小，地转偏向力也很小。','空气向'+sideName()+'偏，地转偏向力始终在风吹去方向的'+sideName()+'侧，与风向垂直。','两力相抵，风速和风向保持不变。风沿等压线向'+(hemi>0?'东吹，称为西风。':'西吹，称为东风。')][level]+'</p>'+hint('平直等压线下的示意过程，忽略摩擦。')
 if(level<2){label=level?'看两力平衡':'看风向偏转';next=()=>forceStage(level+1)}
 }
 if(page===7){
 tags=tag('气压梯度力',ice)+tag('地转偏向力',pink)+tag('摩擦力',mint)+tag('风',hot)
 chunk=hemiButtons()+range('摩擦','fric',0,5,drag,'drag=+this.value;updateReadings()')+'<p id="windmsg"></p>'+detail('三支力箭头如何平衡？','摩擦力与风向相反，地转偏向力与风向垂直。稳定时，两者的合力抵消气压梯度力。同一气压梯度下，摩擦越强，风速越低，偏向力越小，风更趋向低压。图中采用简化的线性阻力模型。虚线补成的平行四边形，显示两力怎样合成。')
 }
 if(page===8){
 const qs=[['先过 P 点，沿哪个方向画切线？',['东西向','南北向'],0,'P 是弯曲线的顶点，这里切线水平。'],['水平气压梯度力指向哪里？',['向北 ↑','向南 ↓','向东 →','向西 ←'],0,'上方为低压，所以垂直切线，向北画。'],['近地面，空气吹向哪边？',['西北 ↖','东北 ↗','正东 →','正北 ↑'],1,'北半球向右偏，又斜穿等压线，风吹向东北。'],['最后，这是什么风？',['东北风','西南风','西北风','东南风'],1,'箭头指东北，反过来看，风来自西南。']]
 const [ask,opts,a,why]=qs[curve]
 tags=(curve>0||chosen>=0?tag('切线',snow):'')+(curve>1||curve===1&&chosen>=0?tag('气压梯度力',ice):'')+(curve>2||curve===2&&chosen>=0?tag('风',hot):'')
 chunk='<b>'+['①','②','③','④'][curve]+' '+ask+'</b>'+choices(opts,chosen,a,'pick')+(chosen<0?hint('选一项，把这一步画到图上。'):'<p><strong>'+(chosen===a?'对了。':'看图上的修正。')+'</strong>'+why+'</p>')+(curve===3&&chosen>=0?btn('重画一次','go(8)'):'')
 if(curve<3){label=chosen<0?'显示这一步':curve===2?'读出风名':'下一笔';next=()=>{if(chosen<0)chosen=9;else{curve++;chosen=-1}viewUI()}}
 }
 if(page===9){
 tags=tag('等压线 · hPa',mut)
 chunk='<h2>哪一地的水平气压梯度力更大？</h2>'+choices(['甲地','乙地','一样大','无法比较'],trial,1,'compare')+(trial<0?hint('比较相同气压差所跨的距离。'):'<p>同样相差 8 hPa，乙地跨过的距离只有甲地的一半。<strong>乙地</strong>的气压梯度更大，风通常也更强。</p>')
 }
 if(page===10){
 tags=tag('近地面气流',hot)+tag('观测点',mint)
 let g=station(site,sys,hemi)
 chunk=seg(['低压中心','高压中心'],sys===1?0:1,'flow')+hemiButtons()+seg(['北侧','东侧','南侧','西侧'],site,'locate')+'<p>'+g.title+'。在中心的'+dirs[2*site]+'侧，风大致吹向<strong>'+dirs[g.v]+'</strong>，是<strong>'+dirs[idx(g.v+4)]+'风</strong>。</p>'+hint('理想化环流示意。实际台风的入流角会变化。')
 }
 if(page===11){[chunk,tags,label,next]=quizUI()}
 W.innerHTML=chunk;L.innerHTML=tags;L.hidden=!tags
 $('#back').innerHTML=left+(page?'上一节':'目录');$('#back').onclick=()=>page?go(page-1):$('#menu').click()
 $('#next').innerHTML=label+right;$('#next').onclick=next;$('#next').disabled=!label;$('#next').style.opacity=label?1:.4
 updateReadings();fit();request()
}
function resultText(){return !spin?'转盘停着，接球人还在原地。<strong>接到了！</strong>':'<strong>'+(pred===0?'差一点！':pred===1?'猜对了！':'没接到。')+'</strong>球飞向原来的位置，接球人已经跟着转盘移开了。'}
function aim(n){turn(n*2)}
function preset(n){lat=[0,23,40,-60][n];viewUI()}
function changeLat(n){lat=n;W.querySelectorAll('.group button').forEach((a,i)=>{let yes=lat===[0,23,40,-60][i];a.classList.toggle('sel',yes);a.setAttribute('aria-pressed',yes)});updateReadings()}
function seekDemo(n){run=false;p=n/100;updateReadings()}
function spacing(n){compact=n;viewUI()}
function compare(n){trial=n;viewUI()}
let compact=0
function fit(){
 if(innerWidth>570)return
 let used=14
 for(let x of document.querySelectorAll('header,#steps,#above,#panel,.tags')){
 if(!x.hidden){let a=getComputedStyle(x);used+=x.offsetHeight+parseFloat(a.marginTop)+parseFloat(a.marginBottom)}
 }
 document.querySelector('main').style.setProperty('--used',Math.ceil(used)+'px')
}
addEventListener('resize',fit)
if(typeof ResizeObserver!=='undefined'){let watch=new ResizeObserver(fit);['#above','#panel','.tags'].forEach(a=>watch.observe($(a)))}

function updateReadings(){
 if(page===1){$('#pct').textContent=round(p*100)+'%';W.querySelector('input').value=round(p*100)}
 if(page===4){$('#lat').textContent=abs(lat)+'°'+(lat>0?'N':lat<0?'S':'');$('#speed').textContent=speed+' m/s'
 $('#amount').innerHTML=(!lat||!speed?'水平偏向加速度为零。':(lat>0?'右偏':'左偏')+' · 水平偏向加速度约 <strong>'+(0.14584*speed*abs(sin(lat*rad))).toFixed(2)+' mm/s²</strong>。')+(lat===23||lat===40?' 城市纬度取近似值。':'')}
 if(page===7){$('#fric').textContent=['无','微弱','较弱','中等','较强','强'][drag];$('#windmsg').innerHTML=drag?'摩擦力与风向相反。风斜穿等压线，吹向低压一侧。图中夹角为 <strong>'+round(Math.atan(drag*.29)/rad)+'°</strong>，角度随摩擦而变。':'忽略摩擦，恢复高空两力平衡。风向和等压线平行。'}
 request()
}
function station(i,sys,h){let v=idx(i*2+(sys===1?4:0)+h);return {v,title:(h*sys===1?'逆时针':'顺时针')+(sys===1?'辐合，气流向内':'辐散，气流向外')}}

function dot(x,y,r,col,fill=true,w=1){c.beginPath();c.arc(x,y,r,0,2*pi);if(fill){c.fillStyle=col;c.fill()}else{c.strokeStyle=col;c.lineWidth=w;c.stroke()}}
function line(P,col,w=1,dash=[]){c.beginPath();for(let p of P)c.lineTo(...p);c.setLineDash(dash);c.strokeStyle=col;c.lineWidth=w;c.stroke();c.setLineDash([])}
function text(s,x,y,color=snow,size=14,weight=600){c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.font=weight+' '+size+'px sans-serif';c.fillText(s,x,y)}
function arrow(x,y,X,Y,col,w=3){let a=Math.atan2(Y-y,X-x);line([[x,y],[X-7*cos(a),Y-7*sin(a)]],col,w);c.save();c.translate(X,Y);c.rotate(a);c.fillStyle=col;c.beginPath();c.moveTo(0,0);c.lineTo(-14,-6);c.lineTo(-11,0);c.lineTo(-14,6);c.fill();c.restore()}
function glow(x,y,col){c.save();c.shadowColor=col;c.shadowBlur=32;dot(x,y,9,col+'55');dot(x,y,5.7,col);dot(x,y,2.6,'#fff');c.restore()}
const tex=new Image(),sphere=document.createElement('canvas'),ctx=sphere.getContext('2d'),N=650
sphere.width=sphere.height=N
let pixels,lastLat
tex.onload=()=>{let z=document.createElement('canvas');z.width=1400;z.height=700;let a=z.getContext('2d');a.drawImage(tex,0,0);pixels=a.getImageData(0,0,1400,700).data;request()}
tex.src=earthMap
function earth(phi){
 const r=139
 if(pixels&&lastLat!==phi){
 lastLat=phi;const img=ctx.createImageData(N,N),p=img.data,s=sin(phi*rad),co=cos(phi*rad)
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
 let x=(i+.5)*2/N-1,y=1-(j+.5)*2/N,z2=1-x*x-y*y;if(z2<0)continue
 let z=Math.sqrt(z2),a=Math.asin(y*co+z*s),b=Math.atan2(x,z*co-y*s)+113*rad,k=4*(Math.min(699,Math.floor(350-700*a/pi))*1400+Math.floor((2100+700*b/pi)%1400)),m=4*(j*N+i)
 let light=.28+.78*Math.max(0,-x*.48+y*.56+z*.73),rim=Math.pow(1-z,3),grid=(Math.abs(Math.sin(a*12))<.025||Math.abs(Math.sin(b*12))<.025)?22:0
 let R=pixels[k],G=pixels[k+1],B=pixels[k+2]
 p[m]=light*(R*.52+3)+rim*68+grid;p[m+1]=light*(G*.82+B*.21+24)+rim*152+grid;p[m+2]=light*(B*.8+G*.4+42)+rim*240+grid;p[m+3]=255
 }ctx.putImageData(img,0,0)}
 c.save();c.shadowColor='#249ffa96';c.shadowBlur=60;dot(0,0,r,'#123150');c.restore()
 if(pixels)c.drawImage(sphere,-r,-r,2*r,2*r)
 dot(0,0,r,'#aee3ff77',false,1)
 dot(0,0,r,'#00112924')
 for(let j=0;j<120;j++){let a=j*pi/60;line([[sin(a)*146,cos(a)*146],[sin(a)*(j%5?149:154),cos(a)*(j%5?149:154)]],j%5?'#92bad055':'#b4d1e5ae',j%5?.7:1.3)}
}
function arc(x,y,r,a,b,col,w=2,rev=false){c.beginPath();c.arc(x,y,r,a,b,rev);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function circular(r,a,b,col,w=2){arc(0,0,r,a,b,col,w,a>b);let end=b+(b>a?.04:-.04);arrow(r*cos(2*b-end),r*sin(2*b-end),r*cos(end),r*sin(end),col,w)}
function shade(x,y,r,stops){let g=c.createRadialGradient(x-r*.18,y-r*.28,r*.03,x,y,r);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g}
function label(s,x,y,col=snow,n=13){c.save();c.font='600 '+n+'px sans-serif';let w=c.measureText(s).width;c.beginPath();c.roundRect(x-w/2-8,y-n*.86,w+16,n*1.72,8);c.fillStyle='#05192deb';c.fill();text(s,x,y+.4,col,n);c.restore()}
function person(x,y,ang,color,scale=1,hand=0){
 c.save();c.translate(x,y);c.rotate(ang);c.scale(scale,scale)
 c.save();c.translate(3,5);dot(0,0,16,'#020a1559');c.restore()
 for(let s of [-1,1]){
  line([[s*6,6],[s*7,13]],'#071929',8);line([[s*6,12],[s*7,14]],'#ecf5fa',6)
  let a=s===hand?28:14,b=s===hand?0:-15
  line([[s*10,1],[s*15,-2],[s*a,b]],'#092338',9)
  line([[s*10,1],[s*15,-2],[s*a,b]],color,7)
  dot(s*a,b-1,3.6,'#ffc898')
 }
 line([[-10,1],[10,1]],color,16);dot(0,-4,10,'#ecaa75');dot(0,-2,10,shade(0,-2,10,['#695044','#291d25','#161526']))
 arc(0,-2,7,3,4.5,'#a0896f',1);c.restore()
}
function pitch(time){
 let a=1.24*spin*p,from=cam?a:0,plate=cam?0:-a
 c.save();c.rotate(from)
 for(let j=0;j<36;j++){
  c.rotate(pi/18);line([[0,134],[0,140]],j%3?'#64899955':'#c0d2e988')
  if(j%9===2||j%9===4){
   dot(0,165,25,'#49799117');dot(0,146,3,'#91c4dc40')
  }
 }
 c.restore()
 c.save();c.shadowColor='#000b';c.shadowOffsetY=15;c.shadowBlur=36;dot(0,0,122,'#03172b');c.restore()
 dot(0,0,123,shade(0,0,125,['#548192','#285273','#143650']));dot(0,0,123,'#8ab6cf',false,1.2)
 c.save();c.rotate(plate)
 for(let i=0;i<24;i++){
  c.rotate(pi/12);c.beginPath();c.moveTo(0,0);c.arc(0,0,116,0,pi/12);c.fillStyle=i%2?'#08193022':'#fff1';c.fill()
  line([[0,30],[0,117]],'#b4eaff2b',.8);dot(0,119,1.4,'#d2e4eb83')
 }
 for(let r of [30,62,95,114])dot(0,0,r,'#bfd9ed62',false,.8)
 for(let j=0;j<4;j++){c.rotate(pi/2);arc(0,0,115,.12,1.45,j===3?mint:'#96bbd5',2)}
 line([[0,0],[0,-99]],'#cde8ff7d',1.5,[2,5])
 dot(0,-99,22,'#55ffca36');dot(0,-99,21,mint,false,1.3)
 person(0,-101,pi,mint,.95)
 person(0,14,0,hot,1.12)
 c.restore()
 let targetX=100*sin(plate),targetY=-100*cos(plate)
 if(!p||p>.88||cam)label('同学',targetX,targetY-32,mint,13)
 if(!p)label('你',0,51,hot)
 if(spin&&!cam){circular(131,3.05,1.98,ice);circular(131,-.13,-1.18,ice)}
 if(page===0&&!played){line([[0,-15],[0,-76]],snow,2,[4,5]);arrow(0,-67,0,-77,snow,2)}
 let path=[]
 for(let i=0;i<=85;i++){let u=i/85,ang=cam?a*u:0;path.push([99*p*u*sin(ang),-99*p*u*cos(ang)])}
 line(path,hot,2.8,[4,4]);let [x,y]=path.at(-1)
 if(page===1||played){if(cam)line([[0,-9],[0,-80]],snow,1.2,[3,6]);else line([[0,-12],[0,-99]],snow,1.2,[3,5])}
 let r=7+sin(p*pi)*2
 if(!p)y=-4-2*sin(time/400)
 dot(x+2,y+3,r+1,'#0512235c');dot(x,y,r,shade(x,y,r,['#fffac5','#ffb242','#f37624']));arc(x,y,r*.65,3.4,4.8,'#fff5d5',1)
 if(p===1&&spin)label('球',x+(cam?25:22),y,hot)
 if(page===1){text(cam?'盘上':'场外',-161,-121,mut,13);text(spin===1?'逆时针':'顺时针',154,121,mut,13)}
}
function compassLabels(r,ang=0){for(let i=0;i<8;i++){let t=i*pi/4-ang;text(dirs[i],r*sin(t),-r*cos(t),i%2?'#95b0c7':snow,i%2?12:16)}}
function polar(time){
 c.save();c.scale(.79,.79)
 c.save();c.rotate(-time/8500*hemi);earth(90*hemi);c.restore()
 dot(0,0,139,'#00122b38')
 c.save();if(hemi<0)c.scale(-1,1)
 circular(152,-.18,-1.15,mint,3.1);circular(152,2.97,2,mint,3.1);c.rotate(-time/8500)
 line([[0,0],[0,-103]],'#e9f2ffbd',2,[3,6])
 const pt=t=>[t*111*sin(t*.72),-t*111*cos(t*.72)]
 let pts=Array.from({length:64},(_,i)=>pt(i/63));line(pts,hot,3.4);arrow(...pt(.88),...pt(1),hot)
 glow(...pt(time%3400/3400),hot);c.restore();glow(0,0,snow);c.restore()
 label(hemi>0?'北极':'南极',0,19);label(hemi>0?'↺ 逆时针':'↻ 顺时针',0,136,mint,14)
}
function walk(h,d,eyes=false,hide=false,frac=1){
 const a=d*pi/4,rot=eyes?a:0
 dot(0,0,116,shade(0,0,116,['#204e67','#163954','#0b2339']))
 for(let i=0;i<8;i++){let t=i*pi/4;line([[0,0],[115*sin(t),115*cos(t)]],'#abc5dc3e',1,[3,4])}
 for(let i=0;i<72;i++){let t=i*pi/36;line([[110*sin(t),110*cos(t)],[115*sin(t),115*cos(t)]],i%9?'#94bed666':snow,1)}
 for(let r of [50,90,116])dot(0,0,r,'#a5d5f337',false)
 compassLabels(136,rot)
 c.save();c.rotate(a-rot)
 if(motion&&page===3){
 const pt=f=>[h*69*(1-cos(1.35*f)),-69*sin(1.35*f)+42],A=1.35*frac
 line([[0,42],[0,-97]],'#bbbfc57d',1.6,[4,5])
 glow(...pt(0),mint);line(Array.from({length:70},(_,j)=>pt(frac*j/69)),mint,3.6)
 c.translate(...pt(frac));c.rotate(h*A)
 arrow(0,0,0,-46,hot,3.4);arrow(0,0,h*45,0,pink,3.4);dot(0,0,4,snow)
 line([[0,-12],[h*12,-12],[h*12,0]],snow,1)
 c.restore();label('偏转示意',145,115,mut,13);return}
 arrow(0,-21,0,-104,hot,4)
 if(!hide&&h){arrow(25*h,0,105*h,0,pink,4);line([[0,-38],[38*h,-38],[38*h,0]],'#eedddca1',1.5);arc(0,0,73,-pi/2,-pi/2+h*pi/2*frac,pink,1.7,h<0)}
 person(0,0,0,hot,1.23,hide?0:h)
 c.restore()
 if(!hide){label(h>0?'北半球':'南半球',-153,-119,mint);label(h>0?'右偏':'左偏',156,120,pink,14)}
}
function strength(){
 c.save();c.translate(-63,0);c.scale(.76,.76);earth(lat)
 c.save();c.beginPath();c.arc(0,0,139,0,2*pi);c.clip()
 let co=cos(lat*rad),s=sin(lat*rad),q=[]
 for(let t=-pi;t<=pi;t+=.02){if(co*co*cos(t)+s*s>=0)q.push([139*co*sin(t),139*s*co*(cos(t)-1)])}
 line(q,mint,1.8,[4,3]);c.restore();glow(0,0,hot);c.restore()
 label(abs(lat)+'°'+(lat>0?'N':lat<0?'S':''),-63,23,hot)
 text('相同风速',121,-108,mut,14)
 let f=abs(sin(lat*rad))
 for(let [i,a,n] of [[0,0,'赤道'],[1,f,'当前'],[2,1,'极地']]){
 let y=-66+i*61;text(n,78,y,mut,13);text((speed?round(a*100):0)+'%',157,y,i===1?hot:ice,15)
 line([[64,y+18],[178,y+18]],'#ffffff23',7)
 if(a&&speed)line([[64,y+18],[64+114*a,y+18]],i===1?hot:ice,7)}
 text(speed?'以极地为 100%':'静止时均为零',121,112,mut,12)
}
function isobars(h,l,fr=0,hide=false){
 const step=l<0?(compact?31:58):53
 for(let i=-2;i<=2;i++){
  let y=i*step;line([[-162,y],[128,y]],'#8dbcd599',1.2)
  text((l>=0&&l!==3?500:1008)+4*i,155,y,mut,14)
 }
 text('低压',0,-132,ice,15);text('高压',0,132,hot,15);text('北 ↑',-151,-130,snow,14);text('hPa',155,-132,mut,13)
 if(hide){dot(0,0,5,snow);return}
 if(l<0){let n=compact?103:55;arrow(0,0,0,-n,ice,4);dot(0,0,5,snow);label('高 → 低',56,-n*.55,ice);return}
 let a=h*[.06,.70,pi/2,Math.atan2(1,fr*.29)][l],x=sin(a),y=-cos(a),g=91
 arrow(0,0,0,-g,ice,3.6)
 let len=[30,68,114,114*abs(x)][l],b=l===0?8:l===1?47:g*abs(x)
 if(l===3&&fr){arrow(0,0,g*y*x,g*y*y,mint,3.5);line([[g*y*x,g*y*y],[0,g],[-g*x*y,g*x*x]],'#ffffff60',1,[3,4])}
 if(l!==0)arrow(0,0,-b*h*y,b*h*x,pink,3.6)
 if(l===0)arrow(0,0,h*18,1,pink,2.5)
 let dx=l===0?13:0;arrow(dx,0,len*x+dx,len*y,hot,4)
 if(l>0){for(let i=0;i<2;i++){let f=(((tick/2000)+i*.5)%1)*.78+.08;dot(len*x*f,len*y*f,2.4,'#fff6dc')}}
 if(l===1)arc(0,0,36,-pi/2,-pi/2+a,hot,1.6,h<0)
 if(l===3&&fr)arc(0,0,41,h===1?0:-pi,-pi/2+a,hot,1.6,h===1)
 dot(0,0,4.2,snow)
}
function curveDraw(stage){
 for(let j=-2;j<=2;j++){
 let path=[]
 for(let x=-165;x<=133;x++)path.push([x,j*46+.00175*x*x])
 line(path,j===0?'#d2ecfd':'#83aec9',j===0?2:1)
 text(1008+j*4,157,j*46+32,mut,13)}
 text('低压',0,-125,ice,14);text('高压',0,129,hot,14);text('北 ↑',-150,-125,snow);text('hPa',154,-125,mut,12)
 if(stage>=1)line([[-176,0],[176,0]],snow,1.6,[5,5])
 if(stage>=2){arrow(0,0,0,-83,ice,4);line([[-13,0],[-13,-13],[0,-13]],ice,1.4)}
 if(stage>=3){arrow(0,0,87,-56,hot,4);arc(0,0,33,-pi/2,-.57,hot,2)}
 if(stage>=4){line([[-85,55],[0,0]],hot,2,[4,4]);label('西南来风',-101,71,hot)}
 dot(0,0,4,snow);label('P',-12,17,snow)
}
function density(show){
 for(let j=-2;j<=2;j++){
 let path=[]
 for(let x=-173;x<=132;x+=2)path.push([x,j*(39-13*sin(x/56))])
 line(path,'#91bfd7',1.4);text(1008+j*4,157,j*(39-13*sin(132/56)),mut,13)}
 for(let a of [-1,1]){let x=a*88,z=a===1?22:56;dot(x,0,5,hot);label(a===1?'乙':'甲',x-15,-11,hot,14)
 if(show){line([[x,-z],[x,z]],mint,2.5);for(let i of [-1,1])line([[x-6,z*i],[x+6,z*i]],mint,2)
 label(a===1?'距离短':'距离长',x,z+22,mint)}}
 text('hPa',155,-119,mut,12)
}
function cyclone(time,selected,system,h,hide=false){
 const sign=system*h,q=station(selected,system,h)
 for(let r of [38,77,116])dot(0,0,r,'#80bbd966',false,1.3)
 if(!hide)for(let i=0;i<140;i++){
  let k=((i*.618+time/8000)%1),r=25+91*(system>0?1-k:k),a=i*2.33+h*Math.log(r/112)
  let path=[]
  for(let j=0;j<10;j++){let r1=r+system*j*.72,t=a+h*Math.log(r1/r);path.push([r1*cos(t),r1*sin(t)])}
  line(path,'#8de6e859',1.7);dot(path[0][0],path[0][1],1.05,'#9dfcfcab')
 }
 dot(0,0,28,system>0?'#235681':'#693c31');text(system===1?'低':'高',0,0,system===1?ice:hot,19)
 for(let i=0;i<4;i++){
 let x=77*sin(i*pi/2),y=-77*cos(i*pi/2),d=station(i,system,h).v*pi/4
 if(!hide)arrow(x,y,x+43*sin(d),y-43*cos(d),i===selected?hot:'#d1e3ed9c',i===selected?4:2)
 dot(x,y,i===selected?5:3,i===selected?mint:snow);if(i===selected)dot(x,y,10,mint,false,1.2)}
 compassLabels(136)
 label(h>0?'北半球':'南半球',-151,-115,mint)
}

const bank=[
 ['北半球，空气向南运动。地转偏向力指向哪边？',['东','西','南','北'],1,'面向南，你的右手指西。北半球向右偏，图上的右边不一定是你的右边。',u=>walk(1,4,false,!u),3],
 ['南半球，气流朝东北。地转偏向力指向哪里？',['东南','西南','西北','东北'],2,'面向东北，向左转 90° 是西北。橙色是速度，粉色是偏向力。',u=>walk(-1,1,false,!u),3],
 ['水平运动速度不变，从深圳向赤道靠近，偏向作用如何变化？',['逐渐增强','逐渐减弱','保持不变','始终为零'],1,'纬度绝对值减小，水平偏向加速度随之减小，到达赤道时为零。',u=>{lat=u?0:23;speed=10;strength()},4],
 ['只有地转偏向力作用时，哪项正确？',['只改变风速','只改变风向','两者都增大','风立刻停止'],1,'力与瞬时速度垂直，不做功。速度方向会变化，大小不变。',u=>walk(1,2,false,!u),3],
 ['看数值。图中 P 点的水平气压梯度力指向哪里？',['向北','向南','向东','向西'],0,'过 P 作切线，向北垂直穿过切线，气压从 1008 降到 1004 百帕。',u=>curveDraw(u?2:0),8],
 ['北半球高空，平直等压线下的稳定风从哪里吹来？',['北方','南方','西方','东方'],2,'向北的气压梯度力要被向南的偏向力平衡。风向东吹才会向南偏，所以是西风。',u=>isobars(1,2,0,!u),6],
 ['南半球近地面，哪种风最符合图示？',['西北风','东北风','西南风','东南风'],3,'气压梯度力向北，南半球左偏，近地面风斜向西北吹。来向为东南。',u=>isobars(-1,3,2,!u),7],
 ['同图、同高度，其他条件相同。哪一地风力较小？',['甲','乙','一样大','只看气压值'],0,'甲处等压线更稀疏，相同距离内气压变化小，风力通常较小。',u=>density(u),9],
 ['北半球近地面，低压中心南侧的风大致吹向哪里？',['西南','西北','东北','东南'],2,'低压在北，先向北再右偏，空气吹向东北。题目问去向，不用反过来。',u=>cyclone(0,2,1,1,!u),10],
 ['图中近地面风吹向东北。哪根箭头表示摩擦力？',['蓝色，向北','绿色，向西南','粉色，向东南','橙色，向东北'],1,'摩擦力总和运动方向相反。粉色的地转偏向力与运动方向垂直。',u=>isobars(1,3,2),7]
]
function restart(errors){order=errors?miss.slice():bank.map((a,i)=>i);miss=[];score=quizN=0;checked=-1}
function answer(n){if(checked!==-1)return;checked=n;if(n===bank[order[quizN]][2])score++;else miss.push(order[quizN]);viewUI()}
function quizUI(){
 let done=quizN===order.length
 $('#intro').textContent=done?'这一轮答对了 '+score+' 题。':'第 '+(quizN+1)+' / '+order.length+' 题　·　已答对 '+score+' 题'
 if(done)return ['<h2>'+(miss.length?'还有 '+miss.length+' 题可以再试试':'这一轮全对了！')+'</h2>'+(miss.length?hint('点题目回到对应知识点。')+miss.map(j=>btn(bank[j][0],'go('+bank[j][5]+')')).join(''):hint('回到开头，给别人讲讲为什么球没被接住。')),'',miss.length?'只练错题':'再练一次',()=>{restart(!!miss.length);viewUI()}]
 let [ask,opts,a,why]=bank[order[quizN]],r=checked<0
 return ['<div id="question">'+ask+'</div>'+(r?choices(opts,checked,a,'answer'):'<p role="status"><strong>'+(checked===a?'答对了，'+opts[a]+'。':'你选了'+opts[checked]+'，答案是'+opts[a]+'。')+'</strong>'+why+'</p>'),'',r?'先选答案':quizN===order.length-1?'看成绩':'下一题',()=>{if(checked!==-1){quizN++;checked=-1;viewUI()}}]
}
function request(){if(!frame)frame=requestAnimationFrame(draw)}
function draw(now){
 frame=0;tick=now
 if(run){
 p=Math.min(1,Math.max(0,(now-t0)/(page<2?2450:page===3&&motion?3000:650)))
 if(p===1){run=false;if(!page){played=2;viewUI()}}
 else request()
 if(page===1){$('#pct').textContent=round(p*100)+'%';W.querySelector('input').value=round(p*100)}
 }
 c.setTransform(3,0,0,3,600,453);c.clearRect(-200,-151,400,302);c.lineCap='round';c.lineJoin='round'
 if(page<=1)pitch(now)
 else if(page===2)polar(now)
 else if(page===3)walk(hemi,dir,face,false,p)
 else if(page===4)strength()
 else if(page===5)isobars(1,-1)
 else if(page===6)isobars(hemi,level)
 else if(page===7)isobars(hemi,3,drag)
 else if(page===8)curveDraw(curve+(chosen>=0))
 else if(page===9)density(trial>=0)
 else if(page===10)cyclone(now,site,sys,hemi)
 else if(quizN===order.length){
 dot(0,0,94,'#21394e',false,8);arc(0,0,94,-pi/2,-pi/2+2*pi*score/order.length,mint,8);text(score+' / '+order.length,0,-10,snow,37);text('本轮正确',0,29,mut,16)
 }else bank[order[quizN]][4](checked>=0)
 if([2,6,7,10].includes(page)||!page&&!played)request()
}
function canvasPress(ev){
 const b=V.getBoundingClientRect(),x=ev.clientX-b.left-b.width/2,y=ev.clientY-b.top-b.height/2
 if(Math.hypot(x,y)<19)return
 const a=Math.atan2(x,-y)
 if(page===3){let j=idx(round(a*4/pi)+(face?dir:0));if(j!==dir)turn(j)}
 else if(page===10)locate((round(2*a/pi)+4)%4)
}
V.onpointerdown=ev=>{if(page===3)V.setPointerCapture(ev.pointerId);canvasPress(ev)}
V.onpointermove=ev=>{if(page===3&&!face&&V.hasPointerCapture(ev.pointerId))canvasPress(ev)}
go(0)
