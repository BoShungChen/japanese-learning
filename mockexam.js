(function(){

var settings={
level:"N5",
mode:"standard"
};

var modes={
quick:{count:20,minutes:25},
standard:{count:40,minutes:60},
advanced:{count:60,minutes:90}
};

var categories={
vocabulary:"文字語彙",
grammar:"文法",
reading:"閱讀",
listening:"聽力"
};

var storageKey="jpMockExamHistory";

var questions=[];
var answers={};
var flags={};
var position=0;
var deadline=0;
var started=0;
var timer=null;
var running=false;
var result=null;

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
var t=arr[i];
arr[i]=arr[j];
arr[j]=t;
}

return arr;
}

function unique(arr){
return Array.from(new Set(arr));
}

function plain(value){
var el=document.createElement("div");
el.innerHTML=value||"";
return el.textContent||"";
}

function history(){
try{
var h=JSON.parse(
localStorage.getItem(storageKey)||"[]"
);

return Array.isArray(h)?h:[];

}catch(e){
return [];
}
}

function saveHistory(record){

try{

var h=history();

h.unshift(record);

localStorage.setItem(
storageKey,
JSON.stringify(h.slice(0,100))
);

}catch(e){

alert("考試完成，但無法儲存紀錄。");

}

}

function options(correct,pool){

var wrong=unique(pool).filter(function(v){

return v&&v!==correct;

});

if(wrong.length<3)return null;

return shuffle(

[correct].concat(
shuffle(wrong).slice(0,3)
)

);

}

/* 文字語彙及聽力題庫 */

function vocabularyPool(){

var words=items().filter(function(a){

return a.level===settings.level;

});

var pool=[];

words.forEach(function(a){

var w=a.w;

var types=[

{
name:"漢字讀音",
prompt:w[0]+" 的正確讀音是？",
field:1,
correct:w[1]
},

{
name:"單字意思",
prompt:w[0]+" 的中文意思是？",
field:3,
correct:w[3]
},

{
name:"中文選日文",
prompt:w[3]+" 的日文是？",
field:0,
correct:w[0]
}

];

types.forEach(function(t){

if(t.name==="漢字讀音"&&w[0]===w[1]){
return;
}

var choices=options(

t.correct,

words.filter(function(b){

if(t.field===1)return b.w[0]!==w[0];

if(t.field===0)return b.w[3]!==w[3];

return b.w[0]!==w[0];

}).map(function(b){

return b.w[t.field];

})

);

if(!choices)return;

pool.push({

category:"vocabulary",

prompt:t.prompt,

correct:t.correct,

options:choices,

explanation:

w[0]+"（"+w[1]+"）："+w[3],

example:w[5],

translation:w[6],

key:a.key

});

});

});

return shuffle(pool);

}

function listeningPool(){

var words=items().filter(function(a){

return a.level===settings.level;

});

var pool=[];

words.forEach(function(a){

var w=a.w;

var choices=options(

w[3],

words.filter(function(b){

return b.w[1]!==w[1]&&
b.w[0]!==w[0];

}).map(function(b){

return b.w[3];

})

);

if(!choices)return;

pool.push({

category:"listening",

prompt:"請聆聽日文單字，選擇正確意思。",

audio:w[1],

correct:w[3],

options:choices,

explanation:

w[0]+"（"+w[1]+"）："+w[3],

example:w[5],

translation:w[6],

key:a.key

});

});

return shuffle(pool);

}

/* 文法題庫 */

function grammarPool(){

if(typeof grammarList!=="function"){
return [];
}

var list=grammarList(settings.level);

var pool=[];

list.forEach(function(g){

var choices=options(

g[1],

list.filter(function(other){

return other[0]!==g[0];

}).map(function(other){

return other[1];

})

);

if(!choices)return;

pool.push({

category:"grammar",

prompt:g[0]+" 的文法意思是？",

correct:g[1],

options:choices,

explanation:

g[0]+"｜接續："+g[2]+"｜"+g[7],

example:g[3],

translation:g[4]

});

var connectionChoices=options(

g[2],

list.filter(function(other){

return other[0]!==g[0];

}).map(function(other){

return other[2];

})

);

if(connectionChoices){

pool.push({

category:"grammar",

prompt:g[0]+" 的文法接續是？",

correct:g[2],

options:connectionChoices,

explanation:g[0]+"｜"+g[2],

example:g[3],

translation:g[4]

});

}

});

return shuffle(pool);

}

