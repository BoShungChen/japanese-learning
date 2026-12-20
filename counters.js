(function(){

var digits=[
"れい","いち","に","さん","よん",
"ご","ろく","なな","はち","きゅう"
];

var kanji=[
"零","一","二","三","四",
"五","六","七","八","九"
];

var storageKey="jpCounterProgress";
var records={};

try{
records=JSON.parse(
localStorage.getItem(storageKey)||"{}"
)||{};
}catch(e){}

var data=[];

function add(category,jp,kana,meaning,note){

data.push({
id:category+":"+jp,
category:category,
jp:jp,
kana:kana,
meaning:meaning,
note:note||""
});

}

/* 數字轉換 */

function smallNumber(n){

var result="";

var thousand=Math.floor(n/1000);
var hundred=Math.floor(n%1000/100);
var ten=Math.floor(n%100/10);
var one=n%10;

if(thousand){

result+=thousand===1?"せん":
thousand===3?"さんぜん":
thousand===8?"はっせん":
digits[thousand]+"せん";

}

if(hundred){

result+=hundred===1?"ひゃく":
hundred===3?"さんびゃく":
hundred===6?"ろっぴゃく":
hundred===8?"はっぴゃく":
digits[hundred]+"ひゃく";

}

if(ten){

result+=ten===1?"じゅう":
digits[ten]+"じゅう";

}

if(one){

result+=digits[one];

}

return result;

}

function numberKana(value){

var s=String(value).trim();

if(!/^-?\d+(\.\d+)?$/.test(s)){
return "";
}

var negative=s.startsWith("-");

if(negative)s=s.slice(1);

var parts=s.split(".");
var integer=parts[0].replace(/^0+(?=\d)/,"");

if(integer.length>16)return "";

var units=["","まん","おく","ちょう"];
var groups=[];
var unitIndex=0;

while(integer.length){

var chunk=integer.slice(-4);

integer=integer.slice(0,-4);

var n=Number(chunk);

if(n){

groups.unshift(
smallNumber(n)+units[unitIndex]
);

}

unitIndex++;

}

var result=groups.join("")||"れい";

if(parts.length===2){

result+="てん";

result+=parts[1].split("").map(function(d){

return digits[Number(d)];

}).join("");

}

return (negative?"マイナス":"")+result;

}

function smallKanji(n){

var result="";

var units=[
[1000,"千"],
[100,"百"],
[10,"十"]
];

units.forEach(function(u){

var d=Math.floor(n/u[0]);

n%=u[0];

if(d){

result+=(d===1?"":kanji[d])+u[1];

}

});

if(n)result+=kanji[n];

return result;

}

function numberKanji(value){

var s=String(value).trim();

if(!/^-?\d+(\.\d+)?$/.test(s))return "";

var negative=s.startsWith("-");

if(negative)s=s.slice(1);

var parts=s.split(".");
var integer=parts[0].replace(/^0+(?=\d)/,"");

if(integer.length>16)return "";

var units=["","万","億","兆"];
var groups=[];
var i=0;

while(integer.length){

var chunk=integer.slice(-4);

integer=integer.slice(0,-4);

var n=Number(chunk);

if(n){

groups.unshift(
smallKanji(n)+units[i]
);

}

i++;

}

var result=groups.join("")||"零";

if(parts.length===2){

result+="点"+parts[1].split("").map(

function(d){

return kanji[Number(d)];

}

).join("");

}

return (negative?"マイナス":"")+result;

}

/* 基礎數字 */

for(var n=0;n<=10;n++){

add(
"numbers",
numberKanji(n),
numberKana(n),
String(n),
n===4?"四也可讀作し。":
n===7?"七也可讀作しち。":
n===9?"九也可讀作く。":
n===0?"零也常讀作ゼロ。":""
);

}

[
11,12,15,20,21,30,40,50,
60,70,80,90,100,200,300,
400,500,600,700,800,900,
1000,2000,3000,4000,5000,
6000,7000,8000,9000,
10000,100000,1000000,
10000000,100000000,
1000000000000

].forEach(function(n){

add(
"numbers",
numberKanji(n),
numberKana(n),
n.toLocaleString("zh-TW"),
"注意百、千的特殊音變。"
);

});

/* 量詞資料 */

var counters=[

["人","人數",[
"ひとり","ふたり","さんにん",
"よにん","ごにん","ろくにん",
"しちにん","はちにん","きゅうにん",
"じゅうにん"
]],

["本","細長物品",[
"いっぽん","にほん","さんぼん",
"よんほん","ごほん","ろっぽん",
"ななほん","はっぽん","きゅうほん",
"じゅっぽん"
]],

["枚","扁平物品",[
"いちまい","にまい","さんまい",
"よんまい","ごまい","ろくまい",
"ななまい","はちまい","きゅうまい",
"じゅうまい"
]],

["個","小型物品",[
"いっこ","にこ","さんこ",
"よんこ","ごこ","ろっこ",
"ななこ","はっこ","きゅうこ",
"じゅっこ"
]],

["台","車輛及機械",[
"いちだい","にだい","さんだい",
"よんだい","ごだい","ろくだい",
"ななだい","はちだい","きゅうだい",
"じゅうだい"
]],

["匹","小型動物",[
"いっぴき","にひき","さんびき",
"よんひき","ごひき","ろっぴき",
"ななひき","はっぴき","きゅうひき",
"じゅっぴき"
]],

["頭","大型動物",[
"いっとう","にとう","さんとう",
"よんとう","ごとう","ろくとう",
"ななとう","はっとう","きゅうとう",
"じゅっとう"
]],

["羽","鳥類",[
"いちわ","にわ","さんわ",
"よんわ","ごわ","ろくわ",
"ななわ","はちわ","きゅうわ",
"じゅうわ"
]],

["冊","書籍",[
"いっさつ","にさつ","さんさつ",
"よんさつ","ごさつ","ろくさつ",
"ななさつ","はっさつ","きゅうさつ",
"じゅっさつ"
]],

["回","次數",[
"いっかい","にかい","さんかい",
"よんかい","ごかい","ろっかい",
"ななかい","はっかい","きゅうかい",
"じゅっかい"
]],

["階","樓層",[
"いっかい","にかい","さんがい",
"よんかい","ごかい","ろっかい",
"ななかい","はっかい","きゅうかい",
"じゅっかい"
]],

["歳","年齡",[
"いっさい","にさい","さんさい",
"よんさい","ごさい","ろくさい",
"ななさい","はっさい","きゅうさい",
"じゅっさい"
]],

["杯","飲料杯數",[
"いっぱい","にはい","さんばい",
"よんはい","ごはい","ろっぱい",
"ななはい","はっぱい","きゅうはい",
"じゅっぱい"
]],

["隻","船舶",[
"いっせき","にせき","さんせき",
"よんせき","ごせき","ろくせき",
"ななせき","はっせき","きゅうせき",
"じゅっせき"
]],

["機","飛機及無人機",[
"いっき","にき","さんき",
"よんき","ごき","ろっき",
"ななき","はっき","きゅうき",
"じゅっき"
]],

["足","鞋襪",[
"いっそく","にそく","さんぞく",
"よんそく","ごそく","ろくそく",
"ななそく","はっそく","きゅうそく",
"じゅっそく"
]],

["着","衣服",[
"いっちゃく","にちゃく","さんちゃく",
"よんちゃく","ごちゃく","ろくちゃく",
"ななちゃく","はっちゃく","きゅうちゃく",
"じゅっちゃく"
]],

["軒","房屋及店家",[
"いっけん","にけん","さんげん",
"よんけん","ごけん","ろっけん",
"ななけん","はっけん","きゅうけん",
"じゅっけん"
]],

["件","事件及案件",[
"いっけん","にけん","さんけん",
"よんけん","ごけん","ろっけん",
"ななけん","はっけん","きゅうけん",
"じゅっけん"
]],

["つ","一般物品",[
"ひとつ","ふたつ","みっつ",
"よっつ","いつつ","むっつ",
"ななつ","やっつ","ここのつ",
"とお"
]]

];

counters.forEach(function(c){

c[2].forEach(function(kana,i){

var n=i+1;

var jp=c[0]==="つ"&&n===10?
"十":
numberKanji(n)+c[0];

add(
"counters",
jp,
kana,
n+"｜"+c[1],
"量詞："+c[0]+"。部分數字可能有其他通用讀法。"
);

});

});

add(
"counters",
"二十歳",
"はたち",
"20歲",
"特殊年齡讀法。"
);

/* 日期 */

var specialDays={

1:"ついたち",
2:"ふつか",
3:"みっか",
4:"よっか",
5:"いつか",
6:"むいか",
7:"なのか",
8:"ようか",
9:"ここのか",
10:"とおか",
14:"じゅうよっか",
20:"はつか",
24:"にじゅうよっか"

};

for(var d=1;d<=31;d++){

add(
"dates",
d+"日",
specialDays[d]||numberKana(d)+"にち",
"每月"+d+"日",
d===1?
"日期讀ついたち；一天的期間通常讀いちにち。":
"日期讀法。"
);

}

/* 月份 */

var months=[
"いちがつ","にがつ","さんがつ",
"しがつ","ごがつ","ろくがつ",
"しちがつ","はちがつ","くがつ",
"じゅうがつ","じゅういちがつ",
"じゅうにがつ"
];

months.forEach(function(k,i){

add(
"months",
(i+1)+"月",
k,
(i+1)+"月",
"注意四月、七月、九月的讀法。"
);

});

/* 星期 */

[
["月曜日","げつようび","星期一"],
["火曜日","かようび","星期二"],
["水曜日","すいようび","星期三"],
["木曜日","もくようび","星期四"],
["金曜日","きんようび","星期五"],
["土曜日","どようび","星期六"],
["日曜日","にちようび","星期日"]

].forEach(function(w){

add("weekdays",w[0],w[1],w[2]);

});

/* 小時 */

for(var h=0;h<=23;h++){

var reading=h===4?"よじ":
h===7?"しちじ":
h===9?"くじ":
h===14?"じゅうよじ":
h===17?"じゅうしちじ":
h===19?"じゅうくじ":
numberKana(h)+"じ";

add(
"time",
h+"時",
reading,
h+"點",
"注意4時、7時、9時的特殊讀法。"
);

}

/* 分鐘 */

function minuteKana(n){

var last=n%10;

var special={
1:"いっぷん",
2:"にふん",
3:"さんぷん",
4:"よんぷん",
5:"ごふん",
6:"ろっぷん",
7:"ななふん",
8:"はっぷん",
9:"きゅうふん"
};

if(n===0)return "れいふん";

if(last===0){

return numberKana(n).replace(
/じゅう$/,"じゅっ"
)+"ぷん";

}

var prefix=n-last;

return (prefix?numberKana(prefix):"")+
special[last];

}

for(var m=1;m<=59;m++){

add(
"time",
m+"分",
minuteKana(m),
m+"分鐘",
"注意ふん與ぷん的音變。"
);

}

/* 金額 */

[
1,5,10,50,100,500,1000,
1500,1980,2000,3000,5000,
10000,30000,100000

].forEach(function(n){

add(
"money",
n+"円",
numberKana(n)+"えん",
n.toLocaleString("zh-TW")+"日圓",
"金額讀法。"
);

});

/* 小數及百分比 */

[
["0.5","れいてんご","零點五"],
["1.25","いちてんにご","一點二五"],
["3.14","さんてんいちよん","三點一四"],
["10%","じゅうパーセント","百分之十"],
["25%","にじゅうごパーセント","百分之二十五"],
["50%","ごじゅうパーセント","百分之五十"],
["75%","ななじゅうごパーセント","百分之七十五"],
["100%","ひゃくパーセント","百分之百"],
["99.9%","きゅうじゅうきゅうてんきゅうパーセント","百分之九十九點九"]

].forEach(function(a){

add("decimal",a[0],a[1],a[2]);

});

/* 分類設定 */

var categories={

all:"全部教材",
numbers:"基礎及進階數字",
counters:"日文量詞",
dates:"日期",
months:"月份",
weekdays:"星期",
time:"時間及分鐘",
money:"金額",
decimal:"小數及百分比"

};

var labels={

new:"尚未學習",
weak:"不熟悉",
middle:"有印象",
known:"已熟悉"

};

var category="all";
var filter="all";
var counterFilter="all";
var keyword="";
var list=[];
var position=0;

var quizCount=20;
var questions=[];
var quizIndex=0;
var score=0;
var locked=false;
var selected="";
var wrong=[];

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

function shuffle(arr){

arr=arr.slice();

for(var i=arr.length-1;i>0;i--){

var j=Math.floor(Math.random()*(i+1));

var t=arr[i];
arr[i]=arr[j];
arr[j]=t;

}

return arr;

}

function status(a){

return records[a.id]||"new";

}

function save(a,value){

records[a.id]=value;

try{

localStorage.setItem(
storageKey,
JSON.stringify(records)
);

}catch(e){

alert("無法儲存學習紀錄。");

}

}

function categoryPool(){

return data.filter(function(a){

if(category!=="all"&&
a.category!==category)return false;

if(category==="counters"&&
counterFilter!=="all"&&
!a.jp.endsWith(counterFilter)){

if(!(counterFilter==="つ"&&a.jp==="十")){

return false;

}

}

return true;

});

}

function filtered(){

return categoryPool().filter(function(a){

if(filter!=="all"&&
status(a)!==filter)return false;

return !keyword||

[
a.jp,a.kana,a.meaning,a.note

].join(" ").includes(keyword);

});

}

function select(parent,title,options,value,change){

text(parent,title,"small");

var el=document.createElement("select");

el.style.width="100%";

options.forEach(function(o){

var option=document.createElement("option");

option.value=o[0];
option.textContent=o[1];

el.appendChild(option);

});

el.value=String(value);

el.onchange=function(){

change(el.value);

};

parent.appendChild(el);

}

function start(arr){

if(!arr.length){

alert("沒有符合條件的教材。");

return;

}

list=arr.slice();

position=0;

show("counterCard");

}

function renderHome(c){

c.innerHTML="<h2>🔢 數字及量詞學習</h2>";

text(c,"教材總數："+data.length+" 項");

var known=data.filter(function(a){

return status(a)==="known";

}).length;

text(c,"整體掌握率："+

Math.round(known/data.length*100)+"%",

"h3");

select(
c,
"教材分類",
Object.entries(categories),
category,
function(v){

category=v;

show("counters");

});

if(category==="counters"){

select(
c,
"量詞種類",
[["all","全部量詞"]].concat(

counters.map(function(a){

return [a[0],a[0]+"｜"+a[1]];

})

),
counterFilter,
function(v){

counterFilter=v;

show("counters");

});

}

select(c,"熟悉程度",[

["all","全部教材"],
["new","尚未學習"],
["weak","不熟悉"],
["middle","有印象"],
["known","已熟悉"]

],filter,function(v){

filter=v;

show("counters");

});

var input=document.createElement("input");

input.type="search";
input.placeholder="搜尋數字、假名、中文";
input.value=keyword;

input.style.width="100%";
input.style.boxSizing="border-box";
input.style.padding="12px";
input.style.fontSize="16px";

c.appendChild(input);

var count=text(
c,
"符合條件："+filtered().length+" 項"
);

input.oninput=function(){

keyword=input.value.trim();

count.textContent=
"符合條件："+filtered().length+" 項";

};

button(c,"開始學習",function(){

start(filtered());

},"green");

button(c,"隨機學習",function(){

start(shuffle(filtered()));

});

button(c,"教材總表",function(){

show("counterList");

});

button(c,"數字轉換工具",function(){

show("numberConverter");

});

var quiz=box(c);

text(quiz,"📝 專屬測驗","h3");

text(quiz,
"依教材分類出題，不受熟悉度及搜尋限制。",
"small");

select(quiz,"測驗題數",[

["10","10題"],
["20","20題"],
["30","30題"],
["50","50題"]

],quizCount,function(v){

quizCount=Number(v);

});

button(quiz,"開始測驗",startQuiz,"green");

}

function renderMaterial(parent,a){

text(parent,categories[a.category],"small");

var title=text(parent,a.jp,"h1");

title.style.textAlign="center";
title.style.fontSize="42px";

var kana=text(parent,a.kana,"h2");

kana.style.textAlign="center";

audioButtons(parent,a.kana);

text(parent,a.meaning,"h3");

if(a.note){

text(parent,"注意事項："+a.note);

}

}

function move(step){

if(!list.length)return;

position+=step;

show("counterCard");

window.scrollTo(0,0);

}

function renderCard(c){

c.innerHTML="<h2>🔢 數字及量詞學習</h2>";

button(c,"返回專區",function(){

show("counters");

});

if(!list.length){

text(c,"目前沒有待學習教材。");

return;

}

position=(position%list.length+list.length)%list.length;

var a=list[position];

text(c,(position+1)+" / "+list.length);

renderMaterial(c,a);

text(c,"目前狀態："+labels[status(a)]);

function rate(s){

save(a,s);

if(filter!=="all"&&filter!==s){

list.splice(position,1);

}else{

position++;

}

show("counterCard");

window.scrollTo(0,0);

}

button(c,"不熟悉",function(){

rate("weak");

},"red");

button(c,"有印象",function(){

rate("middle");

},"yellow");

button(c,"已熟悉",function(){

rate("known");

},"green");

var nav=document.createElement("div");

nav.className="navigation";

c.appendChild(nav);

button(nav,"◀ 上一個",function(){

move(-1);

});

button(nav,"下一個 ▶",function(){

move(1);

});

text(c,
"亦可點擊螢幕左右邊緣翻頁。",
"small");

}

/* 教材總表 */

var listLimit=50;

function renderList(c){

c.innerHTML="<h2>📚 數字及量詞總表</h2>";

button(c,"返回專區",function(){

listLimit=50;

show("counters");

});

var rows=filtered();

text(c,"共 "+rows.length+" 項教材");

rows.slice(0,listLimit).forEach(function(a){

var card=box(c);

text(card,a.jp+"｜"+a.kana,"h3");

text(card,a.meaning);

audioButtons(card,a.kana);

button(card,"學習此項",function(){

start([a]);

});

});

if(rows.length>listLimit){

button(c,"顯示更多",function(){

listLimit+=50;

show("counterList");

});

}

}

/* 數字轉換工具 */

function renderConverter(c){

c.innerHTML="<h2>🔢 日文數字轉換工具</h2>";

text(c,
"支援16位整數、負數及小數。");

var input=document.createElement("input");

input.type="text";
input.inputMode="decimal";
input.placeholder="例如：1234567";

input.style.width="100%";
input.style.boxSizing="border-box";
input.style.padding="15px";
input.style.fontSize="20px";

c.appendChild(input);

var unit=document.createElement("select");

[
["number","一般數字"],
["yen","日圓金額"],
["percent","百分比"]

].forEach(function(a){

var option=document.createElement("option");

option.value=a[0];
option.textContent=a[1];

unit.appendChild(option);

});

c.appendChild(unit);

var output=box(c);

function convert(){

output.innerHTML="";

var value=input.value.trim().replace(/,/g,"");

var kana=numberKana(value);
var jp=numberKanji(value);

if(!kana){

text(output,"請輸入有效數字。");

return;

}

if(unit.value==="yen"){

jp+="円";
kana+="えん";

}

if(unit.value==="percent"){

jp+="％";
kana+="パーセント";

}

text(output,jp,"h2");

text(output,kana,"h3");

audioButtons(output,kana);

}

button(c,"轉換日文讀法",convert,"green");

input.addEventListener("input",convert);

unit.onchange=convert;

button(c,"返回專區",function(){

show("counters");

});

}

/* 專屬測驗 */

function buildQuestions(){

var pool=categoryPool();

var result=[];

pool.forEach(function(a){

var candidates=pool.filter(function(b){

return b.category===a.category&&
b.id!==a.id&&
b.kana!==a.kana;

});

var distractors=Array.from(new Set(

candidates.map(function(b){

return b.kana;

})

));

if(distractors.length<3){

distractors=Array.from(new Set(

data.filter(function(b){

return b.kana!==a.kana;

}).map(function(b){

return b.kana;

})

));

}

if(distractors.length<3)return;

result.push({

item:a,

prompt:a.jp+" 的正確讀音是？",

correct:a.kana,

options:shuffle(

[a.kana].concat(
shuffle(distractors).slice(0,3)
)

)

});

});

return shuffle(result).slice(0,quizCount);

}

function startQuiz(){

questions=buildQuestions();

if(!questions.length){

alert("目前沒有足夠題目。");

return;

}

if(questions.length<quizCount){

if(!confirm(

"目前只有 "+questions.length+
" 題，是否開始？"

))return;

}

quizIndex=0;
score=0;
locked=false;
selected="";
wrong=[];

show("counterQuiz");

}

function renderQuiz(c){

if(quizIndex>=questions.length){

show("counterResult");

return;

}

var q=questions[quizIndex];

c.innerHTML="<h2>📝 數字及量詞測驗</h2>";

text(c,(quizIndex+1)+" / "+questions.length);

text(c,q.prompt,"h2");

text(c,q.item.meaning);

var buttons=[];

var feedback=document.createElement("div");

function showFeedback(){

buttons.forEach(function(b){

b.disabled=true;

if(b.textContent===q.correct){

b.className="green";

}else if(b.textContent===selected){

b.className="red";

}

});

feedback.innerHTML="";

text(feedback,

selected===q.correct?

"✅ 答對了！":"❌ 答錯了！",

"h3");

text(feedback,"正確答案："+q.correct);

renderMaterial(feedback,q.item);

button(feedback,

quizIndex===questions.length-1?

"查看成績":"下一題",

function(){

quizIndex++;

locked=false;
selected="";

show("counterQuiz");

window.scrollTo(0,0);

},"green");

}

q.options.forEach(function(option){

var b=document.createElement("button");

b.textContent=option;

b.style.width="100%";
b.style.padding="16px";
b.style.margin="8px 0";

b.onclick=function(){

if(locked)return;

locked=true;
selected=option;

if(option===q.correct){

score++;

}else{

save(q.item,"weak");

wrong.push({

question:q,
selected:option

});

}

showFeedback();

};

buttons.push(b);

c.appendChild(b);

});

c.appendChild(feedback);

if(locked)showFeedback();

button(c,"結束測驗",function(){

if(confirm("確定結束測驗？")){

show("counters");

}

});

}

function renderResult(c){

c.innerHTML="<h2>🎉 測驗完成</h2>";

var percent=questions.length?

Math.round(score/questions.length*100):0;

text(c,percent+" 分","h1");

text(c,"總題數："+questions.length);

text(c,"答對："+score);

text(c,"答錯："+(questions.length-score));

wrong.forEach(function(a){

var card=box(c);

text(card,a.question.prompt,"h3");

text(card,"你的答案："+a.selected);

text(card,"正確答案："+a.question.correct);

renderMaterial(card,a.question.item);

});

button(c,"重新測驗",startQuiz,"green");

button(c,"複習不熟悉教材",function(){

category="all";
filter="weak";
keyword="";

start(filtered());

});

button(c,"返回專區",function(){

show("counters");

});

}

/* 左右點擊翻頁 */

var touch=null;

document.addEventListener("touchstart",function(e){

touch=null;

if(page!=="counterCard")return;

if(e.touches.length!==1)return;

if(e.target.closest(

"button,a,input,select,textarea,label,summary"

))return;

var t=e.touches[0];

touch={

x:t.clientX,
y:t.clientY,
time:Date.now()

};

},{passive:true});

document.addEventListener("touchmove",function(e){

if(!touch)return;

if(e.touches.length!==1){

touch=null;

return;

}

var t=e.touches[0];

if(Math.abs(t.clientX-touch.x)>12||

Math.abs(t.clientY-touch.y)>12){

touch=null;

}

},{passive:true});

document.addEventListener("touchcancel",function(){

touch=null;

});

document.addEventListener("touchend",function(e){

if(!touch)return;

var start=touch;

touch=null;

if(page!=="counterCard"||!list.length)return;

if(Date.now()-start.time>350)return;

if(String(window.getSelection()).trim())return;

var end=e.changedTouches[0];

if(!end)return;

if(Math.abs(end.clientX-start.x)>12||

Math.abs(end.clientY-start.y)>12)return;

if(start.x<=window.innerWidth*0.1){

if(e.cancelable)e.preventDefault();

move(-1);

}else if(start.x>=window.innerWidth*0.9){

if(e.cancelable)e.preventDefault();

move(1);

}

},{passive:false});

/* App 整合 */

var originalShow=show;

show=function(p){

if([

"counters",
"counterCard",
"counterList",
"counterQuiz",
"counterResult",
"numberConverter"

].includes(p)){

stopAudio();

page=p;

document.getElementById("level").style.display="none";

var c=document.getElementById("content");

c.innerHTML="";

if(p==="counters")renderHome(c);

if(p==="counterCard")renderCard(c);

if(p==="counterList")renderList(c);

if(p==="counterQuiz")renderQuiz(c);

if(p==="counterResult")renderResult(c);

if(p==="numberConverter")renderConverter(c);

return;

}

originalShow.apply(this,arguments);

};

button(

document.querySelector("nav"),

"🔢 數字量詞",

function(){

show("counters");

}

);

var footer=document.querySelector("footer");

if(footer){

footer.textContent="日語進階 V2.3.0";

}

})();
