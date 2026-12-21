/* V2.7.7 Grammar SRS */

(function(){

"use strict";

var VERSION="2.7.7";

var STORAGE="jpGrammarSRS";

var LEVELS=["N5","N4","N3","N2","N1"];

var INTERVALS=[1,3,7,14,30];

var records={};

var selectedLevel="all";

var selectedMode="due";

var queue=[];

var position=0;

var revealed=false;

var rated=false;

var labels={

new:"尚未學習",
weak:"不熟悉",
middle:"有印象",
known:"已熟悉"

};

// ====================
// 載入學習紀錄
// ====================

function loadRecords(){

try{

var data=JSON.parse(
localStorage.getItem(STORAGE)||"{}"
);

if(data&&
typeof data==="object"&&
!Array.isArray(data)){

records=data;

}else{

records={};

}

}catch(error){

records={};

}

}

loadRecords();

function saveRecords(){

try{

localStorage.setItem(
STORAGE,
JSON.stringify(records)
);

return true;

}catch(error){

alert("無法儲存文法學習紀錄");

return false;

}

}

// ====================
// 文法資料庫
// ====================

function normalize(text){

return String(text||"")
.normalize("NFKC")
.replace(/\s+/g,"")
.replace(/[～〜~]/g,"～")
.trim();

}

function validRow(row){

return Array.isArray(row)&&
row.length===8&&
row.every(function(value){

return typeof value==="string"&&
value.trim().length>0;

});

}

function getGrammar(){

loadRecords();

var result=[];

var seen=new Set();

LEVELS.forEach(function(level){

var rows=[];

if(typeof grammarList==="function"){

try{

rows=grammarList(level);

}catch(error){

console.warn(error);

}

}else{

if(typeof grammar!=="undefined"&&
Array.isArray(grammar[level])){

rows=rows.concat(grammar[level]);

}

if(typeof extraGrammar!=="undefined"&&
Array.isArray(extraGrammar[level])){

rows=rows.concat(extraGrammar[level]);

}

}

if(!Array.isArray(rows)){

return;

}

rows.forEach(function(row){

if(!validRow(row)){

return;

}

var key=level+":"+normalize(row[0]);

if(seen.has(key)){

return;

}

seen.add(key);

result.push({

level:level,

key:key,

row:row

});

});

});

return result;

}

// ====================
// 日期計算
// ====================

function dayStart(time){

var date=new Date(time);

date.setHours(0,0,0,0);

return date.getTime();

}

function nextDate(days){

var date=new Date();

date.setDate(date.getDate()+days);

date.setHours(0,0,0,0);

return date.getTime();

}

function formatDate(time){

if(!time||!Number.isFinite(time)){

return "尚未安排";

}

var date=new Date(time);

if(isNaN(date.getTime())){

return "尚未安排";

}

return date.toLocaleDateString("zh-TW");

}

// ====================
// 取得學習狀態
// ====================

function getRecord(item){

var record=records[item.key];

if(!record||
typeof record!=="object"||
Array.isArray(record)){

return {

status:"new",

streak:0,

reviews:0,

last:0,

due:0,

interval:0

};

}

return {

status:labels[record.status]?
record.status:"new",

streak:Math.max(
0,
Math.floor(Number(record.streak)||0)
),

reviews:Math.max(
0,
Math.floor(Number(record.reviews)||0)
),

last:Number(record.last)||0,

due:Number(record.due)||0,

interval:Number(record.interval)||0

};

}

function isDue(item){

var record=getRecord(item);

return record.status!=="new"&&
record.due<=Date.now();

}

// ====================
// 更新複習紀錄
// ====================

function updateRecord(item,status){

if(["weak","middle","known"]
.indexOf(status)===-1){

return false;

}

var old=getRecord(item);

var streak=0;

var interval=1;

if(status==="known"){

streak=Math.min(old.streak+1,5);

interval=INTERVALS[streak-1];

}

var next={

status:status,

streak:streak,

reviews:old.reviews+1,

last:Date.now(),

due:nextDate(interval),

interval:interval

};

var previous=records[item.key];

records[item.key]=next;

if(!saveRecords()){

if(previous===undefined){

delete records[item.key];

}else{

records[item.key]=previous;

}

return false;

}

return true;

}

// ====================
// 統計
// ====================

function statistics(list){

var stats={

total:list.length,

new:0,

weak:0,

middle:0,

known:0,

due:0,

reviewedToday:0,

reviews:0

};

var today=dayStart(Date.now());

list.forEach(function(item){

var record=getRecord(item);

stats[record.status]++;

stats.reviews+=record.reviews;

if(isDue(item)){

stats.due++;

}

if(record.last>=today){

stats.reviewedToday++;

}

});

return stats;

}

// ====================
// 篩選文法
// ====================

function filtered(){

return getGrammar().filter(function(item){

if(selectedLevel!=="all"&&
item.level!==selectedLevel){

return false;

}

var record=getRecord(item);

if(selectedMode==="due"){

return isDue(item);

}

if(selectedMode==="all"){

return true;

}

return record.status===selectedMode;

});

}

// ====================
// 隨機排列
// ====================

function shuffle(list){

for(var i=list.length-1;i>0;i--){

var j=Math.floor(
Math.random()*(i+1)
);

var temp=list[i];

list[i]=list[j];

list[j]=temp;

}

return list;

}

// ====================
// 複習優先順序
// ====================

function priority(item){

var status=getRecord(item).status;

if(status==="weak"){

return 0;

}

if(status==="middle"){

return 1;

}

if(status==="known"){

return 2;

}

return 3;

}

function sortQueue(list){

return list.sort(function(a,b){

var dueA=isDue(a)?0:1;

var dueB=isDue(b)?0:1;

if(dueA!==dueB){

return dueA-dueB;

}

var p=priority(a)-priority(b);

if(p!==0){

return p;

}

return getRecord(a).due-
getRecord(b).due;

});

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

box.style.background="#ffffff";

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

bar.style.borderRadius="10px";

bar.style.overflow="hidden";

var fill=el("div",bar);

fill.style.height="100%";

fill.style.width=
Math.min(100,Math.max(0,percent))+"%";

fill.style.background="#367354";

}

// ====================
// 語音朗讀
// ====================

function audio(parent,text){

btn(parent,"🔊 正常朗讀",function(){

if(typeof speak==="function"){

speak(text,1);

}

});

btn(parent,"🐢 慢速朗讀",function(){

if(typeof speak==="function"){

speak(text,0.65);

}

});

btn(parent,"⏹ 停止",function(){

if(typeof stopAudio==="function"){

stopAudio();

}

});

}

// ====================
// 開始複習
// ====================

function start(random){

queue=filtered().slice();

if(!queue.length){

alert("目前沒有符合條件的文法");

return;

}

if(random){

shuffle(queue);

}else{

sortQueue(queue);

}

position=0;

revealed=false;

rated=false;

show("grammarSRSCard");

}

function move(step){

var next=position+step;

if(next<0||next>=queue.length){

return;

}

position=next;

revealed=false;

rated=false;

show("grammarSRSCard");

}

// ====================
// 文法SRS首頁
// ====================

function renderHome(c){

var all=getGrammar();

var stats=statistics(all);

el("h2",c,"🧠 文法智能複習");

el("p",c,
"根據熟悉程度，自動安排文法複習時間。");

var today=panel(c);

el("h3",today,"今日複習");

el("p",today,
"待複習文法："+stats.due+"項");

el("p",today,
"今日已學習或複習："+stats.reviewedToday+"項");

btn(today,"開始今日複習",function(){

selectedLevel="all";

selectedMode="due";

start(false);

});

var summary=panel(c);

el("h3",summary,"整體文法學習進度");

el("p",summary,"文法總數："+stats.total);

el("p",summary,"⚪ 尚未學習："+stats.new);

el("p",summary,"🔴 不熟悉："+stats.weak);

el("p",summary,"🟡 有印象："+stats.middle);

el("p",summary,"🟢 已熟悉："+stats.known);

el("p",summary,"累計複習次數："+stats.reviews);

var percent=stats.total?

Math.round(stats.known/stats.total*100):

0;

el("p",summary,"熟悉進度："+percent+"%");

progressBar(summary,percent);

var filters=panel(c);

el("h3",filters,"複習條件");

select(filters,[

["all","全部等級"],

["N5","N5"],

["N4","N4"],

["N3","N3"],

["N2","N2"],

["N1","N1"]

],selectedLevel,function(value){

selectedLevel=value;

show("grammarSRS");

});

select(filters,[

["due","今日應複習"],

["new","尚未學習"],

["weak","不熟悉"],

["middle","有印象"],

["known","已熟悉"],

["all","全部文法"]

],selectedMode,function(value){

selectedMode=value;

show("grammarSRS");

});

el("p",filters,
"符合條件："+filtered().length+"項");

btn(filters,"開始學習",function(){

start(false);

});

btn(filters,"🔀 隨機學習",function(){

start(true);

});

btn(filters,"📋 文法列表",function(){

show("grammarSRSList");

});

btn(c,"🔴 加強不熟悉文法",function(){

selectedLevel="all";

selectedMode="weak";

start(false);

});

btn(c,"📖 學習新文法",function(){

selectedLevel="all";

selectedMode="new";

start(false);

});

btn(c,"📊 各等級學習統計",function(){

show("grammarSRSStats");

});

btn(c,"📅 複習排程",function(){

show("grammarSRSSchedule");

});

}

// ====================
// 左右邊緣點擊
// ====================

function enableEdgeTap(card){

var startX=0;

var startY=0;

var startTime=0;

card.addEventListener("touchstart",function(e){

if(e.touches.length!==1){

startTime=0;

return;

}

startX=e.touches[0].clientX;

startY=e.touches[0].clientY;

startTime=Date.now();

},{passive:true});

card.addEventListener("touchend",function(e){

if(!startTime){

return;

}

var elapsed=Date.now()-startTime;

startTime=0;

if(e.target.closest&&
e.target.closest(
"button,input,select,textarea,a,summary"
)){

return;

}

var touch=e.changedTouches[0];

if(!touch){

return;

}

if(Math.abs(touch.clientX-startX)>12||
Math.abs(touch.clientY-startY)>12||
elapsed>350){

return;

}

var rect=card.getBoundingClientRect();

var x=touch.clientX-rect.left;

if(x>=0&&x<rect.width*0.1){

move(-1);

}else if(x<=rect.width&&
x>rect.width*0.9){

move(1);

}

},{passive:true});

}

// ====================
// 文法記憶卡
// ====================

function renderCard(c){

if(!queue.length){

el("p",c,"目前沒有複習教材");

btn(c,"返回",function(){

show("grammarSRS");

});

return;

}

position=Math.max(
0,
Math.min(position,queue.length-1)
);

var item=queue[position];

var row=item.row;

var record=getRecord(item);

el("h2",c,"文法記憶卡");

el("p",c,

item.level+"｜"+

(position+1)+" / "+queue.length

);

progressBar(
c,
(position+1)/queue.length*100
);

var card=panel(c);

enableEdgeTap(card);

var title=el("h2",card,row[0]);

title.style.fontSize="28px";

title.style.textAlign="center";

el("p",card,

"熟悉度："+labels[record.status]

);

if(!revealed){

el("p",card,

"請先回想這個文法的中文意思、接續方式及使用場合。"

);

btn(card,"顯示答案",function(){

revealed=true;

show("grammarSRSCard");

});

}else{

el("h3",card,"中文意思");

el("p",card,row[1]);

el("h3",card,"文法接續");

el("p",card,row[2]);

var ex1=panel(card);

el("h3",ex1,"例句一");

el("p",ex1,row[3]);

el("p",ex1,row[4]);

audio(ex1,row[3]);

var ex2=panel(card);

el("h3",ex2,"例句二");

el("p",ex2,row[5]);

el("p",ex2,row[6]);

audio(ex2,row[5]);

var note=panel(card);

note.style.background="#fff4d6";

el("h3",note,"⚠️ 使用注意事項");

el("p",note,row[7]);

var rating=panel(c);

el("h3",rating,"標記熟悉程度");

[

["weak","🔴 不熟悉"],

["middle","🟡 有印象"],

["known","🟢 已熟悉"]

].forEach(function(entry){

var b=btn(rating,entry[1],function(){

if(rated){

return;

}

if(updateRecord(item,entry[0])){

rated=true;

show("grammarSRSCard");

}

});

b.disabled=rated;

});

if(rated){

el("p",rating,"✓ 本次複習紀錄已儲存");

btn(rating,"繼續下一張",function(){

if(position<queue.length-1){

move(1);

}else{

show("grammarSRS");

}

});

}

}

var history=panel(c);

el("h3",history,"複習紀錄");

el("p",history,
"複習次數："+record.reviews);

el("p",history,
"連續熟悉："+record.streak+"次");

el("p",history,
"目前複習間隔："+record.interval+"天");

el("p",history,
"上次複習："+formatDate(record.last));

el("p",history,
"下次複習："+formatDate(record.due));

if(isDue(item)){

el("p",history,"🔔 已到複習時間");

}

var navigation=panel(c);

var prev=btn(navigation,"◀ 上一張",function(){

move(-1);

});

prev.disabled=position===0;

var next=btn(navigation,"下一張 ▶",function(){

move(1);

});

next.disabled=position===queue.length-1;

btn(c,"返回複習首頁",function(){

show("grammarSRS");

});

}

// ====================
// 文法列表
// ====================

var listLimit=50;

function renderList(c){

var list=sortQueue(filtered().slice());

el("h2",c,"文法複習列表");

el("p",c,"符合條件："+list.length+"項");

list.slice(0,listLimit)
.forEach(function(item,index){

var record=getRecord(item);

var box=panel(c);

el("strong",box,

item.level+"｜"+item.row[0]

);

el("p",box,item.row[1]);

el("p",box,

"狀態："+labels[record.status]

);

el("small",box,

"下次複習："+formatDate(record.due)

);

btn(box,"開始學習",function(){

queue=list.slice();

position=index;

revealed=false;

rated=false;

show("grammarSRSCard");

});

});

if(list.length>listLimit){

btn(c,"載入更多50項",function(){

listLimit+=50;

show("grammarSRSList");

});

}

btn(c,"返回",function(){

listLimit=50;

show("grammarSRS");

});

}

// ====================
// 各等級統計
// ====================

function renderStats(c){

var all=getGrammar();

el("h2",c,"各等級文法學習統計");

LEVELS.forEach(function(level){

var list=all.filter(function(item){

return item.level===level;

});

var s=statistics(list);

var box=panel(c);

el("h3",box,level);

el("p",box,"教材總數："+s.total);

el("p",box,"尚未學習："+s.new);

el("p",box,"不熟悉："+s.weak);

el("p",box,"有印象："+s.middle);

el("p",box,"已熟悉："+s.known);

el("p",box,"待複習："+s.due);

el("p",box,"累計複習："+s.reviews+"次");

var percent=s.total?

Math.round(s.known/s.total*100):

0;

el("p",box,"熟悉進度："+percent+"%");

progressBar(box,percent);

btn(box,"複習 "+level,function(){

selectedLevel=level;

selectedMode="due";

start(false);

});

btn(box,"學習 "+level+" 新文法",function(){

selectedLevel=level;

selectedMode="new";

start(false);

});

});

btn(c,"返回",function(){

show("grammarSRS");

});

}

// ====================
// 未來複習排程
// ====================

function renderSchedule(c){

var all=getGrammar();

el("h2",c,"📅 文法複習排程");

var today=statistics(all);

var box=panel(c);

el("h3",box,"今日及逾期");

el("p",box,today.due+"項");

btn(box,"立即複習",function(){

selectedLevel="all";

selectedMode="due";

start(false);

});

for(var i=1;i<=30;i++){

var startTime=nextDate(i);

var endTime=nextDate(i+1);

var count=all.filter(function(item){

var record=getRecord(item);

return record.status!=="new"&&

record.due>=startTime&&

record.due<endTime;

}).length;

var day=panel(c);

el("strong",day,formatDate(startTime));

el("p",day,"預計複習："+count+"項");

}

el("small",c,
"排程會依每次熟悉度標記重新計算。");

btn(c,"返回",function(){

show("grammarSRS");

});

}

// ====================
// App首頁提醒
// ====================

function addHomeSummary(){

var c=document.getElementById("content");

if(!c){

return;

}

if(document.getElementById(
"grammarSRSHomeSummary"
)){

return;

}

var stats=statistics(getGrammar());

var box=panel(c);

box.id="grammarSRSHomeSummary";

el("h3",box,"🧠 今日文法複習");

el("p",box,"待複習："+stats.due+"項");

el("p",box,"已熟悉："+stats.known+"項");

el("p",box,"尚未學習："+stats.new+"項");

btn(box,"開始文法複習",function(){

show("grammarSRS");

});

}

// ====================
// 整合App頁面
// ====================

if(typeof show==="function"){

var originalShow=show;

show=function(p){

var pages=[

"grammarSRS",

"grammarSRSCard",

"grammarSRSList",

"grammarSRSStats",

"grammarSRSSchedule"

];

if(pages.indexOf(p)===-1){

var result=originalShow.apply(
this,
arguments
);

if(p==="home"){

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

if(!c){

return;

}

c.innerHTML="";

if(p==="grammarSRS"){

renderHome(c);

}else if(p==="grammarSRSCard"){

renderCard(c);

}else if(p==="grammarSRSList"){

renderList(c);

}else if(p==="grammarSRSStats"){

renderStats(c);

}else if(p==="grammarSRSSchedule"){

renderSchedule(c);

}

};

}

// ====================
// 導覽按鈕
// ====================

var nav=document.querySelector("nav");

if(nav&&
!document.getElementById("grammarSRSNav")){

var navButton=btn(

nav,

"🧠 文法複習",

function(){

show("grammarSRS");

}

);

navButton.id="grammarSRSNav";

}

// ====================
// 首頁初始化
// ====================

if(typeof page!=="undefined"&&
page==="home"){

addHomeSummary();

}

// ====================
// 更新頁尾
// ====================

var footer=document.querySelector("footer");

if(footer){

footer.textContent="日語進階 V"+VERSION;

}

console.log(

"V"+VERSION+" 文法智能複習已載入",

"文法教材："+getGrammar().length

);

})();