/* 閱讀題庫 */

function readingPool(){

if(typeof readingList!=="function"){
return [];
}

var pool=[];

readingList(settings.level).forEach(function(r){

if(
!r.question||
!Array.isArray(r.options)||
!Number.isInteger(r.answer)||
r.answer<0||
r.answer>=r.options.length
)return;

var article=r.sentences.map(function(s){

return plain(s[0]);

}).join("\n");

pool.push({

category:"reading",

title:r.title,

article:article,

prompt:r.question,

correct:r.options[r.answer],

options:shuffle(r.options),

explanation:r.explanation||"請參考文章內容。"

});

});

return shuffle(pool);

}

/* 組合試卷 */

function buildExam(){

var target=modes[settings.mode].count;

var pools={

vocabulary:vocabularyPool(),

grammar:grammarPool(),

reading:readingPool(),

listening:listeningPool()

};

var quota={

vocabulary:Math.floor(target*0.35),

grammar:Math.floor(target*0.30),

reading:Math.floor(target*0.15),

listening:Math.floor(target*0.20)

};

var selected={

vocabulary:[],

grammar:[],

reading:[],

listening:[]

};

Object.keys(pools).forEach(function(k){

selected[k]=pools[k].splice(0,quota[k]);

});

var total=Object.values(selected).reduce(

function(sum,list){

return sum+list.length;

},0);

while(total<target){

var available=Object.keys(pools).filter(

function(k){

return pools[k].length>0;

});

if(!available.length)break;

available.sort(function(a,b){

return pools[b].length-pools[a].length;

});

var category=available[0];

selected[category].push(

pools[category].shift()

);

total++;

}

var final=[];

Object.keys(selected).forEach(function(k){

final=final.concat(selected[k]);

});

return final;

}

/* 計時功能 */

function remaining(){

return Math.max(

0,

Math.ceil((deadline-Date.now())/1000)

);

}

function clock(){

var seconds=remaining();

var h=Math.floor(seconds/3600);

var m=Math.floor(seconds%3600/60);

var s=seconds%60;

return [

h,m,s

].map(function(n){

return String(n).padStart(2,"0");

}).join(":");

}

function stopTimer(){

if(timer){

clearInterval(timer);

timer=null;

}

}

function startTimer(){

stopTimer();

timer=setInterval(function(){

if(!running){

stopTimer();

return;

}

var el=document.getElementById("mockClock");

if(el){

el.textContent="⏱ 剩餘時間："+clock();

if(remaining()<=300){

el.style.color="#b32626";

}

}

if(remaining()<=0){

finishExam(true);

}

},500);

}

document.addEventListener(

"visibilitychange",

function(){

if(running&&!document.hidden&&remaining()<=0){

finishExam(true);

}

}

);

/* 開始考試 */

function startExam(){

if(running){

show("mockExam");

return;

}

questions=buildExam();

if(!questions.length){

alert("目前沒有足夠的教材。");

return;

}

var target=modes[settings.mode].count;

var message=

settings.level+" 模擬練習\n\n"+

"題數："+questions.length+" 題\n"+

"時間："+modes[settings.mode].minutes+" 分鐘\n";

if(questions.length<target){

message+="\n目前題庫不足，將使用現有題目。";

}

if(!confirm(message+"\n確定開始？"))return;

answers={};

flags={};

position=0;

started=Date.now();

deadline=started+

modes[settings.mode].minutes*60000;

running=true;

result=null;

startTimer();

show("mockExam");

}

/* 考試設定 */

function select(parent,title,values,value,change){

text(parent,title,"small");

var el=document.createElement("select");

el.style.width="100%";

values.forEach(function(v){

var option=document.createElement("option");

option.value=v[0];

option.textContent=v[1];

el.appendChild(option);

});

el.value=value;

el.onchange=function(){

change(el.value);

};

parent.appendChild(el);

}

