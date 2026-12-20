(function(){

var storageKey="jpMistakes";

var db={
records:{},
processed:{},
stats:{}
};

try{

var saved=JSON.parse(
localStorage.getItem(storageKey)||"null"
);

if(saved&&saved.records){

db=saved;

db.processed=db.processed||{};

db.stats=db.stats||{};

}

}catch(e){}

var filter={
level:"all",
type:"all",
status:"pending"
};

var types={

adjective:"形容詞活用",

jp:"日文選中文",
cn:"中文選日文",
kana:"漢字選假名",
kanji:"假名選漢字",
verb:"動詞活用",
grammar:"文法填空",
listen:"聽力測驗",
mixed:"綜合測驗"
};

var queue=[];

var position=0;

var correctCount=0;

var locked=false;

var currentOptions=[];

function save(){

try{

localStorage.setItem(
storageKey,
JSON.stringify(db)
);

}catch(e){

alert("目前無法儲存錯題紀錄。");

}

}

function text(parent,value,tag){

var el=document.createElement(tag||"p");

el.textContent=value;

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

function getWord(key){

if(!key)return null;

return items().find(function(a){

return a.key===key;

})||null;

}

function getPOS(a){

var item=getWord(a.key);

if(!item){

return a.type==="grammar"?
"文法":"其他";

}

var pos=item.w[4]||"";

if(/五段|第一類/.test(pos)){
return "五段動詞";
}

if(/一段|第二類/.test(pos)){
return "一段動詞";
}

if(/變格|第三類|サ變|カ變/.test(pos)){
return "不規則動詞";
}

if(/な形容詞|形容動詞/.test(pos)){
return "な形容詞";
}

if(/い形容詞|^形容詞$/.test(pos)){
return "い形容詞";
}

if(pos.includes("副詞")){
return "副詞";
}

if(pos.includes("名詞")){
return "名詞";
}

if(pos.includes("動詞")){
return "其他動詞";
}

return pos||"其他";

}

function addStat(group,name,correct){

var key=group+":"+name;

if(!db.stats[key]){

db.stats[key]={
group:group,
name:name,
total:0,
correct:0
};

}

db.stats[key].total++;

if(correct){

db.stats[key].correct++;

}

}

function recordAnswer(a,time){

var id=a.id;

if(!id)return;

addStat("level",a.level,a.isCorrect);

addStat("type",a.type,a.isCorrect);

addStat("pos",getPOS(a),a.isCorrect);

if(a.type==="verb"){

var match=a.prompt.match(/「(.+?)」/);

if(match){

addStat(
"verb",
match[1],
a.isCorrect
);

}

}

var r=db.records[id];

if(!r&&a.isCorrect)return;

if(!r){

r={
id:id,
level:a.level,
type:a.type,
prompt:a.prompt,
correct:a.correct,
explanation:a.explanation,
key:a.key||null,
word:a.word||null,
wrong:0,
right:0,
streak:0,
mastered:false,
last:time,
lastWrong:0,
selected:"",
distractors:[]
};

}

r.last=time;

if(a.isCorrect){

r.right++;

r.streak++;

r.mastered=r.streak>=3;

}else{

r.wrong++;

r.streak=0;

r.mastered=false;

r.lastWrong=time;

r.selected=a.selected;

if(
a.selected&&
a.selected!==a.correct&&
!r.distractors.includes(a.selected)
){

r.distractors.push(a.selected);

}

}

db.records[id]=r;

}

function syncHistory(){

var history=[];

try{

history=JSON.parse(
localStorage.getItem("jpQuizHistory")||"[]"
)||[];

}catch(e){}

if(!Array.isArray(history))return;

history.slice().reverse().forEach(function(r){

var id=String(r.date);

if(db.processed[id])return;

(r.answers||[]).forEach(function(a){

recordAnswer(a,r.date);

});

db.processed[id]=true;

});

save();

}

function allRecords(){

return Object.values(db.records);

}

function filtered(){

return allRecords().filter(function(r){

if(
filter.level!=="all"&&
r.level!==filter.level
)return false;

if(
filter.type!=="all"&&
r.type!==filter.type
)return false;

if(
filter.status==="pending"&&
r.mastered
)return false;

if(
filter.status==="mastered"&&
!r.mastered
)return false;

return true;

}).sort(function(a,b){

return b.wrong-a.wrong||
b.lastWrong-a.lastWrong;

});

}

function select(parent,title,key,options){

text(parent,title,"small");

var el=document.createElement("select");

el.style.width="100%";

options.forEach(function(o){

var option=document.createElement("option");

option.value=o[0];

option.textContent=o[1];

el.appendChild(option);

});

el.value=filter[key];

el.onchange=function(){

filter[key]=el.value;

show("mistakes");

};

parent.appendChild(el);

}

function progressBar(parent,value){

var track=document.createElement("div");

track.style.height="12px";

track.style.background="#dce5df";

track.style.borderRadius="8px";

var bar=document.createElement("div");

bar.style.height="12px";

bar.style.borderRadius="8px";

bar.style.background=
value>=80?"#438866":
value>=60?"#d9a441":
"#cc6666";

bar.style.width=value+"%";

track.appendChild(bar);

parent.appendChild(track);

}

function renderRecord(parent,r){

var box=document.createElement("div");

box.className="example";

text(
box,
r.level+"｜"+(types[r.type]||r.type),
"small"
);

text(box,r.prompt,"h3");

text(box,"正確答案："+r.correct);

text(box,"上次錯誤答案："+r.selected);

text(box,r.explanation);

text(box,"累計答錯："+r.wrong+" 次");

text(box,"累計答對："+r.right+" 次");

var percent=Math.min(
100,
Math.round(r.streak/3*100)
);

text(
box,
r.mastered?
"🟢 已掌握":
"掌握進度："+percent+"%"
);

progressBar(box,percent);

if(r.word){

audioButtons(box,r.word);

}

var item=getWord(r.key);

if(item){

text(box,item.w[5]);

text(box,item.w[6]);

audioButtons(box,item.w[5]);

}

text(
box,
"最近答錯："+new Date(
r.lastWrong
).toLocaleString("zh-TW"),
"small"
);

button(box,"單題重考",function(){

startReview([r]);

});

parent.appendChild(box);

}

function renderMistakes(c){

syncHistory();

var all=allRecords();

var pending=all.filter(function(r){

return !r.mastered;

});

var mastered=all.filter(function(r){

return r.mastered;

});

c.innerHTML="<h2>📕 專屬錯題本</h2>";

text(c,"累計錯題："+all.length+" 題");

text(c,"待加強："+pending.length+" 題");

text(c,"已掌握："+mastered.length+" 題");

button(c,"📊 弱點分析",function(){

show("weakness");

});

var controls=document.createElement("details");

controls.open=true;

controls.innerHTML="<summary>篩選條件</summary>";

select(controls,"JLPT 等級","level",[

["all","全部等級"],
["N5","N5"],
["N4","N4"],
["N3","N3"],
["N2","N2"],
["N1","N1"]

]);

select(controls,"測驗類型","type",

[["all","全部類型"]].concat(

Object.keys(types).filter(function(k){

return k!=="mixed";

}).map(function(k){

return [k,types[k]];

})

));

select(controls,"掌握程度","status",[

["pending","待加強"],
["mastered","已掌握"],
["all","全部錯題"]

]);

c.appendChild(controls);

var list=filtered();

text(c,"符合條件："+list.length+" 題","h3");

if(!list.length){

text(c,"目前沒有符合條件的錯題。");

return;

}

button(c,"重考全部符合條件的錯題",function(){

startReview(list);

},"green");

button(c,"隨機重考10題",function(){

startReview(shuffle(list).slice(0,10));

});

button(c,"隨機重考20題",function(){

startReview(shuffle(list).slice(0,20));

});

list.forEach(function(r){

renderRecord(c,r);

});

}

function getOptions(r){

var field={
jp:3,
cn:0,
kana:1,
kanji:0,
listen:3
}[r.type];

var pool=[];

if(typeof field==="number"){

var item=getWord(r.key);

if(item){

pool=items().filter(function(a){

return a.level===r.level&&
a.w[0]!==item.w[0]&&
a.w[1]!==item.w[1]&&
a.w[3]!==item.w[3];

}).map(function(a){

return a.w[field];

});

}

}

if(r.type==="verb"){

var item=getWord(r.key);

if(
item&&
typeof conjugate==="function"
){

var forms=conjugate(
item.w[0],
item.w[4]
);

if(forms){

pool=Object.values(forms);

}

}

}

pool=pool.concat(r.distractors||[]);

pool=Array.from(new Set(pool)).filter(
function(v){

return typeof v==="string"&&
v.trim()&&
v!==r.correct;

});

if(pool.length<3){

return null;

}

return shuffle(

[r.correct].concat(
shuffle(pool).slice(0,3)
)

);

}

function startReview(list){

queue=shuffle(list);

position=0;

correctCount=0;

locked=false;

currentOptions=[];

show("mistakePlay");

}

function normalizeAnswer(s){

return String(s||"")
.normalize("NFKC")
.trim()
.replace(/\s+/g,"");

}

function renderPlay(c){

if(position>=queue.length){

show("mistakeResult");

return;

}

var r=queue[position];

c.innerHTML="<h2>📕 錯題重考</h2>";

text(
c,
"第 "+(position+1)+
" / "+queue.length+" 題"
);

progressBar(
c,
(position+1)/queue.length*100
);

text(c,r.level+"｜"+types[r.type]);

text(c,r.prompt,"h2");

if(r.type==="listen"&&r.word){

audioButtons(c,r.word);

}

var result=document.createElement("div");

var options=getOptions(r);

var controls=[];

function submit(answer){

if(locked)return;

if(!String(answer).trim())return;

locked=true;

var correct=

normalizeAnswer(answer)===

normalizeAnswer(r.correct);

if(correct)correctCount++;

recordAnswer({

id:r.id,
type:r.type,
level:r.level,
prompt:r.prompt,
correct:r.correct,
selected:answer,
isCorrect:correct,
explanation:r.explanation,
key:r.key,
word:r.word

},Date.now());

save();

controls.forEach(function(el){

el.disabled=true;

if(el.tagName==="BUTTON"){

if(el.textContent===r.correct){

el.className="green";

}else if(el.textContent===answer){

el.className="red";

}

}

});

text(
result,
correct?"✓ 答對了！":"✗ 答錯了！",
"h3"
);

text(result,"正確答案："+r.correct);

text(result,r.explanation);

text(
result,
"連續答對："+r.streak+" 次"
);

if(r.mastered){

text(result,"🎉 此題已掌握！");

}

if(r.word){

audioButtons(result,r.word);

}

button(result,

position===queue.length-1?
"查看結果":"下一題",

function(){

position++;

locked=false;

show("mistakePlay");

window.scrollTo(0,0);

},"green");

}

if(options){

options.forEach(function(option){

var b=document.createElement("button");

b.textContent=option;

b.style.width="100%";

b.style.display="block";

b.style.padding="16px";

b.style.margin="10px 0";

b.onclick=function(){

submit(option);

};

controls.push(b);

c.appendChild(b);

});

}else{

text(c,"請輸入正確答案：");

var input=document.createElement("input");

input.type="text";

input.placeholder="輸入答案";

input.style.width="100%";

input.style.padding="14px";

input.style.fontSize="17px";

input.style.boxSizing="border-box";

c.appendChild(input);

controls.push(input);

var send=document.createElement("button");

send.textContent="確認答案";

send.onclick=function(){

submit(input.value);

};

controls.push(send);

c.appendChild(send);

}

c.appendChild(result);

button(c,"返回錯題本",function(){

show("mistakes");

});

}

function renderResult(c){

c.innerHTML="<h2>🎉 錯題重考完成</h2>";

var percent=queue.length?

Math.round(
correctCount/queue.length*100
):0;

text(c,percent+" 分","h1");

text(c,"總題數："+queue.length);

text(c,"答對："+correctCount);

text(c,"答錯："+(queue.length-correctCount));

text(c,"正確率："+percent+"%");

var mastered=queue.filter(function(r){

return r.mastered;

}).length;

text(c,"本次題目中已掌握："+mastered+" 題");

button(c,"返回錯題本",function(){

show("mistakes");

},"green");

button(c,"查看弱點分析",function(){

show("weakness");

});

}

function renderStats(parent,group,title){

text(parent,title,"h3");

var rows=Object.values(db.stats).filter(
function(s){

return s.group===group;

}).sort(function(a,b){

return a.correct/a.total-
b.correct/b.total;

});

if(!rows.length){

text(parent,"目前尚無足夠資料。");

return;

}

rows.forEach(function(s){

var percent=Math.round(
s.correct/s.total*100
);

var name=group==="type"?
(types[s.name]||s.name):
s.name;

var box=document.createElement("div");

box.className="example";

text(box,name,"strong");

text(
box,
"正確率："+percent+"%"+
"（"+s.correct+"/"+s.total+"）"
);

progressBar(box,percent);

text(
box,
"答錯："+(s.total-s.correct)+" 次",
"small"
);

if(s.total<5){

text(box,"樣本較少，僅供參考","small");

}

parent.appendChild(box);

});

}

function renderWeakness(c){

syncHistory();

c.innerHTML="<h2>📊 學習弱點分析</h2>";

button(c,"返回錯題本",function(){

show("mistakes");

});

renderStats(c,"level","JLPT 等級分析");

renderStats(c,"type","測驗類型分析");

renderStats(c,"pos","詞性分析");

renderStats(c,"verb","動詞活用分析");

text(c,"🔥 最常答錯的單字","h3");

var grouped={};

allRecords().forEach(function(r){

if(!r.key)return;

if(!grouped[r.key]){

grouped[r.key]={
word:r.word,
key:r.key,
wrong:0
};

}

grouped[r.key].wrong+=r.wrong;

});

var ranking=Object.values(grouped).sort(
function(a,b){

return b.wrong-a.wrong;

}).slice(0,10);

ranking.forEach(function(r,i){

var box=document.createElement("div");

box.className="example";

text(
box,
(i+1)+". "+r.word+
"｜答錯 "+r.wrong+" 次"
);

var item=getWord(r.key);

if(item){

text(box,item.w[1]+"："+item.w[3]);

audioButtons(box,item.w[0]);

}

c.appendChild(box);

});

text(c,"📘 文法錯題排行榜","h3");

allRecords().filter(function(r){

return r.type==="grammar";

}).sort(function(a,b){

return b.wrong-a.wrong;

}).slice(0,10).forEach(function(r){

renderRecord(c,r);

});

}

var originalShow=show;

show=function(p){

if([

"mistakes",
"mistakePlay",
"mistakeResult",
"weakness"

].includes(p)){

stopAudio();

page=p;

document.getElementById(
"level"
).style.display="none";

var c=document.getElementById("content");

c.innerHTML="";

if(p==="mistakes")renderMistakes(c);

if(p==="mistakePlay")renderPlay(c);

if(p==="mistakeResult")renderResult(c);

if(p==="weakness")renderWeakness(c);

return;

}

originalShow.apply(this,arguments);

if(p==="quizResult"){

syncHistory();

button(
document.getElementById("content"),
"📕 查看專屬錯題本",
function(){

show("mistakes");

}
);

}

if(p==="home"){

syncHistory();

var pending=allRecords().filter(
function(r){

return !r.mastered;

}).length;

var box=document.createElement("div");

box.className="example";

text(box,"📕 錯題加強學習","h2");

text(box,"目前待加強："+pending+" 題");

button(box,"開始錯題複習",function(){

show("mistakes");

});

button(box,"查看弱點分析",function(){

show("weakness");

});

document.getElementById(
"content"
).appendChild(box);

}

};

button(
document.querySelector("nav"),
"📕 錯題本",
function(){

show("mistakes");

}
);

var footer=document.querySelector("footer");

if(footer){

footer.textContent="日語進階 V1.3.0";

}

syncHistory();

show(page);

})();
