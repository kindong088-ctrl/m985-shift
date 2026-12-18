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
let motion=false, page=0,played=0,pred=-1,spin=1,cam=0,hemi=1,dir=4,face=false,lat=23,speed=10,level=0,drag=2,sys=1,site=1,pressed=false
let p=0,t0=0,run=false,tick=0,frame=0
const timerBar=Array.from({length:38},(_,i)=>'<i style="height:'+round(4+17*abs(sin(i*3.7)*cos(i*.3))+4*sin(i)**2)+'px"></i>').join('')
$('#wave').insertAdjacentHTML('afterbegin',timerBar)
function showAudio(){say.innerHTML=audio.paused?phones+(audio.ended?'再听一遍':audio.currentTime?'继续讲解':question?'听讲解':'听老师讲'):glyph('M8 5v14M16 5v14')+'暂停讲解'
const n=audio.duration||durations[lesson]||1;$('#clock').textContent=mm(audio.currentTime||n);seek.value=1000*audio.currentTime/n;document.querySelectorAll('#wave i').forEach((s,i)=>s.style.background=i<38*audio.currentTime/n?hot:'')}
audio.ontimeupdate=audio.onended=audio.onplay=audio.onpause=audio.onloadedmetadata=showAudio
seek.oninput=()=>{if(audio.duration)audio.currentTime=audio.duration*seek.value/1000}
say.onclick=async()=>{if(!audio.paused){audio.pause();return}try{await audio.play()}catch(e){if(e.name!=='AbortError')transcript('语音未加载，先看讲稿')}}
function pop(title,body){$('dialog h2').textContent=title;$('#body').innerHTML=body;dlg.showModal();dlg.scrollTop=0}
function transcript(title='本节讲稿'){pop(title,'<h3>'+lessons[lesson][0]+'</h3>'+lessons[lesson].slice(2).map(s=>'<p>'+s+'</p>').join('')+(question?'<button class="backTo" onclick="dlg.close()">返回本题</button>':''))}
$('#caption').onclick=()=>transcript()
const materials='<details><summary>课本对照与资料</summary><p>参照人教版高中地理必修第一册第二章第二节。图 2.14 对应起风，图 2.15 对应高空风，图 2.16 对应近地面风，图 2.17 的读图活动改编为画风练习与疏密比较。转盘、纬度与气旋是拓展实验。</p><p>实验采用局地水平面近似，偏转已放大。稳定风的受力图使用平直等压线模型。风向按来向命名。</p><small>演示参考 <a href="https://www.youtube.com/watch?v=dt_XJp77-mk">MIT 转盘实验</a> · <a href="https://www.douyin.com/video/7437498406731255098">风向判读</a><br>地球贴图 © <a href="https://www.solarsystemscope.com/textures/">Solar System Scope</a>，已调色和缩放，<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>。中文合成语音。</small></details>'
const stages=[
 ['入门','看懂偏转',[0,1,'catch',2,'pole']],
 ['基础','判断左右',[3,'up','down','diag',4,'lat','force']],
 ['进阶','风的形成',[5,'start','tight',6,6.1,6.2,'balance',7,'drag']],
 ['读图','一步步画风',['pen0','pen1','pen2','pen3',10,'low']],
 ['综合','独立判断',['scale','high','surface','inverse','city']]
]
const labels={0:'转盘传球',1:'切换视角',2:'地球自转',3:'跟着人看',4:'偏转强弱',5:'起风原因',6:'高空起风',6.1:'风向偏转',6.2:'两力平衡',7:'地面摩擦',10:'台风环流'}
const heads={6:'高空的风，怎样吹起来？',6.1:'风一转，偏向力也转吗？',6.2:'两力相抵，风会停吗？'}
const bridge={
 1:'把相机装在盘上，再看同一球。',
 2:'站在地球上，就像跟着转盘转。换到另一个极点上空看看。',
 3:'先面向橙色箭头，再找自己的左右手。换个方向试试。',
 4:'已经会判断往哪边偏了。风速相同，离赤道越远会怎样？',
 5:'偏向力只能让风转弯。最初是谁推动了空气？图中每条线连接同一高度上气压相等的点。',
 6:'只看高空，先忽略摩擦。顺着蓝色箭头，看空气从高压吹向低压。',
 6.1:'空气已经动起来了。跟着橙色箭头，找一找粉色箭头指向哪边。',
 6.2:'比较蓝色和粉色箭头的长度、方向，再看橙色的风。',
 7:'高空的风沿等压线吹。回到近地面，拖动滑块，看看摩擦怎样改变风向。',
 10:'把等压线围成一圈，低压就在中间。点四周的观测点，换个位置看风。'
}
const path=stages.flatMap(s=>s[2]),tests=path.filter(k=>typeof k==='string'),titleOf=k=>bank[k]?.topic||labels[k]
const key='coriolis.lesson.path.v3'
let route=path,pos=0,item,question,lesson,answers={},preferences={},drill='',visited=[],reviewed={},hintOn=false
const answered=k=>Number.isInteger(answers[k]),wrong=k=>answered(k)&&answers[k]!==bank[k].correct
const pending=()=>route.filter(k=>bank[k]&&!answered(k)),mistakes=()=>route.filter(k=>bank[k]&&wrong(k))
function snapshot(){
 if(page===12||page===11)return
 preferences[item]={played:played?2:0,pred,spin,cam,hemi,dir,face,lat,speed,drag,sys,site,compact,motion}
}
function save(){
 snapshot()
 try{localStorage.setItem(key,JSON.stringify({pos,answers,preferences,visited,drill,queue:drill?route:null,reviewed}))}catch{}
}
function resume(){
 try{
  const v=JSON.parse(localStorage.getItem(key))
  if(v&&v.answers&&v.preferences&&Array.isArray(v.visited)&&(!v.drill||(v.queue?.length&&v.queue.every(k=>tests.includes(k))))){
   answers=v.answers;preferences=v.preferences;visited=v.visited;drill=v.drill;reviewed=v.reviewed||{}
   if(drill)route=v.queue
   if(Number.isInteger(v.pos)&&v.pos>=0&&v.pos<=route.length)pos=v.pos
  }
 }catch{}
 enter(pos,false)
}
function openLesson(n){
 if(drill){answers=reviewed;reviewed={};drill='';route=path}
 enter(path.indexOf(n))
}
function again(kind){
 if(!kind){preferences={};answers={};visited=[];reviewed={};drill='';route=path;enter(0,false);return}
 const q=kind==='miss'?mistakes():kind==='gap'?pending():tests
 if(!q.length)return
 if(!drill)reviewed={...answers}
 route=q;drill=kind;answers={};enter(0,false)
}
function showMenu(){
 const link=(k,i)=>'<button class="jump '+(i===pos?'sel':'')+'" onclick="dlg.close();enter('+i+')"><span>'+pad(i+1)+'</span>'+titleOf(k)+(bank[k]?'<small>练习</small>':'')+'<b>'+(i===pos?'当前':bank[k]?(answered(k)?wrong(k)?'待订正':'✓':''):visited.includes(k)?'✓':'')+'</b></button>'
 let nav=drill?'<h3>'+drillName()+'</h3>'+route.map(link).join('')+'<button class="softbtn" onclick="dlg.close();openLesson(0)">返回课程</button>':
 stages.map(([tag,name,nodes],i)=>'<h3>'+pad(i+1)+'　'+tag+' · '+name+'</h3>'+nodes.map(k=>link(k,path.indexOf(k))).join('')).join('')
 pop('学习路线',nav+materials)
 const now=dlg.querySelector('.sel');if(now)now.scrollIntoView({block:'center'})
}
$('#menu').onclick=showMenu
function drillName(){return drill==='gap'?'补做练习':drill==='miss'?'错题重练':'整套练习'}
function enter(i,remember=true){
 if(remember)snapshot()
 if(drill==='gap'&&i>=route.length&&!pending().length){
  route=path;answers=reviewed;reviewed={};drill='';i=route.length
 }
 pos=Math.max(0,Math.min(route.length,i));item=route[pos];question=bank[item];hintOn=false
 if(item!==undefined&&!visited.includes(item))visited.push(item)
 page=item===undefined?12:question?11:Math.floor(item)
 lesson=question?(stages[4][2].includes(item)?11:question.lesson):page
 run=false;p=0;level=page===6?Math.round((item-6)*10):0
 const state=preferences[item]||(page===6&&level>0?preferences[+(item-.1).toFixed(1)]:null)||{}
 ;({played=0,pred=-1,spin=1,cam=page===1?1:0,hemi=1,dir=0,face=false,lat=23,speed=10,drag=2,sys=1,site=1,compact=0,motion=false}=state)
 if(played||page===3)p=1
 const prevAudio=audio.getAttribute('data-part')
 if(page===12||String(lesson)!==prevAudio||page!==6){
  audio.pause()
  if(page!==12){
   audio.setAttribute('data-part',lesson)
   audio.src=typeof embedded!=='undefined'?embedded[lesson]:pad(lesson)+'.mp3';audio.preload='metadata';showAudio()
  }else audio.removeAttribute('data-part')
 }
 $('.player').hidden=page===12
 V.style.touchAction=page===3?'none':'pan-y'
 headerUI();viewUI()
 if(page===1||page===3)replay()
 scrollTo(0,0)
}
function headerUI(){
 const stage=stages.findIndex(s=>s[2].includes(item)),end=page===12
 const [rank,name,list]=end?['','',[]]:stages[stage]
 const section=drill?route:list,num=section.indexOf(item)+1
 const bar=$('#steps')
 bar.innerHTML=(drill?[route]:stages.map(s=>s[2])).map((g,i)=>{
 const fill=end||!drill&&i<stage?100:drill||i===stage?100*num/g.length:0
 return '<span><i style="width:'+fill+'%"></i></span>'}).join('')
 bar.setAttribute('aria-label',end?'本轮结束':'学习进度 '+(pos+1)+' / '+route.length)
 $('#meta').innerHTML=end?'学习报告':(drill?drillName():'第 '+(stage+1)+' 关 · '+rank+'　'+name)+'<span>'+num+' / '+section.length+(stage===4||drill?' 题':' 步')+'</span>'
 const fig=page>=5&&page<=7?'图 2.'+(page+9):''
 const nameText=end?'本轮完成':question?question.topic:heads[item]||lessons[page][0]
 $('h1').textContent=nameText
 $('#intro').textContent=end?'':question?question.ask:bridge[item]||lessons[page][1]
 V.setAttribute('aria-label',nameText+(fig?' · '+fig:''))
 document.body.classList.toggle('practise',!!question)
 document.body.classList.toggle('finished',end)
}
function record(n){
 if(!question||answered(item))return
 answers[item]=n
 if(drill)reviewed[item]=n
 hintOn=false;viewUI();revealWork()
}
function revealWork(){
 requestAnimationFrame(()=>{
  const a=W.getBoundingClientRect(),bottom=$('footer').getBoundingClientRect().top
  if(a.bottom>bottom+2)window.scrollBy({top:Math.min(a.top-6,a.bottom-bottom+4),behavior:'smooth'})
 })
}
function toggleTip(){
 hintOn=!hintOn;viewUI();revealWork()
}
function exercise(){
 const {options,correct,why,tip}=question,ans=answers[item],done=answered(item)
 const coach={
  down:['地图右边是东。你已经转身朝南，右手会指向西。'],
  diag:['东南是右手方向。换到南半球要看左手，面朝东北，左手指西北。'],
  start:['空气还没动，地转偏向力为零。先有水平气压梯度力，才有风。'],
  drag:[null,'粉色箭头与风垂直，是偏向力。摩擦力要和风正好反向，找西南方的绿色箭头。'],
  pen2:[null,null,'正东沿着等压线吹，像高空风。近地面有摩擦，风还会向北侧的低压靠近，吹向东北。','正北是气压梯度力的方向。风还会向右偏，斜着吹向东北。'],
  pen3:['你读出了去向。风按来向命名，沿着橙线往回找，是西南风。'],
  high:[null,null,null,'向东吹的风来自西方，叫西风。风名看箭尾。'],
  surface:['西北是风吹去的方向。题目问风名，反过来看，是东南风。'],
  city:['你找对了风吹去的方向。它吹向西南，来自东北，所以是东北风。']
 }
 const label=item.startsWith('pen')?'画风向 · '+(Number(item[3])+1)+' / 4':drill?drillName():stages[4][2].includes(item)?'独立读图':'随堂练习'
 const helper='<button class="tip" aria-expanded="'+hintOn+'" onclick="toggleTip()">'+glyph('M9 18h6M10 21h4M9 15c0-2-3-3-3-7a6 6 0 0 1 12 0c0 4-3 5-3 7Z',16)+(hintOn?'收起提示':'给我提示')+'</button>'
 let a=done?'<div class="verdict '+(ans===correct?'yes':'no')+'" role="status"><b>'+(ans===correct?'✓  答对了':'选了 '+'ABCD'[ans]+'，正确答案是 '+'ABCD'[correct])+'</b><button onclick="transcript(\'回顾知识点\')">回顾讲解 '+right+'</button></div>':
 '<div class="read"><b>'+label+' · 选一项</b>'+helper+'</div>'
 if(hintOn&&!done)a+='<p class="explain">'+tip+'</p>'
 a+=choices(options,done?ans:-1,correct,'record')
 if(done)a+='<p class="why">'+(coach[item]?.[ans]||why)+'</p>'
 return a
}
function summary(){
 const gaps=pending().length,bad=mistakes().length,n=route.filter(k=>bank[k]&&answered(k)).length
 $('h1').textContent=gaps?'还有 '+gaps+' 题没做':bad?'再练 '+bad+' 道错题':drill==='miss'?'这一轮错题都订正了！':'这一轮全对了！'
 $('#intro').textContent='本轮已答 '+n+' 题，答对 '+(n-bad)+' 题。'
 let s='<div class="stats">'+stages.map(([tag,name,nodes])=>{
  const q=nodes.filter(k=>bank[k]&&route.includes(k)),ok=q.filter(k=>answered(k)&&!wrong(k)).length
  return q.length?'<div><span>'+tag+' · '+name+'</span><b>'+ok+' / '+q.length+'</b></div>':''
 }).join('')+'</div>'
 if(!gaps&&!bad)s+=btn('从转盘实验重新开始',"again('')")
 return s
}
function navigation(){
 const back=$('#back'),next=$('#next'),prev=route[pos-1],after=route[pos+1],end=page===12
 const waiting=!!question&&!answered(item),isFirst=pos===0
 back.hidden=isFirst
 $('#start').hidden=!isFirst
 $('#start').textContent=drill?'第 1 题':played?'实验 01':'先猜一猜'
 back.innerHTML=left+(question&&bank[prev]||end?'上一题':'上一步')
 back.onclick=()=>enter(pos-1)
 const caption=end?(pending().length?'补做练习':mistakes().length?'只练错题':'再练一轮'):!page&&!played?'试投一次':
 after===undefined?'查看成绩':question&&bank[after]?'下一题':'下一步'
 const sub=end?'':waiting?'先选答案':!page&&!played?'看结果':titleOf(after)||''
 next.innerHTML='<span>'+caption+'</span>'+(sub?'<small>'+sub+'</small>':'')+right
 next.classList.toggle('waiting',waiting)
 next.setAttribute('aria-label',caption+(sub?' · '+sub:''))
 next.onclick=()=>{
  if(end){again(pending().length?'gap':mistakes().length?'miss':'all');return}
  if(waiting){if(!hintOn)toggleTip();else revealWork();return}
  if(!page&&!played){serve(-1);return}
  enter(pos+1)
 }
}

