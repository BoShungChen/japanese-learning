/* V2.8.3.9.5 Reading Quality Management */

(function(){

"use strict";

var VERSION="2.8.3.9.5";

var LEVELS=["N5","N4","N3","N2","N1"];

var TARGETS={
N5:100,
N4:150,
N3:200,
N2:200,
N1:250
};

var CATEGORIES=[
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

var TYPES={
missing:"缺少教材",
duplicateId:"重複編號",
duplicateTitle:"重複標題",
duplicateContent:"重複內容",
format:"資料格式",
category:"教材分類",
sentence:"逐句翻譯",
length:"文章長度",
grammar:"文法解析",
mark:"文法標記",
vocabulary:"單字格式",
kana:"假名格式",
romaji:"羅馬拼音",
pos:"詞性格式",
question:"測驗格式",
legacy:"舊版相容欄位"
};

var selectedLevel="N3";
var selectedType="all";
var visibleCount=30;
var currentReport=null;

// ====================
// 基本工具
// ====================

function validText(s){

return typeof s==="string"&&
s.trim()!=="";

}

function normalize(s){

return typeof s==="string"
?s.normalize("NFKC").replace(/\s/g,"")
:"";

}

function normalizePattern(s){

return normalize(s)
.replace(/[～〜~]/g,"");

}

function normalizeKana(s){

return normalize(s).replace(
/[\u30A1-\u30F6]/g,
function(c){

return String.fromCharCode(
c.charCodeAt(0)-0x60
);

});

}

function plainText(a){

if(!a||!Array.isArray(a.sentences)){
return "";
}

return a.sentences.map(function(s){

return Array.isArray(s)&&
typeof s[0]==="string"
?s[0].replace(/<[^>]*>/g,"")
:"";

}).join("");

}

function articleLength(a){

return Array.from(
normalize(plainText(a))
.replace(/【[AB]の意見】/g,"")
).length;

}

function percentage(a,b){

return b
?Math.round(a/b*1000)/10
:0;

}

function validRows(rows,size){

return Array.isArray(rows)&&
rows.length>0&&
rows.every(function(r){

return Array.isArray(r)&&
r.length===size&&
r.every(validText);

});

}

// ====================
// 讀取原始教材
// ====================

function sourceArticles(level){

var result=[];

if(
typeof reading!=="undefined"&&
reading&&
Array.isArray(reading[level])
){

var base=reading[level];

if(
base.length>=3&&
typeof base[0]==="string"
){

result.push({
id:level+"-001",
title:base[0],
category:"其他",
sentences:[[base[1],base[2]]],
points:[],
vocabulary:[],
questions:[],
legacyBase:true
});

}else{

base.forEach(function(a){
result.push(a);
});

}

}

if(
typeof extraReading!=="undefined"&&
extraReading&&
Array.isArray(extraReading[level])
){

extraReading[level].forEach(function(a){
result.push(a);
});

}

return result;

}

// ====================
// 讀取實際介面教材
// ====================

function loadedArticles(level){

if(typeof readingList==="function"){

try{

var list=readingList(level);

if(Array.isArray(list)){
return list;
}

}catch(e){

console.warn(
"閱讀介面資料讀取失敗",
level,e
);

}

}

return null;

}

// ====================
// 閱讀教材規格
// ====================

function getRules(level,id){

var n=Number(
String(id).split("-")[1]
);

if(level==="N5"){

return {
minLength:80,
maxLength:150,
sentences:8,
grammar:4,
vocabulary:6,
questions:2
};

}

if(level==="N4"){

return {
minLength:150,
maxLength:300,
sentences:10,
grammar:5,
vocabulary:8,
questions:2
};

}

if(level==="N3"){

if(n>=197){

return {
minLength:500,
maxLength:800,
sentences:16,
grammar:10,
vocabulary:15,
questions:5
};

}

if(n>=193){

return {
minLength:350,
maxLength:600,
sentences:12,
grammar:8,
vocabulary:12,
questions:3
};

}

if(n>=185){

return {
minLength:250,
maxLength:500,
sentences:10,
grammar:7,
vocabulary:12,
questions:3
};

}

return {
minLength:250,
maxLength:500,
sentences:10,
grammar:6,
vocabulary:10,
questions:3
};

}

if(level==="N2"){

return {
minLength:400,
maxLength:800,
sentences:12,
grammar:8,
vocabulary:12,
questions:3
};

}

return {
minLength:600,
maxLength:1200,
sentences:16,
grammar:10,
vocabulary:15,
questions:4
};

}

// ====================
// 測驗相容處理
// ====================

function getQuestions(a){

if(Array.isArray(a.questions)&&
a.questions.length>0){

return a.questions;

}

if(validText(a.question)){

return [{
question:a.question,
options:a.options,
answer:a.answer,
explanation:a.explanation
}];

}

return [];

}

function validQuestion(q){

return q&&
validText(q.question)&&
Array.isArray(q.options)&&
q.options.length===4&&
q.options.every(validText)&&
new Set(
q.options.map(normalize)
).size===4&&
Number.isInteger(q.answer)&&
q.answer>=0&&
q.answer<4&&
validText(q.explanation);

}

// ====================
// 品質分析
// ====================

function inspect(level){

var articles=sourceArticles(level);

var loaded=loadedArticles(level);

var target=TARGETS[level];

var issues=[];

var ids=new Map();
var titles=new Map();
var contents=new Map();

var vocabularyKeys=new Set();
var grammarKeys=new Set();
var questionKeys=new Set();

var problemIds=new Set();
var errorIds=new Set();

var stats={

level:level,
target:target,

sourceTotal:articles.length,

loadedTotal:loaded
?loaded.length
:null,

uniqueIds:0,
collected:0,
missing:0,

sentences:0,
characters:0,
averageLength:0,
minLength:null,
maxLength:0,

vocabulary:0,
uniqueVocabulary:0,

grammar:0,
uniqueGrammar:0,

questions:0,
uniqueQuestions:0,

answers:[0,0,0,0],

categories:{},

grammarLevels:{
N5:0,
N4:0,
N3:0,
N2:0,
N1:0
},

errors:0,
warnings:0,
problemArticles:0,
errorArticles:0,
cleanArticles:0

};

function issue(a,type,message,severity){

var id=a&&a.id
?String(a.id)
:"未知編號";

var title=a&&a.title
?String(a.title)
:"未命名教材";

severity=severity||"warning";

issues.push({
id:id,
title:title,
type:type,
label:TYPES[type]||type,
message:message,
severity:severity
});

problemIds.add(id);

if(severity==="error"){

stats.errors++;
errorIds.add(id);

}else{

stats.warnings++;

}

}

// ====================
// 逐篇檢查
// ====================

articles.forEach(function(a){

if(!a||typeof a!=="object"){

issue(
null,
"format",
"教材不是有效物件",
"error"
);

return;

}

var id=String(a.id||"");

var rules=getRules(level,id);

var validId=new RegExp(
"^"+level+"-\\d{3}$"
);

if(!validId.test(id)){

issue(
a,
"format",
"教材編號格式錯誤",
"error"
);

}else{

var n=Number(id.split("-")[1]);

if(n<1||n>target){

issue(
a,
"format",
"教材編號超出目標範圍",
"error"
);

}

if(ids.has(id)){

issue(
a,
"duplicateId",
"相同教材編號已存在",
"error"
);

}else{

ids.set(id,a);

}

}

// 標題

if(!validText(a.title)){

issue(
a,
"format",
"缺少教材標題",
"error"
);

}else{

var titleKey=normalize(a.title);

if(titles.has(titleKey)){

issue(
a,
"duplicateTitle",
"與 "+titles.get(titleKey)+
" 標題相同"
);

}else{

titles.set(titleKey,id);

}

}

// 分類

var category=a.category||"未分類";

stats.categories[category]=
(stats.categories[category]||0)+1;

if(CATEGORIES.indexOf(category)<0){

issue(
a,
"category",
"未知分類："+category
);

}

// 文章內容

var text=normalize(plainText(a));

if(text){

if(contents.has(text)){

issue(
a,
"duplicateContent",
"與 "+contents.get(text)+
" 文章內容相同",
"error"
);

}else{

contents.set(text,id);

}

}

var length=articleLength(a);

stats.characters+=length;

stats.minLength=stats.minLength===null
?length
:Math.min(stats.minLength,length);

stats.maxLength=Math.max(
stats.maxLength,length
);

if(
length<rules.minLength||
length>rules.maxLength
){

issue(
a,
"length",
"實際 "+length+" 字；建議 "+
rules.minLength+"～"+
rules.maxLength+" 字"
);

}

// 逐句翻譯

if(!validRows(a.sentences,2)){

issue(
a,
"sentence",
"日文或中文翻譯欄位不完整",
"error"
);

}else{

stats.sentences+=a.sentences.length;

if(a.sentences.length<rules.sentences){

issue(
a,
"sentence",
"目前 "+a.sentences.length+
" 句；建議至少 "+
rules.sentences+" 句"
);

}

}

// 文法資料

var points=Array.isArray(a.points)
?a.points
:[];

stats.grammar+=points.length;

if(points.length<rules.grammar){

issue(
a,
"grammar",
"文法解析數量不足，目前 "+
points.length+" 筆"
);

}

var validPoints=[];

var localGrammar=new Set();

points.forEach(function(p,index){

if(
!Array.isArray(p)||
p.length!==4||
!p.every(validText)||
!/^N[1-5]$/.test(p[0])
){

issue(
a,
"grammar",
"第 "+(index+1)+
" 筆文法格式錯誤",
"error"
);

return;

}

var key=p[0]+":"+
normalizePattern(p[1]);

if(localGrammar.has(key)){

issue(
a,
"grammar",
"同篇文法重複："+p[1]
);

}

localGrammar.add(key);
grammarKeys.add(key);

stats.grammarLevels[p[0]]++;

validPoints.push(p);

});

// 文法標記

var marks=[];

if(Array.isArray(a.sentences)){

a.sentences.forEach(function(s,index){

if(
!Array.isArray(s)||
typeof s[0]!=="string"
){
return;
}

var jp=s[0];

var opening=
(jp.match(/<mark\b/gi)||[]).length;

var closing=
(jp.match(/<\/mark>/gi)||[]).length;

var regex=
/<mark\s+data-level\s*=\s*['"](N[1-5])['"]\s*>([^<]+)<\/mark>/gi;

var match;
var found=0;

while((match=regex.exec(jp))!==null){

found++;

marks.push({
level:match[1].toUpperCase(),
text:normalizePattern(match[2]),
sentence:index+1
});

}

if(
opening!==closing||
opening!==found
){

issue(
a,
"mark",
"第 "+(index+1)+
" 句文法標記格式不完整",
"error"
);

}

});

}

function matches(mark,p){

var pattern=normalizePattern(p[1]);

return pattern!==""&&
mark.text!==""&&
mark.level===p[0]&&
(
pattern===mark.text||
pattern.includes(mark.text)||
mark.text.includes(pattern)
);

}

marks.forEach(function(m){

var matched=validPoints.filter(
function(p){
return matches(m,p);
}
);

if(matched.length===0){

issue(
a,
"mark",
"第 "+m.sentence+
" 句標記缺少對應解析："+m.text
);

}else if(matched.length>1){

issue(
a,
"mark",
"文法標記有多個可能解析："+m.text
);

}

});

validPoints.forEach(function(p){

if(!marks.some(function(m){

return matches(m,p);

})){

issue(
a,
"mark",
"文法解析缺少對應文章標記："+p[1]
);

}

});

// 單字資料

var vocabulary=
Array.isArray(a.vocabulary)
?a.vocabulary
:[];

stats.vocabulary+=vocabulary.length;

if(vocabulary.length<rules.vocabulary){

issue(
a,
"vocabulary",
"重點單字數量不足，目前 "+
vocabulary.length+" 筆"
);

}

var localVocabulary=new Set();

vocabulary.forEach(function(v,index){

if(
!Array.isArray(v)||
v.length!==5||
!v.every(validText)
){

issue(
a,
"vocabulary",
"第 "+(index+1)+
" 筆單字欄位不完整",
"error"
);

return;

}

var key=normalize(v[0])+":"+
normalizeKana(v[1]);

if(localVocabulary.has(key)){

issue(
a,
"vocabulary",
"同篇單字重複："+v[0]
);

}

localVocabulary.add(key);
vocabularyKeys.add(key);

// 假名格式

if(
!/^[\u3041-\u309F\u30A0-\u30FF\s・ー]+$/
.test(v[1].normalize("NFKC"))
){

issue(
a,
"kana",
v[0]+" 的假名格式需確認："+v[1]
);

}

// 羅馬拼音格式

if(
!/^[a-zA-ZāīūēōĀĪŪĒŌâîûêôÂÎÛÊÔ\s'’\-]+$/
.test(v[2].normalize("NFKC"))
){

issue(
a,
"romaji",
v[0]+" 的羅馬拼音格式需確認："+v[2]
);

}

// 詞性格式

if(
!/名詞|動詞|形容詞|副詞|連体詞|連體詞|接続詞|接續詞|助詞|助動詞|感動詞|感嘆詞|代名詞|慣用|接頭|接尾|連語|表現|數詞|数詞/
.test(v[4])
){

issue(
a,
"pos",
v[0]+" 的詞性需確認："+v[4]
);

}

});

// 閱讀測驗

var questions=getQuestions(a);

stats.questions+=questions.length;

if(questions.length<rules.questions){

issue(
a,
"question",
"目前 "+questions.length+
" 題；建議至少 "+
rules.questions+" 題"
);

}

questions.forEach(function(q,index){

if(!validQuestion(q)){

issue(
a,
"question",
"第 "+(index+1)+
" 題選項、答案或解析格式錯誤",
"error"
);

return;

}

stats.answers[q.answer]++;

questionKeys.add(
normalize(q.question)+"|"+
q.options.map(normalize)
.sort().join("|")
);

});

// 舊版相容欄位

if(
Array.isArray(a.questions)&&
a.questions.length>0&&
validQuestion(a.questions[0])
){

var first=a.questions[0];

if(
a.question!==first.question||
a.answer!==first.answer||
JSON.stringify(a.options)!==
JSON.stringify(first.options)||
a.explanation!==first.explanation
){

issue(
a,
"legacy",
"舊版閱讀或模擬考欄位與第一題不一致"
);

}

}

});

// ====================
// 完整編號檢查
// ====================

var missing=[];

for(var i=1;i<=target;i++){

var id=level+"-"+
String(i).padStart(3,"0");

if(!ids.has(id)){

missing.push(id);

issue(
{id:id,title:"尚未收錄"},
"missing",
"缺少此教材編號",
"error"
);

}else{

stats.collected++;

}

}

stats.uniqueIds=ids.size;

stats.missing=missing.length;

stats.uniqueVocabulary=
vocabularyKeys.size;

stats.uniqueGrammar=
grammarKeys.size;

stats.uniqueQuestions=
questionKeys.size;

stats.averageLength=articles.length
?Math.round(
stats.characters/articles.length
)
:0;

stats.problemArticles=
Array.from(ids.keys()).filter(
function(id){
return problemIds.has(id);
}
).length;

stats.errorArticles=
Array.from(ids.keys()).filter(
function(id){
return errorIds.has(id);
}
).length;

stats.cleanArticles=
Array.from(ids.keys()).filter(
function(id){

var n=Number(id.split("-")[1]);

return n>=1&&
n<=target&&
!problemIds.has(id);

}).length;

stats.completion=
percentage(stats.collected,target);

stats.cleanRate=
percentage(stats.cleanArticles,target);

var report={

version:VERSION,

level:level,

checkedAt:new Date().toISOString(),

statistics:stats,

missing:missing,

issues:issues,

passed:
stats.collected===target&&
stats.sourceTotal===target&&
stats.errors===0&&
stats.warnings===0&&
(
stats.loadedTotal===null||
stats.loadedTotal===target
)

};

return report;

}

// ====================
// 全等級分析
// ====================

function inspectAll(){

var reports={};

var total=0;
var collected=0;
var errors=0;
var warnings=0;

LEVELS.forEach(function(level){

var r=inspect(level);

reports[level]=r;

total+=r.statistics.target;

collected+=r.statistics.collected;

errors+=r.statistics.errors;

warnings+=r.statistics.warnings;

});

return {

version:VERSION,

target:total,

collected:collected,

completion:percentage(collected,total),

errors:errors,

warnings:warnings,

levels:reports

};

}

// ====================
// 手機介面工具
// ====================

function element(tag,parent,text){

var e=document.createElement(tag);

if(text!==undefined){

e.textContent=String(text);

}

if(parent){

parent.appendChild(e);

}

return e;

}

function makeButton(parent,text,action){

var b=element("button",parent,text);

b.type="button";

b.onclick=action;

b.style.margin="4px";

return b;

}

function makeCard(parent){

var box=element("div",parent);

box.style.border="1px solid #dddddd";

box.style.borderRadius="12px";

box.style.padding="14px";

box.style.margin="12px 0";

box.style.background="#ffffff";

return box;

}

function row(parent,label,value){

var line=element("div",parent);

line.style.display="flex";

line.style.justifyContent="space-between";

line.style.gap="12px";

line.style.padding="7px 0";

line.style.borderBottom=
"1px solid #eeeeee";

element("span",line,label);

var v=element("strong",line,value);

v.style.textAlign="right";

}

function progressBar(parent,value){

var track=element("div",parent);

track.style.height="14px";

track.style.borderRadius="10px";

track.style.background="#e5e7eb";

track.style.overflow="hidden";

track.style.margin="10px 0";

var bar=element("div",track);

bar.style.height="100%";

bar.style.width=
Math.min(100,Math.max(0,value))+"%";

bar.style.background="#348568";

}

// ====================
// 品質管理首頁
// ====================

function renderHome(c){

element(
"h2",
c,
"🔍 閱讀教材品質管理"
);

var all=inspectAll();

var overview=makeCard(c);

element(
"h3",
overview,
"全等級教材進度"
);

row(
overview,
"實際收錄",
all.collected+" / "+all.target
);

row(
overview,
"總完成率",
all.completion+"%"
);

progressBar(
overview,
all.completion
);

LEVELS.forEach(function(level){

var s=all.levels[level].statistics;

var box=makeCard(c);

element("h3",box,level+" 閱讀教材");

row(
box,
"已收錄",
s.collected+" / "+s.target
);

row(
box,
"格式檢查無問題",
s.cleanArticles+" 篇"
);

row(
box,
"錯誤項目",
s.errors
);

row(
box,
"警告項目",
s.warnings
);

progressBar(box,s.completion);

makeButton(
box,
"查看 "+level+" 品質報告",
function(){

selectedLevel=level;

currentReport=inspect(level);

show("readingQualityDetail");

}
);

});

}

// ====================
// 等級品質報告
// ====================

function renderDetail(c){

currentReport=inspect(selectedLevel);

var s=currentReport.statistics;

element(
"h2",
c,
selectedLevel+" 閱讀品質報告"
);

makeButton(
c,
"返回品質管理",
function(){
show("readingQuality");
}
);

makeButton(
c,
"重新檢查",
function(){
show("readingQualityDetail");
}
);

var overview=makeCard(c);

element("h3",overview,"📊 教材總覽");

row(overview,"目標篇數",s.target);

row(overview,"原始教材數",s.sourceTotal);

row(
overview,
"介面讀取篇數",
s.loadedTotal===null
?"無法取得"
:s.loadedTotal
);

row(overview,"完整編號",s.collected);

row(overview,"缺少教材",s.missing);

row(overview,"收錄完成率",s.completion+"%");

progressBar(overview,s.completion);

row(
overview,
"格式檢查無問題",
s.cleanArticles
);

row(
overview,
"無問題教材占目標比例",
s.cleanRate+"%"
);

progressBar(overview,s.cleanRate);

row(
overview,
"結構檢查結果",
currentReport.passed
?"通過"
:"仍需檢查"
);

var quality=makeCard(c);

element("h3",quality,"⚠️ 問題統計");

row(quality,"錯誤項目",s.errors);

row(quality,"警告項目",s.warnings);

row(
quality,
"有問題的已收錄教材",
s.problemArticles
);

makeButton(
quality,
"查看全部問題",
function(){

selectedType="all";

visibleCount=30;

show("readingQualityIssues");

}
);

var content=makeCard(c);

element("h3",content,"📚 教材內容統計");

row(content,"逐句翻譯",s.sentences);

row(content,"文章總字數",s.characters);

row(content,"平均文章字數",s.averageLength);

row(
content,
"最短文章",
s.minLength===null?0:s.minLength
);

row(content,"最長文章",s.maxLength);

row(content,"單字條目",s.vocabulary);

row(
content,
"不重複單字",
s.uniqueVocabulary
);

row(content,"文法解析",s.grammar);

row(
content,
"不重複文法標籤",
s.uniqueGrammar
);

row(content,"測驗題數",s.questions);

row(
content,
"不重複測驗題",
s.uniqueQuestions
);

var categories=makeCard(c);

element("h3",categories,"教材分類");

Object.keys(s.categories)
.sort(function(a,b){

return s.categories[b]-
s.categories[a];

}).forEach(function(k){

row(categories,k,s.categories[k]+" 篇");

});

var grammar=makeCard(c);

element("h3",grammar,"🎨 文法等級分布");

LEVELS.forEach(function(level){

row(
grammar,
level,
s.grammarLevels[level]+" 筆"
);

});

var answers=makeCard(c);

element("h3",answers,"🎯 正確答案分布");

var validTotal=s.answers.reduce(
function(a,b){
return a+b;
},0
);

["A","B","C","D"].forEach(
function(label,index){

var count=s.answers[index];

var percent=percentage(
count,
validTotal
);

row(
answers,
label,
count+" 題（"+percent+"%）"
);

progressBar(answers,percent);

});

makeButton(
c,
"📋 完整品質報告",
function(){
show("readingQualityReport");
}
);

}

// ====================
// 問題教材清單
// ====================

function renderIssues(c){

currentReport=inspect(selectedLevel);

element(
"h2",
c,
selectedLevel+" 問題教材"
);

makeButton(
c,
"返回品質報告",
function(){
show("readingQualityDetail");
}
);

var filter=element("select",c);

filter.style.width="100%";

function option(value,label){

var o=element("option",filter,label);

o.value=value;

}

option("all","全部問題");

option("error","僅顯示錯誤");

option("warning","僅顯示警告");

Object.keys(TYPES).forEach(function(k){

option(k,TYPES[k]);

});

filter.value=selectedType;

filter.onchange=function(){

selectedType=filter.value;

visibleCount=30;

show("readingQualityIssues");

};

var list=currentReport.issues.filter(
function(x){

return selectedType==="all"||
x.type===selectedType||
x.severity===selectedType;

}
);

list.sort(function(a,b){

if(a.severity!==b.severity){

return a.severity==="error"
?-1:1;

}

return a.id.localeCompare(b.id);

});

element(
"p",
c,
"共 "+list.length+" 項問題"
);

if(list.length===0){

element(
"p",
c,
"目前沒有符合條件的問題。"
);

return;

}

list.slice(0,visibleCount)
.forEach(function(x){

var box=makeCard(c);

var badge=element(
"strong",
box,
x.severity==="error"
?"🔴 錯誤"
:"🟡 警告"
);

badge.style.color=
x.severity==="error"
?"#b91c1c"
:"#a16207";

element("h4",box,x.id+"｜"+x.title);

element("p",box,x.label);

element("p",box,x.message);

});

if(list.length>visibleCount){

makeButton(
c,
"載入更多（"+
Math.min(
visibleCount,list.length
)+"/"+list.length+"）",
function(){

visibleCount+=30;

show("readingQualityIssues");

}
);

}

}

// ====================
// 產生文字品質報告
// ====================

function createReport(report){

var s=report.statistics;

var lines=[

"日語進階｜閱讀教材品質報告",

"版本："+VERSION,

"等級："+report.level,

"檢查時間："+report.checkedAt,

"",

"【教材總覽】",

"目標："+s.target,

"原始教材："+s.sourceTotal,

"介面讀取："+s.loadedTotal,

"已收錄："+s.collected,

"缺少教材："+s.missing,

"收錄完成率："+s.completion+"%",

"格式無問題教材："+s.cleanArticles,

"錯誤："+s.errors,

"警告："+s.warnings,

"檢查結果："+(
report.passed?"通過":"仍需檢查"
),

"",

"【內容統計】",

"逐句翻譯："+s.sentences,

"單字條目："+s.vocabulary,

"不重複單字："+s.uniqueVocabulary,

"文法解析："+s.grammar,

"不重複文法："+s.uniqueGrammar,

"測驗題數："+s.questions,

"平均字數："+s.averageLength,

"",

"【答案分布】",

"A："+s.answers[0],

"B："+s.answers[1],

"C："+s.answers[2],

"D："+s.answers[3],

"",

"【教材分類】"

];

Object.keys(s.categories)
.forEach(function(k){

lines.push(
k+"："+s.categories[k]
);

});

lines.push("");
lines.push("【文法等級】");

LEVELS.forEach(function(k){

lines.push(
k+"："+s.grammarLevels[k]
);

});

lines.push("");
lines.push("【問題清單】");

report.issues.forEach(function(x,i){

lines.push(

(i+1)+". "+
x.id+" "+
x.title+" ["+
x.severity+"] "+
x.label+"："+x.message

);

});

lines.push("");

lines.push(
"注意：本報告為結構與格式檢查，"+
"不代表日文語意、翻譯及JLPT分級"+
"已經人工驗證。"
);

return lines.join("\n");

}

// ====================
// 報告複製介面
// ====================

function renderReport(c){

currentReport=inspect(selectedLevel);

element(
"h2",
c,
selectedLevel+" 完整品質報告"
);

makeButton(
c,
"返回品質報告",
function(){
show("readingQualityDetail");
}
);

var text=createReport(currentReport);

var area=element("textarea",c);

area.value=text;

area.readOnly=true;

area.style.width="100%";

area.style.boxSizing="border-box";

area.style.minHeight="360px";

area.style.fontSize="14px";

var status=element("p",c,"");

makeButton(
c,
"📋 複製報告",
async function(){

try{

if(
navigator.clipboard&&
navigator.clipboard.writeText
){

await navigator.clipboard.writeText(text);

status.textContent="已複製品質報告";

return;

}

}catch(e){

console.warn("剪貼簿複製失敗",e);

}

area.focus();

area.select();

area.setSelectionRange(
0,
area.value.length
);

try{

var success=document.execCommand("copy");

status.textContent=success
?"已複製品質報告"
:"請長按文字手動複製";

}catch(e){

status.textContent=
"請長按文字手動複製";

}

}
);

makeButton(
c,
"選取全部文字",
function(){

area.focus();

area.select();

area.setSelectionRange(
0,
area.value.length
);

}
);

}

// ====================
// 首頁品質管理入口
// ====================

function addHomeEntry(){

var c=document.getElementById("content");

if(!c||
document.getElementById(
"readingQualityHomeEntry"
)){
return;
}

var box=makeCard(c);

box.id="readingQualityHomeEntry";

element(
"h3",
box,
"🔍 閱讀教材品質管理"
);

element(
"p",
box,
"檢查 N5～N1 教材完整性、"+
"文法標記、單字及閱讀測驗格式。"
);

makeButton(
box,
"開啟閱讀品質管理",
function(){
show("readingQuality");
}
);

}

// ====================
// 整合原有頁面
// ====================

var qualityPages=[

"readingQuality",

"readingQualityDetail",

"readingQualityIssues",

"readingQualityReport"

];

if(typeof show==="function"){

var originalShow=show;

show=function(p){

if(qualityPages.indexOf(p)>=0){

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

if(p==="readingQuality"){

renderHome(c);

}else if(p==="readingQualityDetail"){

renderDetail(c);

}else if(p==="readingQualityIssues"){

renderIssues(c);

}else if(p==="readingQualityReport"){

renderReport(c);

}

return;

}

var result=originalShow.apply(
this,
arguments
);

if(p==="home"){

addHomeEntry();

}

return result;

};

}

// ====================
// 導覽按鈕
// ====================

function init(){

var nav=document.querySelector("nav");

if(
nav&&
!document.getElementById(
"readingQualityNav"
)
){

var b=makeButton(
nav,
"🔍 閱讀品質",
function(){
show("readingQuality");
}
);

b.id="readingQualityNav";

}

if(
typeof page!=="undefined"&&
page==="home"
){

addHomeEntry();

}

}

if(document.readyState==="loading"){

document.addEventListener(
"DOMContentLoaded",
init
);

}else{

init();

}

// ====================
// 公開品質管理工具
// ====================

window.jpReadingQualityManager={

version:VERSION,

inspect:inspect,

inspectAll:inspectAll,

createReport:createReport,

open:function(level){

if(LEVELS.indexOf(level)>=0){

selectedLevel=level;

show("readingQualityDetail");

}else{

show("readingQuality");

}

}

};

console.log(
"閱讀教材品質管理系統 "+VERSION+
" 已載入"
);

})();
