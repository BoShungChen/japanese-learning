const VERSION = "2.8.3";

const CACHE_NAME =
"japanese-learning-" + VERSION;

const BASE = self.registration.scope;

const FILES = [

"./",
"./index.html",
"./manifest.json",
"./icon.svg",

"./vocabulary.js",
"./conjugation.js",

"./grammar.js",
"./grammar-ui.js",

"./reading.js",
"./reading-ui.js",

"./srs.js",
"./swipe.js",
"./search.js",
"./quiz.js",
"./mistakes.js",
"./dashboard.js",
"./priority.js",
"./backup.js",
"./pwa.js",
"./adjective.js",
"./transitive.js",
"./mockexam.js",
"./keigo.js",
"./particle.js",
"./counters.js",
"./onomatopoeia.js",
"./idioms.js",
"./database.js",
"./grammar-quality.js",
"./grammar-compare.js",
"./grammar-srs.js",
"./grammar-quiz.js",
"./grammar-mistakes.js",
"./reading-enhance.js",
"./reading-quality.js"

];

const ASSETS = FILES.map(
file => new URL(file, BASE).href
);

const ASSET_SET = new Set(ASSETS);

/* 安裝離線教材 */

self.addEventListener("install", event => {

event.waitUntil(

(async () => {

const cache = await caches.open(
CACHE_NAME
);

const requests = ASSETS.map(
url => new Request(url, {
cache: "reload"
})
);

await cache.addAll(requests);

})()

);

});

/* 啟用新版本並清除舊快取 */

self.addEventListener("activate", event => {

event.waitUntil(

(async () => {

const keys = await caches.keys();

await Promise.all(

keys.filter(key =>

key.startsWith("japanese-learning-") &&
key !== CACHE_NAME

).map(key => caches.delete(key))

);

await self.clients.claim();

})()

);

});

/* 接收更新及快取檢查指令 */

self.addEventListener("message", event => {

if(!event.data)return;

if(event.data.type === "SKIP_WAITING"){

event.waitUntil(self.skipWaiting());

}

if(event.data.type === "CHECK_CACHE"){

event.waitUntil(

(async () => {

const cache = await caches.open(
CACHE_NAME
);

const results = await Promise.all(

ASSETS.map(url => cache.match(url))

);

const count = results.filter(
Boolean
).length;

if(event.ports && event.ports[0]){

event.ports[0].postMessage({

version: VERSION,

ready: count === ASSETS.length,

cached: count,

total: ASSETS.length

});

}

})()

);

}

});

/* 離線學習請求處理 */

self.addEventListener("fetch", event => {

const request = event.request;

if(request.method !== "GET")return;

const url = new URL(request.url);

if(url.origin !== self.location.origin)return;

if(!url.href.startsWith(BASE))return;

/* App 主頁面 */

if(request.mode === "navigate"){

event.respondWith(

(async () => {

const cache = await caches.open(
CACHE_NAME
);

const cached = await cache.match(

new URL("./index.html", BASE).href

);

if(cached)return cached;

try{

return await fetch(request);

}catch(error){

return new Response(

"目前無法開啟離線教材，請先連線完成快取。",

{

status:503,

headers:{

"Content-Type":
"text/plain;charset=UTF-8"

}

}

);

}

})()

);

return;

}

/* 讀取已快取的教材 */

if(ASSET_SET.has(url.href)){

event.respondWith(

(async () => {

const cache = await caches.open(
CACHE_NAME
);

const cached = await cache.match(
url.href
);

if(cached)return cached;

return fetch(request);

})()

);

}

});