function renderHome(c){

c.innerHTML="<h2>📝 JLPT 模擬考試</h2>";

if(running){

text(c,"目前有尚未完成的考試。");

button(c,"繼續考試",function(){

show("mockExam");

},"green");

return;

}

select(c,"JLPT 等級",[

["N5","N5 入門"],
["N4","N4 基礎"],
["N3","N3 中級"],
["N2","N2 中高級"],
["N1","N1 高級"]

],settings.level,function(v){

settings.level=v;

});

select(c,"考試模式",[

["quick","快速練習｜20題｜25分鐘"],

["standard","標準練習｜40題｜60分鐘"],

["advanced","加強練習｜60題｜90分鐘"]

],settings.mode,function(v){

settings.mode=v;

});

var card=box(c);

text(card,"考試內容","h3");

text(card,"文字語彙：約35%");

text(card,"文法：約30%");

text(card,"閱讀：約15%");

text(card,"聽力：約20%");

text(card,"實際比例依現有題庫調整。","small");

button(c,"開始模擬考試",startExam,"green");

button(c,"歷史成績",function(){

show("mockHistory");

});

text(c,

"本測驗為自製練習題，並非JLPT官方試卷或正式計分方式。",

"small");

}

/* 考試介面 */

function renderExam(c){

if(!running){

show("mockHome");

return;

}

var q=questions[position];

c.innerHTML="<h2>"+settings.level+" 模擬考試</h2>";

var clockEl=text(c,"⏱ 剩餘時間："+clock(),"h3");

clockEl.id="mockClock";

text(c,

"第 "+(position+1)+

" / "+questions.length+" 題"

);

text(c,categories[q.category],"strong");

text(c,

"已作答："+Object.keys(answers).length+

" / "+questions.length

);

if(q.article){

var article=box(c);

text(article,q.title||"閱讀文章","h3");

var p=text(article,q.article);

p.style.whiteSpace="pre-wrap";

p.style.lineHeight="2";

}

text(c,q.prompt,"h2");

if(q.audio){

audioButtons(c,q.audio);

}

q.options.forEach(function(option){

var b=document.createElement("button");

b.textContent=option;

b.style.display="block";

b.style.width="100%";

b.style.padding="16px";

b.style.margin="10px 0";

if(answers[position]===option){

b.className="active";

b.style.background="#21463b";

b.style.color="#ffffff";

}

b.onclick=function(){

answers[position]=option;

show("mockExam");

};

c.appendChild(b);

});

button(c,

flags[position]?

"★ 取消標記":"☆ 標記此題",

function(){

if(flags[position]){

delete flags[position];

}else{

flags[position]=true;

}

show("mockExam");

},"yellow");

button(c,"清除答案",function(){

delete answers[position];

show("mockExam");

});

var nav=document.createElement("div");

nav.className="navigation";

c.appendChild(nav);

if(position>0){

button(nav,"◀ 上一題",function(){

position--;

show("mockExam");

window.scrollTo(0,0);

});

}

if(position<questions.length-1){

button(nav,"下一題 ▶",function(){

position++;

show("mockExam");

window.scrollTo(0,0);

});

}

button(c,"題號總覽",function(){

show("mockOverview");

});

button(c,"完成交卷",function(){

finishExam(false);

},"green");

}

/* 題號總覽 */

function renderOverview(c){

c.innerHTML="<h2>📋 題號總覽</h2>";

text(c,"綠色：已作答");

text(c,"黃色：已標記");

text(c,"灰色：尚未作答");

var grid=document.createElement("div");

grid.style.display="grid";

grid.style.gridTemplateColumns=

"repeat(5,minmax(0,1fr))";

grid.style.gap="6px";

questions.forEach(function(q,i){

var b=document.createElement("button");

b.textContent=(i+1)+(flags[i]?"★":"");

b.style.margin="0";

b.style.padding="10px 2px";

b.style.background=

flags[i]?"#f4d575":

Object.prototype.hasOwnProperty.call(answers,i)?

"#bde8c8":"#dddddd";

b.style.color="#222222";

b.onclick=function(){

position=i;

show("mockExam");

};

grid.appendChild(b);

});

c.appendChild(grid);

text(c,

"未作答："+

(questions.length-Object.keys(answers).length)+

" 題"

);

button(c,"返回考試",function(){

show("mockExam");

});

button(c,"完成交卷",function(){

finishExam(false);

},"green");

}

/* 評分 */

function finishExam(auto){

if(!running)return;

var unanswered=

questions.length-Object.keys(answers).length;

if(!auto&&!confirm(

"尚有 "+unanswered+

" 題未作答，確定交卷？"

))return;

running=false;

stopTimer();

stopAudio();

var correct=0;

var stats={};

Object.keys(categories).forEach(function(k){

stats[k]={total:0,correct:0};

});

var details=questions.map(function(q,i){

var selected=answers[i]||"未作答";

var ok=selected===q.correct;

stats[q.category].total++;

if(ok){

correct++;

stats[q.category].correct++;

}

return {

category:q.category,

prompt:q.prompt,

selected:selected,

correct:q.correct,

isCorrect:ok,

explanation:q.explanation,

article:q.article||"",

example:q.example||"",

translation:q.translation||"",

audio:q.audio||""

};

});

result={

date:Date.now(),

level:settings.level,

mode:settings.mode,

total:questions.length,

correct:correct,

accuracy:Math.round(

correct/questions.length*100

),

seconds:Math.round(

(Date.now()-started)/1000

),

stats:stats,

details:details,

autoSubmit:auto

};

saveHistory(result);

show("mockResult");

}

