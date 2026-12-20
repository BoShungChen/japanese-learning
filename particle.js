(function(){

/* 助詞教材
等級、助詞、用途、接續、例句、翻譯、注意事項
*/

var data=[

["N5","は","主題、對比","名詞＋は","私は台湾人です。","我是台灣人。","作為助詞時讀作わ。"],

["N5","が","主語、焦點","名詞＋が","猫がいます。","有一隻貓。","常用於新資訊及主語焦點。"],

["N5","を","動作對象","名詞＋を＋他動詞","ご飯を食べます。","吃飯。","作為助詞時通常讀作お。"],

["N5","に","時間","具體時間＋に","七時に起きます。","七點起床。","今日、明日等相對時間通常不加に。"],

["N5","に","目的地","地點＋に＋移動動詞","学校に行きます。","去學校。","強調移動的目的地。"],

["N5","に","存在位置","地點＋に＋いる・ある","机の上に本があります。","桌上有一本書。","存在位置通常使用に。"],

["N5","で","動作場所","地點＋で＋動詞","図書館で勉強します。","在圖書館讀書。","表示動作發生的場所。"],

["N5","で","工具、手段","工具或手段＋で","電車で会社へ行きます。","搭電車去公司。","表示交通工具或使用手段。"],

["N5","へ","移動方向","地點＋へ","日本へ行きます。","前往日本。","作為助詞時讀作え。"],

["N5","と","共同動作","人物＋と","友達と旅行します。","和朋友一起旅行。","表示共同進行動作的對象。"],

["N5","と","並列","名詞＋と＋名詞","パンと牛乳を買います。","買麵包和牛奶。","通常表示完整列舉。"],

["N5","も","也、同樣","名詞＋も","私も行きます。","我也去。","常取代は、が、を。"],

["N5","の","所屬、修飾","名詞＋の＋名詞","私の本です。","是我的書。","也可表示種類、內容及關係。"],

["N5","から","起點","時間或地點＋から","九時から働きます。","從九點開始工作。","表示時間或空間起點。"],

["N5","まで","終點","時間或地點＋まで","五時まで働きます。","工作到五點。","表示動作持續的終點。"],

["N5","か","疑問","句子＋か","日本人ですか。","是日本人嗎？","也可表示選擇。"],

["N5","ね","確認、共鳴","句子＋ね","今日は暑いですね。","今天很熱呢。","尋求對方認同。"],

["N5","よ","告知、提醒","句子＋よ","明日は休みですよ。","明天放假喔。","向對方提供資訊。"],

["N4","より","比較基準","名詞＋より","電車はバスより速いです。","電車比公車快。","より後方通常接比較結果。"],

["N4","だけ","限定","名詞等＋だけ","水だけ飲みます。","只喝水。","不一定搭配否定。"],

["N4","しか","限定、僅有","名詞等＋しか＋否定","百円しかありません。","只有一百日圓。","基本句型須搭配否定。"],

["N4","ほど","程度、比較","名詞等＋ほど","今日は昨日ほど寒くないです。","今天沒有昨天那麼冷。","比較句常搭配否定。"],

["N4","ばかり","偏重、限定","名詞等＋ばかり","甘い物ばかり食べています。","一直吃甜食。","可能帶有偏重或不滿語氣。"],

["N4","までに","完成期限","時間＋までに","金曜日までに提出してください。","請在星期五之前繳交。","表示最晚完成時間。"],

["N4","や","不完全列舉","名詞＋や＋名詞","机の上に本や雑誌があります。","桌上有書、雜誌等。","表示列舉部分事物。"],

["N4","など","舉例","名詞等＋など","京都や大阪などを旅行しました。","去了京都、大阪等地旅行。","表示還有其他同類事物。"],

["N4","でも","舉例、提議","名詞＋でも","お茶でも飲みませんか。","要不要喝個茶之類的？","表示提出一個選項。"],

["N4","と","引用","句子＋と＋言う・思う","明日は雨だと思います。","我認為明天會下雨。","引用內容通常使用普通形。"],

["N3","こそ","強調","名詞等＋こそ","今年こそ合格したいです。","今年一定要考上。","強調特定對象或時機。"],

["N3","さえ","甚至、連","名詞等＋さえ","名前さえ知りません。","連名字都不知道。","表示極端例子。"],

["N3","について","關於","名詞＋について","日本の文化について勉強します。","學習關於日本的文化。","表示討論或研究的主題。"],

["N3","に対して","對於、相對於","名詞＋に対して","質問に対して答えます。","針對問題回答。","也可表示對比。"],

["N3","によって","依據、因情況而異","名詞＋によって","人によって考え方が違います。","因人而異，想法不同。","另有原因、手段等用法。"],

["N3","として","作為、身分","名詞＋として","技術者として働いています。","以工程師身分工作。","表示身分、資格或立場。"],

["N2","において","在、於","名詞＋において","会議において説明します。","在會議中進行說明。","比で更正式，常見於書面語。"],

["N2","に関して","關於、涉及","名詞＋に関して","安全性に関して調査します。","針對安全性進行調查。","較正式的主題表現。"],

["N2","に限って","偏偏、僅限","名詞＋に限って","忙しい日に限って問題が起きます。","偏偏忙碌的日子會發生問題。","依語境可表示限定或例外。"],

["N2","にわたって","涵蓋範圍","期間或範圍＋にわたって","三日間にわたって研修を行います。","進行為期三天的研習。","表示涵蓋整段期間或範圍。"],

["N1","すら","甚至、連","名詞等＋すら","専門家ですら判断できません。","連專家都無法判斷。","較偏書面語，與さえ相近。"],

["N1","をもって","以、於某時間為界","名詞＋をもって","本日をもって受付を終了します。","受理作業於今日結束。","常見於正式公告。"]

];

/* 易混淆助詞比較 */

var comparisons=[

["は／が","主題與主語焦點","私は学生です。","我是學生。","私が担当者です。","我就是負責人。","は提出主題；が可指出主語或強調焦點。"],

["に／で","存在位置與動作場所","部屋に猫がいます。","房間裡有貓。","部屋で勉強します。","在房間讀書。","存在常用に；動作場所常用で。"],

["に／へ","目的地與方向","東京に行きます。","去東京。","東京へ向かいます。","朝東京前進。","移動句中兩者有時可以互換。"],

["だけ／しか","限定與否定","水だけ飲みます。","只喝水。","水しか飲みません。","除了水以外都不喝。","しか須搭配否定形式。"],

["まで／までに","持續終點與完成期限","五時まで働きます。","工作到五點。","五時までに提出します。","五點前繳交。","まで表示持續；までに表示期限。"],

["と／や","完整列舉與部分列舉","本と雑誌を買います。","買書和雜誌。","本や雑誌を買います。","買書、雜誌等。","や表示尚有其他未列出的事物。"],

["が／を","主語與動作對象","ドアが開きます。","門打開。","ドアを開けます。","把門打開。","常見於自動詞與他動詞比較。"],

["から／まで","起點與終點","九時から働きます。","從九點開始工作。","五時まで働きます。","工作到五點。","可以組成から～まで。"],

["より／ほど","比較方式","東京は大阪より人口が多いです。","東京人口比大阪多。","大阪は東京ほど人口が多くありません。","大阪人口沒有東京那麼多。","ほど的比較句常搭配否定。"],

["さえ／すら","極端例示","子供さえ知っています。","連小孩都知道。","専門家ですら分かりません。","連專家都不懂。","すら較偏書面或正式表現。"],

["ね／よ","共鳴與告知","きれいですね。","很漂亮呢。","きれいですよ。","很漂亮喔。","ね尋求共鳴；よ提供資訊或提醒。"],

["について／に関して","主題表現","日本について話します。","談論日本。","契約に関して説明します。","針對合約進行說明。","に関して通常較正式。"]

];

/* 情境填空題
教材索引、題目、答案、其他選項、解析
*/

var quizData=[

[0,"私（　）学生です。主題提示。","は",["を","で","へ"],"は用於提示句子的主題。"],

[1,"誰（　）来ましたか。","が",["を","で","へ"],"疑問詞作主語時通常使用が。"],

[2,"本（　）読みます。","を",["へ","で","から"],"本是閱讀的動作對象。"],

[3,"六時（　）起きます。","に",["を","が","で"],"具體時間使用に。"],

[4,"学校（　）着きました。","に",["を","で","と"],"着く的到達地點使用に。"],

[5,"庭（　）犬がいます。","に",["で","を","と"],"存在位置使用に。"],

[6,"公園（　）運動します。","で",["に","を","が"],"動作場所使用で。"],

[7,"箸（　）ご飯を食べます。","で",["に","が","へ"],"使用工具時用で。"],

[8,"日本（　）向かいます。方向を示す助詞。","へ",["を","が","で"],"へ表示移動方向。"],

[9,"友達（　）映画を見ます。一緒に見る。","と",["を","へ","が"],"と表示共同動作的對象。"],

[10,"りんご（　）みかんを買いました。両方買いました。","と",["か","に","へ"],"と表示並列。"],

[11,"彼も行きます。私（　）行きます。","も",["を","で","へ"],"も表示同樣或也。"],

[12,"これは先生（　）本です。","の",["を","で","へ"],"の表示所屬。"],

[13,"授業は九時（　）始まります。","から",["まで","を","で"],"から表示起點。"],

[14,"夜十時（　）勉強します。","まで",["を","が","へ"],"まで表示持續終點。"],

[15,"これは何です（　）。","か",["を","に","で"],"か表示疑問。"],

[18,"飛行機は電車（　）速いです。","より",["を","が","へ"],"より表示比較基準。"],

[19,"一つ（　）買います。","だけ",["しか","へ","が"],"肯定句可以使用だけ。"],

[20,"千円（　）ありません。","しか",["へ","で","を"],"しか搭配否定。"],

[21,"今日は昨日（　）暑くありません。","ほど",["を","が","へ"],"ほど搭配否定表示程度比較。"],

[22,"ゲーム（　）している。偏重を表す。","ばかり",["へ","に","から"],"ばかり表示偏重。"],

[23,"明日（　）完成させてください。","までに",["を","が","で"],"完成期限使用までに。"],

[24,"本（　）雑誌などを読みます。","や",["へ","に","が"],"や表示部分列舉。"],

[27,"明日は晴れる（　）思います。","と",["を","で","へ"],"と表示引用內容。"],

[28,"今年（　）合格するぞ。強調を表す。","こそ",["を","で","へ"],"こそ表示強調。"],

[29,"名前（　）分かりません。極端な例。","さえ",["を","へ","から"],"さえ表示連名字都不知道。"],

[30,"日本の歴史（　）調べます。","について",["として","までに","より"],"について表示研究主題。"],

[33,"教師（　）働いています。","として",["までに","ほど","しか"],"として表示身分。"],

[37,"三日間（　）会議が開かれました。","にわたって",["として","までに","しか"],"にわたって表示涵蓋整段期間。"],

[39,"本日（　）営業を終了いたします。","をもって",["として","に対して","について"],"をもって可表示正式的結束時間。"]

];

var storageKey="jpParticleProgress";
var records={};

try{
records=JSON.parse(
localStorage.getItem(storageKey)||"{}"
)||{};
}catch(e){}

var level="all";
var filter="all";
var keyword="";
var section="data";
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

function key(row,type){
return type+":"+row[0]+":"+row[1]+":"+row[2];
}

function status(row,type){
return records[key(row,type)]||"new";
}

function save(row,type,value){

records[key(row,type)]=value;

try{
localStorage.setItem(
storageKey,
JSON.stringify(records)
);
}catch(e){
alert("無法儲存助詞學習紀錄。");
}

}

function filtered(){

var source=section==="data"?
data:comparisons;

return source.filter(function(row){

if(section==="data"&&
level!=="all"&&row[0]!==level){
return false;
}

if(filter!=="all"&&
status(row,section)!==filter){
return false;
}

return !keyword||
row.join(" ").includes(keyword);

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

show("particleCard");

}

function renderHome(c){

c.innerHTML="<h2>📘 日文助詞學習</h2>";

var known=data.filter(function(row){
return status(row,"data")==="known";
}).length;

var compareKnown=comparisons.filter(function(row){
return status(row,"compare")==="known";
}).length;

text(c,"助詞用法："+data.length+" 項");

text(c,"易混淆比較："+comparisons.length+" 組");

text(c,"助詞掌握率："+Math.round(
known/data.length*100
)+"%");

text(c,"比較教材掌握率："+Math.round(
compareKnown/comparisons.length*100
)+"%");

select(c,"教材分類",[

["data","助詞用法"],
["compare","易混淆助詞比較"]

],section,function(v){

section=v;
show("particles");

});

if(section==="data"){

select(c,"JLPT 參考等級",[

["all","全部等級"],
["N5","N5"],
["N4","N4"],
["N3","N3"],
["N2","N2"],
["N1","N1"]

],level,function(v){

level=v;
show("particles");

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
show("particles");

});

var input=document.createElement("input");

input.type="search";
input.placeholder="搜尋助詞或中文用途";
input.value=keyword;

input.style.width="100%";
input.style.boxSizing="border-box";
input.style.padding="12px";
input.style.fontSize="16px";

c.appendChild(input);

var count=text(c,"符合條件："+filtered().length+" 項");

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

show("particleList");

});

var quiz=box(c);

text(quiz,"📝 助詞情境填空測驗","h3");

text(quiz,"依選擇的JLPT等級出題，不受搜尋及熟悉程度限制。","small");

select(quiz,"測驗題數",[

["10","10題"],
["20","20題"],
["30","30題"]

],quizCount,function(v){

quizCount=Number(v);

});

button(quiz,"開始測驗",startQuiz,"green");

text(c,"JLPT 等級為教材參考分類，並非官方助詞清單。","small");

}

function renderMaterial(parent,row,type){

if(type==="data"){

text(parent,row[0]+"｜助詞","small");

text(parent,row[1],"h1");

text(parent,row[2],"h2");

text(parent,"接續方式："+row[3]);

var example=box(parent);

text(example,row[4],"h3");
text(example,row[5]);

audioButtons(example,row[4]);

text(parent,"注意事項："+row[6]);

}else{

text(parent,row[0],"h1");

text(parent,row[1],"h3");

var first=box(parent);

text(first,row[2],"h3");
text(first,row[3]);

audioButtons(first,row[2]);

var second=box(parent);

text(second,row[4],"h3");
text(second,row[5]);

audioButtons(second,row[4]);

text(parent,"使用差異："+row[6]);

}

}

function move(step){

if(!list.length)return;

position+=step;

show("particleCard");

window.scrollTo(0,0);

}

function renderCard(c){

c.innerHTML="<h2>📘 助詞學習</h2>";

button(c,"返回助詞專區",function(){

show("particles");

});

if(!list.length){

text(c,"此分類已沒有待學習教材。");

return;

}

position=(position%list.length+list.length)%list.length;

var row=list[position];

text(c,(position+1)+" / "+list.length);

renderMaterial(c,row,section);

var labels={
new:"尚未學習",
weak:"不熟悉",
middle:"有印象",
known:"已熟悉"
};

text(c,"目前狀態："+labels[status(row,section)]);

function rate(s){

save(row,section,s);

if(filter!=="all"&&filter!==s){

list.splice(position,1);

}else{

position++;

}

show("particleCard");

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

text(c,"亦可點擊螢幕左右邊緣翻頁。","small");

}

function renderList(c){

c.innerHTML="<h2>📚 助詞教材總表</h2>";

button(c,"返回專區",function(){

show("particles");

});

filtered().forEach(function(row){

var card=box(c);

if(section==="data"){

text(card,row[0]+"｜"+row[1],"h3");

text(card,row[2]);

text(card,row[4]);

}else{

text(card,row[0],"h3");

text(card,row[1]);

}

button(card,"學習此項",function(){

start([row]);

});

});

}

/* 助詞測驗 */

function startQuiz(){

var pool=quizData.filter(function(q){

return level==="all"||
data[q[0]][0]===level;

});

questions=shuffle(pool).slice(0,quizCount).map(

function(q){

return {

row:data[q[0]],

prompt:q[1],

correct:q[2],

options:shuffle([q[2]].concat(q[3])),

explanation:q[4]

};

}

);

if(!questions.length){

alert("此等級目前沒有測驗題目。");

return;

}

if(questions.length<quizCount){

if(!confirm(

"此等級目前只有 "+questions.length+

" 題，是否開始測驗？"

))return;

}

quizIndex=0;
score=0;
locked=false;
selected="";
wrong=[];

show("particleQuiz");

}

function renderQuiz(c){

if(quizIndex>=questions.length){

show("particleResult");

return;

}

var q=questions[quizIndex];

c.innerHTML="<h2>📝 助詞填空測驗</h2>";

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

text(feedback,q.explanation);

renderMaterial(feedback,q.row,"data");

button(feedback,

quizIndex===questions.length-1?

"查看成績":"下一題",

function(){

quizIndex++;

locked=false;
selected="";

show("particleQuiz");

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

save(q.row,"data","weak");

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

show("particles");

}

});

}

function renderResult(c){

c.innerHTML="<h2>🎉 助詞測驗完成</h2>";

var percent=questions.length?

Math.round(score/questions.length*100):0;

text(c,percent+" 分","h1");

text(c,"總題數："+questions.length);

text(c,"答對："+score);

text(c,"答錯："+(questions.length-score));

wrong.forEach(function(item){

var card=box(c);

text(card,item.question.prompt,"h3");

text(card,"你的答案："+item.selected);

text(card,"正確答案："+item.question.correct);

text(card,item.question.explanation);

renderMaterial(card,item.question.row,"data");

});

button(c,"重新測驗",startQuiz,"green");

button(c,"複習不熟悉助詞",function(){

section="data";
filter="weak";
keyword="";
level="all";

start(filtered());

});

button(c,"返回助詞專區",function(){

show("particles");

});

}

/* 左右邊緣點擊翻頁 */

var touch=null;

document.addEventListener("touchstart",function(e){

touch=null;

if(page!=="particleCard")return;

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

if(page!=="particleCard"||!list.length)return;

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

/* App 頁面整合 */

var originalShow=show;

show=function(p){

if([

"particles",
"particleCard",
"particleList",
"particleQuiz",
"particleResult"

].includes(p)){

stopAudio();

page=p;

document.getElementById("level").style.display="none";

var c=document.getElementById("content");

c.innerHTML="";

if(p==="particles")renderHome(c);

if(p==="particleCard")renderCard(c);

if(p==="particleList")renderList(c);

if(p==="particleQuiz")renderQuiz(c);

if(p==="particleResult")renderResult(c);

return;

}

originalShow.apply(this,arguments);

};

button(

document.querySelector("nav"),

"📘 助詞",

function(){

show("particles");

}

);

var footer=document.querySelector("footer");

if(footer){

footer.textContent="日語進階 V2.2.0";

}

})();
