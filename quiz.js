(function(){

var config={
level:"all",
type:"mixed",
count:20,
status:"all"
};

var questions=[];
var answers=[];
var history=[];
var position=0;
var score=0;
var locked=false;
var started=0;

try{
history=JSON.parse(
localStorage.getItem("jpQuizHistory")||"[]"
)||[];
}catch(e){}

var types={
jp:"日文選中文",
cn:"中文選日文",
kana:"漢字選假名",
kanji:"假名選漢字",
verb:"動詞活用",
grammar:"文法填空",
listen:"聽力測驗",
mixed:"綜合測驗"
};

function shuffle(arr){

arr=arr.slice();

for(var i=arr.length-1;i>0;i--){

var j=Math.floor(Math.random()*(i+1));

var temp=arr[i];

arr[i]=arr[j];

arr[j]=temp;

}

return arr;

}

function unique(arr){

return Array.from(new Set(
arr.filter(function(x){
return typeof x==="string"&&x.trim();
})
));

}

function statusOf(a){

var s=progress[a.key];

if(s==="weak"||s==="不熟悉"){
return "weak";
}

if(s==="middle"||s==="有印象"){
return "middle";
}

if(
s==="known"||
s==="熟悉"||
s==="已熟悉"
){
return "known";
}

return "new";

}

function levelPool(){

return items().filter(function(a){

return config.level==="all"||
a.level===config.level;

});

}

function wordPool(){

return levelPool().filter(function(a){

return config.status==="all"||
statusOf(a)===config.status;

});

}

function optionsFor(correct,pool,excluded){

var wrong=unique(pool).filter(function(x){

return x!==correct&&
!(excluded||[]).includes(x);

});

if(wrong.length<3)return null;

return shuffle(
[correct].concat(
shuffle(wrong).slice(0,3)
)
);

}

function wordQuestion(a,type){

var w=a.w;

var field=3;

var prompt="";

var correct="";

var audio="";

if(type==="jp"){

prompt=w[0];

correct=w[3];

field=3;

}else if(type==="cn"){

prompt=w[3];

correct=w[0];

field=0;

}else if(type==="kana"){

if(w[0]===w[1])return null;

prompt=w[0];

correct=w[1];

field=1;

}else if(type==="kanji"){

if(w[0]===w[1])return null;

prompt=w[1];

correct=w[0];

field=0;

}else if(type==="listen"){

prompt="請聆聽日文發音，選擇正確中文意思。";

audio=w[0];

correct=w[3];

field=3;

}else{

return null;

}

var pool=levelPool();

var excluded=pool.filter(function(b){

if(type==="cn")return b.w[3]===w[3];

if(type==="kanji")return b.w[1]===w[1];

if(type==="kana")return b.w[0]===w[0];

return b.w[0]===w[0]&&b.w[1]===w[1];

}).map(function(b){

return b.w[field];

});

var opts=optionsFor(
correct,
pool.map(function(b){
return b.w[field];
}),
excluded
);

if(!opts)return null;

return {

id:type+":"+a.level+":"+w[0]+":"+w[1],

type:type,

level:a.level,

prompt:prompt,

correct:correct,

options:opts,

audio:audio,

key:a.key,

word:w[0],

explanation:
w[0]+"（"+w[1]+"）"+
"："+w[3]+"｜"+w[4],

example:w[5],

translation:w[6]

};

}

function verbQuestion(a){

if(typeof conjugate!=="function"){
return null;
}

var w=a.w;

var forms=conjugate(w[0],w[4]);

if(!forms)return null;

var names=Object.keys(forms).filter(
function(n){

return n!=="辭書形"&&
typeof forms[n]==="string"&&
forms[n].trim();

});

names=shuffle(names);

for(var i=0;i<names.length;i++){

var name=names[i];

var correct=forms[name];

var opts=optionsFor(
correct,
Object.values(forms)
);

if(!opts)continue;

return {

id:"verb:"+a.level+":"+w[0]+":"+name,

type:"verb",

level:a.level,

prompt:w[0]+" 的「"+name+"」是？",

correct:correct,

options:opts,

audio:"",

key:a.key,

word:w[0],

explanation:
w[0]+" → "+correct+
"（"+name+"）",

example:w[5],

translation:w[6]

};

}

return null;

}

/*
文法題庫採用獨立句子，
避免直接刪除文法造成句型錯誤。
*/

var grammarQuestions=[

["N5",
"日本へ行き（　）です。",
"たい",
["ます","て","ない"],
"～たい：表示想做某事。"],

["N5",
"ここで写真を撮っ（　）ください。",
"て",
["た","ます","ない"],
"～てください：請做某事。"],

["N5",
"昨日、学校へ行き（　）。",
"ました",
["ません","ます","たい"],
"～ました：表示過去的動作。"],

["N5",
"ここでタバコを吸っては（　）。",
"いけません",
["あります","います","ください"],
"～てはいけません：表示禁止。"],

["N5",
"この本を読んでも（　）ですか。",
"いい",
["たい","ある","いる"],
"～てもいい：表示許可。"],

["N4",
"音楽を聞き（　）、勉強します。",
"ながら",
["まで","ほど","しか"],
"～ながら：同時進行兩個動作。"],

["N4",
"来年、日本へ留学する（　）です。",
"つもり",
["ながら","すぎる","にくい"],
"～つもり：表示打算。"],

["N4",
"旅行の前にホテルを予約して（　）。",
"おきます",
["あります","みえます","なります"],
"～ておく：事先準備。"],

["N4",
"このペンは書き（　）です。",
"やすい",
["ながら","つもり","ばかり"],
"～やすい：容易做某事。"],

["N4",
"日本語が話せる（　）なりました。",
"ように",
["ために","ことを","までに"],
"～ようになる：能力或習慣的變化。"],

["N3",
"先生の（　）で合格できました。",
"おかげ",
["ながら","つもり","ばかり"],
"～のおかげで：多虧某人或某事。"],

["N3",
"忘れない（　）に記録してください。",
"うち",
["たび","わけ","はず"],
"～うちに：趁著某種狀態仍存在。"],

["N3",
"日本へ行く（　）に新しい発見がある。",
"たび",
["せい","わけ","はず"],
"～たびに：每當某事發生。"],

["N3",
"約束は守る（　）だ。",
"べき",
["ながら","ために","うちに"],
"～べきだ：表示應當做某事。"],

["N3",
"昼ご飯を食べた（　）です。",
"ばかり",
["ながら","せいで","たびに"],
"～たばかり：剛完成某動作。"],

["N2",
"調査結果（　）、対策を決定した。",
"に基づいて",
["に限らず","に反して","を問わず"],
"～に基づいて：根據某項資料或事實。"],

["N2",
"価格が高いからといって、品質が良い（　）。",
"とは限らない",
["に伴って","に応じて","に基づいて"],
"～とは限らない：不一定如此。"],

["N2",
"確認を怠ると事故を起こし（　）。",
"かねない",
["ざるを得ない","につれて","に限らず"],
"～かねない：可能造成負面結果。"],

["N2",
"悪天候のため、中止せ（　）。",
"ざるを得ない",
["かねない","に違いない","に伴って"],
"～ざるを得ない：不得不做某事。"],

["N2",
"利用者の要望（　）、サービスを調整する。",
"に応じて",
["とは限らず","を問わず","に反して"],
"～に応じて：依照需求或情況。"],

["N1",
"専門家（　）の知識が必要だ。",
"ならでは",
["いかん","をもって","に即して"],
"～ならでは：某人或事物獨有的特色。"],

["N1",
"現場の実情（　）、計画を修正する。",
"に即して",
["に先立って","をよそに","に反して"],
"～に即して：依據實際情況。"],

["N1",
"本日（　）、受付を終了します。",
"をもって",
["ならでは","に足る","を余儀なく"],
"～をもって：以某時間作為界線。"],

["N1",
"災害により計画の変更（　）。",
"を余儀なくされた",
["に足る","に即して","ならでは"],
"～を余儀なくされる：被迫做某事。"],

["N1",
"彼は信頼する（　）人物だ。",
"に足る",
["をもって","に至るまで","を余儀なく"],
"～に足る：值得做某事。"]

];

function grammarPool(){

return grammarQuestions.filter(function(g){

return config.level==="all"||
g[0]===config.level;

}).map(function(g){

return {

id:"grammar:"+g[0]+":"+g[1],

type:"grammar",

level:g[0],

prompt:g[1],

correct:g[2],

options:shuffle([g[2]].concat(g[3])),

audio:"",

explanation:g[4]

};

});

}

function buildQuestions(){

var candidates=[];

var pool=wordPool();

var wordTypes=[
"jp","cn","kana",
"kanji","listen","verb"
];

if(config.type==="grammar"){

candidates=grammarPool();

}else if(config.type==="mixed"){

pool.forEach(function(a){

var t=shuffle(wordTypes);

for(var i=0;i<t.length;i++){

var q=t[i]==="verb"?
verbQuestion(a):
wordQuestion(a,t[i]);

if(q){

candidates.push(q);

break;

}

}

});

if(config.status==="all"){

candidates=candidates.concat(
grammarPool()
);

}

}else{

pool.forEach(function(a){

var q=config.type==="verb"?
verbQuestion(a):
wordQuestion(a,config.type);

if(q)candidates.push(q);

});

}

var seen={};

candidates=candidates.filter(function(q){

if(seen[q.id])return false;

seen[q.id]=true;

return true;

});

return shuffle(candidates).slice(
0,Number(config.count)
);

}

function addSelect(parent,title,key,options){

var label=document.createElement("p");

label.textContent=title;

parent.appendChild(label);

var select=document.createElement("select");

select.style.width="100%";

options.forEach(function(o){

var option=document.createElement("option");

option.value=o[0];

option.textContent=o[1];

select.appendChild(option);

});

select.value=config[key];

select.onchange=function(){

config[key]=select.value;

};

parent.appendChild(select);

}

function text(parent,value,tag){

var node=document.createElement(tag||"p");

node.textContent=value;

parent.appendChild(node);

return node;

}

function renderSetup(c){

c.innerHTML=
"<h2>📝 綜合測驗中心</h2>";

addSelect(c,"JLPT 等級","level",[

["all","全部等級"],
["N5","N5"],
["N4","N4"],
["N3","N3"],
["N2","N2"],
["N1","N1"]

]);

addSelect(c,"測驗類型","type",

Object.keys(types).map(function(k){

return [k,types[k]];

})

);

addSelect(c,"測驗題數","count",[

[10,"10題"],
[20,"20題"],
[30,"30題"],
[50,"50題"],
[100,"100題"]

]);

addSelect(c,"單字熟悉程度","status",[

["all","全部單字"],
["new","尚未學習"],
["weak","不熟悉"],
["middle","有印象"],
["known","已熟悉"]

]);

text(c,
"文法題不受單字熟悉度限制；題庫不足時會減少題數。"
,"small");

c.appendChild(document.createElement("hr"));

button(c,"開始測驗",function(){

questions=buildQuestions();

if(!questions.length){

alert("目前符合條件的題目不足，請調整設定。");

return;

}

if(questions.length<Number(config.count)){

alert("目前共有 "+questions.length+" 道符合條件的題目。");

}

answers=[];

position=0;

score=0;

locked=false;

started=Date.now();

show("quizPlay");

},"green");

button(c,"📊 歷史測驗紀錄",function(){

show("quizHistory");

});

}

function renderQuestion(c){

if(position>=questions.length){

finishQuiz();

return;

}

var q=questions[position];

c.innerHTML="<h2>📝 "+types[q.type]+"</h2>";

text(c,
"第 "+(position+1)+
" / "+questions.length+" 題｜"+q.level
);

var track=document.createElement("div");

track.style.background="#dce5df";

track.style.height="12px";

track.style.borderRadius="8px";

var bar=document.createElement("div");

bar.style.background="#438866";

bar.style.height="12px";

bar.style.borderRadius="8px";

bar.style.width=
((position+1)/questions.length*100)+"%";

track.appendChild(bar);

c.appendChild(track);

var title=text(c,q.prompt,"h2");

title.style.textAlign="center";

if(q.audio){

audioButtons(c,q.audio);

}

var result=document.createElement("div");

var buttons=[];

q.options.forEach(function(option){

var b=document.createElement("button");

b.textContent=option;

b.style.display="block";

b.style.width="100%";

b.style.padding="16px";

b.style.margin="10px 0";

b.style.textAlign="left";

b.onclick=function(){

if(locked)return;

locked=true;

var correct=option===q.correct;

if(correct)score++;

answers.push({

id:q.id,

type:q.type,

level:q.level,

prompt:q.prompt,

selected:option,

correct:q.correct,

isCorrect:correct,

explanation:q.explanation,

key:q.key||null,

word:q.word||null

});

buttons.forEach(function(x){

x.disabled=true;

if(x.textContent===q.correct){

x.className="green";

}else if(x===b){

x.className="red";

}

});

result.innerHTML="";

text(result,
correct?"✓ 答對了！":"✗ 答錯了！",
"h3"
);

text(result,"正確答案："+q.correct);

text(result,q.explanation);

if(q.example){

text(result,q.example);

text(result,q.translation||"");

audioButtons(result,q.example);

}

if(q.audio){

audioButtons(result,q.audio);

}

button(result,

position===questions.length-1?
"查看測驗結果":"下一題 ➡",

function(){

position++;

locked=false;

if(position>=questions.length){

finishQuiz();

}else{

show("quizPlay");

window.scrollTo(0,0);

}

},"green");

};

buttons.push(b);

c.appendChild(b);

});

c.appendChild(result);

button(c,"結束測驗",function(){

if(confirm("確定結束？本次未完成的測驗將不列入歷史紀錄。")){

show("quiz");

}

});

}

function finishQuiz(){

var record={

date:Date.now(),

level:config.level,

type:config.type,

total:questions.length,

correct:score,

accuracy:Math.round(
score/questions.length*100
),

seconds:Math.round(
(Date.now()-started)/1000
),

answers:answers.slice()

};

history.unshift(record);

history=history.slice(0,100);

try{

localStorage.setItem(
"jpQuizHistory",
JSON.stringify(history)
);

}catch(e){

alert("目前無法永久儲存測驗紀錄。");

}

show("quizResult");

}

function renderResult(c){

var r=history[0];

if(!r){

show("quiz");

return;

}

c.innerHTML="<h2>🎉 測驗完成</h2>";

var big=text(c,r.accuracy+" 分","h1");

big.style.textAlign="center";

big.style.fontSize="48px";

text(c,"測驗類型："+types[r.type]);

text(c,"總題數："+r.total);

text(c,"答對："+r.correct);

text(c,"答錯："+(r.total-r.correct));

text(c,"正確率："+r.accuracy+"%");

text(c,
"測驗時間："+Math.floor(r.seconds/60)+
"分"+r.seconds%60+"秒"
);

button(c,"重新測驗",function(){

show("quiz");

},"green");

button(c,"查看歷史紀錄",function(){

show("quizHistory");

});

var wrong=r.answers.filter(function(a){

return !a.isCorrect;

});

text(c,"❌ 本次答錯題目","h3");

if(!wrong.length){

text(c,"全部答對！");

}

wrong.forEach(function(a){

var box=document.createElement("div");

box.className="example";

text(box,a.level+"｜"+types[a.type],"small");

text(box,a.prompt,"h3");

text(box,"你的答案："+a.selected);

text(box,"正確答案："+a.correct);

text(box,a.explanation);

c.appendChild(box);

});

}

function renderHistory(c){

c.innerHTML="<h2>📊 測驗歷史紀錄</h2>";

button(c,"返回測驗中心",function(){

show("quiz");

});

if(!history.length){

text(c,"目前尚無測驗紀錄。");

return;

}

var total=history.reduce(function(s,r){

return s+r.total;

},0);

var correct=history.reduce(function(s,r){

return s+r.correct;

},0);

text(c,"累計測驗："+history.length+" 次");

text(c,"累計答題："+total+" 題");

text(c,
"平均正確率："+Math.round(correct/total*100)+"%"
);

history.forEach(function(r){

var box=document.createElement("div");

box.className="example";

text(box,
new Date(r.date).toLocaleString("zh-TW"),
"small"
);

text(box,types[r.type]+"｜"+r.level,"h3");

text(box,
"分數："+r.accuracy+
"｜答對："+r.correct+"/"+r.total
);

c.appendChild(box);

});

}

var originalShow=show;

show=function(p){

if([

"quiz",
"quizPlay",
"quizResult",
"quizHistory"

].includes(p)){

stopAudio();

page=p;

document.getElementById(
"level"
).style.display="none";

var c=document.getElementById("content");

c.innerHTML="";

if(p==="quiz")renderSetup(c);

if(p==="quizPlay")renderQuestion(c);

if(p==="quizResult")renderResult(c);

if(p==="quizHistory")renderHistory(c);

return;

}

originalShow.apply(this,arguments);

};

button(
document.querySelector("nav"),
"📝 測驗",
function(){

show("quiz");

}
);

var footer=document.querySelector("footer");

if(footer){

footer.textContent="日語進階 V1.2.0";

}

})();
