(function(){

var pairs=[

["開く","あく","開ける","あける","打開","ドアが開く。","門打開了。","ドアを開ける。","把門打開。"],

["閉まる","しまる","閉める","しめる","關閉","窓が閉まる。","窗戶關上了。","窓を閉める。","把窗戶關上。"],

["始まる","はじまる","始める","はじめる","開始","授業が始まる。","課程開始了。","授業を始める。","開始上課。"],

["終わる","おわる","終える","おえる","結束","仕事が終わる。","工作結束了。","仕事を終える。","完成工作。"],

["止まる","とまる","止める","とめる","停止","車が止まる。","車子停下來。","車を止める。","將車停下來。"],

["動く","うごく","動かす","うごかす","移動","機械が動く。","機器運轉。","機械を動かす。","操作機器使其運轉。"],

["壊れる","こわれる","壊す","こわす","損壞","機械が壊れる。","機器壞了。","機械を壊す。","弄壞機器。"],

["直る","なおる","直す","なおす","修復","時計が直る。","時鐘修好了。","時計を直す。","修理時鐘。"],

["治る","なおる","治す","なおす","痊癒","病気が治る。","疾病痊癒。","病気を治す。","治療疾病。"],

["落ちる","おちる","落とす","おとす","掉落","鍵が落ちる。","鑰匙掉落。","鍵を落とす。","弄掉鑰匙。"],

["消える","きえる","消す","けす","消失、消除","電気が消える。","燈熄滅了。","電気を消す。","把燈關掉。"],

["付く","つく","付ける","つける","附著、加上","汚れが付く。","沾上污漬。","名前を付ける。","取名字。"],

["変わる","かわる","変える","かえる","改變","予定が変わる。","行程改變了。","予定を変える。","改變行程。"],

["決まる","きまる","決める","きめる","決定","日程が決まる。","日期確定了。","日程を決める。","決定日期。"],

["増える","ふえる","増やす","ふやす","增加","人口が増える。","人口增加。","人数を増やす。","增加人數。"],

["減る","へる","減らす","へらす","減少","仕事が減る。","工作減少。","仕事を減らす。","減少工作量。"],

["集まる","あつまる","集める","あつめる","集合、收集","人が集まる。","人們聚集。","人を集める。","召集人員。"],

["続く","つづく","続ける","つづける","持續","雨が続く。","雨持續下著。","勉強を続ける。","持續學習。"],

["届く","とどく","届ける","とどける","送達","荷物が届く。","包裹送到了。","荷物を届ける。","運送包裹。"],

["入る","はいる","入れる","いれる","進入、放入","水が入る。","水進入了。","水を入れる。","將水倒入。"],

["出る","でる","出す","だす","出去、取出","煙が出る。","冒出煙霧。","荷物を出す。","取出行李。"],

["上がる","あがる","上げる","あげる","上升","温度が上がる。","溫度上升。","温度を上げる。","提高溫度。"],

["下がる","さがる","下げる","さげる","下降","価格が下がる。","價格下降。","価格を下げる。","降低價格。"],

["乗る","のる","乗せる","のせる","搭乘、載上","子供が車に乗る。","孩子搭上車。","子供を車に乗せる。","讓孩子上車。"],

["降りる","おりる","降ろす","おろす","下來、卸下","客が車から降りる。","乘客下車。","客を車から降ろす。","讓乘客下車。"],

["立つ","たつ","立てる","たてる","站立、豎立","旗が立つ。","旗幟豎立著。","旗を立てる。","豎起旗幟。"],

["倒れる","たおれる","倒す","たおす","倒下、推倒","木が倒れる。","樹倒下了。","木を倒す。","將樹弄倒。"],

["起きる","おきる","起こす","おこす","發生、引起","事故が起きる。","發生事故。","事故を起こす。","引發事故。"],

["覚める","さめる","覚ます","さます","醒來、喚醒","目が覚める。","醒來了。","目を覚ます。","醒過來。"],

["冷える","ひえる","冷やす","ひやす","變冷、冷卻","飲み物が冷える。","飲料變冷。","飲み物を冷やす。","將飲料冷卻。"],

["温まる","あたたまる","温める","あたためる","變暖、加熱","体が温まる。","身體暖和起來。","料理を温める。","加熱料理。"],

["沸く","わく","沸かす","わかす","沸騰","お湯が沸く。","水沸騰了。","お湯を沸かす。","煮開水。"],

["乾く","かわく","乾かす","かわかす","乾燥","服が乾く。","衣服乾了。","服を乾かす。","將衣服弄乾。"],

["濡れる","ぬれる","濡らす","ぬらす","弄濕","服が濡れる。","衣服濕了。","服を濡らす。","弄濕衣服。"],

["汚れる","よごれる","汚す","よごす","弄髒","部屋が汚れる。","房間變髒。","部屋を汚す。","弄髒房間。"],

["破れる","やぶれる","破る","やぶる","破裂、撕破","紙が破れる。","紙破了。","紙を破る。","撕破紙張。"],

["割れる","われる","割る","わる","破碎","皿が割れる。","盤子破了。","皿を割る。","打破盤子。"],

["折れる","おれる","折る","おる","折斷","枝が折れる。","樹枝折斷。","枝を折る。","折斷樹枝。"],

["切れる","きれる","切る","きる","斷裂、切斷","糸が切れる。","線斷了。","糸を切る。","剪斷線。"],

["外れる","はずれる","外す","はずす","脫落、取下","部品が外れる。","零件脫落。","部品を外す。","拆下零件。"],

["抜ける","ぬける","抜く","ぬく","脫出、拔出","歯が抜ける。","牙齒掉落。","歯を抜く。","拔牙。"],

["取れる","とれる","取る","とる","脫落、取下","ボタンが取れる。","鈕扣掉了。","ボタンを取る。","取下鈕扣。"],

["見つかる","みつかる","見つける","みつける","找到","鍵が見つかる。","找到鑰匙了。","鍵を見つける。","找到鑰匙。"],

["隠れる","かくれる","隠す","かくす","隱藏","太陽が雲に隠れる。","太陽被雲遮住。","顔を隠す。","遮住臉。"],

["戻る","もどる","戻す","もどす","返回、恢復","温度が元に戻る。","溫度恢復原狀。","設定を元に戻す。","恢復原本設定。"],

["残る","のこる","残す","のこす","剩下、留下","料理が残る。","料理剩下了。","料理を残す。","留下沒吃完的料理。"],

["広がる","ひろがる","広げる","ひろげる","擴展","被害が広がる。","災害範圍擴大。","範囲を広げる。","擴大範圍。"],

["縮む","ちぢむ","縮める","ちぢめる","縮短","服が縮む。","衣服縮水。","距離を縮める。","縮短距離。"],

["伸びる","のびる","伸ばす","のばす","伸長","髪が伸びる。","頭髮變長。","髪を伸ばす。","留長頭髮。"],

["曲がる","まがる","曲げる","まげる","彎曲","棒が曲がる。","棒子彎曲。","棒を曲げる。","將棒子弄彎。"],

["固まる","かたまる","固める","かためる","凝固、固定","材料が固まる。","材料凝固。","材料を固める。","使材料凝固。"],

["溶ける","とける","溶かす","とかす","融化","氷が溶ける。","冰融化。","氷を溶かす。","使冰融化。"],

["焼ける","やける","焼く","やく","烤熟","パンが焼ける。","麵包烤好了。","パンを焼く。","烤麵包。"],

["煮える","にえる","煮る","にる","煮熟","野菜が煮える。","蔬菜煮熟了。","野菜を煮る。","煮蔬菜。"],

["混ざる","まざる","混ぜる","まぜる","混合","色が混ざる。","顏色混合了。","色を混ぜる。","混合顏色。"],

["揃う","そろう","揃える","そろえる","備齊","資料が揃う。","資料齊全了。","資料を揃える。","備齊資料。"],

["整う","ととのう","整える","ととのえる","整理、準備妥當","準備が整う。","準備完成。","環境を整える。","整備環境。"],

["定まる","さだまる","定める","さだめる","確立","方針が定まる。","方針確定。","方針を定める。","制定方針。"],

["高まる","たかまる","高める","たかめる","提高","関心が高まる。","關注度提高。","関心を高める。","提高關注度。"],

["深まる","ふかまる","深める","ふかめる","加深","理解が深まる。","理解加深。","理解を深める。","加深理解。"]

];

var storageKey="jpVerbPairs";

var records={};

try{

records=JSON.parse(
localStorage.getItem(storageKey)||"{}"
)||{};

}catch(e){}

var list=[];
var position=0;
var filter="all";
var keyword="";
var quizType="mixed";
var quizCount=20;
var questions=[];
var quizIndex=0;
var score=0;
var locked=false;
var selectedAnswer=null;

function key(p){

return p[0]+":"+p[1]+":"+p[2]+":"+p[3];

}

function status(p){

return records[key(p)]||"new";

}

function save(p,s){

records[key(p)]=s;

try{

localStorage.setItem(
storageKey,
JSON.stringify(records)
);

}catch(e){

alert("無法儲存學習紀錄。");

}

}

function text(parent,value,tag){

var el=document.createElement(tag||"p");

el.textContent=value;

parent.appendChild(el);

return el;

}

function box(parent){

var el=document.createElement("div");

el.className="example";

parent.appendChild(el);

return el;

}

function shuffle(arr){

arr=arr.slice();

for(var i=arr.length-1;i>0;i--){

var j=Math.floor(Math.random()*(i+1));

var temp=arr[i];

arr[i]=arr[j];

arr[j]=temp;

}

return arr;

}

function filtered(){

return pairs.filter(function(p){

if(filter!=="all"&&status(p)!==filter){

return false;

}

return !keyword||
p.join(" ").includes(keyword);

});

}

function start(arr){

if(!arr.length){

alert("沒有符合條件的配對。");

return;

}

list=arr.slice();

position=0;

show("verbPairCard");

}

function select(parent,title,options,value,change){

text(parent,title,"small");

var el=document.createElement("select");

el.style.width="100%";

options.forEach(function(o){

var option=document.createElement("option");

option.value=o[0];

option.textContent=o[1];

el.appendChild(option);

});

el.value=String(value);

el.onchange=function(){

change(el.value);

};

parent.appendChild(el);

}

function renderHome(c){

c.innerHTML="<h2>🔄 自他動詞學習</h2>";

var known=pairs.filter(function(p){

return status(p)==="known";

}).length;

var weak=pairs.filter(function(p){

return status(p)==="weak";

}).length;

var middle=pairs.filter(function(p){

return status(p)==="middle";

}).length;

text(c,"總配對："+pairs.length+" 組");

text(c,"已熟悉："+known+" 組");

text(c,"不熟悉："+weak+" 組");

text(c,"有印象："+middle+" 組");

text(c,"尚未學習："+

(pairs.length-known-weak-middle)+" 組");

text(c,"掌握率："+

Math.round(known/pairs.length*100)+"%","h3");

var input=document.createElement("input");

input.type="search";

input.placeholder="搜尋日文、假名或中文";

input.value=keyword;

input.style.width="100%";

input.style.boxSizing="border-box";

input.style.padding="12px";

input.style.fontSize="16px";

c.appendChild(input);

var result=text(c,"");

function refresh(){

result.textContent=
"符合條件："+filtered().length+" 組";

}

input.oninput=function(){

keyword=input.value.trim();

refresh();

};

select(c,"熟悉程度",[

["all","全部配對"],
["new","尚未學習"],
["weak","不熟悉"],
["middle","有印象"],
["known","已熟悉"]

],filter,function(v){

filter=v;

refresh();

});

refresh();

button(c,"開始學習",function(){

start(filtered());

},"green");

button(c,"隨機學習",function(){

start(shuffle(filtered()));

});

button(c,"全部配對總表",function(){

show("verbPairList");

});

var quiz=box(c);

text(quiz,"📝 自他動詞測驗","h3");

select(quiz,"測驗類型",[

["mixed","綜合測驗"],
["pair","自他動詞配對"],
["particle","助詞選擇"]

],quizType,function(v){

quizType=v;

});

select(quiz,"測驗題數",[

["10","10題"],
["20","20題"],
["30","30題"]

],quizCount,function(v){

quizCount=Number(v);

});

button(quiz,"開始測驗",function(){

startQuiz();

},"green");

}

function renderPair(parent,p){

text(parent,p[4],"h2");

var auto=box(parent);

text(auto,"自動詞｜じどうし","h3");

text(auto,p[0],"h1");

text(auto,p[1]);

audioButtons(auto,p[0]);

text(auto,p[5]);

text(auto,p[6]);

audioButtons(auto,p[5]);

var trans=box(parent);

text(trans,"他動詞｜たどうし","h3");

text(trans,p[2],"h1");

text(trans,p[3]);

audioButtons(trans,p[2]);

text(trans,p[7]);

text(trans,p[8]);

audioButtons(trans,p[7]);

text(parent,

"注意：自動詞常描述事物的動作或變化；他動詞常描述對對象施加的動作。",

"small");

}

function move(step){

position+=step;

show("verbPairCard");

window.scrollTo(0,0);

}

function renderCard(c){

c.innerHTML="<h2>🔄 自他動詞配對</h2>";

button(c,"返回專區",function(){

show("verbPairs");

});

if(!list.length){

text(c,"此分類已沒有待學習配對。");

return;

}

position=(position%list.length+list.length)%list.length;

var p=list[position];

text(c,(position+1)+" / "+list.length);

renderPair(c,p);

function rate(s){

save(p,s);

if(filter!=="all"&&filter!==s){

list.splice(position,1);

}else{

position++;

}

show("verbPairCard");

window.scrollTo(0,0);

}

button(c,"不熟悉",function(){

rate("weak");

},"red");

button(c,"有印象",function(){

rate("middle");

},"yellow");

button(c,"已熟悉",function(){

rate("known");

},"green");

var nav=document.createElement("div");

nav.className="navigation";

c.appendChild(nav);

button(nav,"◀ 上一組",function(){

move(-1);

});

button(nav,"下一組 ▶",function(){

move(1);

});

}

function renderList(c){

c.innerHTML="<h2>自他動詞配對總表</h2>";

button(c,"返回專區",function(){

show("verbPairs");

});

filtered().forEach(function(p){

var card=box(c);

text(card,p[0]+" ／ "+p[2],"h3");

text(card,p[1]+" ／ "+p[3]);

text(card,p[4]);

button(card,"學習這組",function(){

start([p]);

});

});

}

function buildQuestions(){

var pool=[];

filtered().forEach(function(p){

if(quizType!=="particle"){

var wrongTrans=shuffle(

Array.from(new Set(pairs.map(function(x){

return x[2];

}))).filter(function(v){

return v!==p[2];

})

).slice(0,3);

pool.push({

prompt:p[0]+" 對應的他動詞是？",

correct:p[2],

options:shuffle([p[2]].concat(wrongTrans)),

pair:p

});

var wrongAuto=shuffle(

Array.from(new Set(pairs.map(function(x){

return x[0];

}))).filter(function(v){

return v!==p[0];

})

).slice(0,3);

pool.push({

prompt:p[2]+" 對應的自動詞是？",

correct:p[0],

options:shuffle([p[0]].concat(wrongAuto)),

pair:p

});

}

if(quizType!=="pair"){

var auto=p[5].replace("が","（　）");

var trans=p[7].replace("を","（　）");

if(auto!==p[5]){

pool.push({

prompt:auto,

correct:"が",

options:shuffle(["が","を"]),

pair:p

});

}

if(trans!==p[7]){

pool.push({

prompt:trans,

correct:"を",

options:shuffle(["が","を"]),

pair:p

});

}

}

});

return shuffle(pool).slice(0,quizCount);

}

function startQuiz(){

questions=buildQuestions();

if(!questions.length){

alert("目前沒有符合條件的題目。");

return;

}

quizIndex=0;

score=0;

locked=false;

selectedAnswer=null;

show("verbPairQuiz");

}

function renderQuiz(c){

if(quizIndex>=questions.length){

show("verbPairResult");

return;

}

var q=questions[quizIndex];

c.innerHTML="<h2>📝 自他動詞測驗</h2>";

text(c,(quizIndex+1)+" / "+questions.length);

text(c,q.prompt,"h2");

var buttons=[];

var feedback=document.createElement("div");

function showFeedback(){

buttons.forEach(function(b){

b.disabled=true;

if(b.textContent===q.correct){

b.className="green";

}else if(b.textContent===selectedAnswer){

b.className="red";

}

});

feedback.innerHTML="";

text(feedback,

selectedAnswer===q.correct?

"✅ 答對了！":"❌ 答錯了！",

"h3");

text(feedback,"正確答案："+q.correct);

renderPair(feedback,q.pair);

button(feedback,"下一題",function(){

quizIndex++;

locked=false;

selectedAnswer=null;

show("verbPairQuiz");

window.scrollTo(0,0);

},"green");

}

q.options.forEach(function(option){

var b=document.createElement("button");

b.textContent=option;

b.style.width="100%";

b.style.padding="15px";

b.style.margin="8px 0";

b.onclick=function(){

if(locked)return;

locked=true;

selectedAnswer=option;

if(option===q.correct){

score++;

}else{

save(q.pair,"weak");

}

showFeedback();

};

buttons.push(b);

c.appendChild(b);

});

c.appendChild(feedback);

if(locked){

showFeedback();

}

button(c,"結束測驗",function(){

if(confirm("確定結束測驗？")){

show("verbPairs");

}

});

}

function renderResult(c){

c.innerHTML="<h2>🎉 測驗完成</h2>";

var percent=Math.round(

score/questions.length*100

);

text(c,percent+" 分","h1");

text(c,"總題數："+questions.length);

text(c,"答對："+score);

text(c,"答錯："+(questions.length-score));

text(c,"答錯的配對已標記為不熟悉。");

button(c,"重新測驗",function(){

startQuiz();

},"green");

button(c,"複習不熟悉配對",function(){

filter="weak";

keyword="";

start(filtered());

});

button(c,"返回專區",function(){

show("verbPairs");

});

}

/* 原有單字卡整合 */

var originalRender=renderWordCard;

renderWordCard=function(parent,a){

originalRender.apply(this,arguments);

var related=pairs.filter(function(p){

return (

p[0]===a.w[0]&&p[1]===a.w[1]

)||(

p[2]===a.w[0]&&p[3]===a.w[1]

);

});

if(!related.length)return;

var detail=document.createElement("details");

var summary=document.createElement("summary");

summary.textContent="🔄 自動詞與他動詞比較";

detail.appendChild(summary);

related.forEach(function(p){

renderPair(detail,p);

});

parent.appendChild(detail);

};

/* 左右螢幕點擊翻頁 */

var touch=null;

document.addEventListener("touchstart",function(e){

touch=null;

if(page!=="verbPairCard")return;

if(e.touches.length!==1)return;

if(e.target.closest(

"button,a,input,select,textarea,label,summary"

))return;

var t=e.touches[0];

touch={

x:t.clientX,

y:t.clientY,

time:Date.now()

};

},{passive:true});

document.addEventListener("touchmove",function(e){

if(!touch)return;

if(e.touches.length!==1){

touch=null;

return;

}

var t=e.touches[0];

if(

Math.abs(t.clientX-touch.x)>12||

Math.abs(t.clientY-touch.y)>12

){

touch=null;

}

},{passive:true});

document.addEventListener("touchcancel",function(){

touch=null;

});

document.addEventListener("touchend",function(e){

if(!touch)return;

var start=touch;

touch=null;

if(page!=="verbPairCard"||!list.length)return;

if(Date.now()-start.time>350)return;

if(String(window.getSelection()).trim())return;

var end=e.changedTouches[0];

if(!end)return;

if(Math.abs(end.clientX-start.x)>12||

Math.abs(end.clientY-start.y)>12)return;

if(start.x<=window.innerWidth*0.1){

if(e.cancelable)e.preventDefault();

move(-1);

}else if(start.x>=window.innerWidth*0.9){

if(e.cancelable)e.preventDefault();

move(1);

}

},{passive:false});

/* 頁面整合 */

var originalShow=show;

show=function(p){

if([

"verbPairs",

"verbPairCard",

"verbPairList",

"verbPairQuiz",

"verbPairResult"

].includes(p)){

stopAudio();

page=p;

document.getElementById("level").style.display="none";

var c=document.getElementById("content");

c.innerHTML="";

if(p==="verbPairs")renderHome(c);

if(p==="verbPairCard")renderCard(c);

if(p==="verbPairList")renderList(c);

if(p==="verbPairQuiz")renderQuiz(c);

if(p==="verbPairResult")renderResult(c);

return;

}

originalShow.apply(this,arguments);

};

button(

document.querySelector("nav"),

"🔄 自他動詞",

function(){

show("verbPairs");

}

);

var footer=document.querySelector("footer");

if(footer){

footer.textContent="日語進階 V1.9.0";

}

})();
