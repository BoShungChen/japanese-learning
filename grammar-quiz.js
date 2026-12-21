/* V2.7.8 Grammar Quiz */

(function(){

"use strict";

var VERSION="2.7.8";
var HISTORY="jpGrammarQuizHistory";
var SRS="jpGrammarSRS";

var levels=["N5","N4","N3","N2","N1"];

var config={
level:"all",
type:"mixed",
count:20
};

var types={
mixed:"混合測驗",
fill:"文法填空",
connection:"文法接續",
meaning:"中文意思",
compare:"相似文法辨識",
judge:"句子正誤判斷"
};

var questions=[];
var answers=[];
var position=0;
var selected=null;
var started=0;
var result=null;
var active=false;

// ====================
// 人工編寫題庫
// ====================

// 等級、題型、文法、題目、正解、干擾選項、解析

var manual=[

["N5","fill","～に（時間）",
"毎朝七時（　）起きます。",
"に",["で","を","へ"],
"具體的時間點通常使用助詞に。"],

["N5","fill","～で（場所）",
"図書館（　）勉強します。",
"で",["に","を","が"],
"動作發生的場所使用で。"],

["N5","fill","～がいます",
"部屋に猫が（　）。",
"います",["あります","します","なります"],
"人及動物的存在通常使用います。"],

["N5","fill","～てください",
"ここに名前を（　）ください。",
"書いて",["書く","書いた","書き"],
"請求句型使用動詞て形＋ください。"],

["N5","compare","～たいです",
"想表達自己想去日本，應使用哪個句子？",
"日本へ行きたいです。",
["日本へ行く欲しいです。",
"日本へ行きが欲しいです。",
"日本へ行って欲しいです。"],
"自己的行動願望使用動詞ます形語幹＋たい。"],

["N5","judge","～ています",
"今、本を読んでいます。",
"正確",["錯誤"],
"読んでいます表示正在閱讀。"],

["N5","judge","～てはいけません",
"ここで写真を撮るてはいけません。",
"錯誤",["正確"],
"應改為撮ってはいけません。"],

["N5","judge","～があります",
"机の上に本があります。",
"正確",["錯誤"],
"物品的存在使用あります。"],

["N4","fill","～たことがある",
"日本へ行った（　）があります。",
"こと",["もの","ところ","ため"],
"動詞た形＋ことがある表示曾經有過某種經驗。"],

["N4","fill","～ておく",
"明日の会議に備えて、資料を準備して（　）。",
"おきます",["みえます","なります","いけません"],
"ておく表示為了後續事情事先做好準備。"],

["N4","fill","～ようになる",
"練習して、日本語が話せる（　）なりました。",
"ように",["ために","そうに","ことを"],
"ようになる表示能力或狀態發生變化。"],

["N4","fill","～ために",
"留学する（　）、お金を貯めています。",
"ために",["せいで","ばかりに","にもかかわらず"],
"ために表示為了達成某項目的。"],

["N4","compare","～までに",
"表示最晚五點必須提交資料，應選哪一句？",
"五時までに資料を提出してください。",
["五時まで資料を読んでください。",
"五時から資料を提出してください。",
"五時ごろ資料を提出してください。"],
"までに表示完成期限，まで表示持續終點。"],

["N4","judge","～てある",
"机の上に資料が置いてあります。",
"正確",["錯誤"],
"他動詞て形＋ある表示人為安排後的結果狀態。"],

["N4","judge","～そうだ（樣態）",
"この料理はおいしいそうです。（想表達看起來很好吃）",
"錯誤",["正確"],
"樣態應使用おいしそうです。おいしいそうです表示傳聞。"],

["N4","judge","～ながら",
"音楽を聞きながら勉強します。",
"正確",["錯誤"],
"ながら接動詞ます形語幹，表示同時進行。"],

["N3","fill","～おかげで",
"先生の（　）、試験に合格できました。",
"おかげで",["せいで","くせに","どころか"],
"おかげで通常表示帶來正面結果的原因。"],

["N3","fill","～ざるを得ない",
"悪天候のため、計画を変更（　）。",
"せざるを得ない",
["するわけがない","することはない","しかねない"],
"ざるを得ない表示受到情況限制而不得不做。"],

["N3","fill","～にもかかわらず",
"大雨（　）、多くの人が参加しました。",
"にもかかわらず",["に従って","に限って","に基づいて"],
"にもかかわらず表示結果違反一般預期。"],

["N3","fill","～がち",
"忙しいと、朝食を抜き（　）です。",
"がち",["ずくめ","まみれ","どころ"],
"がち表示經常出現某種傾向，通常偏向負面。"],

["N3","compare","～とは限らない",
"想表達昂貴的東西未必比較好。",
"高い物が良いとは限らない。",
["高い物が良いに違いない。",
"高い物が良いに決まっている。",
"高い物が良いはずだ。"],
"とは限らない否定必然性，表示可能存在例外。"],

["N3","judge","～べきだ",
"規則を守るべきです。",
"正確",["錯誤"],
"動詞辭書形＋べきだ表示應該採取的行動。"],

["N3","judge","～ずに",
"朝ご飯を食べないずに出かけました。",
"錯誤",["正確"],
"應使用食べずに，而不是食べないずに。"],

["N3","judge","～に伴って",
"人口の増加に伴って交通量も増えました。",
"正確",["錯誤"],
"に伴って表示伴隨某種變化而產生另一項變化。"],

["N2","fill","～に基づいて",
"調査結果（　）、判断します。",
"に基づいて",["に反して","をよそに","に限らず"],
"に基づいて表示以資料、證據或事實作為依據。"],

["N2","fill","～あげく",
"長時間待った（　）、公演は中止になりました。",
"あげく",["そばから","ながら","がてら"],
"あげく表示經過一段過程後，通常得到不理想的結果。"],

["N2","fill","～だけあって",
"経験豊富な技術者（　）、対応が的確です。",
"だけあって",["ばかりに","をよそに","に反して"],
"だけあって表示結果符合對前項的期待。"],

["N2","fill","～かねる",
"そのご要望には応じ（　）。",
"かねます",["がちです","ずくめです","まみれです"],
"かねる常用於正式或委婉的拒絕。"],

["N2","compare","～づらい",
"想強調心理上難以說出實話。",
"本当のことは言いづらい。",
["本当のことは言い切った。",
"本当のことは言い直した。",
"本当のことは言い続けた。"],
"づらい常表示身體或心理上的困難。"],

["N2","judge","～に際して",
"契約の締結に際して、内容を確認します。",
"正確",["錯誤"],
"に際して表示在重要事件發生之際。"],

["N2","judge","～に違いない",
"彼は事情を知っているに違いない。",
"正確",["錯誤"],
"に違いない表示高度確信。"],

["N2","judge","～をめぐって",
"新制度をめぐってに議論しています。",
"錯誤",["正確"],
"をめぐって後面不需要再加助詞に。"],

["N1","fill","～を余儀なくされる",
"悪天候により、作業の中断を（　）。",
"余儀なくされた",["禁じ得なかった","ものともしなかった","踏まえた"],
"を余儀なくされる表示受到外在情況影響而被迫採取行動。"],

["N1","fill","～ともあろうものが",
"責任者（　）、確認を怠るとは。",
"ともあろうものが",["に即して","を皮切りに","を兼ねて"],
"表示身為具有某種身分的人，竟然做出不相稱的行為。"],

["N1","fill","～かたわら",
"会社で働く（　）、大学で研究を続けている。",
"かたわら",["そばから","や否や","が早いか"],
"かたわら表示長期並行進行的活動。"],

["N1","fill","～なくしては",
"関係者の協力（　）、この計画は実現できない。",
"なくしては",["をよそに","に引き換え","に先駆けて"],
"なくしては表示不可缺少的必要條件。"],

["N1","compare","～そばから",
"想強調剛記住就又忘記的反覆情況。",
"覚えたそばから忘れてしまう。",
["覚えるかたわら忘れてしまう。",
"覚えるに即して忘れてしまう。",
"覚えるをもって忘れてしまう。"],
"そばから常表示令人困擾的反覆情況。"],

["N1","judge","～べからず",
"関係者以外、立ち入るべからず。",
"正確",["錯誤"],
"べからず是具有正式或古典色彩的禁止表達。"],

["N1","judge","～ずして",
"努力せずして成功は得られない。",
"正確",["錯誤"],
"ずして表示不經過某項必要行動。"],

["N1","judge","～に堪えない",
"見るを堪えない光景だ。",
"錯誤",["正確"],
"正確接續為見るに堪えない。"]

];

// ====================
// 資料庫工具
// ====================

function normalize(value){

return String(value||"")
.normalize("NFKC")
.replace(/\s+/g,"")
.replace(/[～〜~]/g,"～")
.trim();

}

function validRow(row){

return Array.isArray(row)&&
row.length===8&&
row.every(function(v){

return typeof v==="string"&&
v.trim().length>0;

});

}

function getGrammar(){

var list=[];
var seen=new Set();

levels.forEach(function(level){

var rows=[];

if(typeof grammarList==="function"){

rows=grammarList(level)||[];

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

rows.forEach(function(row){

if(!validRow(row))return;

var key=level+":"+normalize(row[0]);

if(seen.has(key))return;

seen.add(key);

list.push({

level:level,
key:key,
row:row

});

});

});

return list;

}

function shuffle(list){

for(var i=list.length-1;i>0;i--){

var j=Math.floor(Math.random()*(i+1));

var temp=list[i];
list[i]=list[j];
list[j]=temp;

}

return list;

}

function load(key,fallback){

try{

var data=JSON.parse(
localStorage.getItem(key)||"null"
);

return data===null?fallback:data;

}catch(error){

return fallback;

}

}

function save(key,value){

try{

localStorage.setItem(
key,JSON.stringify(value)
);

return true;

}catch(error){

return false;

}

}

// ====================
// 自動出題
// ====================

function autoQuestion(item,pool,type){

var field=type==="meaning"?1:2;

var correct=item.row[field];

var seen=new Set([normalize(correct)]);

var distractors=[];

var candidates=shuffle(

pool.filter(function(other){

return other.key!==item.key;

})

);

for(var i=0;i<candidates.length;i++){

var value=candidates[i].row[field];

var key=normalize(value);

if(seen.has(key))continue;

seen.add(key);
distractors.push(value);

if(distractors.length===3)break;

}

if(distractors.length<3)return null;

return {

id:type+":"+item.key,
type:type,
level:item.level,
key:item.key,
pattern:item.row[0],

prompt:item.row[0]+
(type==="meaning"?
" 的中文意思是？":
" 的正確接續方式是？"),

correct:correct,

options:shuffle(
[correct].concat(distractors)
),

explanation:item.row[7],
example:item.row[3],
translation:item.row[4]

};

}

function buildQuestions(){

var all=getGrammar();

var pool=all.filter(function(item){

return config.level==="all"||
item.level===config.level;

});

var result=[];

manual.forEach(function(row,index){

if(config.level!=="all"&&
row[0]!==config.level)return;

if(config.type!=="mixed"&&
config.type!==row[1])return;

var match=all.find(function(item){

return item.level===row[0]&&
normalize(item.row[0])===normalize(row[2]);

});

result.push({

id:"manual:"+index,
level:row[0],
type:row[1],
pattern:row[2],
key:match?match.key:null,
prompt:row[3],
correct:row[4],
options:shuffle([row[4]].concat(row[5])),
explanation:row[6],
example:"",
translation:""

});

});

pool.forEach(function(item){

["meaning","connection"]
.forEach(function(type){

if(config.type!=="mixed"&&
config.type!==type)return;

var sameLevel=pool.filter(function(other){

return other.level===item.level;

});

var q=autoQuestion(item,sameLevel,type);

if(q)result.push(q);

});

});

if(config.type!=="mixed"){

return shuffle(result)
.slice(0,config.count);

}

// 混合測驗平均分配題型

var buckets={};

["fill","connection","meaning","compare","judge"]
.forEach(function(type){

buckets[type]=shuffle(

result.filter(function(q){

return q.type===type;

})

);

});

var mixed=[];

while(mixed.length<config.count){

var added=false;

shuffle(Object.keys(buckets))
.forEach(function(type){

if(mixed.length>=config.count)return;

if(buckets[type].length){

mixed.push(buckets[type].pop());
added=true;

}

});

if(!added)break;

}

return shuffle(mixed);

}

// ====================
// SRS錯題整合
// ====================

function markWeak(q){

if(!q.key)return true;

var records=load(SRS,{});

if(!records||
typeof records!=="object"||
Array.isArray(records)){

return false;

}

var old=records[q.key]||{};

var due=new Date();

due.setDate(due.getDate()+1);
due.setHours(0,0,0,0);

records[q.key]={

status:"weak",
streak:0,
reviews:(Number(old.reviews)||0)+1,
last:Date.now(),
due:due.getTime(),
interval:1

};

return save(SRS,records);

}

// ====================
// UI工具
// ====================

function el(tag,parent,value){

var node=document.createElement(tag);

if(value!==undefined){

node.textContent=value;

}

if(parent)parent.appendChild(node);

return node;

}

function btn(parent,value,action){

var b=el("button",parent,value);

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

// ====================
// 測驗首頁
// ====================

function renderHome(c){

el("h2",c,"📝 文法專項測驗");

el("p",c,
"透過文法填空、接續及相似文法辨識，加強實際運用能力。");

var box=panel(c);

el("h3",box,"測驗設定");

el("p",box,"測驗等級");

select(box,

[["all","全部等級"]].concat(

levels.map(function(level){

return [level,level];

})

),config.level,function(value){

config.level=value;

});

el("p",box,"測驗類型");

select(box,

Object.keys(types).map(function(key){

return [key,types[key]];

}),config.type,function(value){

config.type=value;

});

el("p",box,"測驗題數");

select(box,

[10,20,30,50].map(function(n){

return [String(n),n+"題"];

}),String(config.count),function(value){

config.count=Number(value);

});

btn(box,"開始測驗",startQuiz);

btn(c,"📊 歷史成績",function(){

show("grammarQuizHistory");

});

el("small",c,
"題庫不足時，將依實際可用題數出題，不重複填補。");

}

// ====================
// 開始測驗
// ====================

function startQuiz(){

questions=buildQuestions();

if(!questions.length){

alert("目前沒有符合條件的題目");

return;

}

answers=[];
position=0;
selected=null;
started=Date.now();
active=true;
result=null;

show("grammarQuizPlay");

}

// ====================
// 答題頁面
// ====================

function renderQuestion(c){

var q=questions[position];

if(!q)return;

el("h2",c,"文法測驗");

el("p",c,

q.level+"｜"+types[q.type]+
"｜"+(position+1)+"/"+questions.length

);

var bar=el("div",c);

bar.style.height="10px";
bar.style.background="#e1e6e1";
bar.style.borderRadius="8px";

var fill=el("div",bar);

fill.style.height="100%";
fill.style.width=

(position+1)/questions.length*100+"%";

fill.style.background="#367354";

var box=panel(c);

var prompt=el("h3",box,q.prompt);

prompt.style.lineHeight="1.7";

q.options.forEach(function(option,index){

var b=btn(box,

String.fromCharCode(65+index)+
"．"+option,

function(){

submitAnswer(option);

});

b.style.display="block";
b.style.width="100%";
b.style.textAlign="left";
b.style.margin="8px 0";
b.style.whiteSpace="normal";

if(selected!==null){

b.disabled=true;

if(option===q.correct){

b.style.background="#c7ebce";
b.style.color="#164d25";

}else if(option===selected){

b.style.background="#ffd0d0";
b.style.color="#8b2020";

}

}

});

if(selected!==null){

var correct=selected===q.correct;

var feedback=panel(c);

feedback.style.background=
correct?"#e4f5e7":"#fff0e6";

el("h3",feedback,

correct?"✓ 答對了":"✗ 答錯了"

);

el("p",feedback,"正確答案："+q.correct);

el("p",feedback,"解析："+q.explanation);

if(q.example){

el("p",feedback,q.example);

el("p",feedback,q.translation);

btn(feedback,"🔊 例句朗讀",function(){

if(typeof speak==="function"){

speak(q.example,1);

}

});

}

btn(c,

position===questions.length-1?
"查看成績":"下一題 ▶",

function(){

if(position===questions.length-1){

finishQuiz();

}else{

position++;
selected=null;

show("grammarQuizPlay");

}

});

}

btn(c,"結束測驗",function(){

if(confirm("確定結束並查看目前成績？")){

finishQuiz();

}

});

}

function submitAnswer(option){

if(selected!==null)return;

var q=questions[position];

selected=option;

var correct=option===q.correct;

answers.push({

id:q.id,
type:q.type,
level:q.level,
key:q.key,
pattern:q.pattern,
prompt:q.prompt,
selected:option,
correct:q.correct,
isCorrect:correct,
explanation:q.explanation,
options:q.options.slice(),
example:q.example,
translation:q.translation

});

show("grammarQuizPlay");

}

// ====================
// 測驗結果
// ====================

function finishQuiz(){

if(!active)return;

active=false;

var correct=answers.filter(function(a){

return a.isCorrect;

}).length;

var failedSRS=0;
var updated=new Set();

answers.forEach(function(a){

if(a.isCorrect||!a.key||
updated.has(a.key))return;

updated.add(a.key);

if(!markWeak(a))failedSRS++;

});

result={

date:Date.now(),
level:config.level,
type:config.type,
planned:questions.length,
total:answers.length,
correct:correct,

accuracy:answers.length?

Math.round(correct/answers.length*100):

0,

seconds:Math.floor(
(Date.now()-started)/1000
),

answers:answers.slice()

};

var history=load(HISTORY,[]);

if(!Array.isArray(history))history=[];

history.unshift(result);

if(!save(HISTORY,history.slice(0,100))){

alert("測驗完成，但歷史紀錄儲存失敗");

}

if(failedSRS){

alert("部分錯題未能寫入智能複習紀錄");

}

show("grammarQuizResult");

}

function renderResult(c){

if(!result){

show("grammarQuiz");

return;

}

el("h2",c,"📊 文法測驗成績");

var box=panel(c);

el("h1",box,result.accuracy+"%");

el("p",box,

"答對："+result.correct+
" / "+result.total

);

el("p",box,

"未作答："+(result.planned-result.total)

);

el("p",box,

"測驗時間："+result.seconds+"秒"

);

var stats={};

result.answers.forEach(function(a){

if(!stats[a.type]){

stats[a.type]={total:0,correct:0};

}

stats[a.type].total++;

if(a.isCorrect)stats[a.type].correct++;

});

el("h3",c,"各題型正確率");

Object.keys(stats).forEach(function(type){

var s=stats[type];

var p=panel(c);

el("strong",p,types[type]);

el("p",p,

s.correct+"/"+s.total+
"｜"+Math.round(s.correct/s.total*100)+"%"

);

});

btn(c,"查看錯題",function(){

show("grammarQuizWrong");

});

btn(c,"再測驗一次",startQuiz);

btn(c,"返回測驗首頁",function(){

show("grammarQuiz");

});

}

// ====================
// 錯題解析
// ====================

function renderWrong(c){

el("h2",c,"本次文法錯題");

var wrong=result?

result.answers.filter(function(a){

return !a.isCorrect;

}):[];

el("p",c,"共"+wrong.length+"題");

if(!wrong.length){

el("p",c,"本次沒有答錯的題目。");

}

wrong.forEach(function(a){

var box=panel(c);

el("strong",box,

a.level+"｜"+a.pattern

);

el("p",box,a.prompt);

el("p",box,"你的答案："+a.selected);

el("p",box,"正確答案："+a.correct);

el("p",box,"解析："+a.explanation);

if(a.example){

el("p",box,a.example);

el("p",box,a.translation);

}

});

btn(c,"返回成績",function(){

show("grammarQuizResult");

});

}

// ====================
// 歷史紀錄
// ====================

function renderHistory(c){

el("h2",c,"文法測驗歷史");

var history=load(HISTORY,[]);

if(!Array.isArray(history))history=[];

el("p",c,"共"+history.length+"筆紀錄");

history.forEach(function(item){

var box=panel(c);

el("strong",box,

new Date(item.date)
.toLocaleString("zh-TW")

);

el("p",box,

item.level+"｜"+types[item.type]

);

el("p",box,

"正確率："+item.accuracy+"%"

);

el("p",box,

"答對："+item.correct+"/"+item.total

);

btn(box,"查看成績",function(){

result=item;

show("grammarQuizResult");

});

});

btn(c,"返回",function(){

show("grammarQuiz");

});

}

// ====================
// 整合原有App
// ====================

if(typeof show==="function"){

var originalShow=show;

show=function(p){

if(active&&p!=="grammarQuizPlay"){

if(!confirm("離開將放棄本次未完成測驗，確定離開？")){

return;

}

active=false;

}

var pages=[

"grammarQuiz",
"grammarQuizPlay",
"grammarQuizResult",
"grammarQuizWrong",
"grammarQuizHistory"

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

if(!c)return;

c.innerHTML="";

if(p==="grammarQuiz"){

renderHome(c);

}else if(p==="grammarQuizPlay"){

renderQuestion(c);

}else if(p==="grammarQuizResult"){

renderResult(c);

}else if(p==="grammarQuizWrong"){

renderWrong(c);

}else if(p==="grammarQuizHistory"){

renderHistory(c);

}

};

}

var nav=document.querySelector("nav");

if(nav&&!document.getElementById("grammarQuizNav")){

var b=btn(nav,"📝 文法測驗",function(){

show("grammarQuiz");

});

b.id="grammarQuizNav";

}

var footer=document.querySelector("footer");

if(footer){

footer.textContent="日語進階 V"+VERSION;

}

console.log(

"V"+VERSION+" 文法測驗已載入",
"人工題庫："+manual.length

);

})();