function replay(){p=0;run=true;t0=performance.now();request()}
function serve(n,mode=1){pred=n;spin=mode;played=1;replay();viewUI()}
function setView(n){cam=n;viewUI()}
function setSpin(n){spin=n? -1:1;replay();viewUI()}
function north(n){hemi=n?-1:1;if(page===3)replay();viewUI()}
function turn(n){dir=idx(n);replay();viewUI()}
function followBall(){motion=!motion;replay();viewUI()}
function forceStage(n){enter(route.indexOf(6+n/10))}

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
const sideName=()=>hemi>0?'右':'左'
function viewUI(){
 let chunk='',tags=''
 if(page===0){
 tags=tag('你在圆心',hot)+tag('接球人',mint)+tag('瞄准方向',snow)
 if(!played)chunk='<h2>她站在盘上不挪步，能接住吗？</h2>'+pair('能接到','接不到','serve(0)','serve(1)')+hint('点选项试投，观察球和人的位置。')
 else {chunk='<p id="result" aria-live="polite">'+(run?'看住球，再看看接球人的位置。':resultText())+'</p>'+pair('停盘对照','转动重试','serve(-1,0)','serve(-1,1)')
 chunk+=hint(run?"固定相机 · 从场外俯视":"下一步，跟转盘一起转，看看球怎么走。")}
 }
 if(page===1){
 tags=tag('球的轨迹',hot)+tag('接球人',mint)+tag('最初瞄准线',snow)
 chunk=seg(['场外相机','盘上相机'],cam,'setView')+'<div class="row">'+seg(['逆时针 ↺','顺时针 ↻'],spin===1?0:1,'setSpin')+btn('重放','replay()')+'</div>'+range('回放','pct',0,100,round(p*100),'seekDemo(+this.value)')+'<p>'+(cam?'跟着盘转，球看起来向<strong>'+(spin>0?'右':'左')+'弯</strong>。':'球沿<strong>直线</strong>飞，接球人随盘移开。')+'</p>'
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
 }
 if(page===7){
 tags=tag('气压梯度力',ice)+tag('地转偏向力',pink)+tag('摩擦力',mint)+tag('风',hot)
 chunk=hemiButtons()+range('摩擦','fric',0,5,drag,'drag=+this.value;updateReadings()')+'<p id="windmsg"></p>'+detail('三支力箭头如何平衡？','摩擦力与风向相反，地转偏向力与风向垂直。稳定时，两者的合力抵消气压梯度力。同一气压梯度下，摩擦越强，风速越低，偏向力越小，风更趋向低压。图中采用简化的线性阻力模型。虚线补成的平行四边形，显示两力怎样合成。')
 }
 if(page===10){
 tags=tag('近地面气流',hot)+tag('观测点',mint)
 let g=station(site,sys,hemi)
 chunk=seg(['低压中心','高压中心'],sys===1?0:1,'flow')+hemiButtons()+seg(['北侧','东侧','南侧','西侧'],site,'locate')+'<p>'+g.title+'。在中心的'+dirs[2*site]+'侧，风大致吹向<strong>'+dirs[g.v]+'</strong>，是<strong>'+dirs[idx(g.v+4)]+'风</strong>。</p>'+hint('理想化环流示意。实际台风的入流角会变化。')
 }
 if(page===11)chunk=exercise()
 if(page===12)chunk=summary()
 W.innerHTML=chunk;L.innerHTML=tags;L.hidden=!tags
 navigation();updateReadings();fit();request()
}
function resultText(){return !spin?'转盘停着，接球人还在原地。<strong>接到了！</strong>':'<strong>'+(pred===0?'差一点！':pred===1?'猜对了！':'没接到。')+'</strong>球飞向原来的位置，接球人已经跟着转盘移开了。'}
function aim(n){turn(n*2)}
function preset(n){lat=[0,23,40,-60][n];viewUI()}
function changeLat(n){lat=n;W.querySelectorAll('.group button').forEach((a,i)=>{let yes=lat===[0,23,40,-60][i];a.classList.toggle('sel',yes);a.setAttribute('aria-pressed',yes)});updateReadings()}
function seekDemo(n){run=false;p=n/100;updateReadings()}
function spacing(n){compact=n;viewUI()}

