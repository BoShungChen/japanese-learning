/* V2.7.9 Grammar Mistakes and Weakness Analysis */

(function(){

"use strict";

var VERSION="2.7.9";
var STORAGE="jpGrammarMistakes";
var HISTORY="jpGrammarQuizHistory";
var SRS="jpGrammarSRS";

var LEVELS=["N5","N4","N3","N2","N1"];

var TYPES={
fill:"文法填空",
connection:"文法接續",
meaning:"中文意思",
compare:"相似文法辨識",
judge:"句子正誤判斷"
};

var selectedLevel="all";
var selectedType="all";
var selectedStatus="weak";
var displayLimit=30;

var queue=[];
var position=0;
var selected=null;
var correctCount=0;
var answeredCount=0;
var active=false;

// ====================
// 資料儲存
// ====================

function load(key,fallback){

try{

var value=JSON.parse(
localStorage.getItem(key)||"null"
);

return value===null?fallback:value;

}catch(error){

return fallback;

}

}

function save(key,value){

try{

localStorage.setItem(
key,JSON.stringify(value)
);

return true;

}catch(error){

return false;

}

}

function getState(){

var data=load(STORAGE,{});

if(!data||
typeof data!=="object"||
Array.isArray(data)){

data={};

}

if(!data.records||
typeof data.records!=="object"||
Array.isArray(data.records)){

data.records={};

}

if(!data.processed||
typeof data.processed!=="object"||
Array.isArray(data.processed)){

data.processed={};

}

return data;

}

function normalize(value){

return String(value||"")
.normalize("NFKC")
.replace(/\s+/g,"")
.replace(/[～〜~]/g,"～")
.trim();

}

function questionKey(a){

return JSON.stringify([

a.level||"",
a.type||"",
a.id||"",
a.prompt||"",
a.correct||""

]);

}

function validAnswer(a){

return a&&
typeof a.prompt==="string"&&
typeof a.correct==="string"&&
typeof a.selected==="string"&&
typeof a.isCorrect==="boolean";

}

// ====================
// 錯題紀錄
// ====================

function recordAnswer(state,a,date){

if(!validAnswer(a))return;

var id=questionKey(a);

var r=state.records[id];

if(!r&&a.isCorrect)return;

if(!r){

r={

id:id,
key:a.key||null,
level:a.level||"",
type:a.type||"",
pattern:a.pattern||"",
prompt:a.prompt,
correct:a.correct,
options:Array.isArray(a.options)?
a.options.slice():[],
explanation:a.explanation||"",
example:a.example||"",
translation:a.translation||"",

wrong:0,
right:0,
streak:0,
attempts:0,
mastered:false,
firstWrong:date,
lastWrong:0,
last:0,
lastSelected:""

};

}

r.attempts++;
r.last=date;
r.lastSelected=a.selected;

if(a.isCorrect){

r.right++;
r.streak++;

if(r.streak>=3){

r.mastered=true;

}

}else{

r.wrong++;
r.streak=0;
r.mastered=false;
r.lastWrong=date;

}

if(Array.isArray(a.options)&&
a.options.length>1){

r.options=a.options.slice();

}

state.records[id]=r;

}

// ====================
// 匯入歷史測驗
// ====================

function historyKey(item){

return JSON.stringify([

item.date,
item.level,
item.type,
item.total,
item.correct,
item.seconds,

Array.isArray(item.answers)?
item.answers.map(function(a){

return [

a.id,
a.prompt,
a.selected,
a.correct

];

}):[]

]);

}

function syncHistory(){

var state=getState();

var history=load(HISTORY,[]);

if(!Array.isArray(history)){

return state;

}

var changed=false;

history.slice()
.filter(function(item){

return item&&
Array.isArray(item.answers);

})
.sort(function(a,b){

return Number(a.date)-Number(b.date);

})
.forEach(function(item){

var id=historyKey(item);

if(state.processed[id])return;

item.answers.forEach(function(a){

recordAnswer(

state,
a,
Number(item.date)||Date.now()

);

});

state.processed[id]=true;
changed=true;

});

if(changed&&!save(STORAGE,state)){

console.warn("文法錯題紀錄儲存失敗");

}

return state;

}

function getRecords(){

var state=syncHistory();

return Object.keys(state.records)
.map(function(key){

return state.records[key];

})
.filter(function(r){

return r&&
typeof r.prompt==="string";

});

}

// ====================
// SRS整合
// ====================

function markSRSWeak(record){

if(!record.key)return true;

var records=load(SRS,{});

if(!records||
typeof records!=="object"||
Array.isArray(records)){

return false;

}

var old=records[record.key]||{};

var due=new Date();

due.setDate(due.getDate()+1);
due.setHours(0,0,0,0);

records[record.key]={

status:"weak",
streak:0,
reviews:(Number(old.reviews)||0)+1,
last:Date.now(),
due:due.getTime(),
interval:1

};

return save(SRS,records);

}

// ====================
// 統計及排序
// ====================

function sortRecords(list){

return list.sort(function(a,b){

if(a.mastered!==b.mastered){

return a.mastered?1:-1;

}

if(a.wrong!==b.wrong){

return b.wrong-a.wrong;

}

return b.lastWrong-a.lastWrong;

});

}

function filtered(){

return sortRecords(

getRecords().filter(function(r){

if(selectedLevel!=="all"&&
r.level!==selectedLevel){

return false;

}

if(selectedType!=="all"&&
r.type!==selectedType){

return false;

}

if(selectedStatus==="weak"&&
r.mastered){

return false;

}

if(selectedStatus==="mastered"&&
!r.mastered){

return false;

}

return true;

})

);

}

function statistics(list){

var s={

total:list.length,
weak:0,
mastered:0,
wrong:0,
right:0,
attempts:0

};

list.forEach(function(r){

if(r.mastered){

s.mastered++;

}else{

s.weak++;

}

s.wrong+=Number(r.wrong)||0;
s.right+=Number(r.right)||0;
s.attempts+=Number(r.attempts)||0;

});

return s;

}

function shuffle(list){

for(var i=list.length-1;i>0;i--){

var j=Math.floor(Math.random()*(i+1));

var temp=list[i];
list[i]=list[j];
list[j]=temp;

}

return list;

}

// ====================
// UI工具
// ====================

function el(tag,parent,text){

var node=document.createElement(tag);

if(text!==undefined){

node.textContent=text;

}

if(parent){

parent.appendChild(node);

}

return node;

}

function btn(parent,text,action){

var b=el("button",parent,text);

b.type="button";
b.onclick=action;

return b;

}

function panel(parent){

var box=el("div",parent);

box.style.padding="12px";
box.style.margin="12px 0";
box.style.border="1px solid #d8dfd8";
box.style.borderRadius="12px";
box.style.background="#fff";

return box;

}

function select(parent,options,value,callback){

var s=el("select",parent);

options.forEach(function(item){

var o=el("option",s,item[1]);

o.value=item[0];

});

s.value=value;

s.onchange=function(){

callback(s.value);

};

return s;

}

function progressBar(parent,percent){

var bar=el("div",parent);

bar.style.height="12px";
bar.style.background="#e1e6e1";
bar.style.borderRadius="8px";
bar.style.overflow="hidden";

var fill=el("div",bar);

fill.style.height="100%";

fill.style.width=

Math.min(100,Math.max(0,percent))+"%";

fill.style.background="#367354";

}

function formatDate(time){

if(!time)return "尚無紀錄";

return new Date(time)
.toLocaleString("zh-TW");

}

function statusText(r){

if(r.mastered){

return "🟢 已掌握";

}

if(r.streak===2){

return "🟡 即將掌握";

}

if(r.streak===1){

return "🟡 加強學習中";

}

return "🔴 未掌握";

}

// ====================
// 錯題本首頁
// ====================

function renderHome(c){

var list=getRecords();

var s=statistics(list);

el("h2",c,"📕 文法錯題本");

el("p",c,
"整理反覆答錯的文法，針對弱點重新練習。");

var summary=panel(c);

el("h3",summary,"錯題學習總覽");

el("p",summary,"累計錯題："+s.total+"題");

el("p",summary,"🔴 未掌握："+s.weak+"題");

el("p",summary,"🟢 已掌握："+s.mastered+"題");

el("p",summary,"累計答錯："+s.wrong+"次");

el("p",summary,"累計答對："+s.right+"次");

var percent=s.total?

Math.round(s.mastered/s.total*100):0;

el("p",summary,"錯題掌握率："+percent+"%");

progressBar(summary,percent);

btn(summary,"開始弱點複習",function(){

selectedLevel="all";
selectedType="all";
selectedStatus="weak";

startReview(20,false);

});

var filters=panel(c);

el("h3",filters,"錯題篩選");

select(filters,

[["all","全部等級"]].concat(

LEVELS.map(function(level){

return [level,level];

})

),selectedLevel,function(value){

selectedLevel=value;
displayLimit=30;

show("grammarMistakes");

});

select(filters,

[["all","全部題型"]].concat(

Object.keys(TYPES).map(function(type){

return [type,TYPES[type]];

})

),selectedType,function(value){

selectedType=value;
displayLimit=30;

show("grammarMistakes");

});

select(filters,[

["weak","未掌握"],
["mastered","已掌握"],
["all","全部錯題"]

],selectedStatus,function(value){

selectedStatus=value;
displayLimit=30;

show("grammarMistakes");

});

el("p",filters,

"符合條件："+filtered().length+"題"

);

btn(filters,"查看錯題列表",function(){

show("grammarMistakeList");

});

btn(filters,"重新測驗10題",function(){

startReview(10,false);

});

btn(filters,"重新測驗20題",function(){

startReview(20,false);

});

btn(filters,"重新測驗30題",function(){

startReview(30,false);

});

btn(filters,"🔀 隨機測驗20題",function(){

startReview(20,true);

});

btn(c,"📊 弱點分析",function(){

show("grammarWeakness");

});

btn(c,"🏆 弱點文法排行",function(){

show("grammarWeaknessRank");

});

if(!s.total){

el("p",c,

"目前沒有錯題紀錄，請先完成文法專項測驗。"

);

}

}

// ====================
// 錯題列表
// ====================

function renderList(c){

var list=filtered();

el("h2",c,"文法錯題列表");

el("p",c,"共"+list.length+"題");

list.slice(0,displayLimit)
.forEach(function(r){

var box=panel(c);

el("strong",box,

r.level+"｜"+r.pattern

);

el("p",box,statusText(r));

el("p",box,r.prompt);

el("p",box,"上次答案："+r.lastSelected);

el("p",box,"正確答案："+r.correct);

el("p",box,"答錯："+r.wrong+"次");

el("p",box,"連續答對："+r.streak+"/3");

el("small",box,

"最近答錯："+formatDate(r.lastWrong)

);

btn(box,"查看完整解析",function(){

renderDetail(c,r);

});

btn(box,"重新練習",function(){

begin([r]);

});

});

if(list.length>displayLimit){

btn(c,"載入更多30題",function(){

displayLimit+=30;

show("grammarMistakeList");

});

}

btn(c,"返回錯題本",function(){

show("grammarMistakes");

});

}

// ====================
// 完整解析
// ====================

function renderDetail(c,r){

c.innerHTML="";

el("h2",c,"文法錯題解析");

el("h3",c,r.level+"｜"+r.pattern);

el("p",c,statusText(r));

var box=panel(c);

el("p",box,r.prompt);

el("p",box,"正確答案："+r.correct);

el("p",box,"解析："+r.explanation);

if(r.example){

el("p",box,r.example);

el("p",box,r.translation);

btn(box,"🔊 正常朗讀",function(){

if(typeof speak==="function"){

speak(r.example,1);

}

});

btn(box,"🐢 慢速朗讀",function(){

if(typeof speak==="function"){

speak(r.example,0.65);

}

});

btn(box,"停止朗讀",function(){

if(typeof stopAudio==="function"){

stopAudio();

}

});

}

var stats=panel(c);

el("h3",stats,"學習紀錄");

el("p",stats,"累計答錯："+r.wrong);

el("p",stats,"累計答對："+r.right);

el("p",stats,"連續答對："+r.streak);

el("p",stats,"首次答錯："+formatDate(r.firstWrong));

el("p",stats,"最近答題："+formatDate(r.last));

btn(c,"重新練習",function(){

begin([r]);

});

btn(c,"返回錯題列表",function(){

show("grammarMistakeList");

});

}

// ====================
// 重新測驗
// ====================

function startReview(count,random){

var list=filtered().slice();

if(random){

shuffle(list);

}

begin(list.slice(0,count));

}

function begin(list){

if(!list.length){

alert("目前沒有符合條件的錯題");

return;

}

queue=list.map(function(r){

var options=Array.isArray(r.options)?

r.options.slice():[];

options=Array.from(

new Set(options.concat([r.correct]))

);

return {

record:r,
options:shuffle(options)

};

});

position=0;
selected=null;
correctCount=0;
answeredCount=0;
active=true;

show("grammarMistakePlay");

}

function renderPlay(c){

var item=queue[position];

if(!item)return;

var r=item.record;

el("h2",c,"文法錯題重新測驗");

el("p",c,

r.level+"｜"+

(position+1)+"/"+queue.length

);

progressBar(

c,

(position+1)/queue.length*100

);

var box=panel(c);

el("h3",box,r.prompt);

if(item.options.length>=2){

item.options.forEach(function(option,index){

var b=btn(box,

String.fromCharCode(65+index)+
"．"+option,

function(){

submit(option);

});

b.style.display="block";
b.style.width="100%";
b.style.textAlign="left";
b.style.margin="8px 0";
b.style.whiteSpace="normal";

if(selected!==null){

b.disabled=true;

if(option===r.correct){

b.style.background="#c7ebce";
b.style.color="#164d25";

}else if(option===selected){

b.style.background="#ffd0d0";
b.style.color="#8b2020";

}

}

});

}else if(selected===null){

var input=el("textarea",box);

input.placeholder="請輸入答案";

input.style.width="100%";
input.style.boxSizing="border-box";

btn(box,"確認答案",function(){

if(input.value.trim()){

submit(input.value.trim());

}

});

}

if(selected!==null){

var feedback=panel(c);

var isCorrect=

normalize(selected)===normalize(r.correct);

el("h3",feedback,

isCorrect?"✓ 答對了":"✗ 答錯了"

);

el("p",feedback,"你的答案："+selected);

el("p",feedback,"正確答案："+r.correct);

el("p",feedback,"解析："+r.explanation);

el("p",feedback,

"連續答對："+r.streak+"/3"

);

if(r.mastered){

el("p",feedback,

"🎉 此題已達成掌握條件"

);

}

if(r.example){

el("p",feedback,r.example);

el("p",feedback,r.translation);

}

btn(c,

position===queue.length-1?

"查看成績":"下一題 ▶",

function(){

if(position===queue.length-1){

finishReview();

}else{

position++;
selected=null;

show("grammarMistakePlay");

}

});

}

btn(c,"結束複習",function(){

if(confirm("確定結束本次複習？")){

finishReview();

}

});

}

// ====================
// 更新答題紀錄
// ====================

function submit(value){

if(selected!==null)return;

var item=queue[position];

var r=item.record;

var state=syncHistory();

var current=state.records[r.id];

if(!current){

alert("找不到原始錯題紀錄");

return;

}

var isCorrect=

normalize(value)===normalize(r.correct);

current.attempts++;
current.last=Date.now();
current.lastSelected=value;

if(isCorrect){

current.right++;
current.streak++;

if(current.streak>=3){

current.mastered=true;

}

}else{

current.wrong++;
current.streak=0;
current.mastered=false;
current.lastWrong=Date.now();

}

if(!save(STORAGE,state)){

alert("儲存失敗，請重試");

return;

}

if(!isCorrect&&!markSRSWeak(current)){

alert("錯題已儲存，但SRS更新失敗");

}

item.record=current;

selected=value;

answeredCount++;

if(isCorrect){

correctCount++;

}

show("grammarMistakePlay");

}

// ====================
// 複習結果
// ====================

function finishReview(){

active=false;

show("grammarMistakeResult");

}

function renderResult(c){

el("h2",c,"📊 錯題複習結果");

var box=panel(c);

var accuracy=answeredCount?

Math.round(correctCount/answeredCount*100):

0;

el("h1",box,accuracy+"%");

el("p",box,

"答對："+correctCount+"/"+answeredCount

);

el("p",box,

"未作答："+(queue.length-answeredCount)

);

var s=statistics(getRecords());

el("p",box,"目前未掌握："+s.weak+"題");

el("p",box,"目前已掌握："+s.mastered+"題");

btn(c,"繼續弱點複習",function(){

selectedStatus="weak";

startReview(20,false);

});

btn(c,"返回錯題本",function(){

show("grammarMistakes");

});

}

// ====================
// 完整測驗弱點統計
// ====================

function examStats(field,value){

var history=load(HISTORY,[]);

var s={total:0,correct:0};

if(!Array.isArray(history))return s;

history.forEach(function(item){

if(!item||
!Array.isArray(item.answers))return;

item.answers.forEach(function(a){

if(!validAnswer(a))return;

if(a[field]!==value)return;

s.total++;

if(a.isCorrect){

s.correct++;

}

});

});

return s;

}

function renderWeakness(c){

var list=getRecords();

el("h2",c,"📊 文法弱點分析");

el("h3",c,"各等級表現");

LEVELS.forEach(function(level){

var s=statistics(

list.filter(function(r){

return r.level===level;

})

);

var exam=examStats("level",level);

var box=panel(c);

el("h3",box,level);

el("p",box,"累計錯題："+s.total);

el("p",box,"未掌握："+s.weak);

el("p",box,"已掌握："+s.mastered);

el("p",box,"累計答錯："+s.wrong+"次");

if(exam.total){

var percent=Math.round(

exam.correct/exam.total*100

);

el("p",box,

"原始測驗正確率："+percent+"%"

);

progressBar(box,percent);

}else{

el("p",box,"尚無測驗資料");

}

btn(box,"複習 "+level+" 弱點",function(){

selectedLevel=level;
selectedType="all";
selectedStatus="weak";

startReview(20,false);

});

});

el("h3",c,"各題型表現");

Object.keys(TYPES)
.forEach(function(type){

var s=statistics(

list.filter(function(r){

return r.type===type;

})

);

var exam=examStats("type",type);

var box=panel(c);

el("h3",box,TYPES[type]);

el("p",box,"累計錯題："+s.total);

el("p",box,"未掌握："+s.weak);

el("p",box,"答錯次數："+s.wrong);

if(exam.total){

var percent=Math.round(

exam.correct/exam.total*100

);

el("p",box,

"原始測驗正確率："+percent+"%"

);

progressBar(box,percent);

}else{

el("p",box,"尚無測驗資料");

}

btn(box,"加強此題型",function(){

selectedLevel="all";
selectedType=type;
selectedStatus="weak";

startReview(20,false);

});

});

el("small",c,

"原始測驗正確率依目前保留的文法測驗歷史計算，不包含錯題重新測驗。"

);

btn(c,"返回錯題本",function(){

show("grammarMistakes");

});

}

// ====================
// 弱點文法排行
// ====================

function renderRank(c){

var groups=new Map();

getRecords().forEach(function(r){

if(r.mastered)return;

var key=r.level+":"+normalize(r.pattern);

if(!groups.has(key)){

groups.set(key,{

level:r.level,
pattern:r.pattern,
wrong:0,
questions:0,
records:[]

});

}

var g=groups.get(key);

g.wrong+=r.wrong;
g.questions++;
g.records.push(r);

});

var list=Array.from(groups.values())

.sort(function(a,b){

return b.wrong-a.wrong;

});

el("h2",c,"🏆 弱點文法排行");

el("p",c,

"依尚未掌握文法的累計答錯次數排序。"

);

if(!list.length){

el("p",c,"目前沒有未掌握的文法");

}

list.slice(0,30)
.forEach(function(g,index){

var box=panel(c);

el("h3",box,

"#"+(index+1)+"｜"+g.pattern

);

el("p",box,"等級："+g.level);

el("p",box,"累計答錯："+g.wrong+"次");

el("p",box,"未掌握題目："+g.questions+"題");

btn(box,"專項加強",function(){

begin(sortRecords(g.records.slice()));

});

});

btn(c,"返回錯題本",function(){

show("grammarMistakes");

});

}

// ====================
// 首頁弱點提醒
// ====================

function addHomeSummary(){

var c=document.getElementById("content");

if(!c||

document.getElementById(
"grammarMistakeSummary"
))return;

var s=statistics(getRecords());

var box=panel(c);

box.id="grammarMistakeSummary";

el("h3",box,"📕 文法弱點提醒");

el("p",box,"未掌握錯題："+s.weak+"題");

el("p",box,"已掌握錯題："+s.mastered+"題");

btn(box,"查看文法錯題",function(){

show("grammarMistakes");

});

}

// ====================
// App整合
// ====================

if(typeof show==="function"){

var originalShow=show;

show=function(p){

if(active&&p!=="grammarMistakePlay"){

if(!confirm(

"離開本次複習？已作答紀錄仍會保留。"

)){

return;

}

active=false;

}

var pages=[

"grammarMistakes",
"grammarMistakeList",
"grammarMistakePlay",
"grammarMistakeResult",
"grammarWeakness",
"grammarWeaknessRank"

];

if(pages.indexOf(p)===-1){

var result=originalShow.apply(
this,arguments
);

if(p==="home"&&
(typeof page==="undefined"||
page==="home")){

addHomeSummary();

}

return result;

}

if(typeof stopAudio==="function"){

stopAudio();

}

if(typeof page!=="undefined"){

page=p;

}

var c=document.getElementById("content");

if(!c)return;

c.innerHTML="";

if(p==="grammarMistakes"){

renderHome(c);

}else if(p==="grammarMistakeList"){

renderList(c);

}else if(p==="grammarMistakePlay"){

renderPlay(c);

}else if(p==="grammarMistakeResult"){

renderResult(c);

}else if(p==="grammarWeakness"){

renderWeakness(c);

}else if(p==="grammarWeaknessRank"){

renderRank(c);

}

};

}

var nav=document.querySelector("nav");

if(nav&&
!document.getElementById("grammarMistakeNav")){

var b=btn(nav,"📕 文法錯題",function(){

show("grammarMistakes");

});

b.id="grammarMistakeNav";

}

if(typeof page!=="undefined"&&page==="home"){

addHomeSummary();

}

var footer=document.querySelector("footer");

if(footer){

footer.textContent="日語進階 V"+VERSION;

}

console.log(

"V"+VERSION+" 文法錯題及弱點分析已載入"

);

})();
