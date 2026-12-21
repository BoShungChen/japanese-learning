/* V2.7.6 Grammar Quality Management */

(function(){

"use strict";

var VERSION="2.7.6";

var levels=["N5","N4","N3","N2","N1"];

var targets={
N5:80,
N4:120,
N3:160,
N2:200,
N1:260
};

var corrections=[];
var selectedLevel="all";
var selectedType="all";
var displayLimit=50;

// ====================
// 文法名稱標準化
// ====================

function normalize(value){

return String(value||"")
.normalize("NFKC")
.replace(/\s+/g,"")
.replace(/[～〜~]/g,"～")
.replace(/嫌いがある/g,"きらいがある")
.replace(/にかたくない/g,"に難くない")
.replace(/にもまして/g,"にも増して")
.replace(/を措いて/g,"をおいて")
.replace(/にかかわる/g,"に関わる")
.replace(/とみなす/g,"と見なす")
.replace(/やいなや/g,"や否や")
.replace(/にたえる/g,"に堪える")
.replace(/にたえない/g,"に堪えない")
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

// ====================
// 取得文法資料
// ====================

function sourceRows(level){

var result=[];

if(typeof grammar!=="undefined"&&
Array.isArray(grammar[level])){

grammar[level].forEach(function(row){

result.push({
level:level,
source:"基礎資料庫",
row:row
});

});

}

if(typeof extraGrammar!=="undefined"&&
Array.isArray(extraGrammar[level])){

extraGrammar[level].forEach(function(row){

result.push({
level:level,
source:"擴充資料庫",
row:row
});

});

}

return result;

}

function loadedRows(level){

if(typeof grammarList==="function"){

try{

var list=grammarList(level);

if(Array.isArray(list)){
return list;
}

}catch(error){

console.warn(error);

}

}

return sourceRows(level).map(function(item){

return item.row;

});

}

// ====================
// 教材修正工具
// ====================

function fix(pattern,fields,reason){

levels.forEach(function(level){

sourceRows(level).forEach(function(item){

var row=item.row;

if(!validRow(row)){
return;
}

if(normalize(row[0])!==normalize(pattern)){
return;
}

var changed=false;

Object.keys(fields).forEach(function(index){

if(row[index]!==fields[index]){

row[index]=fields[index];
changed=true;

}

});

if(changed){

corrections.push({
level:level,
pattern:row[0],
reason:reason
});

}

});

});

}

// ====================
// 已知教材修正
// ====================

function applyCorrections(){

corrections=[];

fix("～に堪えない",{

5:"皆様のご支援に対し、感謝に堪えません。",
6:"對於各位的支持，我由衷感激。"

},"修正感謝表達");

fix("～にかかっている",{

2:"名詞＋にかかっている／疑問節＋か（どうか）＋にかかっている"

},"修正文法接續");

fix("～なくもない",{

2:"動詞ない形的ない改為なく＋もない"

},"修正雙重否定接續");

fix("～こととて",{

2:"名詞＋の＋こととて／動詞普通體＋こととて／い形容詞＋こととて／な形容詞＋な＋こととて"

},"補充文法接續");

fix("～といったらない",{

2:"名詞或形容詞的さ名詞化形式＋といったらない",
7:"表示程度極高，常帶有強烈感嘆語氣。"

},"修正程度強調用法");

fix("～ともあれ",{

2:"名詞＋はともあれ／何はともあれ"

},"修正接續方式");

fix("～に事欠いて",{

2:"名詞／動詞辭書形＋に事欠いて"

},"補充動詞接續");

fix("～気味である",{

1:"稍微呈現～的狀態",
3:"最近は疲れ気味である。",
4:"最近有些疲累。",
5:"作業は予定より遅れ気味である。",
6:"作業進度比預定稍微落後。"

},"修正日文例句及翻譯");

fix("～果たす",{

1:"完成～、履行～",
2:"名詞＋を果たす",
3:"責任を果たすことが大切です。",
4:"履行責任是很重要的。",
5:"役割を果たしました。",
6:"完成了自己應盡的職責。",
7:"果たす是獨立動詞，與疲れ果てる的果てる不同。"

},"區分果たす與果てる");

fix("どれ・どの",{

2:"どれ單獨使用／どの＋名詞"

},"修正疑問詞接續");

fix("～ではあるまいし",{

2:"名詞＋ではあるまいし／動詞普通體＋のではあるまいし"

},"區分名詞及動詞接續");

fix("～にして",{

1:"在～的階段、到了～才～",
2:"時間／年齡／階段等名詞＋にして",
7:"本項介紹時間及階段用法，另有其他特殊用法。"

},"明確區分文法用法");

fix("～に引き換え",{

2:"名詞＋に引き換え／普通體＋のに引き換え"

},"修正對比句型接續");

fix("～に及ばない",{

1:"比不上～、不及～",
2:"名詞＋に及ばない",
3:"私の技術は彼には及びません。",
4:"我的技術比不上他。",
5:"今年の売上は昨年の水準に及びません。",
6:"今年的營業額不及去年的水準。",
7:"表示程度或能力不及其他對象。表示無須做某事時，可使用「～には及ばない」。"

},"區分比不上與無須");

fix("～を余儀なくする",{

1:"迫使～不得不～",
2:"原因＋は＋人或組織＋に＋動作性名詞＋を余儀なくさせる",
3:"資金不足は会社に計画の変更を余儀なくさせました。",
4:"資金不足迫使公司不得不修改計畫。",
5:"設備の故障は作業員に作業の中断を余儀なくさせました。",
6:"設備故障迫使作業人員不得不中斷作業。",
7:"建議學習「～を余儀なくさせる」及「～を余儀なくされる」兩種常見形式。"

},"修正使役例句並保留原有教材識別名稱");

}

// ====================
// 相似文法群組
// ====================

var variantGroups=[

["～べからざる","～べからぬ"],

["～ともなく","～ともなしに"],

["～とはなしに","～ともなしに"],

["～が早いか","～や否や","～なり"],

["～ずにはおかない","～ないではおかない"],

["～ずには済まない","～ないでは済まない"],

["～なくしては","～なしには"],

["～を機に","～を機として"],

["～に即して","～に即した","～に即する"],

["～に則って","～に則した"],

["～を加味して","～を加味した"],

["～を兼ねて","～を兼ねた"],

["～を踏まえて","～を踏まえた"],

["～に基づいて","～に基づく"],

["～めく","～めいた"],

["～なりに","～なりの"],

["～いかんにかかわらず",
"～いかんによらず",
"～いかんを問わず"]

];

// ====================
// 資料庫品質分析
// ====================

function analyze(){

var report={

rawTotal:0,
loadedTotal:0,
validTotal:0,
uniqueTotal:0,
invalidTotal:0,
sameDuplicate:0,
crossDuplicate:0,
variantTotal:0,
levels:{},
issues:[],
corrections:corrections.slice()

};

var globalSeen=new Map();
var allPatterns=new Map();
var uniqueLoaded=new Set();

levels.forEach(function(level){

var raw=sourceRows(level);
var loaded=loadedRows(level);
var localSeen=new Set();
var loadedSeen=new Set();

var stats={

raw:raw.length,
loaded:loaded.length,
valid:0,
unique:0,
invalid:0,
sameDuplicate:0,
crossDuplicate:0,
target:targets[level]

};

report.rawTotal+=raw.length;
report.loadedTotal+=loaded.length;

raw.forEach(function(item,index){

var row=item.row;

if(!validRow(row)){

stats.invalid++;
report.invalidTotal++;

report.issues.push({

type:"invalid",
level:level,
pattern:Array.isArray(row)?
String(row[0]||"未命名"):
"無效資料",
message:item.source+" 第"+(index+1)+"筆格式不完整"

});

return;

}

var key=normalize(row[0]);

if(localSeen.has(key)){

stats.sameDuplicate++;
report.sameDuplicate++;

report.issues.push({

type:"duplicate",
level:level,
pattern:row[0],
message:"同等級存在相同或標準化後相同的文法"

});

}else{

localSeen.add(key);

if(globalSeen.has(key)){

stats.crossDuplicate++;
report.crossDuplicate++;

report.issues.push({

type:"cross",
level:level,
pattern:row[0],
message:"其他等級已收錄："+globalSeen.get(key)

});

}else{

globalSeen.set(key,level);

}

}

if(!allPatterns.has(key)){

allPatterns.set(key,new Set());

}

allPatterns.get(key).add(level);

});

loaded.forEach(function(row){

if(!validRow(row)){
return;
}

stats.valid++;
report.validTotal++;

var key=normalize(row[0]);

loadedSeen.add(key);
uniqueLoaded.add(key);

});

stats.unique=loadedSeen.size;

report.levels[level]=stats;

});

report.uniqueTotal=uniqueLoaded.size;

variantGroups.forEach(function(group){

var found=[];
var checked=new Set();

group.forEach(function(pattern){

var key=normalize(pattern);

if(checked.has(key)){
return;
}

checked.add(key);

if(allPatterns.has(key)){

found.push({

pattern:pattern,
levels:Array.from(allPatterns.get(key))

});

}

});

if(found.length>1){

report.variantTotal++;

report.issues.push({

type:"variant",

level:found.map(function(item){

return item.levels.join("/");

}).join("、"),

pattern:found.map(function(item){

return item.pattern;

}).join("／"),

message:"相似句型或文法變體，需人工確認，不自動刪除"

});

}

});

return report;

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
box.style.margin="10px 0";
box.style.border="1px solid #d9dfd9";
box.style.borderRadius="12px";
box.style.background="#ffffff";

return box;

}

function select(parent,options,value,callback){

var s=el("select",parent);

options.forEach(function(option){

var o=el("option",s,option[1]);

o.value=option[0];

});

s.value=value;

s.onchange=function(){

callback(s.value);

};

return s;

}

var typeLabels={

invalid:"格式錯誤",
duplicate:"同等級重複",
cross:"跨等級重複",
variant:"相似句型／變體"

};

// ====================
// 品質檢查首頁
// ====================

function renderHome(c){

var r=analyze();

el("h2",c,"🔍 文法品質檢查");

el("p",c,"N5～N1 文法資料庫統計及教材檢查");

var summary=panel(c);

el("h3",summary,"資料庫總覽");

el("p",summary,"原始資料筆數："+r.rawTotal);

el("p",summary,"實際載入筆數："+r.loadedTotal);

el("p",summary,"格式有效筆數："+r.validTotal);

el("p",summary,"跨等級名稱去重："+r.uniqueTotal);

el("p",summary,"候選教材目標：820");

el("p",summary,"已知教材修正："+r.corrections.length+"筆");

var percent=Math.round(r.uniqueTotal/820*1000)/10;

el("p",summary,"名稱去重數量／目標："+percent+"%");

var bar=el("div",summary);

bar.style.height="12px";
bar.style.background="#e1e6e1";
bar.style.borderRadius="10px";
bar.style.overflow="hidden";

var fill=el("div",bar);

fill.style.width=Math.min(100,percent)+"%";
fill.style.height="100%";
fill.style.background="#367354";

el("small",summary,
"格式有效及名稱去重不代表教材已通過語言品質驗收。");

var quality=panel(c);

el("h3",quality,"品質檢查結果");

el("p",quality,"格式錯誤："+r.invalidTotal);

el("p",quality,"同等級重複："+r.sameDuplicate);

el("p",quality,"跨等級重複："+r.crossDuplicate);

el("p",quality,"相似句型群組："+r.variantTotal);

btn(quality,"查看檢查明細",function(){

selectedLevel="all";
selectedType="all";
displayLimit=50;

show("grammarQualityIssues");

});

el("h3",c,"各等級教材統計");

levels.forEach(function(level){

var s=r.levels[level];

var box=panel(c);

el("h3",box,level);

el("p",box,"目標："+s.target);

el("p",box,"原始資料："+s.raw);

el("p",box,"實際載入："+s.loaded);

el("p",box,"格式有效："+s.valid);

el("p",box,"等級內名稱去重："+s.unique);

el("p",box,"同等級重複："+s.sameDuplicate);

el("p",box,"跨等級重複："+s.crossDuplicate);

el("p",box,"格式錯誤："+s.invalid);

btn(box,"檢查 "+level,function(){

selectedLevel=level;
selectedType="all";
displayLimit=50;

show("grammarQualityIssues");

});

});

btn(c,"📝 查看已知修正紀錄",function(){

show("grammarQualityCorrections");

});

btn(c,"📋 產生完整檢查報告",function(){

show("grammarQualityReport");

});

}

// ====================
// 檢查明細
// ====================

function renderIssues(c){

var r=analyze();

el("h2",c,"文法檢查明細");

select(c,[

["all","全部等級"],
["N5","N5"],
["N4","N4"],
["N3","N3"],
["N2","N2"],
["N1","N1"]

],selectedLevel,function(value){

selectedLevel=value;
displayLimit=50;

show("grammarQualityIssues");

});

select(c,[

["all","全部問題"],
["invalid","格式錯誤"],
["duplicate","同等級重複"],
["cross","跨等級重複"],
["variant","相似句型／變體"]

],selectedType,function(value){

selectedType=value;
displayLimit=50;

show("grammarQualityIssues");

});

var list=r.issues.filter(function(item){

return (

selectedLevel==="all"||
item.level.indexOf(selectedLevel)!==-1

)&&(

selectedType==="all"||
item.type===selectedType

);

});

el("p",c,"符合條件："+list.length+"項");

if(!list.length){

el("p",c,"未發現符合條件的問題。");

}

list.slice(0,displayLimit).forEach(function(item){

var box=panel(c);

el("strong",box,item.pattern);

el("p",box,"等級："+item.level);

el("p",box,"類型："+typeLabels[item.type]);

el("small",box,item.message);

});

if(list.length>displayLimit){

btn(c,"載入更多50項",function(){

displayLimit+=50;

show("grammarQualityIssues");

});

}

btn(c,"返回品質檢查",function(){

show("grammarQuality");

});

}

// ====================
// 修正紀錄
// ====================

function renderCorrections(c){

el("h2",c,"已知教材修正紀錄");

el("p",c,"本次實際修正："+corrections.length+"筆");

if(!corrections.length){

el("p",c,"沒有符合本次修正條件的資料。");

}

corrections.forEach(function(item){

var box=panel(c);

el("strong",box,item.level+"｜"+item.pattern);

el("p",box,item.reason);

});

el("small",c,
"修正於 App 載入時套用，不會直接改寫 GitHub 原始教材。");

btn(c,"返回品質檢查",function(){

show("grammarQuality");

});

}

// ====================
// 建立完整報告
// ====================

function createReport(){

var r=analyze();

var lines=[

"日語進階 文法品質檢查報告",

"版本："+VERSION,

"日期："+new Date().toLocaleString(),

"",

"原始資料："+r.rawTotal,

"實際載入："+r.loadedTotal,

"格式有效："+r.validTotal,

"跨等級名稱去重："+r.uniqueTotal,

"格式錯誤："+r.invalidTotal,

"同等級重複："+r.sameDuplicate,

"跨等級重複："+r.crossDuplicate,

"相似句型群組："+r.variantTotal,

"已知修正："+r.corrections.length,

"",

"各等級統計"

];

levels.forEach(function(level){

var s=r.levels[level];

lines.push(

level+
"｜目標："+s.target+
"｜原始："+s.raw+
"｜載入："+s.loaded+
"｜有效："+s.valid+
"｜去重："+s.unique

);

});

lines.push("");
lines.push("已知修正紀錄");

r.corrections.forEach(function(item){

lines.push(

item.level+"｜"+
item.pattern+"｜"+
item.reason

);

});

lines.push("");
lines.push("問題明細");

r.issues.forEach(function(item){

lines.push(

item.level+"｜"+
typeLabels[item.type]+"｜"+
item.pattern+"｜"+
item.message

);

});

lines.push("");

lines.push(
"注意：格式及名稱檢查不等於語言品質或JLPT分級驗證。"
);

return lines.join("\n");

}

// ====================
// 報告頁面
// ====================

function renderReport(c){

el("h2",c,"文法品質檢查報告");

var area=el("textarea",c);

area.value=createReport();

area.readOnly=true;

area.style.width="100%";
area.style.height="420px";
area.style.boxSizing="border-box";
area.style.fontSize="14px";

btn(c,"複製完整報告",function(){

if(navigator.clipboard&&
navigator.clipboard.writeText){

navigator.clipboard.writeText(area.value)

.then(function(){

alert("報告已複製");

})

.catch(function(){

area.focus();
area.select();

alert("請手動複製報告");

});

}else{

area.focus();
area.select();

alert("請手動複製報告");

}

});

btn(c,"返回品質檢查",function(){

show("grammarQuality");

});

}

// ====================
// 套用教材修正
// ====================

applyCorrections();

// ====================
// 整合原有頁面
// ====================

if(typeof show==="function"){

var originalShow=show;

show=function(p){

var pages=[

"grammarQuality",
"grammarQualityIssues",
"grammarQualityCorrections",
"grammarQualityReport"

];

if(pages.indexOf(p)===-1){

return originalShow.apply(this,arguments);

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

if(p==="grammarQuality"){

renderHome(c);

}else if(p==="grammarQualityIssues"){

renderIssues(c);

}else if(p==="grammarQualityCorrections"){

renderCorrections(c);

}else if(p==="grammarQualityReport"){

renderReport(c);

}

};

}

// ====================
// 新增導覽按鈕
// ====================

var nav=document.querySelector("nav");

if(nav&&
!document.getElementById("grammarQualityNav")){

var navButton=btn(

nav,

"🔍 文法品質",

function(){

show("grammarQuality");

}

);

navButton.id="grammarQualityNav";

}

// ====================
// 更新頁尾
// ====================

var footer=document.querySelector("footer");

if(footer){

footer.textContent="日語進階 V"+VERSION;

}

console.log(

"V"+VERSION+" 文法品質管理已載入",

analyze()

);

})();
