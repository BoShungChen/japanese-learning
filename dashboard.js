(function(){

var storageKey="jpDailyLearning";

var defaults={
words:20,
review:30,
grammar:5,
reading:2,
quiz:20,
minutes:30
};

var db={
goals:Object.assign({},defaults),
days:{},
grammarDone:{},
processedQuiz:{}
};

try{

var saved=JSON.parse(
localStorage.getItem(storageKey)||"null"
);

if(saved){

db.goals=Object.assign(
{},defaults,saved.goals||{}
);

db.days=saved.days||{};

db.grammarDone=saved.grammarDone||{};

db.processedQuiz=saved.processedQuiz||{};

}

}catch(e){}

var names={
words:"新單字",
review:"複習單字",
grammar:"文法",
reading:"閱讀文章",
quiz:"測驗答題",
minutes:"學習時間"
};

var units={
words:"個",
review:"個",
grammar:"個",
reading:"篇",
quiz:"題",
minutes:"分鐘"
};

function save(){

try{

localStorage.setItem(
storageKey,
JSON.stringify(db)
);

}catch(e){

console.warn("學習紀錄儲存失敗",e);

}

}

function dateKey(date){

var d=date||new Date();

return d.getFullYear()+"-"+
String(d.getMonth()+1).padStart(2,"0")+"-"+
String(d.getDate()).padStart(2,"0");

}

function day(key){

key=key||dateKey();

if(!db.days[key]){

db.days[key]={
words:0,
review:0,
grammar:0,
reading:0,
quiz:0,
seconds:0,
wordKeys:{},
reviewKeys:{},
grammarKeys:{},
readingKeys:{}
};

}

return db.days[key];

}

function value(d,key){

if(key==="minutes"){

return Math.floor((d.seconds||0)/60);

}

return d[key]||0;

}

function addUnique(type,key){

var d=day();

var fields={
words:"wordKeys",
review:"reviewKeys",
grammar:"grammarKeys",
reading:"readingKeys"
};

var field=fields[type];

if(!field)return;

d[field]=d[field]||{};

if(d[field][key])return;

d[field][key]=true;

d[type]=(d[type]||0)+1;

save();

}

function syncQuiz(){

var history=[];

try{

history=JSON.parse(
localStorage.getItem("jpQuizHistory")||"[]"
)||[];

}catch(e){}

if(!Array.isArray(history))return;

history.forEach(function(r){

var id=String(r.date);

if(db.processedQuiz[id])return;

var date=dateKey(new Date(r.date));

var d=day(date);

d.quiz+=(Number(r.total)||0);

db.processedQuiz[id]=true;

});

save();

}

/* 紀錄單字學習 */

var originalSaveProgress=saveProgress;

saveProgress=function(key,status){

var old=progress[key];

originalSaveProgress.apply(this,arguments);

var d=day();

if(!old||old==="new"){

addUnique("words",key);

}else if(!(d.wordKeys||{})[key]){

addUnique("review",key);

}

};

/* 統計有效前景學習時間 */

var lastActive=Date.now();

var lastTick=Date.now();

var learningPages=[

"word",
"review",
"srs",
"searchCard",
"grammar",
"read",
"quizPlay",
"mistakePlay",
"priorityCard",
"adjectiveCard",
"adjectiveQuiz",
"verbPairCard",
"verbPairQuiz",
"mockExam",
"mockOverview",
"keigoCard",
"keigoQuiz",
"particleCard",
"particleQuiz",
"counterCard",
"counterQuiz",
"numberConverter",
"onomatopoeiaCard",
"onomatopoeiaQuiz",
"onomatopoeiaCompare",
"idiomCard",
"idiomQuiz"

];

function active(){

lastActive=Date.now();

}

document.addEventListener(
"pointerdown",active,{passive:true}
);

document.addEventListener(
"touchstart",active,{passive:true}
);

document.addEventListener(
"keydown",active
);

document.addEventListener(
"scroll",active,{passive:true}
);

function tick(){

var now=Date.now();

var elapsed=Math.min(
30,
Math.max(0,(now-lastTick)/1000)
);

lastTick=now;

if(document.hidden)return;

if(!learningPages.includes(page))return;

if(now-lastActive>300000)return;

var d=day();

d.seconds=(d.seconds||0)+elapsed;

save();

}

setInterval(tick,15000);

document.addEventListener(
"visibilitychange",function(){

lastTick=Date.now();

if(!document.hidden){

lastActive=Date.now();

}

save();

});

window.addEventListener("pagehide",function(){

tick();

save();

});

/* 畫面工具 */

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

function bar(parent,percent){

var track=document.createElement("div");

track.style.background="#dce5df";

track.style.height="12px";

track.style.borderRadius="8px";

track.style.margin="8px 0";

var fill=document.createElement("div");

fill.style.height="12px";

fill.style.borderRadius="8px";

fill.style.background=
percent>=100?"#438866":"#d9a441";

fill.style.width=
Math.min(100,Math.max(0,percent))+"%";

track.appendChild(fill);

parent.appendChild(track);

}

function completed(d){

return Object.keys(defaults).every(
function(k){

return value(d,k)>=db.goals[k];

});

}

function studied(d){

if(!d)return false;

return Object.keys(defaults).some(
function(k){

return value(d,k)>0;

});

}

function streak(){

var date=new Date();

if(!studied(db.days[dateKey(date)])){

date.setDate(date.getDate()-1);

}

var count=0;

while(studied(db.days[dateKey(date)])){

count++;

date.setDate(date.getDate()-1);

}

return count;

}

function taskAction(key){

if(key==="words"){

openReview("new");

}else if(key==="review"){

if(typeof srsDue==="function"&&
srsDue("all").length){

show("srs");

}else{

openReview("weak");

}

}else if(key==="grammar"){

show("grammar");

}else if(key==="reading"){

show("read");

}else if(key==="quiz"){

show("quiz");

}else{

show("word");

}

}

/* 每日學習任務 */

function renderTasks(parent){

var d=day();

Object.keys(defaults).forEach(function(k){

var current=value(d,k);

var goal=db.goals[k];

var percent=Math.round(
current/goal*100
);

var card=box(parent);

text(
card,
(current>=goal?"✅ ":"⬜ ")+names[k],
"h3"
);

text(
card,
current+" / "+goal+" "+units[k]
);

bar(card,percent);

text(
card,
"完成率："+percent+"%",
"small"
);

if(current<goal){

button(card,"開始學習",function(){

taskAction(k);

});

}

});

}

/* 修改每日目標 */

function renderSettings(c){

c.innerHTML="<h2>⚙️ 每日學習目標設定</h2>";

var inputs={};

Object.keys(defaults).forEach(function(k){

text(c,names[k]+"（"+units[k]+"）");

var input=document.createElement("input");

input.type="number";

input.min="1";

input.max="1000";

input.step="1";

input.value=db.goals[k];

input.style.width="100%";

input.style.padding="12px";

input.style.fontSize="17px";

input.style.boxSizing="border-box";

inputs[k]=input;

c.appendChild(input);

});

button(c,"儲存學習目標",function(){

var valid=Object.keys(inputs).every(
function(k){

var n=Number(inputs[k].value);

return Number.isInteger(n)&&
n>=1&&n<=1000;

});

if(!valid){

alert("請輸入1至1000之間的整數。");

return;

}

Object.keys(inputs).forEach(function(k){

db.goals[k]=Number(inputs[k].value);

});

save();

show("dashboard");

},"green");

button(c,"恢復預設目標",function(){

db.goals=Object.assign({},defaults);

save();

show("dailySettings");

});

button(c,"返回學習中心",function(){

show("dashboard");

});

}

/* 文法完成紀錄 */

function grammarCompletion(c){

if(typeof grammarList!=="function")return;

if(typeof grammarIndex==="undefined")return;

var level=lv();

var list=grammarList(level);

var index=grammarIndex[level]||0;

var g=list[index];

if(!g)return;

var key=level+":"+g[0];

var card=box(c);

text(
card,
db.grammarDone[key]?
"✅ 此文法已學習":
"尚未標記完成"
);

button(card,"完成今日文法學習",function(){

db.grammarDone[key]=true;

addUnique("grammar",key);

save();

show("grammar");

},"green");

}

/* 閱讀完成紀錄 */

function readingCompletion(c){

if(typeof readingList!=="function")return;

if(typeof readingIndex==="undefined")return;

var level=lv();

var list=readingList(level);

var index=readingIndex[level]||0;

var r=list[index];

if(!r)return;

var card=box(c);

button(card,"完成今日文章閱讀",function(){

if(typeof saveReading==="function"){

saveReading(r.id);

}

addUnique("reading",r.id);

show("read");

},"green");

}

/* JLPT 單字掌握率 */

function isKnown(status){

return [
"known",
"熟悉",
"已熟悉"
].includes(status);

}

function renderLevels(parent){

text(parent,"📚 JLPT 學習進度","h2");

var all=items();

["N5","N4","N3","N2","N1"].forEach(
function(level){

var list=all.filter(function(a){

return a.level===level;

});

var known=list.filter(function(a){

return isKnown(progress[a.key]);

}).length;

var learned=list.filter(function(a){

return progress[a.key]&&
progress[a.key]!=="new";

}).length;

var percent=list.length?
Math.round(known/list.length*100):0;

var card=box(parent);

text(card,level,"h3");

text(card,"教材單字："+list.length+" 個");

text(card,"已學習："+learned+" 個");

text(card,"已熟悉："+known+" 個");

bar(card,percent);

text(card,"掌握率："+percent+"%");

button(card,"學習 "+level,function(){

document.getElementById("level").value=level;

idx=0;

show("word");

});

});

}

/* 每週及每月統計 */

function recentDays(count){

var result=[];

for(var i=count-1;i>=0;i--){

var date=new Date();

date.setDate(date.getDate()-i);

var key=dateKey(date);

result.push({
key:key,
data:db.days[key]||{}
});

}

return result;

}

function renderPeriod(parent,count,title){

var list=recentDays(count);

var card=box(parent);

text(card,title,"h2");

Object.keys(defaults).forEach(function(k){

var total=list.reduce(function(sum,r){

return sum+value(r.data,k);

},0);

text(
card,
names[k]+"："+total+" "+units[k]
);

});

var activeDays=list.filter(function(r){

return studied(r.data);

}).length;

text(card,"學習天數："+activeDays+"/"+count);

text(card,"每日單字學習量","h3");

var max=Math.max.apply(
null,
[1].concat(list.map(function(r){

return value(r.data,"words")+
value(r.data,"review");

}))
);

list.forEach(function(r){

var n=value(r.data,"words")+
value(r.data,"review");

var row=document.createElement("div");

row.style.margin="8px 0";

text(
row,
r.key.slice(5)+"｜"+n+" 個",
"small"
);

bar(row,n/max*100);

card.appendChild(row);

});

}

/* 學習日曆 */

function renderCalendar(parent){

var card=box(parent);

text(card,"📅 最近30天學習日曆","h2");

var grid=document.createElement("div");

grid.style.display="grid";

grid.style.gridTemplateColumns=
"repeat(7,minmax(0,1fr))";

grid.style.gap="5px";

var list=recentDays(30);

list.forEach(function(r){

var cell=document.createElement("div");

var has=studied(r.data);

var done=completed(r.data);

cell.style.padding="10px 2px";

cell.style.textAlign="center";

cell.style.borderRadius="7px";

cell.style.fontSize="11px";

cell.style.background=done?
"#438866":has?
"#bde8c8":"#e7e7e7";

cell.style.color=done?"white":"#333";

cell.textContent=r.key.slice(5);

cell.onclick=function(){

var d=r.data;

alert(
r.key+"\n"+
"新單字："+value(d,"words")+"\n"+
"複習："+value(d,"review")+"\n"+
"文法："+value(d,"grammar")+"\n"+
"閱讀："+value(d,"reading")+"\n"+
"測驗："+value(d,"quiz")+"\n"+
"學習時間："+value(d,"minutes")+"分鐘"
);

};

grid.appendChild(cell);

});

card.appendChild(grid);

text(
card,
"深綠：完成全部目標｜淺綠：有學習｜灰色：無紀錄",
"small"
);

}

/* 累計學習成果 */

function renderTotals(parent){

var card=box(parent);

text(card,"🏆 累計學習成果","h2");

var list=Object.values(db.days);

text(
card,
"累計學習天數："+list.filter(studied).length
);

Object.keys(defaults).forEach(function(k){

var total=list.reduce(function(sum,d){

return sum+value(d,k);

},0);

text(
card,
names[k]+"："+total+" "+units[k]
);

});

text(
card,
"已完成不同文法："+Object.keys(
db.grammarDone
).length+" 個"
);

}

/* 學習儀表板 */

function renderDashboard(c){

syncQuiz();

c.innerHTML="<h2>📊 個人學習中心</h2>";

text(c,dateKey(),"small");

var d=day();

var done=Object.keys(defaults).filter(
function(k){

return value(d,k)>=db.goals[k];

}).length;

var summary=box(c);

text(
summary,
"🔥 連續學習 "+streak()+" 天",
"h2"
);

text(
summary,
"今日完成："+done+"/6 項任務"
);

bar(summary,done/6*100);

button(c,"⚙️ 修改每日學習目標",function(){

show("dailySettings");

});

button(c,"📈 學習統計",function(){

show("dailyStats");

});

text(c,"今日學習任務","h2");

renderTasks(c);

renderLevels(c);

}

function renderStats(c){

syncQuiz();

c.innerHTML="<h2>📈 學習成果統計</h2>";

button(c,"返回學習中心",function(){

show("dashboard");

});

renderTotals(c);

renderCalendar(c);

renderPeriod(c,7,"最近7天");

renderPeriod(c,30,"最近30天");

}

/* 首頁摘要 */

function renderHomeSummary(c){

var d=day();

var done=Object.keys(defaults).filter(
function(k){

return value(d,k)>=db.goals[k];

}).length;

var card=box(c);

text(card,"🎯 今日學習目標","h2");

text(card,"🔥 連續學習："+streak()+" 天");

text(card,"今日完成："+done+"/6 項");

bar(card,done/6*100);

text(
card,
"新單字："+value(d,"words")+
"/"+db.goals.words
);

text(
card,
"複習單字："+value(d,"review")+
"/"+db.goals.review
);

text(
card,
"學習時間："+value(d,"minutes")+
"/"+db.goals.minutes+" 分鐘"
);

button(card,"開啟個人學習中心",function(){

show("dashboard");

},"green");

}

/* 整合原有頁面 */

var originalShow=show;

show=function(p){

tick();

active();

if([
"dashboard",
"dailySettings",
"dailyStats"
].includes(p)){

stopAudio();

page=p;

document.getElementById(
"level"
).style.display="none";

var c=document.getElementById("content");

c.innerHTML="";

if(p==="dashboard")renderDashboard(c);

if(p==="dailySettings")renderSettings(c);

if(p==="dailyStats")renderStats(c);

return;

}

originalShow.apply(this,arguments);

var c=document.getElementById("content");

if(p==="home"){

syncQuiz();

renderHomeSummary(c);

}

if(p==="grammar"){

grammarCompletion(c);

}

if(p==="read"){

readingCompletion(c);

}

if(p==="quizResult"){

syncQuiz();

}

};

button(
document.querySelector("nav"),
"📊 學習中心",
function(){

show("dashboard");

}
);

var footer=document.querySelector("footer");

if(footer){

footer.textContent="日語進階 V1.4.0";

}

syncQuiz();

show(page);

})();
