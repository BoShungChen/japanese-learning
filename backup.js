(function(){

var version="2.8.0";

var backupKeys={

jpReadingSettings:"閱讀介面及個人設定",

jpIdiomProgress:"慣用語及固定搭配學習紀錄",

jpGrammarCompareProgress:"相似文法比較學習紀錄",

jpGrammarSRS:"文法智能複習紀錄",

jpGrammarQuizHistory:"文法專項測驗歷史紀錄",

jpGrammarMistakes:"文法錯題本及弱點分析",

jpOnomatopoeiaProgress:"擬聲詞及擬態詞學習紀錄",

jpCounterProgress:"數字及量詞學習紀錄",

jpParticleProgress:"助詞學習紀錄",

jpKeigoProgress:"敬語學習紀錄",

jpMockExamHistory:"JLPT 模擬考試紀錄",

jpVerbPairs:"自他動詞學習紀錄",

jpProgress:"單字學習紀錄",

jpSRS:"智能複習紀錄",

jpSRSVersion:"複習週期版本",

jpQuizHistory:"測驗歷史紀錄",

jpMistakes:"錯題本及弱點分析",

jpDailyLearning:"每日學習目標及統計",

jpReadingProgress:"閱讀學習進度"

};

var recoveryKey="jpBackupRecovery";

var lastBackupKey="jpLastBackup";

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

function dateString(time){

return new Date(time).toLocaleString("zh-TW");

}

function fileDate(){

var d=new Date();

return d.getFullYear()+"-"+
String(d.getMonth()+1).padStart(2,"0")+"-"+
String(d.getDate()).padStart(2,"0")+"-"+
String(d.getHours()).padStart(2,"0")+
String(d.getMinutes()).padStart(2,"0");

}

function createBackup(){

var data={};

Object.keys(backupKeys).forEach(function(key){

var value=localStorage.getItem(key);

if(value!==null){

data[key]=value;

}

});

return {

app:"JapaneseLearning",

schema:1,

version:version,

created:Date.now(),

data:data

};

}

function backupText(){

return JSON.stringify(createBackup(),null,2);

}

function markBackup(){

try{

localStorage.setItem(
lastBackupKey,
String(Date.now())
);

}catch(e){}

}

function exportFile(){

try{

var content=backupText();

var blob=new Blob(
[content],
{type:"application/json;charset=utf-8"}
);

var url=URL.createObjectURL(blob);

var a=document.createElement("a");

a.href=url;

a.download=
"日語進階備份-"+fileDate()+".json";

document.body.appendChild(a);

a.click();

a.remove();

setTimeout(function(){

URL.revokeObjectURL(url);

},60000);

markBackup();

}catch(e){

alert("無法匯出檔案，請改用文字備份。");

}

}

async function shareBackup(){

try{

var file=new File(

[backupText()],

"日語進階備份-"+fileDate()+".json",

{type:"application/json"}

);

if(
navigator.share&&
navigator.canShare&&
navigator.canShare({files:[file]})
){

await navigator.share({

title:"日語進階學習紀錄備份",

files:[file]

});

markBackup();

}else{

exportFile();

}

}catch(e){

if(e.name!=="AbortError"){

alert("無法分享，請使用下載或文字備份。");

}

}

}

async function copyBackup(area){

area.value=backupText();

try{

await navigator.clipboard.writeText(area.value);

markBackup();

alert("備份文字已複製。");

}catch(e){

area.focus();

area.select();

area.setSelectionRange(
0,area.value.length
);

alert("請長按文字並選擇複製。");

}

}

function isObject(value){

return value!==null&&
typeof value==="object"&&
!Array.isArray(value);

}

function validStatus(s){

return [

"new",
"weak",
"middle",
"known",
"尚未學習",
"不熟悉",
"有印象",
"熟悉",
"已熟悉"

].includes(s);

}

function validNumber(n){

return typeof n==="number"&&
Number.isFinite(n)&&
n>=0;

}

function validate(raw){

if(typeof raw!=="string"){

throw new Error("備份格式錯誤。");

}

if(raw.length>10000000){

throw new Error("備份資料過大。");

}

var parsed;

try{

parsed=JSON.parse(raw);

}catch(e){

throw new Error("無法讀取 JSON 備份格式。");

}

if(!parsed||parsed.app!=="JapaneseLearning"){

throw new Error("不是日語進階 App 的備份檔。");

}

if(parsed.schema!==1){

throw new Error("不支援此備份格式版本。");

}

if(!isObject(parsed.data)){

throw new Error("找不到有效的學習資料。");

}

var clean={};

Object.keys(backupKeys).forEach(function(key){

if(!Object.prototype.hasOwnProperty.call(
parsed.data,key
))return;

var value=parsed.data[key];

if(typeof value!=="string"){

throw new Error(key+" 資料格式錯誤。");

}

if(key==="jpSRSVersion"){

if(!/^\d+\.\d+\.\d+$/.test(value)){

throw new Error("複習版本格式錯誤。");

}

clean[key]=value;

return;

}

var decoded;

try{

decoded=JSON.parse(value);

}catch(e){

throw new Error(
backupKeys[key]+" 無法解析。"
);

}

if(key==="jpQuizHistory"||key==="jpMockExamHistory"){

if(!Array.isArray(decoded)){

throw new Error("測驗紀錄格式錯誤。");

}

decoded.forEach(function(r){

if(
!isObject(r)||
!validNumber(r.date)||
!validNumber(r.total)||
!validNumber(r.correct)||
r.correct>r.total||
!Array.isArray(
key==="jpMockExamHistory"?r.details:r.answers
)
){

throw new Error("測驗紀錄內容錯誤。");

}

});

}else{

if(!isObject(decoded)){

throw new Error(
backupKeys[key]+" 格式錯誤。"
);

}

}

if(key==="jpProgress"){

Object.keys(decoded).forEach(function(k){

if(!validStatus(decoded[k])){

throw new Error("單字熟悉度格式錯誤。");

}

});

}

if(key==="jpSRS"){

Object.values(decoded).forEach(function(r){

if(
!isObject(r)||
!validNumber(r.due)
){

throw new Error("複習日期格式錯誤。");

}

});

}

if(key==="jpMistakes"){

if(
!isObject(decoded.records)||
!isObject(decoded.stats)||
!isObject(decoded.processed)
){

throw new Error("錯題本資料格式錯誤。");

}

}

if(key==="jpDailyLearning"){

if(
!isObject(decoded.goals)||
!isObject(decoded.days)||
!isObject(decoded.grammarDone)||
!isObject(decoded.processedQuiz)
){

throw new Error("每日學習紀錄格式錯誤。");

}

}

clean[key]=value;

});

if(!Object.keys(clean).length){

throw new Error("備份檔內沒有可還原的資料。");

}

return {

created:parsed.created,

version:parsed.version,

data:clean

};

}

function restore(raw,keepRecovery){

var backup;

try{

backup=validate(raw);

}catch(e){

alert(e.message);

return;

}

var labels=Object.keys(backup.data).map(
function(key){

return backupKeys[key];

});

var message=

"備份版本："+(backup.version||"未知")+"\n"+

"備份日期："+dateString(backup.created)+"\n\n"+

"即將還原：\n"+labels.join("\n")+

"\n\n此操作將覆蓋上述現有紀錄，確定繼續？";

if(!confirm(message))return;

var previous=createBackup();

try{

if(keepRecovery!==false){

localStorage.setItem(

recoveryKey,

JSON.stringify(previous)

);

}

Object.keys(backup.data).forEach(function(key){

localStorage.setItem(
key,
backup.data[key]
);

});

}catch(e){

var rollbackOK=true;

Object.keys(backupKeys).forEach(function(key){

try{

if(Object.prototype.hasOwnProperty.call(
previous.data,key
)){

localStorage.setItem(
key,previous.data[key]
);

}else{

localStorage.removeItem(key);

}

}catch(err){

rollbackOK=false;

}

});

alert(

rollbackOK?

"還原失敗，已嘗試恢復原始紀錄。":

"還原失敗且部分紀錄可能未恢復，請保留原始備份檔。"

);

location.reload();

return;

}

alert("還原完成，App 將重新載入。");

location.reload();

}

function restoreFile(file){

if(!file)return;

if(file.size>10000000){

alert("備份檔案過大。");

return;

}

var reader=new FileReader();

reader.onload=function(){

restore(String(reader.result),true);

};

reader.onerror=function(){

alert("無法讀取備份檔案。");

};

reader.readAsText(file);

}

function renderSummary(parent){

var card=box(parent);

text(card,"📊 目前可備份的資料","h3");

Object.keys(backupKeys).forEach(function(key){

var exists=localStorage.getItem(key)!==null;

text(

card,

(exists?"✅ ":"⬜ ")+backupKeys[key]

);

});

var last=localStorage.getItem(lastBackupKey);

text(

card,

"最近匯出紀錄："+

(last?dateString(Number(last)):"尚未備份"),

"small"

);

}

function renderBackup(c){

c.innerHTML="<h2>💾 學習紀錄備份與還原</h2>";

text(c,
"建議定期將備份儲存至 iCloud Drive 或其他安全位置。"
);

renderSummary(c);

var exportBox=box(c);

text(exportBox,"📤 匯出學習紀錄","h3");

button(exportBox,"下載 JSON 備份檔",function(){

exportFile();

},"green");

button(exportBox,"分享或儲存至檔案",function(){

shareBackup();

});

var area=document.createElement("textarea");

area.rows=6;

area.readOnly=true;

area.placeholder="備份文字將顯示於此";

area.style.width="100%";

area.style.boxSizing="border-box";

area.style.fontSize="14px";

button(exportBox,"產生文字備份",function(){

area.value=backupText();

});

button(exportBox,"複製備份文字",function(){

copyBackup(area);

});

exportBox.appendChild(area);

var importBox=box(c);

text(importBox,"📥 還原學習紀錄","h3");

text(importBox,
"還原會覆蓋備份檔包含的現有學習紀錄。"
);

var input=document.createElement("input");

input.type="file";

input.accept=".json,application/json";

input.style.display="none";

input.onchange=function(){

restoreFile(input.files[0]);

input.value="";

};

importBox.appendChild(input);

button(importBox,"選擇 JSON 備份檔",function(){

input.click();

},"green");

var paste=document.createElement("textarea");

paste.rows=6;

paste.placeholder="在此貼上之前儲存的備份文字";

paste.style.width="100%";

paste.style.boxSizing="border-box";

paste.style.fontSize="16px";

importBox.appendChild(paste);

button(importBox,"從文字還原",function(){

if(!paste.value.trim()){

alert("請先貼上備份文字。");

return;

}

restore(paste.value,true);

});

var recovery=localStorage.getItem(recoveryKey);

if(recovery){

var recoveryBox=box(c);

text(recoveryBox,"↩ 還原前紀錄","h3");

text(recoveryBox,
"系統保留最近一次還原前的學習資料。"
);

button(recoveryBox,"還原至上一次狀態",function(){

restore(recovery,false);

});

}

var note=box(c);

text(note,"⚠️ 備份注意事項","h3");

text(note,
"備份不包含教材本身，只包含個人學習紀錄。"
);

text(note,
"本功能不會自動上傳資料，也不會自動同步其他裝置。"
);

text(note,
"清除 Safari 網站資料前，請先確認備份檔已儲存。"
);

button(c,"返回首頁",function(){

show("home");

});

}

var originalShow=show;

show=function(p){

if(p==="backup"){

stopAudio();

page=p;

document.getElementById("level").style.display="none";

var c=document.getElementById("content");

renderBackup(c);

return;

}

originalShow.apply(this,arguments);

if(p==="dashboard"){

var c=document.getElementById("content");

var card=box(c);

text(card,"💾 學習紀錄管理","h3");

button(card,"備份與還原",function(){

show("backup");

});

}

};

button(

document.querySelector("nav"),

"💾 備份",

function(){

show("backup");

}

);

var footer=document.querySelector("footer");

if(footer){

footer.textContent="日語進階 V1.6.0";

}

})();