let compact=0
function fit(){
 if(innerWidth>=900)return
 let foot=$('footer').offsetHeight
 $('main').style.setProperty('--foot',foot+'px')
 let used=14
 for(let x of document.querySelectorAll('header,#steps,#above,#panel,.tags')){
 if(!x.hidden){let a=getComputedStyle(x);used+=x.offsetHeight+parseFloat(a.marginTop)+parseFloat(a.marginBottom)}
 }
 document.querySelector('main').style.setProperty('--used',Math.ceil(used)+'px')
}
addEventListener('resize',fit)
if(typeof ResizeObserver!=='undefined'){let watch=new ResizeObserver(fit);['#above','#panel','.tags','footer'].forEach(a=>watch.observe($(a)))}

function updateReadings(){
 if(page===1){$('#pct').textContent=round(p*100)+'%';W.querySelector('input').value=round(p*100)}
 if(page===4){$('#lat').textContent=abs(lat)+'°'+(lat>0?'N':lat<0?'S':'');$('#speed').textContent=speed+' m/s'
 $('#amount').innerHTML=(!lat||!speed?'水平偏向加速度为零。':(lat>0?'右偏':'左偏')+' · 水平偏向加速度约 <strong>'+(0.14584*speed*abs(sin(lat*rad))).toFixed(2)+' mm/s²</strong>。')+(lat===23||lat===40?' 城市纬度取近似值。':'')}
 if(page===7){$('#fric').textContent=['无','微弱','较弱','中等','较强','强'][drag];$('#windmsg').innerHTML=drag?'摩擦力与风向相反。风斜穿等压线，吹向低压一侧。图中夹角为 <strong>'+round(Math.atan(drag*.29)/rad)+'°</strong>，角度随摩擦而变。':'忽略摩擦，恢复高空两力平衡。风向和等压线平行。'}
 save();request()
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
 if(spin&&!cam){c.save();c.scale(spin,1);circular(131,3.05,1.98,ice);circular(131,-.13,-1.18,ice);c.restore()}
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
 for(let a of [-1,1]){let x=a*88,z=a===1?26:52;dot(x,0,5,hot);label(a===1?'乙':'甲',x-15,-11,hot,14)
 if(show){line([[x,-z],[x,z]],mint,2.5);for(let i of [-1,1])line([[x-6,z*i],[x+6,z*i]],mint,2)
 label(a===1?'距离短':'距离长',x,z+22,mint)}}
 text('hPa',155,-119,mut,12)
}
function cyclone(time,selected,system,h,hide=false,blind=false){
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
 if(!blind)label(h>0?'北半球':'南半球',-151,-115,mint)
}

