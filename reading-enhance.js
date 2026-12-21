/* V2.8.0 Enhanced Reading System */

(function(){

"use strict";

var VERSION="2.8.0";
var LEVELS=["N5","N4","N3","N2","N1"];

var STORAGE="jpReadingSettings";

var targets={
N5:100,
N4:150,
N3:200,
N2:200,
N1:250
};

var colors={
N5:"#bde8c8",
N4:"#bcdcff",
N3:"#e0c7fa",
N2:"#ffdaa8",
N1:"#ffbcbc"
};

var categories=[
"日常生活",
"旅遊交通",
"日本文化",
"飲食購物",
"學校教育",
"職場商務",
"科技工程",
"健康生活",
"自然環境",
"社會新聞",
"經濟金融",
"社論評論",
"其他"
];

var settings={
translation:false,
highlight:true,
fontSize:20
};

var selectedLevel="all";
var selectedCategory="all";
var selectedStatus="all";
var keyword="";
var displayLimit=30;

var queue=[];
var position=0;
var quizAnswers={};

function load(key,fallback){
try{
var value=JSON.parse(
localStorage.getItem(key)||"null"
);
return value===null?fallback:value;
}catch(e){
return fallback;
}
}

function save(key,value){
try{
localStorage.setItem(
key,JSON.stringify(value)
);
return true;
}catch(e){
return false;
}
}

var saved=load(STORAGE,{});

if(saved&&typeof saved==="object"){
settings.translation=saved.translation===true;
settings.highlight=saved.highlight!==false;

var size=Number(saved.fontSize);

if(size>=16&&size<=32){
settings.fontSize=size;
}
}

function saveSettings(){
save(STORAGE,settings);
}

// ====================
// 文章資料處理
// ====================

function plain(html){
var node=document.createElement("div");
node.innerHTML=String(html||"");
return node.textContent||"";
}

function normalize(text){
return String(text||"")
.normalize("NFKC")
.toLowerCase()
.trim();
}

function getQuestions(article){

if(Array.isArray(article.questions)&&
article.questions.length){

return article.questions.filter(function(q){
return q&&
typeof q.question==="string"&&
Array.isArray(q.options)&&
q.options.length>=2&&
Number.isInteger(q.answer)&&
q.answer>=0&&
q.answer<q.options.length;
});

}

if(typeof article.question==="string"&&
Array.isArray(article.options)&&
Number.isInteger(article.answer)&&
article.answer>=0&&
article.answer<article.options.length){

return [{
question:article.question,
options:article.options,
answer:article.answer,
explanation:article.explanation||""
}];

}

return [];

}

function getArticles(){

var result=[];
var seen=new Set();

LEVELS.forEach(function(level){

var rows=[];

if(typeof readingList==="function"){

try{
rows=readingList(level)||[];
}catch(e){
console.warn(e);
}

}else if(
typeof extraReading!=="undefined"&&
Array.isArray(extraReading[level])
){

rows=extraReading[level];

}

if(!Array.isArray(rows))return;

rows.forEach(function(a,index){

if(!a||
typeof a.title!=="string"||
!Array.isArray(a.sentences))return;

var sentences=a.sentences.filter(
function(s){
return Array.isArray(s)&&
typeof s[0]==="string";
});

if(!sentences.length)return;

var id=String(
a.id||level+"-fallback-"+index
);

if(seen.has(id))return;

seen.add(id);

result.push({

id:id,
level:level,
title:a.title,
category:a.category||"其他",
difficulty:a.difficulty||"",
sentences:sentences,

points:Array.isArray(a.points)?
a.points:[],

vocabulary:Array.isArray(a.vocabulary)?
a.vocabulary:[],

questions:getQuestions(a)

});

});

});

return result;

}

// ====================
// 閱讀進度
// ====================

function isCompleted(article){

var progress=load("jpReadingProgress",{});

return !!(
progress&&progress[article.id]
);

}

function completeArticle(article){

if(typeof saveReading==="function"){

try{
saveReading(article.id);
return isCompleted(article);
}catch(e){
console.warn(e);
}

}

var progress=load("jpReadingProgress",{});

if(!progress||
typeof progress!=="object"||
Array.isArray(progress)){

progress={};

}

progress[article.id]=true;

return save("jpReadingProgress",progress);

}

function statistics(list){

var completed=list.filter(
isCompleted
).length;

return {

total:list.length,
completed:completed,
remaining:list.length-completed,

percent:list.length?
Math.round(completed/list.length*100):0

};

}

// ====================
// 文章篩選
// ====================

function filtered(){

var q=normalize(keyword);

return getArticles().filter(function(a){

if(selectedLevel!=="all"&&
a.level!==selectedLevel)return false;

if(selectedCategory!=="all"&&
a.category!==selectedCategory)return false;

if(selectedStatus==="new"&&
isCompleted(a))return false;

if(selectedStatus==="done"&&
!isCompleted(a))return false;

if(q){

var content=[
a.title,
a.category,
a.sentences.map(function(s){
return plain(s[0])+" "+(s[1]||"");
}).join(" ")
].join(" ");

if(normalize(content).indexOf(q)===-1){
return false;
}

}

return true;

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

if(parent)parent.appendChild(node);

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
bar.style.borderRadius="10px";
bar.style.overflow="hidden";

var fill=el("div",bar);

fill.style.height="100%";
fill.style.width=
Math.min(100,Math.max(0,percent))+"%";

fill.style.background="#367354";

}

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
// 閱讀首頁
// ====================

function renderHome(c){

var all=getArticles();
var stats=statistics(all);

el("h2",c,"📖 進階閱讀");

var summary=panel(c);

el("h3",summary,"閱讀學習總覽");

el("p",summary,"目前文章："+stats.total+"篇");

el("p",summary,"教材目標：900篇");

el("p",summary,"已完成："+stats.completed+"篇");

el("p",summary,"尚未完成："+stats.remaining+"篇");

el("p",summary,"閱讀完成率："+stats.percent+"%");

progressBar(summary,stats.percent);

var filters=panel(c);

el("h3",filters,"閱讀條件");

select(filters,

[["all","全部等級"]].concat(
LEVELS.map(function(l){
return [l,l];
})
),

selectedLevel,function(value){

selectedLevel=value;
displayLimit=30;
show("readingEnhanced");

});

var available=Array.from(new Set(
categories.concat(all.map(function(a){
return a.category;
}))
));

select(filters,

[["all","全部主題"]].concat(
available.map(function(v){
return [v,v];
})
),

selectedCategory,function(value){

selectedCategory=value;
displayLimit=30;
show("readingEnhanced");

});

select(filters,[

["all","全部文章"],
["new","尚未完成"],
["done","已完成"]

],selectedStatus,function(value){

selectedStatus=value;
displayLimit=30;
show("readingEnhanced");

});

var input=el("input",filters);

input.type="search";
input.placeholder="搜尋文章標題或內容";
input.value=keyword;
input.style.width="100%";
input.style.boxSizing="border-box";

btn(filters,"🔍 搜尋",function(){

keyword=input.value;
displayLimit=30;
show("readingEnhanced");

});

input.onkeydown=function(e){

if(e.key==="Enter"){
keyword=input.value;
displayLimit=30;
show("readingEnhanced");
}

};

btn(filters,"清除搜尋",function(){

keyword="";
show("readingEnhanced");

});

var list=filtered();

el("p",filters,"符合條件："+list.length+"篇");

btn(filters,"開始閱讀",function(){

begin(list,0);

});

btn(filters,"🔀 隨機閱讀",function(){

if(!list.length){
alert("沒有符合條件的文章");
return;
}

begin(
list,
Math.floor(Math.random()*list.length)
);

});

btn(c,"📊 各等級閱讀進度",function(){

show("readingEnhancedStats");

});

btn(c,"⚙️ 閱讀設定",function(){

show("readingEnhancedSettings");

});

el("h3",c,"文章目錄");

list.slice(0,displayLimit)
.forEach(function(a,index){

var box=panel(c);

el("strong",box,a.level+"｜"+a.title);

el("p",box,a.category);

el("small",box,

(isCompleted(a)?"✓ 已完成":"尚未完成")+
"｜"+a.questions.length+"道理解題"

);

btn(box,"閱讀文章",function(){

begin(list,index);

});

});

if(list.length>displayLimit){

btn(c,"載入更多30篇",function(){

displayLimit+=30;
show("readingEnhanced");

});

}

}

// ====================
// 開始閱讀
// ====================

function begin(list,index){

if(!list.length){

alert("目前沒有符合條件的文章");
return;

}

queue=list.slice();
position=index;
quizAnswers={};

show("readingEnhancedArticle");

}

function move(step){

var next=position+step;

if(next<0||next>=queue.length)return;

position=next;
quizAnswers={};

show("readingEnhancedArticle");

}

// ====================
// 文法點擊解析
// ====================

function showGrammar(parent,article,mark){

var old=parent.querySelector(
".readingGrammarPopup"
);

if(old)old.remove();

var box=panel(parent);

box.className="readingGrammarPopup";
box.style.background="#fff4d6";

var level=mark.getAttribute("data-level")||article.level;

var text=mark.textContent||"";

var point=article.points.find(function(p){

if(!Array.isArray(p))return false;

var pattern=String(p[1]||"")
.replace(/[～〜~]/g,"");

return pattern&&(
text.indexOf(pattern)!==-1||
pattern.indexOf(text)!==-1
);

});

el("h3",box,"📘 "+level+" 文法");

el("p",box,text);

if(point){

el("strong",box,point[1]);
el("p",box,"意思："+(point[2]||""));
el("p",box,"接續："+(point[3]||""));

}else{

el("p",box,
"請參考本篇文章下方的重點文法解析。");

}

btn(box,"關閉解析",function(){

box.remove();

});

}

// ====================
// 安全呈現文章標記
// ====================

function appendJapanese(parent,html,article){

var source=document.createElement("div");

source.innerHTML=String(html||"");

function copy(node,target){

if(node.nodeType===3){

target.appendChild(
document.createTextNode(node.textContent)
);

return;

}

if(node.nodeType!==1)return;

var tag=node.tagName.toLowerCase();

if(tag==="script"||tag==="style")return;

if(tag==="mark"){

var mark=el("mark",target);

var level=node.getAttribute("data-level")||
article.level;

mark.setAttribute("data-level",level);

mark.style.background=settings.highlight?
(colors[level]||"#fff4d6"):
"transparent";

mark.style.cursor="pointer";

Array.from(node.childNodes)
.forEach(function(child){
copy(child,mark);
});

mark.onclick=function(){

showGrammar(parent,article,mark);

};

}else if(tag==="br"){

el("br",target);

}else{

Array.from(node.childNodes)
.forEach(function(child){
copy(child,target);
});

}

}

Array.from(source.childNodes)
.forEach(function(node){

copy(node,parent);

});

}

// ====================
// 文章閱讀頁面
// ====================

function renderArticle(c){

var a=queue[position];

if(!a){

btn(c,"返回閱讀目錄",function(){
show("readingEnhanced");
});

return;

}

el("p",c,

a.level+"｜"+a.category+
"｜"+(position+1)+"/"+queue.length

);

el("h2",c,a.title);

el("p",c,

isCompleted(a)?"🟢 已完成閱讀":"⚪ 尚未完成"

);

var controls=panel(c);

btn(controls,

settings.translation?
"隱藏中文翻譯":"顯示中文翻譯",

function(){

settings.translation=!settings.translation;
saveSettings();
show("readingEnhancedArticle");

});

btn(controls,

settings.highlight?
"關閉文法標色":"開啟文法標色",

function(){

settings.highlight=!settings.highlight;
saveSettings();
show("readingEnhancedArticle");

});

btn(controls,"A−",function(){

settings.fontSize=Math.max(
16,settings.fontSize-2
);

saveSettings();
show("readingEnhancedArticle");

});

btn(controls,"A＋",function(){

settings.fontSize=Math.min(
32,settings.fontSize+2
);

saveSettings();
show("readingEnhancedArticle");

});

el("small",controls,
"目前字體："+settings.fontSize+"px");

var fullText=a.sentences.map(function(s){

return plain(s[0]);

}).join("\n");

var fullAudio=panel(c);

el("h3",fullAudio,"全文朗讀");

audio(fullAudio,fullText);

if(settings.highlight){

var legend=panel(c);

LEVELS.forEach(function(level){

var label=el("span",legend,level);

label.style.background=colors[level];
label.style.padding="4px 8px";
label.style.margin="3px";
label.style.borderRadius="5px";
label.style.display="inline-block";

});

}

el("h3",c,"日文文章");

a.sentences.forEach(function(s,index){

var box=panel(c);

el("small",box,"第"+(index+1)+"句");

var jp=el("p",box);

jp.style.fontSize=settings.fontSize+"px";
jp.style.lineHeight="1.9";
jp.style.overflowWrap="anywhere";

appendJapanese(jp,s[0],a);

if(settings.translation&&s[1]){

var cn=el("p",box,s[1]);

cn.style.color="#555";
cn.style.lineHeight="1.7";

}

audio(box,plain(s[0]));

});

// 重點文法

el("h3",c,"📘 重點文法");

if(!a.points.length){

el("p",c,"本篇尚未提供獨立文法解析。");

}

a.points.forEach(function(p){

if(!Array.isArray(p))return;

var box=panel(c);

var title=el("strong",box,

(p[0]||a.level)+"｜"+(p[1]||"")

);

title.style.background=
colors[p[0]]||"#fff4d6";

el("p",box,"意思："+(p[2]||""));

el("p",box,"接續："+(p[3]||""));

if(p[4]){
el("p",box,"注意："+p[4]);
}

});

// 重點單字

el("h3",c,"📚 重點單字");

if(!a.vocabulary.length){

el("p",c,
"本篇尚未提供重點單字，後續教材將逐步補齊。");

}

a.vocabulary.forEach(function(v){

if(!Array.isArray(v))return;

var box=panel(c);

var word=el("h3",box,v[0]||"");

word.style.fontSize="24px";

el("p",box,"假名："+(v[1]||""));

el("p",box,"羅馬拼音："+(v[2]||""));

el("p",box,"中文："+(v[3]||""));

el("p",box,"詞性："+(v[4]||""));

btn(box,"🔊 單字發音",function(){

if(typeof speak==="function"){
speak(v[1]||v[0],1);
}

});

});

// 閱讀理解

renderQuestions(c,a);

// 完成閱讀

btn(c,"✓ 標記完成閱讀",function(){

if(completeArticle(a)){

show("readingEnhancedArticle");

}else{

alert("閱讀進度儲存失敗");

}

});

var navigation=panel(c);

var prev=btn(navigation,"◀ 上一篇",function(){

move(-1);

});

prev.disabled=position===0;

var next=btn(navigation,"下一篇 ▶",function(){

move(1);

});

next.disabled=position===queue.length-1;

btn(c,"返回文章目錄",function(){

show("readingEnhanced");

});

}

// ====================
// 多題閱讀理解
// ====================

function renderQuestions(c,a){

el("h3",c,"📝 閱讀理解測驗");

if(!a.questions.length){

el("p",c,"本篇尚未提供理解測驗。");
return;

}

a.questions.forEach(function(q,index){

var box=panel(c);

el("strong",box,

"第"+(index+1)+"題"

);

el("p",box,q.question);

var answered=Object.prototype
.hasOwnProperty.call(quizAnswers,index);

q.options.forEach(function(option,i){

var b=btn(box,

String.fromCharCode(65+i)+
"．"+option,

function(){

if(Object.prototype
.hasOwnProperty.call(quizAnswers,index)){
return;
}

quizAnswers[index]=i;

show("readingEnhancedArticle");

});

b.style.display="block";
b.style.width="100%";
b.style.textAlign="left";
b.style.whiteSpace="normal";

if(answered){

b.disabled=true;

if(i===q.answer){

b.style.background="#c7ebce";
b.style.color="#164d25";

}else if(i===quizAnswers[index]){

b.style.background="#ffd0d0";
b.style.color="#8b2020";

}

}

});

if(answered){

el("p",box,

quizAnswers[index]===q.answer?
"✓ 答對了":"✗ 答錯了"

);

el("p",box,

"正確答案："+q.options[q.answer]

);

el("p",box,

"解析："+(q.explanation||"請參考文章內容。")

);

}

});

var answeredCount=Object.keys(
quizAnswers
).length;

var correct=a.questions.filter(
function(q,i){

return quizAnswers[i]===q.answer;

}).length;

el("p",c,

"已作答："+answeredCount+
"/"+a.questions.length

);

if(answeredCount===a.questions.length){

var score=panel(c);

el("h2",score,

Math.round(
correct/a.questions.length*100
)+"%"

);

el("p",score,

"答對："+correct+
"/"+a.questions.length

);

}

btn(c,"重新測驗",function(){

quizAnswers={};

show("readingEnhancedArticle");

});

}

// ====================
// 各等級閱讀統計
// ====================

function renderStats(c){

var all=getArticles();

el("h2",c,"📊 閱讀學習統計");

LEVELS.forEach(function(level){

var list=all.filter(function(a){

return a.level===level;

});

var s=statistics(list);

var box=panel(c);

el("h3",box,level);

el("p",box,"教材目標："+targets[level]+"篇");

el("p",box,"目前教材："+s.total+"篇");

el("p",box,"已完成："+s.completed+"篇");

el("p",box,"尚未完成："+s.remaining+"篇");

el("p",box,"學習完成率："+s.percent+"%");

progressBar(box,s.percent);

btn(box,"閱讀 "+level,function(){

selectedLevel=level;
selectedCategory="all";
selectedStatus="all";
keyword="";
displayLimit=30;

show("readingEnhanced");

});

});

btn(c,"返回閱讀首頁",function(){

show("readingEnhanced");

});

}

// ====================
// 閱讀設定
// ====================

function renderSettings(c){

el("h2",c,"⚙️ 閱讀設定");

var box=panel(c);

el("h3",box,"預設中文翻譯");

select(box,[

["true","顯示中文"],
["false","隱藏中文"]

],String(settings.translation),function(value){

settings.translation=value==="true";
saveSettings();

});

el("h3",box,"文法顏色標示");

select(box,[

["true","開啟"],
["false","關閉"]

],String(settings.highlight),function(value){

settings.highlight=value==="true";
saveSettings();

});

el("h3",box,"日文字體大小");

select(box,

[16,18,20,22,24,26,28,30,32]
.map(function(size){

return [String(size),size+"px"];

}),

String(settings.fontSize),

function(value){

settings.fontSize=Number(value);
saveSettings();

show("readingEnhancedSettings");

});

var preview=el("p",box,

"日本語を毎日勉強しています。"

);

preview.style.fontSize=
settings.fontSize+"px";

preview.style.lineHeight="1.9";

btn(c,"恢復預設設定",function(){

settings={
translation:false,
highlight:true,
fontSize:20
};

saveSettings();

show("readingEnhancedSettings");

});

btn(c,"返回閱讀首頁",function(){

show("readingEnhanced");

});

}

// ====================
// 首頁閱讀摘要
// ====================

function addHomeSummary(){

var c=document.getElementById("content");

if(!c||
document.getElementById(
"readingEnhancedSummary"
))return;

var s=statistics(getArticles());

var box=panel(c);

box.id="readingEnhancedSummary";

el("h3",box,"📖 閱讀學習");

el("p",box,"目前教材："+s.total+"篇");

el("p",box,"已完成："+s.completed+"篇");

progressBar(box,s.percent);

btn(box,"開始閱讀",function(){

show("readingEnhanced");

});

}

// ====================
// 整合App
// ====================

if(typeof show==="function"){

var originalShow=show;

show=function(p){

var pages=[

"readingEnhanced",
"readingEnhancedArticle",
"readingEnhancedStats",
"readingEnhancedSettings"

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

if(p==="readingEnhanced"){

renderHome(c);

}else if(p==="readingEnhancedArticle"){

renderArticle(c);

}else if(p==="readingEnhancedStats"){

renderStats(c);

}else if(p==="readingEnhancedSettings"){

renderSettings(c);

}

};

}

var nav=document.querySelector("nav");

if(nav&&
!document.getElementById(
"readingEnhancedNav"
)){

var b=btn(nav,"📖 進階閱讀",function(){

show("readingEnhanced");

});

b.id="readingEnhancedNav";

}

if(typeof page!=="undefined"&&page==="home"){

addHomeSummary();

}

var footer=document.querySelector("footer");

if(footer){

footer.textContent="日語進階 V"+VERSION;

}

console.log(

"V"+VERSION+" 進階閱讀系統已載入",

"閱讀教材："+getArticles().length+"篇"

);

})();