/* 成績分析 */

function renderResult(c){

if(!result){

show("mockHome");

return;

}

c.innerHTML="<h2>🎉 模擬考試結果</h2>";

text(c,result.level+" 模擬練習","h3");

text(c,result.accuracy+" 分","h1");

text(c,"總題數："+result.total);

text(c,"答對："+result.correct);

text(c,"答錯或未作答："+

(result.total-result.correct));

text(c,"用時："+

Math.floor(result.seconds/60)+" 分 "+

(result.seconds%60)+" 秒");

if(result.autoSubmit){

text(c,"考試時間到，系統已自動交卷。");

}

text(c,"📊 各項能力分析","h2");

Object.keys(result.stats).forEach(function(k){

var s=result.stats[k];

var percent=s.total?

Math.round(s.correct/s.total*100):0;

var card=box(c);

text(card,categories[k],"h3");

text(card,s.correct+" / "+s.total+" 題");

var track=document.createElement("div");

track.style.height="14px";

track.style.background="#dddddd";

track.style.borderRadius="8px";

var bar=document.createElement("div");

bar.style.height="14px";

bar.style.width=percent+"%";

bar.style.background="#438866";

bar.style.borderRadius="8px";

track.appendChild(bar);

card.appendChild(track);

text(card,s.total?

"正確率："+percent+"%":

"本次未出題");

});

text(c,"📘 錯題及未作答解析","h2");

var wrong=result.details.filter(function(a){

return !a.isCorrect;

});

if(!wrong.length){

text(c,"本次全部答對！");

}

wrong.forEach(function(a){

var card=box(c);

text(card,categories[a.category],"small");

if(a.article){

text(card,a.article);

}

text(card,a.prompt,"h3");

text(card,"你的答案："+a.selected);

text(card,"正確答案："+a.correct);

text(card,a.explanation);

if(a.audio){

audioButtons(card,a.audio);

}

if(a.example){

text(card,a.example);

text(card,a.translation);

audioButtons(card,a.example);

}

});

text(c,

"此成績為原始答題正確率，不能直接換算為JLPT正式成績或判定合格。",

"small");

button(c,"重新考試",function(){

startExam();

},"green");

button(c,"歷史成績",function(){

show("mockHistory");

});

button(c,"返回模擬考試",function(){

show("mockHome");

});

}

/* 歷史紀錄 */

function renderHistory(c){

c.innerHTML="<h2>📊 模擬考試歷史</h2>";

var h=history();

if(!h.length){

text(c,"目前尚無考試紀錄。");

}

h.forEach(function(r){

var card=box(c);

text(card,r.level+"｜"+r.accuracy+" 分","h3");

text(card,new Date(r.date).toLocaleString("zh-TW"));

text(card,"答對："+r.correct+"/"+r.total);

button(card,"查看完整解析",function(){

result=r;

show("mockResult");

});

});

button(c,"返回模擬考試",function(){

show("mockHome");

});

}

/* 整合原本App */

var originalShow=show;

show=function(p){

if([

"mockHome",

"mockExam",

"mockOverview",

"mockResult",

"mockHistory"

].includes(p)){

stopAudio();

page=p;

document.getElementById("level").style.display="none";

var c=document.getElementById("content");

c.innerHTML="";

if(p==="mockHome")renderHome(c);

if(p==="mockExam")renderExam(c);

if(p==="mockOverview")renderOverview(c);

if(p==="mockResult")renderResult(c);

if(p==="mockHistory")renderHistory(c);

return;

}

if(running){

if(!confirm(

"考試尚未結束，離開頁面後計時仍會繼續，確定離開？"

))return;

}

originalShow.apply(this,arguments);

};

button(

document.querySelector("nav"),

"📝 JLPT 模擬考",

function(){

show("mockHome");

}

);

var footer=document.querySelector("footer");

if(footer){

footer.textContent="日語進階 V2.0.0";

}

})();