// Each question supplies the diagram before and after the student's choice.
const bank={}
function task(id,topic,lesson,ask,options,correct,tip,why,paint){
 bank[id]={id,topic,lesson,ask,options,correct,tip,why,paint}
}
task('catch','看清谁在动',1,'场外相机拍下了这一球。谁偏离了最初的瞄准线？',['球','接球的同学'],1,
 '盯住圆心向上的白色虚线，看看谁还在这条线上。','球沿直线飞，接球人随盘移开。跟着盘转，才会看见球的轨迹弯了。',
 ok=>{p=1;cam=ok?1:0;spin=1;pitch(0);label(cam?'换到盘上看':'场外相机',-139,116,ice)})
task('pole','换到南半球',2,'一股空气在南半球水平运动。站在地面看，它会往自身哪侧偏？',['右侧','左侧'],1,
 '从南极上空看，地球顺时针转。回想顺时针转盘上的球。','南半球向运动方向的左侧偏，北半球向右偏。这里的左右得跟着空气一起转。',
 ok=>{hemi=-1;if(ok)polar(2900);else{earth(-90);label('从南极上空看',0,0);circular(118,-1.5,-.3,mint,3);label('顺时针 ↻',0,84,mint)}})
task('up','朝北走',3,'北半球，空气向北运动。地转偏向力指向哪边？',['东','西'],0,
 '让自己面向北方，平举右手。','面朝北，右手指东。粉色箭头与运动方向垂直。',ok=>walk(1,0,false,!ok))
