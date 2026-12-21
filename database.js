/* V2.6.9 Database Management System */

(function(){

"use strict";

var version="2.7.6";

var levels=["N5","N4","N3","N2","N1"];

var targets={
N5:800,
N4:1000,
N3:2000,
N2:2500,
N1:4000
};

var grammarTarget=820;
var readingTarget=900;

var state={
level:"all",
type:"all",
limit:50
};

/* =========================
   基礎工具
========================= */

function normalize(value){

return String(value==null?"":value)
.normalize("NFKC")
.trim()
.replace(/[\u30a1-\u30f6]/g,function(ch){

return String.fromCharCode(
ch.charCodeAt(0)-96
);

});

}

function validText(value){

return typeof value==="string"&&
value.trim().length>0;

}

function wordKey(row){

return normalize(row[0])+":"+
normalize(row[1]);

}

function percentage(value,target){

if(!target)return 0;

return Math.round(value/target*1000)/10;

}

function element(tag,parent,value){

var node=document.createElement(tag);

if(value!==undefined){

node.textContent=value;

}

if(parent){

parent.appendChild(node);

}

return node;

}

function makeButton(parent,label,action){

var b=element("button",parent,label);

b.type="button";
b.onclick=action;

return b;

}

function makeBox(parent){

var box=element("div",parent);

box.style.background="#f7f8f5";
box.style.border="1px solid #dce3dc";
box.style.borderRadius="12px";
box.style.padding="14px";
box.style.margin="12px 0";

return box;

}

function progressBar(parent,value,target){

var percent=percentage(value,target);

var outer=element("div",parent);

outer.style.background="#e1e6e1";
outer.style.borderRadius="10px";
outer.style.height="12px";
outer.style.overflow="hidden";
outer.style.margin="8px 0";

var inner=element("div",outer);

inner.style.background="#39765b";
inner.style.height="100%";
inner.style.width=
Math.min(100,percent)+"%";

element("small",parent,

value+" / "+target+
"（"+percent+"%）"+
"｜剩餘 "+Math.max(0,target-value)

);

}

/* =========================
   讀取實際教材
========================= */

function getWords(){

var result=[];

if(typeof words!=="undefined"){

levels.forEach(function(level){

if(!Array.isArray(words[level]))return;

words[level].forEach(function(row,index){

result.push({

level:level,
row:row,
index:index

});

});

});

}else if(typeof items==="function"){

items().forEach(function(item,index){

result.push({

level:item.level,
row:item.w,
index:index

});

});

}

return result;

}

function getGrammarCount(level){

try{

if(typeof grammarList==="function"){

return grammarList(level).length;

}

}catch(e){}

return null;

}

function getReadingCount(level){

try{

if(typeof readingList==="function"){

return readingList(level).length;

}

}catch(e){}

return null;

}

/* =========================
   詞性分類
========================= */

function classifyPOS(pos){

pos=String(pos||"");

var result=[];

if(/名詞/.test(pos)){

result.push("名詞");

}

if(/五段|一段|變格|変格|第一類|第二類|第三類|自動詞|他動詞/.test(pos)||
pos==="動詞"){

result.push("動詞");

}

if(/い形容詞|イ形容詞/.test(pos)){

result.push("い形容詞");

}

if(/な形容詞|ナ形容詞|形容動詞/.test(pos)){

result.push("な形容詞");

}

if(/副詞/.test(pos)){

result.push("副詞");

}

if(/接續詞|接続詞/.test(pos)){

result.push("接續詞");

}

if(/連體詞|連体詞/.test(pos)){

result.push("連體詞");

}

if(/代名詞/.test(pos)){

result.push("代名詞");

}

if(/助詞/.test(pos)){

result.push("助詞");

}

if(/四字熟語/.test(pos)){

result.push("四字熟語");

}

if(!result.length){

result.push("其他");

}

return result;

}

function classifyVerb(pos){

pos=String(pos||"");

if(/サ行變格|サ行変格|サ變/.test(pos)){

return "サ行變格動詞";

}

if(/カ行變格|カ行変格|カ變/.test(pos)){

return "カ行變格動詞";

}

if(/上一段/.test(pos)){

return "上一段動詞";

}

if(/下一段/.test(pos)){

return "下一段動詞";

}

if(/五段|第一類/.test(pos)){

return "五段動詞";

}

if(/一段|第二類/.test(pos)){

return "一段動詞（未細分）";

}

if(/變格|変格|第三類/.test(pos)){

return "變格動詞（未細分）";

}

return "未分類動詞";

}

function classifyTransitive(pos){

pos=String(pos||"");

if(/自他兩用|自他両用/.test(pos)||
(/自動詞/.test(pos)&&/他動詞/.test(pos))){

return "自他兩用";

}

if(/自動詞/.test(pos)){

return "自動詞";

}

if(/他動詞/.test(pos)){

return "他動詞";

}

return "未標註";

}

function increment(object,key){

object[key]=(object[key]||0)+1;

}

/* =========================
   資料庫品質分析
========================= */

function analyze(){

var source=getWords();

var report={

total:source.length,
uniqueTotal:0,
grammarTotal:0,
readingTotal:0,

grammarAvailable:true,
readingAvailable:true,

levels:{},
pos:{},
verbs:{},
transitive:{},

issues:[],

duplicate:0,
crossDuplicate:0,
differentReading:0,
invalid:0,
missing:0,
kanaError:0,
romajiError:0,
posWarning:0,

checkedAt:new Date().toLocaleString("zh-TW")

};

var seen=new Map();
var spellings=new Map();

levels.forEach(function(level){

var g=getGrammarCount(level);
var r=getReadingCount(level);

report.levels[level]={

words:0,
unique:0,
grammar:g,
reading:r

};

if(g===null){

report.grammarAvailable=false;

}else{

report.grammarTotal+=g;

}

if(r===null){

report.readingAvailable=false;

}else{

report.readingTotal+=r;

}

});

function issue(type,level,word,message){

report.issues.push({

type:type,
level:level,
word:word,
message:message

});

}

source.forEach(function(item){

var row=item.row;
var level=item.level;

if(!report.levels[level])return;

report.levels[level].words++;

if(!Array.isArray(row)||row.length!==7){

report.invalid++;

issue(

"invalid",
level,
Array.isArray(row)?String(row[0]):"未知",
"資料不是完整七欄格式"

);

return;

}

var fields=[

"日文單字",
"假名",
"羅馬拼音",
"中文意思",
"詞性",
"日文例句",
"中文翻譯"

];

var missingFields=[];

fields.forEach(function(field,index){

if(!validText(row[index])){

missingFields.push(field);

}

});

if(missingFields.length){

report.missing++;

issue(

"missing",
level,
String(row[0]||"未知"),
"缺少："+missingFields.join("、")

);

}

if(!validText(row[0])||
!validText(row[1]))return;

var key=wordKey(row);

var word=normalize(row[0]);
var kana=normalize(row[1]);

if(seen.has(key)){

var oldLevels=seen.get(key);

if(oldLevels.has(level)){

report.duplicate++;

issue(

"duplicate",
level,
row[0],
"同等級重複："+row[1]

);

}else{

report.crossDuplicate++;

issue(

"crossDuplicate",
level,
row[0],
"跨等級重複："+

Array.from(oldLevels).join("、")+
" / "+level

);

}

if(!oldLevels.has(level)){

report.levels[level].unique++;

}

oldLevels.add(level);

}else{

seen.set(key,new Set([level]));

report.levels[level].unique++;

}

if(!spellings.has(word)){

spellings.set(word,new Map());

}

var readings=spellings.get(word);

if(!readings.has(kana)){

readings.set(kana,new Set());

}

readings.get(kana).add(level);

/* 假名格式 */

if(validText(row[1])&&
!/^[ぁ-ゖゝゞー・\s]+$/u.test(kana)){

report.kanaError++;

issue(

"kana",
level,
row[0],
"假名格式待確認："+row[1]

);

}

/* 羅馬拼音格式 */

if(validText(row[2])&&
!/^[a-zA-ZāīūēōĀĪŪĒŌâîûêôÂÎÛÊÔ'’\-・\s]+$/u.test(row[2].trim())){

report.romajiError++;

issue(

"romaji",
level,
row[0],
"羅馬拼音格式待確認："+row[2]

);

}

/* 詞性統計 */

var pos=String(row[4]||"");

var categories=classifyPOS(pos);

categories.forEach(function(category){

increment(report.pos,category);

});

if(categories.includes("動詞")){

var verb=classifyVerb(pos);

var transitive=classifyTransitive(pos);

increment(report.verbs,verb);

increment(report.transitive,transitive);

if(verb==="未分類動詞"){

report.posWarning++;

issue(

"pos",
level,
row[0],
"動詞類型尚未完整標註"

);

}

if(transitive==="未標註"){

report.posWarning++;

issue(

"pos",
level,
row[0],
"自動詞／他動詞尚未標註"

);

}

}

});

/* 同字不同讀音 */

spellings.forEach(function(readings,word){

if(readings.size>1){

report.differentReading++;

var descriptions=[];
var affected=new Set();

readings.forEach(function(ls,kana){

ls.forEach(function(l){

affected.add(l);

});

descriptions.push(

kana+"（"+Array.from(ls).join("、")+"）"

);

});

issue(

"differentReading",
Array.from(affected).join("、"),
word,
"不同讀音："+descriptions.join(" / ")

);

}

});

report.uniqueTotal=seen.size;

return report;

}

/* =========================
   統計介面
========================= */

function statTable(parent,object){

var keys=Object.keys(object);

keys.sort(function(a,b){

return object[b]-object[a];

});

if(!keys.length){

element("p",parent,"目前沒有資料");

return;

}

keys.forEach(function(key){

var line=element("div",parent);

line.style.display="flex";
line.style.justifyContent="space-between";
line.style.padding="8px 0";
line.style.borderBottom="1px solid #ddd";

element("span",line,key);

element("strong",line,object[key]+" 筆");

});

}

function getContent(){

return document.getElementById("content");

}

function renderDatabase(){

var c=getContent();

c.innerHTML="";

var report=analyze();

element("h2",c,"📊 教材資料庫管理");

element("small",c,

"版本 V"+version+
"｜檢查時間："+report.checkedAt

);

var totalBox=makeBox(c);

element("h3",totalBox,"教材總覽");

element("p",totalBox,

"實際載入單字："+report.total+" 筆"

);

element("p",totalBox,

"跨等級去重後："+report.uniqueTotal+" 筆"

);

element("h3",totalBox,"單字建置進度");

progressBar(

totalBox,
report.uniqueTotal,
10300

);

element("h3",totalBox,"文法建置進度");

if(report.grammarAvailable){

progressBar(

totalBox,
report.grammarTotal,
grammarTarget

);

}else{

element("p",totalBox,"部分文法資料無法讀取");

}

element("h3",totalBox,"閱讀建置進度");

if(report.readingAvailable){

progressBar(

totalBox,
report.readingTotal,
readingTarget

);

}else{

element("p",totalBox,"部分閱讀資料無法讀取");

}

/* 各等級進度 */

element("h3",c,"📈 各等級建置進度");

levels.forEach(function(level){

var box=makeBox(c);

var data=report.levels[level];

element("h3",box,level);

element("p",box,

"載入單字："+data.words+" 筆"

);

progressBar(

box,
data.unique,
targets[level]

);

element("p",box,

"文法："+

(data.grammar===null?"無法讀取":data.grammar)+

"｜閱讀："+

(data.reading===null?"無法讀取":data.reading)

);

});

/* 品質總覽 */

var quality=makeBox(c);

element("h3",quality,"🔍 品質檢查");

statTable(quality,{

"同等級重複":report.duplicate,
"跨等級重複":report.crossDuplicate,
"同字不同讀音":report.differentReading,
"資料格式異常":report.invalid,
"缺少必要欄位":report.missing,
"假名格式待確認":report.kanaError,
"拼音格式待確認":report.romajiError,
"詞性標註待確認":report.posWarning

});

makeButton(c,"查看完整檢查結果",function(){

state.limit=50;

show("databaseIssues");

});

makeButton(c,"查看詞性及動詞統計",function(){

show("databasePOS");

});

makeButton(c,"產生完整檢查報告",function(){

show("databaseReport");

});

makeButton(c,"重新檢查",function(){

show("database");

});

makeButton(c,"返回首頁",function(){

show("home");

});

}

/* =========================
   問題清單
========================= */

var issueTypes={

all:"全部項目",
duplicate:"同等級重複",
crossDuplicate:"跨等級重複",
differentReading:"同字不同讀音",
invalid:"資料格式異常",
missing:"缺少必要欄位",
kana:"假名格式待確認",
romaji:"羅馬拼音格式待確認",
pos:"詞性標註待確認"

};

function createSelect(parent,options,value,action){

var select=element("select",parent);

Object.keys(options).forEach(function(key){

var option=element(

"option",
select,
options[key]

);

option.value=key;

});

select.value=value;

select.onchange=function(){

action(select.value);

};

return select;

}

function renderIssues(){

var c=getContent();

c.innerHTML="";

var report=analyze();

element("h2",c,"🔍 資料品質檢查");

element("p",c,

"同字不同讀音不一定是錯誤，僅列出供人工確認。"

);

createSelect(c,{

all:"全部等級",
N5:"N5",
N4:"N4",
N3:"N3",
N2:"N2",
N1:"N1"

},state.level,function(value){

state.level=value;
state.limit=50;

show("databaseIssues");

});

createSelect(

c,
issueTypes,
state.type,

function(value){

state.type=value;
state.limit=50;

show("databaseIssues");

}

);

var list=report.issues.filter(function(item){

return (

state.level==="all"||

item.level.split("、").includes(state.level)

)&&(

state.type==="all"||

item.type===state.type

);

});

element("p",c,

"符合條件："+list.length+" 項"

);

if(!list.length){

element("p",c,"目前沒有符合條件的待確認項目。");

}

list.slice(0,state.limit).forEach(function(item){

var box=makeBox(c);

element("small",box,

item.level+"｜"+issueTypes[item.type]

);

element("h3",box,item.word);

element("p",box,item.message);

});

if(list.length>state.limit){

makeButton(c,"顯示更多 50 筆",function(){

state.limit+=50;

show("databaseIssues");

});

}

makeButton(c,"返回資料庫管理",function(){

show("database");

});

}

/* =========================
   詞性統計介面
========================= */

function renderPOS(){

var c=getContent();

c.innerHTML="";

var report=analyze();

element("h2",c,"📚 詞性與動詞統計");

var posBox=makeBox(c);

element("h3",posBox,"詞性分類");

element("small",posBox,

"同一單字可能同時具有多種詞性，因此分類合計可能超過單字總數。"

);

statTable(posBox,report.pos);

var verbBox=makeBox(c);

element("h3",verbBox,"動詞類型");

statTable(verbBox,report.verbs);

var transBox=makeBox(c);

element("h3",transBox,"自動詞及他動詞");

statTable(transBox,report.transitive);

makeButton(c,"查看待確認詞性",function(){

state.type="pos";
state.level="all";
state.limit=50;

show("databaseIssues");

});

makeButton(c,"返回資料庫管理",function(){

show("database");

});

}

/* =========================
   產生檢查報告
========================= */

function createReport(){

var report=analyze();

var lines=[

"日語進階 教材資料庫檢查報告",
"版本：V"+version,
"檢查時間："+report.checkedAt,
"",
"【教材總覽】",
"實際載入單字："+report.total,
"去重後單字："+report.uniqueTotal,
"單字目標：10300",
"單字完成率："+

percentage(report.uniqueTotal,10300)+"%",

"文法："+

(report.grammarAvailable?
report.grammarTotal:"部分無法讀取")+

" / 820",

"閱讀："+

(report.readingAvailable?
report.readingTotal:"部分無法讀取")+

" / 900",

"",
"【各等級統計】"

];

levels.forEach(function(level){

var data=report.levels[level];

lines.push(

level+
"｜單字："+data.unique+
"/"+targets[level]+

"｜完成率："+

percentage(data.unique,targets[level])+"%"+

"｜文法："+data.grammar+
"｜閱讀："+data.reading

);

});

lines.push(

"",
"【品質檢查】",
"同等級重複："+report.duplicate,
"跨等級重複："+report.crossDuplicate,
"同字不同讀音："+report.differentReading,
"格式異常："+report.invalid,
"缺少欄位："+report.missing,
"假名格式："+report.kanaError,
"羅馬拼音格式："+report.romajiError,
"詞性標註："+report.posWarning

);

[

["詞性統計",report.pos],
["動詞類型",report.verbs],
["自他動詞",report.transitive]

].forEach(function(group){

lines.push("","【"+group[0]+"】");

Object.keys(group[1]).forEach(function(key){

lines.push(key+"："+group[1][key]);

});

});

lines.push("","【詳細待確認項目】");

report.issues.forEach(function(item,index){

lines.push(

(index+1)+". "+
item.level+"｜"+
item.word+"｜"+
issueTypes[item.type]+"｜"+
item.message

);

});

lines.push(

"",
"備註：本報告僅檢查資料結構及標註格式，",
"不代表所有翻譯、讀音及JLPT分級均已驗證。"

);

return lines.join("\n");

}

function renderReport(){

var c=getContent();

c.innerHTML="";

element("h2",c,"📋 教材資料庫檢查報告");

var area=element("textarea",c);

area.value=createReport();

area.readOnly=true;

area.style.width="100%";
area.style.boxSizing="border-box";
area.style.height="420px";
area.style.fontSize="14px";
area.style.padding="10px";

makeButton(c,"複製完整報告",async function(){

try{

if(!navigator.clipboard){

throw new Error("Clipboard unavailable");

}

await navigator.clipboard.writeText(area.value);

alert("報告已複製");

}catch(e){

area.focus();
area.select();
area.setSelectionRange(0,area.value.length);

alert("請長按文字並選擇複製");

}

});

makeButton(c,"返回資料庫管理",function(){

show("database");

});

}

/* =========================
   修正已知教材錯誤
========================= */

function applyCorrections(){

var corrections=[

{

word:"強いる",
kana:"しいる",
fields:{

6:"不得強迫對方做難以負荷的事情。"

}

},

{

word:"かろうじて",
kana:"かろうじて",
fields:{

3:"勉強達成、好不容易、總算",
6:"總算趕上了期限。"

}

},

{

word:"乖離",
kana:"かいり",
fields:{

4:"名詞・サ行變格動詞・自動詞"

}

},

{

word:"免れる",
kana:"まぬがれる",
fields:{

4:"下一段動詞・他動詞"

}

}

];

getWords().forEach(function(item){

var row=item.row;

if(!Array.isArray(row)||row.length!==7)return;

corrections.forEach(function(fix){

if(

normalize(row[0])===normalize(fix.word)&&

normalize(row[1])===normalize(fix.kana)

){

Object.keys(fix.fields).forEach(function(index){

row[index]=fix.fields[index];

});

}

});

});

}

/* =========================
   安裝功能
========================= */

applyCorrections();

var previousShow=show;

show=function(p){

if([

"database",
"databaseIssues",
"databasePOS",
"databaseReport"

].includes(p)){

if(typeof stopAudio==="function"){

stopAudio();

}

page=p;

var levelSelect=document.getElementById("level");

if(levelSelect){

levelSelect.style.display="none";

}

if(p==="database"){

renderDatabase();

}

if(p==="databaseIssues"){

renderIssues();

}

if(p==="databasePOS"){

renderPOS();

}

if(p==="databaseReport"){

renderReport();

}

return;

}

return previousShow(p);

};

var nav=document.querySelector("nav");

if(nav){

makeButton(

nav,
"📊 教材資料庫",
function(){

show("database");

}

);

}

var footer=document.querySelector("footer");

if(footer){

footer.textContent="日語進階 V2.7.6";

}

console.log(

"V2.6.9 教材資料庫管理系統已載入"

);

})();
