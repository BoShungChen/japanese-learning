(function(){

var state={
level:"all",
type:"all",
count:20
};

var list=[];
var position=0;

var questions=[];
var answers=[];
var quizPosition=0;
var score=0;
var locked=false;
var started=0;
var feedback=null;

var usage={

"辭書形":"單字的基本形式",

"現在肯定":"描述目前的性質或狀態",

"現在否定":"否定目前的性質或狀態",

"過去肯定":"描述過去的性質或狀態",

"過去否定":"否定過去的性質或狀態",

"丁寧肯定":"禮貌地描述狀態",

"丁寧否定":"禮貌地否定狀態",

"丁寧過去":"禮貌地描述過去狀態",

"丁寧過去否定":"禮貌地否定過去狀態",

"て形":"連接形容詞或句子",

"副詞形":"修飾動詞",

"條件形":"表示假設條件",

"名詞修飾":"放在名詞前面修飾名詞",

"變化表現":"表示狀態發生變化",

"人為改變":"主動使狀態改變",

"程度過高":"表示過於某種程度",

"樣態推測":"根據外觀推測狀態",

"讓步表現":"即使處於某種狀態",

"名詞化":"將性質或程度轉為名詞",

"傳聞表現":"轉述從他人得知的資訊"

};

function adjectiveType(w){

var word=w[0]||"";

var pos=w[4]||"";

if(/な形容詞|ナ形容詞|形容動詞/.test(pos)){

return "na";

}

if(/い形容詞|イ形容詞|^形容詞$/.test(pos)){

return word.endsWith("い")?"i":null;

}

return null;

}

function adjectiveForms(word,type){

if(type==="i"){

if(!word.endsWith("い"))return null;

var stem=word.slice(0,-1);

var appearance=stem+"そうだ";

var noun=stem+"さ";

/* いい、よい及其常見複合詞 */

if(word==="いい"||word==="よい"){

stem="よ";

appearance="よさそうだ";

noun="よさ";

}else if(
word.endsWith("かっこいい")||
word.endsWith("格好いい")||
word.endsWith("気持ちいい")||
word.endsWith("頭がいい")||
word.endsWith("仲がいい")
){

stem=word.slice(0,-2)+"よ";

appearance=stem+"さそうだ";

noun=stem+"さ";

}

if(word==="良い"){

stem="良";

appearance="良さそうだ";

noun="良さ";

}

if(word==="ない"){

appearance="なさそうだ";

}

return {

"辭書形":word,

"現在肯定":word,

"現在否定":stem+"くない",

"過去肯定":stem+"かった",

"過去否定":stem+"くなかった",

"丁寧肯定":word+"です",

"丁寧否定":stem+"くないです",

"丁寧過去":stem+"かったです",

"丁寧過去否定":stem+"くなかったです",

"て形":stem+"くて",

"副詞形":stem+"く",

"條件形":stem+"ければ",

"名詞修飾":word,

"變化表現":stem+"くなる",

"人為改變":stem+"くする",

"程度過高":stem+"すぎる",

"樣態推測":appearance,

"讓步表現":stem+"くても",

"名詞化":noun,

"傳聞表現":word+"そうだ"

};

}

if(type==="na"){

var stem=word.replace(/だ$/,"");

return {

"辭書形":stem,

"現在肯定":stem+"だ",

"現在否定":stem+"ではない",

"過去肯定":stem+"だった",

"過去否定":stem+"ではなかった",

"丁寧肯定":stem+"です",

"丁寧否定":stem+"ではありません",

"丁寧過去":stem+"でした",

"丁寧過去否定":stem+"ではありませんでした",

"て形":stem+"で",

"副詞形":stem+"に",

"條件形":stem+"なら",

"名詞修飾":stem+"な",

"變化表現":stem+"になる",

"人為改變":stem+"にする",

"程度過高":stem+"すぎる",

"樣態推測":stem+"そうだ",

"讓步表現":stem+"でも",

"名詞化":stem+"さ",

"傳聞表現":stem+"だそうだ"

};

}

return null;

}

var examples={

i:{

"現在肯定":[
"この山は高い。",
"這座山很高。"
],

"現在否定":[
"この商品は高くない。",
"這項商品不貴。"
],

"過去肯定":[
"昨日は暑かった。",
"昨天很熱。"
],

"過去否定":[
"昨日は寒くなかった。",
"昨天不冷。"
],

"丁寧肯定":[
"この料理はおいしいです。",
"這道料理很好吃。"
],

"丁寧否定":[
"この問題は難しくないです。",
"這個問題不難。"
],

"丁寧過去":[
"旅行は楽しかったです。",
"旅行很愉快。"
],

"丁寧過去否定":[
"試験は難しくなかったです。",
"考試並不難。"
],

"て形":[
"この部屋は広くて明るい。",
"這個房間寬敞又明亮。"
],

"副詞形":[
"早く起きる。",
"早起。"
],

"條件形":[
"安ければ買います。",
"如果便宜就買。"
],

"名詞修飾":[
"新しい車を買いました。",
"買了一輛新車。"
],

"變化表現":[
"だんだん寒くなる。",
"漸漸變冷。"
],

"人為改變":[
"音を小さくする。",
"將音量調小。"
],

"程度過高":[
"この荷物は重すぎる。",
"這個行李太重了。"
],

"樣態推測":[
"この料理はおいしそうだ。",
"這道料理看起來很好吃。"
],

"讓步表現":[
"忙しくても勉強する。",
"即使忙碌也要學習。"
],

"名詞化":[
"山の高さを測る。",
"測量山的高度。"
],

"傳聞表現":[
"明日は寒いそうだ。",
"聽說明天會很冷。"
]

},

na:{

"現在肯定":[
"この町は静かだ。",
"這個城鎮很安靜。"
],

"現在否定":[
"ここは静かではない。",
"這裡並不安靜。"
],

"過去肯定":[
"昨日は暇だった。",
"昨天很閒。"
],

"過去否定":[
"昨日は暇ではなかった。",
"昨天並不閒。"
],

"丁寧肯定":[
"この場所は安全です。",
"這個地方很安全。"
],

"丁寧否定":[
"操作は簡単ではありません。",
"操作並不簡單。"
],

"丁寧過去":[
"昨日は元気でした。",
"昨天很有精神。"
],

"丁寧過去否定":[
"昨日は元気ではありませんでした。",
"昨天沒有精神。"
],

"て形":[
"この部屋は静かで快適だ。",
"這個房間安靜又舒適。"
],

"副詞形":[
"静かに話してください。",
"請小聲說話。"
],

"條件形":[
"暇なら来てください。",
"如果有空請過來。"
],

"名詞修飾":[
"便利な道具を使う。",
"使用便利的工具。"
],

"變化表現":[
"元気になる。",
"恢復精神。"
],

"人為改變":[
"部屋をきれいにする。",
"將房間整理乾淨。"
],

"程度過高":[
"この町は静かすぎる。",
"這個城鎮太安靜了。"
],

"樣態推測":[
"彼は元気そうだ。",
"他看起來很有精神。"
],

"讓步表現":[
"不便でも使います。",
"即使不方便也會使用。"
],

"名詞化":[
"部屋の静かさが好きだ。",
"喜歡房間的安靜。"
],

"傳聞表現":[
"あの町は便利だそうだ。",
"聽說那個城鎮很便利。"
]

}

};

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

function filtered(){

return items().filter(function(a){

var type=adjectiveType(a.w);

if(!type)return false;

if(state.level!=="all"&&
a.level!==state.level)return false;

if(state.type!=="all"&&
type!==state.type)return false;

return true;

});

}

/* 單字卡活用表 */

function renderForms(parent,w){

var type=adjectiveType(w);

if(!type)return;

var forms=adjectiveForms(w[0],type);

if(!forms)return;

var details=document.createElement("details");

details.style.marginTop="15px";

var summary=document.createElement("summary");

summary.textContent=
"📘 "+

(type==="i"?"い形容詞":"な形容詞")+

"｜20種活用及衍生形式";

details.appendChild(summary);

Object.keys(forms).forEach(function(name){

var card=box(details);

text(card,name,"h3");

text(card,forms[name],"h2");

text(card,usage[name]||"");

audioButtons(card,forms[name]);

var example=examples[type][name];

if(example){

text(card,"用法示例："+example[0]);

text(card,example[1]);

audioButtons(card,example[0]);

}

});

text(details,

"注意：部分衍生形式會因單字語意及慣用法而不自然，以上為一般文法規則。",

"small"

);

parent.appendChild(details);

}

var originalRender=renderWordCard;

renderWordCard=function(parent,a){

originalRender.apply(this,arguments);

renderForms(parent,a.w);

};

/* 選擇學習條件 */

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

el.value=String(state[key]);

el.onchange=function(){

state[key]=key==="count"?

Number(el.value):el.value;

show("adjective");

};

parent.appendChild(el);

}

function start(arr){

list=arr.slice();

position=0;

if(!list.length){

alert("目前沒有符合條件的形容詞。");

return;

}

show("adjectiveCard");

}

function renderHome(c){

c.innerHTML="<h2>📘 形容詞專區</h2>";

select(c,"JLPT 等級","level",[

["all","全部等級"],
["N5","N5"],
["N4","N4"],
["N3","N3"],
["N2","N2"],
["N1","N1"]

]);

select(c,"形容詞分類","type",[

["all","全部形容詞"],
["i","い形容詞"],
["na","な形容詞"]

]);

var words=filtered();

text(c,"符合條件："+words.length+" 個","h3");

button(c,"開始形容詞學習",function(){

start(words);

},"green");

button(c,"隨機學習",function(){

start(shuffle(words));

});

select(c,"測驗題數","count",[

["10","10題"],
["20","20題"],
["30","30題"]

]);

button(c,"開始形容詞活用測驗",function(){

startQuiz();

},"green");

var card=box(c);

text(card,"⚠️ 特殊形容詞","h3");

text(card,"いい → よくない → よかった");

text(card,"かっこいい → かっこよくない");

text(card,"きれい：な形容詞");

text(card,"嫌い：な形容詞");

text(card,"有名：な形容詞");

text(card,"元気：な形容詞");

text(card,"雖然きれい、嫌い以い結尾，但屬於な形容詞。");

}

function renderCard(c){

c.innerHTML="<h2>📘 形容詞學習</h2>";

button(c,"返回形容詞專區",function(){

show("adjective");

});

if(!list.length)return;

position=(position%list.length+list.length)%list.length;

var a=list[position];

text(c,"◀ 左側上一個｜右側下一個 ▶","small");

renderWordCard(

c,a,position,list.length,

function(s){

saveProgress(a.key,s);

position++;

show("adjectiveCard");

},

function(){

position--;

show("adjectiveCard");

window.scrollTo(0,0);

},

function(){

position++;

show("adjectiveCard");

window.scrollTo(0,0);

}

);

}

/* 形容詞專屬測驗 */

var quizForms=[

"現在否定",
"過去肯定",
"過去否定",
"丁寧肯定",
"丁寧否定",
"丁寧過去",
"丁寧過去否定",
"て形",
"副詞形",
"條件形",
"讓步表現",
"傳聞表現"

];

function buildQuestions(){

var pool=[];

filtered().forEach(function(a){

var type=adjectiveType(a.w);

var forms=adjectiveForms(a.w[0],type);

if(!forms)return;

quizForms.forEach(function(name){

var correct=forms[name];

var wrong=Array.from(

new Set(Object.values(forms))

).filter(function(v){

return v!==correct;

});

if(wrong.length<3)return;

pool.push({

id:"adjective:"+a.level+":"+a.w[0]+":"+a.w[1]+":"+name,

type:"adjective",

level:a.level,

prompt:a.w[0]+" 的「"+name+"」是？",

correct:correct,

options:shuffle(

[correct].concat(shuffle(wrong).slice(0,3))

),

explanation:

a.w[0]+" → "+correct+"｜"+usage[name],

key:a.key,

word:a.w[0]

});

});

});

return shuffle(pool).slice(0,state.count);

}

function startQuiz(){

questions=buildQuestions();

if(!questions.length){

alert("目前沒有足夠的形容詞題目。");

return;

}

answers=[];

quizPosition=0;

score=0;

locked=false;

feedback=null;

started=Date.now();

show("adjectiveQuiz");

}

function renderQuiz(c){

var q=questions[quizPosition];

if(!q){

finishQuiz();

return;

}

c.innerHTML="<h2>📝 形容詞活用測驗</h2>";

text(c,

"第 "+(quizPosition+1)+

" / "+questions.length+" 題"

);

text(c,q.level,"small");

text(c,q.prompt,"h2");

var buttons=[];

var result=document.createElement("div");

function renderFeedback(){

buttons.forEach(function(b){

b.disabled=true;

if(b.textContent===q.correct){

b.className="green";

}else if(b.textContent===feedback.selected){

b.className="red";

}

});

result.innerHTML="";

text(result,

feedback.isCorrect?"✓ 答對了！":"✗ 答錯了！",

"h3");

text(result,"正確答案："+q.correct);

text(result,q.explanation);

audioButtons(result,q.correct);

button(result,

quizPosition===questions.length-1?

"查看測驗結果":"下一題",

function(){

quizPosition++;

locked=false;

feedback=null;

show("adjectiveQuiz");

window.scrollTo(0,0);

},"green");

}

q.options.forEach(function(option){

var b=document.createElement("button");

b.textContent=option;

b.style.display="block";

b.style.width="100%";

b.style.padding="16px";

b.style.margin="10px 0";

b.onclick=function(){

if(locked)return;

locked=true;

var correct=option===q.correct;

if(correct)score++;

feedback={

id:q.id,

type:q.type,

level:q.level,

prompt:q.prompt,

selected:option,

correct:q.correct,

isCorrect:correct,

explanation:q.explanation,

key:q.key,

word:q.word

};

answers.push(feedback);

renderFeedback();

};

buttons.push(b);

c.appendChild(b);

});

c.appendChild(result);

if(locked&&feedback){

renderFeedback();

}

button(c,"結束測驗",function(){

if(confirm("尚未完成的測驗不會計入歷史紀錄，確定結束？")){

show("adjective");

}

});

}

function finishQuiz(){

var record={

date:Date.now(),

level:state.level,

type:"adjective",

total:questions.length,

correct:score,

accuracy:Math.round(score/questions.length*100),

seconds:Math.round((Date.now()-started)/1000),

answers:answers.slice()

};

try{

var history=JSON.parse(

localStorage.getItem("jpQuizHistory")||"[]"

);

if(!Array.isArray(history))history=[];

history.unshift(record);

localStorage.setItem(

"jpQuizHistory",

JSON.stringify(history.slice(0,100))

);

}catch(e){

alert("測驗完成，但無法儲存歷史紀錄。");

}

show("adjectiveResult");

}

function renderResult(c){

c.innerHTML="<h2>🎉 形容詞測驗完成</h2>";

var percent=questions.length?

Math.round(score/questions.length*100):0;

text(c,percent+" 分","h1");

text(c,"總題數："+questions.length);

text(c,"答對："+score);

text(c,"答錯："+(questions.length-score));

text(c,"正確率："+percent+"%");

answers.filter(function(a){

return !a.isCorrect;

}).forEach(function(a){

var card=box(c);

text(card,a.prompt,"h3");

text(card,"你的答案："+a.selected);

text(card,"正確答案："+a.correct);

text(card,a.explanation);

audioButtons(card,a.correct);

});

button(c,"重新測驗",function(){

startQuiz();

},"green");

button(c,"查看錯題本",function(){

show("mistakes");

});

button(c,"返回形容詞專區",function(){

show("adjective");

});

}

/* 整合頁面 */

var originalShow=show;

show=function(p){

if([

"adjective",
"adjectiveCard",
"adjectiveQuiz",
"adjectiveResult"

].includes(p)){

stopAudio();

page=p;

document.getElementById("level").style.display="none";

var c=document.getElementById("content");

c.innerHTML="";

if(p==="adjective")renderHome(c);

if(p==="adjectiveCard")renderCard(c);

if(p==="adjectiveQuiz")renderQuiz(c);

if(p==="adjectiveResult")renderResult(c);

return;

}

originalShow.apply(this,arguments);

};

button(

document.querySelector("nav"),

"📘 形容詞",

function(){

show("adjective");

}

);

var footer=document.querySelector("footer");

if(footer){

footer.textContent="日語進階 V1.8.0";

}

})();