task('down','转身朝南',3,'仍在北半球，气流掉头向南。地转偏向力现在指向哪边？',['东','西','南','北'],1,
 '试着把手机转半圈，让橙色箭头朝前，再找自己的右手。','面朝南，右手指西。北半球右偏，此时偏向地图的左边。',ok=>walk(1,4,false,!ok))
task('diag','换半球再转向',3,'南半球，气流朝东北。地转偏向力指向哪里？',['东南','西南','西北','东北'],2,
 '南半球看左手。沿橙色箭头走，再往左转一个直角。','面朝东北，向左转 90° 就是西北。气流会逐渐转弯。',ok=>walk(-1,1,false,!ok))
task('lat','靠近赤道',4,'保持相同风速，从深圳向赤道靠近，水平偏向作用怎么变？',['逐渐增强','逐渐减弱','保持不变','始终为零'],1,
 '保持风速不变，比较右图的「当前」和「赤道」。','纬度的绝对值越小，水平偏向作用越弱。到赤道时降为零。',ok=>{lat=ok?0:23;speed=10;strength()})
task('force','速度和方向',4,'如果只考虑地转偏向力，运动中的空气会怎样？',['只改变速率','速率和方向都变','只改变方向','立刻停下来'],2,
 '想一想，力与速度垂直，沿着运动方向还有推力吗？','偏向力始终垂直于速度，不做功。它能转动速度箭头，却不能让箭头变长。',ok=>walk(1,2,false,!ok))
