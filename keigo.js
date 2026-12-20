(function(){

var verbs=[

["行く","いく","いらっしゃる","伺う・参る","前往","部長は大阪へいらっしゃいます。","部長要去大阪。","明日、御社へ伺います。","明天將前往貴公司。"],

["来る","くる","お越しになる","伺う・参る","來","お客様がお越しになります。","客戶即將到來。","明日参ります。","明天會過來。"],

["いる","いる","いらっしゃる","おる","在","先生はいらっしゃいますか。","老師在嗎？","事務所におります。","我在辦公室。"],

["食べる","たべる","召し上がる","いただく","吃","何を召し上がりますか。","您要吃什麼？","お先にいただきます。","我先開動了。"],

["飲む","のむ","召し上がる","いただく","喝","お茶を召し上がってください。","請喝茶。","お茶をいただきます。","我喝茶了。"],

["見る","みる","ご覧になる","拝見する","看","資料をご覧ください。","請查看資料。","資料を拝見しました。","我已拜讀資料。"],

["言う","いう","おっしゃる","申し上げる・申す","說","先生がおっしゃいました。","老師說了。","お礼を申し上げます。","向您致謝。"],

["する","する","なさる","いたす","做","どうなさいますか。","您要怎麼做呢？","確認いたします。","我會確認。"],

["聞く","きく","お聞きになる","伺う","詢問、聆聽","説明をお聞きになりましたか。","您聽過說明了嗎？","ご意見を伺います。","請教您的意見。"],

["会う","あう","お会いになる","お目にかかる","見面","社長にお会いになりますか。","您要見社長嗎？","お目にかかれて光栄です。","很榮幸見到您。"],

["知っている","しっている","ご存じだ","存じている","知道","この件をご存じですか。","您知道這件事嗎？","その件は存じております。","我知道那件事。"],

["読む","よむ","お読みになる","拝読する","閱讀","説明書をお読みください。","請閱讀說明書。","メールを拝読しました。","我已拜讀電子郵件。"],

["借りる","かりる","お借りになる","拝借する","借用","こちらをお借りになりますか。","您要借用這個嗎？","工具を拝借します。","向您借用工具。"],

["受け取る","うけとる","お受け取りになる","拝受する","收取","書類をお受け取りください。","請收下文件。","書類を拝受しました。","已收到您的文件。"],

["待つ","まつ","お待ちになる","お待ちする","等待","こちらでお待ちください。","請在這裡稍候。","お待ちしております。","恭候您的到來。"],

["帰る","かえる","お帰りになる","失礼する","返回、告辭","何時にお帰りになりますか。","您幾點回去？","本日はこれで失礼します。","今天就先告辭了。"],

["寝る","ねる","お休みになる","","睡覺","もうお休みになりましたか。","您已經休息了嗎？","",""],

["着る","きる","お召しになる","","穿著","何をお召しになりますか。","您要穿什麼？","",""],

["くれる","くれる","くださる","","給我方","先生が本をくださいました。","老師給了我一本書。","",""],

["もらう","もらう","お受け取りになる","いただく","收到","記念品をお受け取りください。","請收下紀念品。","資料をいただきました。","我收到了資料。"],

["教える","おしえる","お教えになる","お教えする","教導","先生がお教えになります。","老師會教導。","操作方法をお教えします。","我會教您操作方式。"],

["伝える","つたえる","お伝えになる","お伝えする","傳達","ご本人がお伝えになります。","本人會親自傳達。","担当者にお伝えします。","我會轉告負責人。"],

["送る","おくる","お送りになる","お送りする","寄送","資料をお送りになりますか。","您要寄送資料嗎？","資料をお送りします。","我會寄送資料給您。"],

["説明する","せつめいする","ご説明になる","ご説明する","說明","部長がご説明になります。","部長將進行說明。","操作方法をご説明します。","我會向您說明操作方法。"],

["案内する","あんないする","ご案内になる","ご案内する","引導","担当者がご案内になります。","負責人將進行引導。","会議室へご案内します。","我帶您前往會議室。"]

];

var patterns=[

["お～になる","尊敬語","お＋動詞ます形去掉ます＋になる","先生がお帰りになります。","老師要回去了。","主要用於和語動詞。"],

["ご～になる","尊敬語","ご＋漢語動詞詞幹＋になる","部長がご説明になります。","部長將進行說明。","主要用於漢語サ變動詞。"],

["お～する","謙讓語Ⅰ","お＋動詞ます形去掉ます＋する","荷物をお持ちします。","我幫您拿行李。","行為通常與應受尊重的對象有關。"],

["ご～する","謙讓語Ⅰ","ご＋漢語動詞詞幹＋する","操作方法をご説明します。","我向您說明操作方式。","用於尊重行為所涉及的對象。"],

["～れる・られる","尊敬語","動詞尊敬形式","先生が来られました。","老師來了。","與被動形、可能形的形式可能相同，須依上下文判斷。"],

["お～ください","尊敬語請求","お＋動詞ます形去掉ます＋ください","少々お待ちください。","請稍候。","禮貌地請對方進行動作。"],

["ご～ください","尊敬語請求","ご＋漢語動詞詞幹＋ください","内容をご確認ください。","請確認內容。","常用於商務及正式場合。"],

["～ていただく","謙讓表現","動詞て形＋いただく","確認していただけますか。","能請您確認嗎？","表示接受對方的行為或恩惠。"],

["～てくださる","尊敬表現","動詞て形＋くださる","説明してくださいました。","對方為我進行了說明。","尊重為我方提供幫助的人。"],

["～させていただく","謙讓表現","動詞使役て形＋いただく","本日は休ませていただきます。","今天請允許我休息。","適用於獲得許可或因此受益的情境，不宜濫用。"],

["～でございます","丁寧語","名詞＋でございます","こちらが資料でございます。","這是相關資料。","比です更正式。"],

["～いたします","謙讓語Ⅱ","漢語詞幹＋いたします等","後ほど連絡いたします。","稍後將與您聯絡。","鄭重描述自己一方的行為。"],

["お・ご","美化語","部分名詞前加お或ご","お茶を飲みます。","喝茶。","並非所有名詞都能任意加お或ご。"]

];

var situations=[

["職場","お疲れ様です。","辛苦了。","同事之間的日常問候。"],

["職場","お先に失礼します。","我先告辭了。","比其他同事早離開時使用。"],

["職場","承知いたしました。","我明白了。","正式回覆主管或客戶。"],

["職場","かしこまりました。","好的，我明白了。","服務及接待場合常用。"],

["職場","申し訳ございません。","非常抱歉。","正式道歉。"],

["職場","お手数をおかけします。","給您添麻煩了。","請對方協助時使用。"],

["職場","ご確認のほど、よろしくお願いいたします。","敬請確認。","商務郵件常用。"],

["職場","いつもお世話になっております。","一直以來承蒙您的照顧。","商務郵件及電話問候。"],

["接待","いらっしゃいませ。","歡迎光臨。","接待顧客。"],

["接待","少々お待ちください。","請稍候。","請客戶等待。"],

["接待","こちらへどうぞ。","請往這邊。","引導客戶。"],

["接待","お掛けください。","請坐。","接待訪客。"],

["接待","本日はお越しいただき、ありがとうございます。","感謝您今天蒞臨。","正式接待。"],

["接待","お気をつけてお帰りください。","回程請小心。","送別客戶。"],

["電話","お電話ありがとうございます。","感謝您的來電。","接聽電話。"],

["電話","恐れ入りますが、お名前を伺ってもよろしいでしょうか。","不好意思，可以請教您的姓名嗎？","確認來電者。"],

["電話","担当者におつなぎいたします。","我為您轉接負責人。","轉接電話。"],

["電話","担当者はただいま席を外しております。","負責人目前不在座位上。","負責人暫時離席。"],

["電話","折り返しご連絡いたします。","稍後會回電給您。","承諾回電。"],

["電話","ご伝言を承りましょうか。","需要幫您留言嗎？","代為記錄留言。"],

["技術服務","機器の状態を確認いたします。","我會確認設備狀態。","設備檢查。"],

["技術服務","操作方法をご説明いたします。","我會向您說明操作方式。","教育訓練。"],

["技術服務","点検結果をご報告いたします。","我會向您報告檢查結果。","檢查報告。"],

["技術服務","不具合の原因を調査いたします。","我會調查異常原因。","故障排查。"],

["技術服務","修理が完了いたしました。","維修已經完成。","售後維修。"],

["技術服務","動作確認をお願いいたします。","請協助確認設備運作。","設備驗收。"],

["技術服務","ソフトウェアを更新いたします。","我會更新軟體。","軟體更新。"],

["技術服務","安全をご確認ください。","請確認安全狀況。","操作前安全確認。"],

["技術服務","飛行試験の結果をご報告いたします。","我會報告飛行測試結果。","飛行測試報告。"],

["技術服務","ご不明な点がございましたら、お知らせください。","如有不清楚之處，請告知。","教育訓練及客戶服務。"]

];

var storageKey="jpKeigoProgress";

var records={};

try{

records=JSON.parse(
localStorage.getItem(storageKey)||"{}"
)||{};

}catch(e){}

var section="verbs";
var filter="all";
var position=0;
var list=[];
var quizCount=20;
var questions=[];
var quizIndex=0;
var score=0;
var locked=false;
var selected="";
var wrongItems=[];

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

function key(type,row){

return type+":"+row[0]+":"+row[1];

}

function status(type,row){

return records[key(type,row)]||"new";

}

function save(type,row,value){

records[key(type,row)]=value;

try{

localStorage.setItem(
storageKey,
JSON.stringify(records)
);

}catch(e){

alert("無法儲存敬語學習紀錄。");

}

}

function source(type){

if(type==="verbs")return verbs;

if(type==="patterns")return patterns;

return situations;

}

function filtered(){

return source(section).filter(function(row){

return filter==="all"||

status(section,row)===filter;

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

show("keigoCard");

}

function renderHome(c){

c.innerHTML="<h2>🙇 日文敬語學習</h2>";

text(c,"敬語動詞："+verbs.length+" 組");

text(c,"敬語文法："+patterns.length+" 項");

text(c,"情境用語："+situations.length+" 句");

var total=verbs.length+
patterns.length+
situations.length;

var known=0;

["verbs","patterns","situations"].forEach(

function(type){

source(type).forEach(function(row){

if(status(type,row)==="known")known++;

});

}

);

text(c,

"整體掌握率："+

Math.round(known/total*100)+"%",

"h3");

select(c,"學習分類",[

["verbs","敬語動詞"],
["patterns","敬語文法"],
["situations","商務及情境日文"]

],section,function(v){

section=v;

show("keigo");

});

select(c,"熟悉程度",[

["all","全部教材"],
["new","尚未學習"],
["weak","不熟悉"],
["middle","有印象"],
["known","已熟悉"]

],filter,function(v){

filter=v;

show("keigo");

});

text(c,"符合條件："+filtered().length+" 項");

button(c,"開始學習",function(){

start(filtered());

},"green");

button(c,"隨機學習",function(){

start(shuffle(filtered()));

});

button(c,"敬語總表",function(){

show("keigoList");

});

var quiz=box(c);

text(quiz,"📝 敬語專屬測驗","h3");

select(quiz,"測驗題數",[

["10","10題"],
["20","20題"],
["30","30題"]

],quizCount,function(v){

quizCount=Number(v);

});

button(quiz,"開始測驗",startQuiz,"green");

var note=box(c);

text(note,"敬語五大分類","h3");

text(note,"尊敬語：尊重對方或第三者。");

text(note,"謙讓語Ⅰ：藉由自己的行為尊重對象。");

text(note,"謙讓語Ⅱ：鄭重描述自己一方的行為。");

text(note,"丁寧語：使用です、ます等禮貌形式。");

text(note,"美化語：使詞語表達更文雅。");

}

function renderMaterial(parent,type,row){

if(type==="verbs"){

text(parent,row[0],"h1");

text(parent,row[1]);

text(parent,row[4]);

audioButtons(parent,row[0]);

var honor=box(parent);

text(honor,"尊敬語","h3");

text(honor,row[2]||"無固定對應形式","h2");

if(row[2]){

audioButtons(honor,row[2]);

}

if(row[5]){

text(honor,row[5]);

text(honor,row[6]);

audioButtons(honor,row[5]);

}

var humble=box(parent);

text(humble,"謙讓語Ⅰ／Ⅱ或情境表現","h3");

text(humble,row[3]||"無固定對應形式","h2");

if(row[3]){

audioButtons(humble,row[3]);

}

if(row[7]){

text(humble,row[7]);

text(humble,row[8]);

audioButtons(humble,row[7]);

}

}

if(type==="patterns"){

text(parent,row[0],"h1");

text(parent,row[1]);

text(parent,"接續："+row[2]);

text(parent,row[3],"h3");

text(parent,row[4]);

audioButtons(parent,row[3]);

text(parent,"注意事項："+row[5]);

}

if(type==="situations"){

text(parent,row[0],"small");

text(parent,row[1],"h2");

text(parent,row[2]);

audioButtons(parent,row[1]);

text(parent,"使用場合："+row[3]);

}

}

function move(step){

position+=step;

show("keigoCard");

window.scrollTo(0,0);

}

function renderCard(c){

c.innerHTML="<h2>🙇 敬語學習</h2>";

button(c,"返回敬語專區",function(){

show("keigo");

});

if(!list.length){

text(c,"目前沒有待學習教材。");

return;

}

position=(position%list.length+list.length)%list.length;

var row=list[position];

text(c,(position+1)+" / "+list.length);

renderMaterial(c,section,row);

function rate(s){

save(section,row,s);

if(filter!=="all"&&filter!==s){

list.splice(position,1);

}else{

position++;

}

show("keigoCard");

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

}

function renderList(c){

c.innerHTML="<h2>📚 敬語教材總表</h2>";

button(c,"返回專區",function(){

show("keigo");

});

filtered().forEach(function(row){

var card=box(c);

if(section==="verbs"){

text(card,row[0],"h3");

text(card,"尊敬語："+row[2]);

text(card,"謙讓語："+(row[3]||"—"));

}else{

text(card,row[0],"h3");

text(card,row[1]);

}

button(card,"學習此項",function(){

start([row]);

});

});

}

/* 敬語測驗 */

function makeOptions(correct,pool){

var wrong=Array.from(new Set(pool))

.filter(function(v){

return v&&v!==correct;

});

if(wrong.length<3)return null;

return shuffle(

[correct].concat(shuffle(wrong).slice(0,3))

);

}

function buildQuestions(){

var pool=[];

filtered().forEach(function(row){

if(section==="verbs"){

[2,3].forEach(function(field){

if(!row[field])return;

if(row[0]==="帰る"&&field===3)return;

var choices=makeOptions(

row[field],

verbs.map(function(v){

return v[field];

})

);

if(!choices)return;

pool.push({

type:"verbs",

row:row,

prompt:row[0]+

(field===2?

" 的尊敬語是？":

" 的教材對應謙讓表現是？"),

correct:row[field],

options:choices

});

});

}

if(section==="patterns"){

var choices=makeOptions(

row[3],

patterns.map(function(p){

return p[3];

})

);

if(choices){

pool.push({

type:"patterns",

row:row,

prompt:"哪個句子是「"+row[0]+"」的教材例句？",

correct:row[3],

options:choices

});

}

}

if(section==="situations"){

var choices=makeOptions(

row[2],

situations.map(function(s){

return s[2];

})

);

if(choices){

pool.push({

type:"situations",

row:row,

prompt:row[1]+" 的中文意思是？",

correct:row[2],

options:choices

});

}

}

});

return shuffle(pool).slice(0,quizCount);

}

function startQuiz(){

questions=buildQuestions();

if(!questions.length){

alert("目前沒有足夠的題目。");

return;

}

quizIndex=0;

score=0;

locked=false;

selected="";

wrongItems=[];

show("keigoQuiz");

}

function renderQuiz(c){

if(quizIndex>=questions.length){

show("keigoResult");

return;

}

var q=questions[quizIndex];

c.innerHTML="<h2>📝 敬語測驗</h2>";

text(c,(quizIndex+1)+" / "+questions.length);

text(c,q.prompt,"h2");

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

renderMaterial(feedback,q.type,q.row);

button(feedback,

quizIndex===questions.length-1?

"查看成績":"下一題",

function(){

quizIndex++;

locked=false;

selected="";

show("keigoQuiz");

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

save(q.type,q.row,"weak");

wrongItems.push({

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

show("keigo");

}

});

}

function renderResult(c){

c.innerHTML="<h2>🎉 敬語測驗完成</h2>";

var percent=questions.length?

Math.round(score/questions.length*100):0;

text(c,percent+" 分","h1");

text(c,"總題數："+questions.length);

text(c,"答對："+score);

text(c,"答錯："+(questions.length-score));

wrongItems.forEach(function(item){

var card=box(c);

text(card,item.question.prompt,"h3");

text(card,"你的答案："+item.selected);

text(card,"正確答案："+item.question.correct);

renderMaterial(

card,

item.question.type,

item.question.row

);

});

button(c,"重新測驗",startQuiz,"green");

button(c,"複習不熟悉教材",function(){

filter="weak";

start(filtered());

});

button(c,"返回敬語專區",function(){

show("keigo");

});

}

/* 左右螢幕點擊翻頁 */

var touch=null;

document.addEventListener("touchstart",function(e){

touch=null;

if(page!=="keigoCard")return;

if(e.touches.length!==1)return;

if(e.target.closest(

"button,a,input,select,textarea,label,summary"

))return;

var t=e.touches[0];

touch={x:t.clientX,y:t.clientY,time:Date.now()};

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

if(page!=="keigoCard"||!list.length)return;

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

/* 原有單字卡整合 */

var originalRender=renderWordCard;

renderWordCard=function(parent,a){

originalRender.apply(this,arguments);

var related=verbs.filter(function(v){

return v[0]===a.w[0]&&v[1]===a.w[1];

});

if(!related.length)return;

var detail=document.createElement("details");

var summary=document.createElement("summary");

summary.textContent="🙇 敬語變化及例句";

detail.appendChild(summary);

related.forEach(function(row){

renderMaterial(detail,"verbs",row);

});

parent.appendChild(detail);

};

/* 頁面整合 */

var originalShow=show;

show=function(p){

if([

"keigo",
"keigoCard",
"keigoList",
"keigoQuiz",
"keigoResult"

].includes(p)){

stopAudio();

page=p;

document.getElementById("level").style.display="none";

var c=document.getElementById("content");

c.innerHTML="";

if(p==="keigo")renderHome(c);

if(p==="keigoCard")renderCard(c);

if(p==="keigoList")renderList(c);

if(p==="keigoQuiz")renderQuiz(c);

if(p==="keigoResult")renderResult(c);

return;

}

originalShow.apply(this,arguments);

};

button(

document.querySelector("nav"),

"🙇 敬語",

function(){

show("keigo");

}

);

var footer=document.querySelector("footer");

if(footer){

footer.textContent="日語進階 V2.1.0";

}

})();
