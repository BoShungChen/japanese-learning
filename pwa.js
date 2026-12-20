(function(){

var version="2.5.0";

var registration=null;

var updating=false;

var cacheInfo=null;

var installPrompt=null;

var message="正在初始化離線功能";

var statusBar=document.createElement("div");

statusBar.style.padding="8px";

statusBar.style.fontSize="12px";

statusBar.style.textAlign="center";

statusBar.style.background="#e4eee7";

var header=document.querySelector("header");

if(header){

header.insertAdjacentElement(
"afterend",
statusBar
);

}

function text(parent,value,tag){

var el=document.createElement(
tag||"p"
);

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

function refreshStatus(){

var network=navigator.onLine?
"🟢 網路已連線":
"🟠 離線模式";

var offline=cacheInfo&&cacheInfo.ready?
"｜教材已備妥":
"｜"+message;

statusBar.textContent=network+offline;

statusBar.style.background=
navigator.onLine?
"#e4eee7":
"#ffe2b8";

}

window.addEventListener(
"online",
refreshStatus
);

window.addEventListener(
"offline",
refreshStatus
);

function refreshPage(){

refreshStatus();

if(page==="offlineSettings"){

show("offlineSettings");

}

}

function checkCache(){

return new Promise(function(resolve){

var worker=

navigator.serviceWorker.controller||

(registration&&registration.active);

if(!worker){

resolve(null);

return;

}

var channel=new MessageChannel();

var timeout=setTimeout(function(){

resolve(null);

},5000);

channel.port1.onmessage=function(event){

clearTimeout(timeout);

cacheInfo=event.data;

message=cacheInfo.ready?
"離線教材已完成":
"教材尚未完整";

refreshStatus();

resolve(cacheInfo);

};

worker.postMessage({

type:"CHECK_CACHE"

},[channel.port2]);

});

}

function updateAvailable(){

message="有新版本可以更新";

refreshPage();

}

function watchRegistration(reg){

if(reg.waiting){

updateAvailable();

}

reg.addEventListener(
"updatefound",
function(){

var worker=reg.installing;

if(!worker)return;

message="正在下載新版教材";

refreshPage();

worker.addEventListener(
"statechange",
function(){

if(worker.state==="installed"){

if(navigator.serviceWorker.controller){

updateAvailable();

}else{

message="離線教材已下載";

refreshPage();

}

}

if(worker.state==="activated"){

checkCache().then(refreshPage);

}

if(worker.state==="redundant"){

message="教材下載失敗，請重新檢查";

refreshPage();

}

});

});

}

async function register(){

if(!("serviceWorker" in navigator)){

message="此瀏覽器不支援離線功能";

refreshPage();

return;

}

try{

registration=

await navigator.serviceWorker.register(

"./sw.js",

{

scope:"./",

updateViaCache:"none"

}

);

watchRegistration(registration);

await navigator.serviceWorker.ready;

await checkCache();

refreshPage();

}catch(error){

message="離線初始化失敗";

refreshPage();

console.warn(error);

}

}

async function checkUpdate(){

if(!navigator.onLine){

alert("請先連接網路。");

return;

}

if(!registration){

await register();

}

if(!registration){

alert("目前無法啟用離線功能。");

return;

}

try{

await registration.update();

await checkCache();

if(registration.waiting){

message="有新版本可以更新";

}else if(registration.installing){

message="正在下載教材";

}else{

message="目前未發現新版教材";

}

refreshPage();

}catch(error){

alert("檢查更新失敗，請稍後再試。");

}

}

function installUpdate(){

if(!registration||
!registration.waiting){

alert("目前沒有已下載完成的新版本。");

return;

}

if(!confirm(

"更新將重新載入 App，請先完成目前的測驗。確定更新？"

))return;

updating=true;

registration.waiting.postMessage({

type:"SKIP_WAITING"

});

}

if("serviceWorker" in navigator){

navigator.serviceWorker.addEventListener(

"controllerchange",

function(){

if(updating){

location.reload();

}else{

checkCache().then(refreshPage);

}

}

);

}

window.addEventListener(

"beforeinstallprompt",

function(event){

event.preventDefault();

installPrompt=event;

}

);

function standalone(){

return window.matchMedia(

"(display-mode: standalone)"

).matches||

navigator.standalone===true;

}

async function installApp(){

if(standalone()){

alert("目前已使用獨立 App 模式。");

return;

}

if(installPrompt){

await installPrompt.prompt();

await installPrompt.userChoice;

installPrompt=null;

}else{

alert(

"iPhone 安裝方式：\n\n"+

"1. 使用 Safari 開啟網站\n"+

"2. 點擊分享按鈕\n"+

"3. 選擇加入主畫面\n"+

"4. 點擊新增"

);

}

}

function renderSettings(c){

c.innerHTML="<h2>📶 離線學習管理</h2>";

var card=box(c);

text(card,"目前狀態","h3");

text(card,

navigator.onLine?

"🟢 網路已連線":

"🟠 離線模式"

);

text(card,

"App 版本："+version

);

text(card,

"執行模式："+

(standalone()?"獨立 App":"瀏覽器")

);

text(card,message);

var cache=box(c);

text(cache,"📦 離線教材","h3");

if(cacheInfo){

text(cache,

"教材版本："+cacheInfo.version

);

text(cache,

"已快取："+cacheInfo.cached+

"/"+cacheInfo.total+" 個檔案"

);

var percent=Math.round(

cacheInfo.cached/

cacheInfo.total*100

);

var track=document.createElement("div");

track.style.height="14px";

track.style.background="#dce5df";

track.style.borderRadius="8px";

var bar=document.createElement("div");

bar.style.height="14px";

bar.style.background="#438866";

bar.style.borderRadius="8px";

bar.style.width=percent+"%";

track.appendChild(bar);

cache.appendChild(track);

text(cache,"完成率："+percent+"%");

text(cache,

cacheInfo.ready?

"✅ 離線教材已備妥":

"⚠️ 離線教材尚未完整"

);

}else{

text(cache,

"目前尚未取得教材快取資訊。"

);

}

button(cache,"檢查離線教材",function(){

checkCache().then(refreshPage);

});

button(cache,"檢查教材更新",function(){

checkUpdate();

},"green");

if(registration&&registration.waiting){

button(cache,"安裝新版本",function(){

installUpdate();

},"green");

}

var app=box(c);

text(app,"📱 安裝至手機","h3");

button(app,"加入主畫面",function(){

installApp();

});

text(app,

"iPhone 請使用 Safari 的分享功能加入主畫面。"

);

var note=box(c);

text(note,"離線使用注意事項","h3");

text(note,

"第一次使用必須連線下載完整教材。"

);

text(note,

"離線時可繼續學習、測驗及複習。"

);

text(note,

"日文朗讀是否可離線使用，取決於裝置的語音引擎。"

);

text(note,

"清除網站資料可能同時移除離線教材及學習紀錄。"

);

button(c,"備份學習紀錄",function(){

show("backup");

});

button(c,"返回首頁",function(){

show("home");

});

}

var originalShow=show;

show=function(p){

if(p==="offlineSettings"){

stopAudio();

page=p;

document.getElementById(
"level"
).style.display="none";

renderSettings(

document.getElementById("content")

);

return;

}

originalShow.apply(this,arguments);

};

button(

document.querySelector("nav"),

"📶 離線管理",

function(){

show("offlineSettings");

}

);

var footer=document.querySelector("footer");

if(footer){

footer.textContent=

"日語進階 V2.5.0";

}

refreshStatus();

register();

})();