task('start','起风的第一步',5,'图中空气原来静止。刚开始，哪种力让它动起来？',['地转偏向力','水平气压梯度力','摩擦力','三力同时推动'],1,
 '速度为零时，地转偏向力也为零。再看看上下两条等压线的数值。','气压有高低，水平气压梯度力就能推动空气。空气动起来，才有偏向作用。',ok=>isobars(1,-1,0,!ok))
task('tight','比较疏密',9,'同一张图上，甲、乙哪里水平气压梯度力更大？',['甲地','乙地','一样大','无法比较'],1,
 '同一张图、同样的气压差，比较两地跨过的距离。','同样相差 8 hPa，乙地跨过的距离只有甲地的一半。乙地气压变化更快，水平气压梯度力更大。',ok=>density(ok))
task('balance','判断运动状态',6,'高空风稳定时，两支力的箭头正好相抵。此刻的空气怎样运动？',['停在原地','加速吹向低压','沿等压线匀速吹','转向高压'],2,
 '想想匀速滑行的冰球。合力为零，速度还会变化吗？','合力为零，已有的速度保持不变。风沿平直等压线吹，偏向力正好抵消气压梯度力。',
 ok=>{isobars(1,2,0,!ok);if(!ok){arrow(0,0,0,-91,ice,4);arrow(0,0,0,91,pink,4);dot(0,0,4,snow)}})
task('drag','认出摩擦力',7,'橙色箭头是风。哪根箭头表示地面摩擦力？',['蓝色，向北','粉色，向东南','橙色，向东北','绿色，向西南'],3,
 '沿风吹去的方向看，摩擦力总在阻碍它前进。','摩擦力与风向相反，指向西南。粉色的地转偏向力与风向垂直。',ok=>{isobars(1,3,2);if(ok)label('摩擦力',-80,45,mint)})
const sketch=[
 ['画切线','北半球近地面。过 P 点的等压线切线沿哪个方向？',['东西向','南北向'],0,'把视线缩到 P 点左右很短的一小段。','P 正好在弧顶，这里的切线水平，沿东西方向。'],
 ['画气压梯度力','有了切线，P 点的水平气压梯度力指向哪里？',['向东 →','向南 ↓','向北 ↑','向西 ←'],2,'垂直于刚画的白色虚线，从数值大的一侧指向小的一侧。','北侧气压低。过 P 点向北画出蓝色箭头，它与切线垂直。'],
 ['画风的去向','北半球近地面，风从 P 点吹向哪里？',['西北 ↖','东北 ↗','正东 →','正北 ↑'],1,'先沿蓝色箭头看。北半球向右偏，还要保留吹向低压的分量。','从向北开始右偏，风斜穿等压线吹向东北。若沿线向东吹，就没有吹向低压的分量了。'],
 ['读出风名','橙色箭头吹向东北。天气预报里，这叫什么风？',['东北风','西北风','东南风','西南风'],3,'给风取名要看它从哪里来。沿橙色箭头往回找。','它来自西南，所以叫西南风。问「吹向」看箭头，问「什么风」看箭尾。']
]
sketch.forEach(([topic,ask,opts,a,tip,why],j)=>task('pen'+j,topic,8,ask,opts,a,tip,why,ok=>curveDraw(j+Number(ok))))
task('low','低压中心南侧',10,'北半球近地面，低压中心南侧的观测点，风大致吹向哪里？',['西南','西北','东北','东南'],2,
 '低压中心在观测点的北边。先向中心，再按北半球规律偏转。','先向北，再向右偏，空气吹向东北。题目问的是去向。',ok=>cyclone(0,2,1,1,!ok))
task('scale','换图比风力',9,'甲、乙两图的相邻等压线相差 4 hPa。其他条件相同，哪地风更强？',['甲地','乙地','一样强','无法比较'],0,
 '别只比纸上的间距。先看图下方的比例尺，算出相邻线之间的实际距离。','甲图两线实际相距 50 km，乙图相距 100 km。同样的气压差，甲的距离更短，风通常更强。',scaleMap)
task('high','高空判风名',6,'北半球高空，等压线平直，风已稳定。这是什么风？',['北风','南风','西风','东风'],2,
 '气压梯度力向北。偏向力必须向南。朝哪边走，右手才能指向南？','风向东吹，右侧的偏向力才向南，两力平衡。风从西方来，叫西风。',ok=>isobars(1,2,0,!ok))
task('surface','换半球与高度',7,'仍是北低南高。现在换到南半球近地面，这是什么风？',['西北风','东北风','西南风','东南风'],3,
 '朝低压一侧看，南半球左偏，近地面要斜穿等压线。最后再把去向换成来向。','空气先向北，再左偏，斜向西北吹。来向在东南，所以是东南风。',ok=>isobars(-1,3,2,!ok))
task('inverse','反推半球',10,'近地面风从高压中心向外，东侧观测点的风吹向东北。这里在哪个半球？',['北半球','南半球'],1,
 '从中心朝东走。要转到东北，得向哪只手的方向偏？','高压向外，东侧的气压梯度力向东。风从东偏向东北，属于左偏，所以在南半球。',ok=>{cyclone(0,1,-1,-1,!ok,true);if(!ok)arrow(77,0,107,-30,hot,4);else label('南半球',-151,-115,mint)})
task('city','深圳台风读图',10,'假设台风中心在深圳正南方海面。按图中近地面模型，深圳主要吹什么风？',['西南风','东北风','西北风','东南风'],1,
 '先确定深圳在低压中心的哪一侧，再按北半球判断风吹向哪边。最后看风从哪里来。','深圳在低压北侧。面朝南，右手指西，风斜向西南吹，来自东北。深圳吹东北风。',ok=>{cyclone(0,0,1,1,!ok);label('深圳',30,-96,mint);label('台风中心',0,44,ice)})
function scaleMap(ok){
 for(const h of [-1,1]){
  const x=h*96
  text(h<0?'甲':'乙',x,-124,snow,18)
  for(let i=-1;i<=1;i++){
   let y=i*51-14
   line([[x-80,y],[x+31,y]],'#9dbbce',1.6);text(1008+4*i,x+57,y,mut,13)
  }
  for(const a of [x-47,x+4])line([[a,82],[a,91]],mint,2)
  line([[x-47,87],[x+4,87]],mint,2)
  text(h<0?'50 km':'100 km',x+40,87,mint,14)
  if(ok){line([[x-23,-14],[x-23,37]],hot,3);label(h<0?'50 km':'100 km',x-22,12,hot)}
 }
 text('气压单位  hPa',0,131,mut,12)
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
 else if(page===10)cyclone(now,site,sys,hemi)
 else if(question)question.paint(answered(item))
 else{
 const total=route.filter(k=>bank[k]&&answered(k)).length,score=total-mistakes().length
 dot(0,0,94,'#21394e',false,8);arc(0,0,94,-pi/2,-pi/2+2*pi*score/Math.max(1,total),mint,8);text(score+' / '+total,0,-10,snow,37);text('本轮正确',0,29,mut,16)
 }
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
resume()
