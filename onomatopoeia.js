(function(){

/*
資料格式：
等級、日文、假名、羅馬拼音、
分類、中文、例句、翻譯、使用說明
*/

var data=[

["N3","ドキドキ","どきどき","dokidoki","心情","心跳加速、緊張","試験の前はドキドキします。","考試前心跳加速。","可表示緊張、期待或心動。"],

["N3","ワクワク","わくわく","wakuwaku","心情","興奮、期待","旅行が楽しみでワクワクしています。","因期待旅行而興奮。","通常表示正面的期待。"],

["N3","イライラ","いらいら","iraira","心情","煩躁、不耐煩","渋滞でイライラします。","因塞車而煩躁。","表示焦躁或不耐煩。"],

["N3","ハラハラ","はらはら","harahara","心情","提心吊膽","試合を見てハラハラしました。","看比賽看得提心吊膽。","擔心事情發展。"],

["N3","ウキウキ","うきうき","ukiuki","心情","心情愉快","休日なのでウキウキしています。","因為是假日而心情愉快。","表示輕快愉悅的心情。"],

["N3","モヤモヤ","もやもや","moyamoya","心情","心情鬱悶、疑惑","気持ちがモヤモヤしています。","心情感到鬱悶。","表示難以釐清的不舒服感。"],

["N3","ホッと","ほっと","hotto","心情","鬆了一口氣","無事に帰ってきてホッとしました。","平安回來讓我鬆了一口氣。","常與する搭配。"],

["N2","ソワソワ","そわそわ","sowasowa","心情","坐立不安","結果が気になってソワソワしています。","因在意結果而坐立不安。","表示無法平靜。"],

["N2","ビクビク","びくびく","bikubiku","心情","膽戰心驚","失敗を恐れてビクビクしています。","因害怕失敗而提心吊膽。","表示持續害怕。"],

["N2","ムカムカ","むかむか","mukamuka","心情","生氣、反胃","彼の態度にムカムカしました。","對他的態度感到生氣。","也可表示噁心反胃。"],

["N3","ニコニコ","にこにこ","nikoniko","表情","笑咪咪","子供がニコニコしています。","小孩笑咪咪的。","表示愉快的笑容。"],

["N2","ニヤニヤ","にやにや","niyaniya","表情","竊笑、暗笑","彼は一人でニヤニヤしています。","他獨自在那裡暗笑。","有時帶有負面語感。"],

["N3","ゲラゲラ","げらげら","geragera","表情","哈哈大笑","みんながゲラゲラ笑いました。","大家哈哈大笑。","表示大聲笑。"],

["N2","クスクス","くすくす","kusukusu","表情","偷偷輕笑","学生たちがクスクス笑っています。","學生們偷偷地笑。","表示壓低聲音笑。"],

["N3","シクシク","しくしく","shikushiku","表情","低聲哭泣","子供がシクシク泣いています。","小孩正在低聲哭泣。","也可描述隱隱作痛。"],

["N3","ペラペラ","ぺらぺら","perapera","語言","說話流利","彼は日本語がペラペラです。","他的日文非常流利。","也可表示物品薄或說個不停。"],

["N2","ベラベラ","べらべら","berabera","語言","喋喋不休","秘密をベラベラしゃべってはいけません。","不可以把秘密到處亂說。","常帶有負面語感。"],

["N2","ボソボソ","ぼそぼそ","bosoboso","語言","小聲嘟囔","彼はボソボソ話しています。","他正在小聲嘟囔。","表示聲音小且不清楚。"],

["N2","ハキハキ","はきはき","hakihaki","語言","清楚爽快","質問にハキハキ答えます。","清楚爽快地回答問題。","常形容說話清楚。"],

["N3","ぐっすり","ぐっすり","gussuri","動作","熟睡","昨日はぐっすり眠りました。","昨天睡得很熟。","常搭配眠る、寝る。"],

["N4","ゆっくり","ゆっくり","yukkuri","動作","慢慢地、悠閒地","ゆっくり話してください。","請慢慢說。","也可表示不慌不忙。"],

["N3","のんびり","のんびり","nonbiri","動作","悠閒自在","休日は家でのんびりします。","假日在家悠閒度過。","強調放鬆的狀態。"],

["N3","ゴロゴロ","ごろごろ","gorogoro","動作","無所事事、躺著","家でゴロゴロしています。","在家懶洋洋地躺著。","也可表示雷聲或物體滾動。"],

["N3","ウロウロ","うろうろ","urouro","動作","徘徊、走來走去","駅の周りをウロウロしました。","在車站附近走來走去。","通常沒有明確方向。"],

["N2","テキパキ","てきぱき","tekipaki","動作","俐落、有效率","仕事をテキパキこなします。","俐落地完成工作。","常用於工作效率。"],

["N2","キビキビ","きびきび","kibikibi","動作","敏捷、有精神","キビキビと動いてください。","請動作敏捷一些。","形容動作迅速俐落。"],

["N3","バタバタ","ばたばた","batabata","動作","忙亂","朝からバタバタしています。","從早上開始就忙得團團轉。","也可表示拍打聲。"],

["N3","ブラブラ","ぶらぶら","burabura","動作","閒逛、搖晃","街をブラブラ歩きます。","在街上閒逛。","也可表示物品懸掛搖晃。"],

["N3","ふわふわ","ふわふわ","fuwafuwa","觸感","柔軟、輕飄飄","この布団はふわふわです。","這床棉被很柔軟。","形容輕盈柔軟。"],

["N3","もちもち","もちもち","mochimochi","觸感","Q彈、有嚼勁","このパンはもちもちしています。","這個麵包很有嚼勁。","常形容麵包或麻糬。"],

["N3","ツルツル","つるつる","tsurutsuru","觸感","光滑","床がツルツルしています。","地板很光滑。","可表示表面光滑或容易滑動。"],

["N3","ザラザラ","ざらざら","zarazara","觸感","粗糙","表面がザラザラしています。","表面很粗糙。","與ツルツル形成對比。"],

["N3","ベタベタ","べたべた","betabeta","觸感","黏黏的","手がベタベタします。","手黏黏的。","也可形容過度親密。"],

["N2","ネバネバ","ねばねば","nebaneba","觸感","黏稠","納豆はネバネバしています。","納豆很黏稠。","強調黏性及牽絲。"],

["N3","サラサラ","さらさら","sarasara","觸感","乾爽、柔順","髪がサラサラしています。","頭髮很柔順。","也可表示液體流動順暢。"],

["N2","ゴワゴワ","ごわごわ","gowagowa","觸感","粗硬、不柔軟","このタオルはゴワゴワしています。","這條毛巾摸起來粗硬。","常形容布料或頭髮。"],

["N3","サクサク","さくさく","sakusaku","食物","酥脆","クッキーがサクサクしています。","餅乾很酥脆。","也可表示電腦操作流暢。"],

["N3","パリパリ","ぱりぱり","paripari","食物","薄脆","海苔がパリパリしています。","海苔很酥脆。","強調薄而脆的口感。"],

["N3","カリカリ","かりかり","karikari","食物","香脆、硬脆","ベーコンをカリカリに焼きます。","將培根煎得香脆。","也可形容焦躁。"],

["N2","トロトロ","とろとろ","torotoro","食物","濃稠、柔滑","卵がトロトロです。","雞蛋呈柔滑半熟狀態。","常形容半熟蛋或濃稠食物。"],

["N2","シャキシャキ","しゃきしゃき","shakishaki","食物","清脆爽口","野菜がシャキシャキしています。","蔬菜清脆爽口。","常形容新鮮蔬菜。"],

["N2","ホクホク","ほくほく","hokuhoku","食物","鬆軟綿密","焼き芋がホクホクしています。","烤地瓜鬆軟綿密。","常形容地瓜或馬鈴薯。"],

["N3","キラキラ","きらきら","kirakira","視覺","閃閃發光","星がキラキラ光っています。","星星閃閃發光。","表示明亮閃爍。"],

["N3","ピカピカ","ぴかぴか","pikapika","視覺","亮晶晶、嶄新","車をピカピカに磨きました。","把車擦得亮晶晶。","也可表示嶄新的狀態。"],

["N2","ギラギラ","ぎらぎら","giragira","視覺","刺眼地發光","太陽がギラギラ照っています。","太陽發出刺眼的光。","光線比キラキラ強烈。"],

["N3","チカチカ","ちかちか","chikachika","視覺","閃爍、眼睛刺痛","ライトがチカチカしています。","燈光正在閃爍。","也可表示眼睛不適。"],

["N3","ボロボロ","ぼろぼろ","boroboro","狀態","破爛不堪","靴がボロボロになりました。","鞋子變得破爛不堪。","也可形容身心疲憊。"],

["N3","クタクタ","くたくた","kutakuta","狀態","筋疲力盡","仕事でクタクタになりました。","工作讓我筋疲力盡。","也可形容煮得軟爛。"],

["N3","ヘトヘト","へとへと","hetoheto","狀態","精疲力盡","一日中歩いてヘトヘトです。","走了一整天，累得不得了。","強調非常疲累。"],

["N3","ビショビショ","びしょびしょ","bishobisho","狀態","濕透","雨で服がビショビショです。","衣服被雨淋得濕透。","表示大量水分。"],

["N3","カラカラ","からから","karakara","狀態","乾透、口渴","喉がカラカラです。","口渴得不得了。","也可表示乾燥或空心物碰撞聲。"],

["N3","パンパン","ぱんぱん","panpan","狀態","塞滿、鼓脹","荷物でバッグがパンパンです。","包包塞滿了東西。","表示容量接近極限。"],

["N2","ギュウギュウ","ぎゅうぎゅう","gyuugyuu","狀態","擠得滿滿的","電車はギュウギュウです。","電車擠得滿滿的。","強調擁擠。"],

["N2","グチャグチャ","ぐちゃぐちゃ","guchagucha","狀態","亂七八糟","机の上がグチャグチャです。","桌面亂七八糟。","也可表示濕爛混亂。"],

["N2","バラバラ","ばらばら","barabara","狀態","分散、不一致","部品がバラバラになりました。","零件散開了。","也可表示意見不一致。"],

["N3","ザーザー","ざーざー","zaazaa","自然","大雨聲","雨がザーザー降っています。","雨正嘩啦嘩啦地下著。","表示大量雨水的聲音。"],

["N3","シトシト","しとしと","shitoshito","自然","細雨綿綿","雨がシトシト降っています。","細雨綿綿地下著。","形容安靜持續的小雨。"],

["N3","ポツポツ","ぽつぽつ","potsupotsu","自然","零星雨滴","雨がポツポツ降り始めました。","開始零星地下雨。","也可表示零星分布。"],

["N3","ビュービュー","びゅーびゅー","byuubyuu","自然","強風吹拂聲","風がビュービュー吹いています。","強風呼呼地吹。","形容強烈風聲。"],

["N3","ゴロゴロ","ごろごろ","gorogoro","自然","雷聲","雷がゴロゴロ鳴っています。","雷聲隆隆作響。","此處表示自然聲音。"],

["N3","ワンワン","わんわん","wanwan","動物","狗叫聲","犬がワンワン吠えています。","狗正在汪汪叫。","模仿狗叫聲。"],

["N3","ニャーニャー","にゃーにゃー","nyaanyaa","動物","貓叫聲","猫がニャーニャー鳴いています。","貓正在喵喵叫。","模仿貓叫聲。"],

["N3","チュンチュン","ちゅんちゅん","chunchun","動物","鳥叫聲","鳥がチュンチュン鳴いています。","鳥兒正在啾啾叫。","常形容小鳥。"],

["N3","ブーン","ぶーん","buun","機械","嗡嗡聲","モーターがブーンと音を立てています。","馬達發出嗡嗡聲。","也可模仿昆蟲飛行聲。"],

["N3","ガタガタ","がたがた","gatagata","機械","搖晃、喀噠聲","機械がガタガタ揺れています。","機械正在劇烈搖晃。","可形容鬆動或震動。"],

["N2","カタカタ","かたかた","katakata","機械","輕微喀噠聲","部品がカタカタ鳴っています。","零件發出輕微喀噠聲。","通常比ガタガタ輕微。"],

["N2","ギシギシ","ぎしぎし","gishigishi","機械","摩擦、嘎吱聲","ドアがギシギシ鳴ります。","門發出嘎吱聲。","常形容摩擦或承受壓力的聲音。"],

["N2","キュルキュル","きゅるきゅる","kyurukyuru","機械","尖細的旋轉摩擦聲","ベルトがキュルキュル鳴っています。","皮帶發出尖細摩擦聲。","可描述部分旋轉機構的聲音。"],

["N3","ピーピー","ぴーぴー","piipii","機械","嗶嗶聲","警報装置がピーピー鳴っています。","警報裝置發出嗶嗶聲。","常用於電子提示音。"],

["N3","ピッ","ぴっ","pi","機械","短促嗶聲","ボタンを押すとピッと鳴ります。","按下按鈕便發出短促嗶聲。","表示短暫電子聲。"],

["N2","ジージー","じーじー","jiijii","機械","持續滋滋聲","機器からジージーという音がします。","設備發出持續滋滋聲。","聲音描述不能單獨判斷故障原因。"],

["N2","ズキズキ","ずきずき","zukizuki","身體","陣陣抽痛","頭がズキズキします。","頭部陣陣抽痛。","表示反覆或脈動般疼痛。"],

["N2","ヒリヒリ","ひりひり","hirihiri","身體","刺痛、灼痛","日焼けで肌がヒリヒリします。","皮膚因曬傷而刺痛。","常形容皮膚刺激。"],

["N2","チクチク","ちくちく","chikuchiku","身體","針刺般疼痛","肌がチクチクします。","皮膚有針刺感。","表示細小刺痛。"],

["N3","フラフラ","ふらふら","furafura","身體","頭暈、搖搖晃晃","疲れてフラフラしています。","累得搖搖晃晃。","也可形容漫無目的地走。"],

["N3","ペコペコ","ぺこぺこ","pekopeko","身體","肚子非常餓","お腹がペコペコです。","肚子餓扁了。","也可形容頻頻鞠躬。"],

["N3","スッキリ","すっきり","sukkiri","身體","清爽、舒暢","よく眠ってスッキリしました。","睡得很好，感到神清氣爽。","也可形容外觀簡潔。"],

["N1","しみじみ","しみじみ","shimijimi","心情","深切感受","家族の大切さをしみじみ感じます。","深切感受到家人的重要。","表示深刻而真切的感受。"],

["N1","つくづく","つくづく","tsukuzuku","心情","深深地、由衷地","健康の大切さをつくづく感じます。","深深感受到健康的重要。","常用於反思及感慨。"],

["N1","まじまじ","まじまじ","majimaji","動作","目不轉睛","彼の顔をまじまじと見ました。","目不轉睛地看著他的臉。","表示仔細凝視。"],

["N1","じっくり","じっくり","jikkuri","動作","仔細、充分地","原因をじっくり調べます。","仔細調查原因。","強調花時間深入進行。"]

];

/* 相似詞比較 */

var comparisons=[

["ドキドキ","ワクワク","ドキドキ強調心跳加速；ワクワク強調正面的期待。"],

["イライラ","モヤモヤ","イライラ是煩躁；モヤモヤ是難以釐清的鬱悶。"],

["ニコニコ","ニヤニヤ","ニコニコ是愉快笑容；ニヤニヤ常表示暗笑。"],

["ペラペラ","ベラベラ","ペラペラ可表示語言流利；ベラベラ常指喋喋不休。"],

["ゆっくり","のんびり","ゆっくり強調速度慢；のんびり強調悠閒放鬆。"],

["サクサク","パリパリ","サクサク常形容酥脆；パリパリ強調薄脆。"],

["キラキラ","ギラギラ","キラキラ是閃亮；ギラギラ是強烈刺眼。"],

["ザーザー","シトシト","ザーザー形容大雨；シトシト形容持續細雨。"],

["ガタガタ","カタカタ","ガタガタ通常較強烈；カタカタ通常較輕微。"],

["ズキズキ","チクチク","ズキズキ是陣陣抽痛；チクチク是針刺般疼痛。"]

];

var storageKey="jpOnomatopoeiaProgress";
var records={};

try{
records=JSON.parse(
localStorage.getItem(storageKey)||"{}"
)||{};
}catch(e){}

var level="all";
var category="all";
var filter="all";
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

var labels={
new:"尚未學習",
weak:"不熟悉",
middle:"有印象",
known:"已熟悉"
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

function key(row){

return row[0]+":"+row[1]+":"+row[4];

}

function status(row){

return records[key(row)]||"new";

}

function save(row,value){

records[key(row)]=value;

try{

localStorage.setItem(
storageKey,
JSON.stringify(records)
);

}catch(e){

alert("無法儲存學習紀錄。");

}

}

function normalize(value){

return String(value).normalize("NFKC")
.toLowerCase()
.replace(/[\u30a1-\u30f6]/g,function(ch){

return String.fromCharCode(
ch.charCodeAt(0)-96
);

});

}

function pool(){

return data.filter(function(row){

return (level==="all"||row[0]===level)&&
(category==="all"||row[4]===category);

});

}

function filtered(){

return pool().filter(function(row){

if(filter!=="all"&&
status(row)!==filter)return false;

return !keyword||
normalize(row.join(" ")).includes(
normalize(keyword)
);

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

show("onomatopoeiaCard");

}

function renderHome(c){

c.innerHTML="<h2>🎵 擬聲詞及擬態詞</h2>";

var known=data.filter(function(row){

return status(row)==="known";

}).length;

text(c,"教材總數："+data.length+" 項");

text(c,"整體掌握率："+Math.round(
known/data.length*100
)+"%","h3");

select(c,"JLPT參考等級",[

["all","全部等級"],
["N5","N5"],
["N4","N4"],
["N3","N3"],
["N2","N2"],
["N1","N1"]

],level,function(v){

level=v;
show("onomatopoeia");

});

var categories=Array.from(new Set(

data.map(function(row){

return row[4];

})

));

select(c,"使用情境",

[["all","全部分類"]].concat(

categories.map(function(v){

return [v,v];

})

),category,function(v){

category=v;
show("onomatopoeia");

});

select(c,"熟悉程度",[

["all","全部教材"],
["new","尚未學習"],
["weak","不熟悉"],
["middle","有印象"],
["known","已熟悉"]

],filter,function(v){

filter=v;
show("onomatopoeia");

});

var input=document.createElement("input");

input.type="search";
input.placeholder="搜尋日文、中文、羅馬拼音";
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

show("onomatopoeiaList");

});

button(c,"相似詞比較",function(){

show("onomatopoeiaCompare");

});

var quiz=box(c);

text(quiz,"📝 專屬測驗","h3");

text(quiz,
"依等級及情境分類出題。",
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

text(c,
"JLPT等級為參考分類，並非官方單字清單。",
"small");

}

function renderMaterial(parent,row){

text(parent,row[0]+"｜"+row[4],"small");

var title=text(parent,row[1],"h1");

title.style.textAlign="center";
title.style.fontSize="40px";

text(parent,row[2],"h2");
text(parent,row[3]);

audioButtons(parent,row[2]);

text(parent,"中文意思："+row[5],"h3");

var example=box(parent);

text(example,row[6],"h3");
text(example,row[7]);

audioButtons(example,row[6]);

text(parent,"使用說明："+row[8]);

text(parent,"詞性及用法：依語境可作副詞、狀態描述或搭配する等形式。","small");

}

function move(step){

if(!list.length)return;

position+=step;

show("onomatopoeiaCard");

window.scrollTo(0,0);

}

function renderCard(c){

c.innerHTML="<h2>🎵 擬聲詞學習</h2>";

button(c,"返回專區",function(){

show("onomatopoeia");

});

if(!list.length){

text(c,"目前沒有待學習教材。");
return;

}

position=(position%list.length+list.length)%list.length;

var row=list[position];

text(c,(position+1)+" / "+list.length);

renderMaterial(c,row);

text(c,"目前狀態："+labels[status(row)]);

function rate(s){

save(row,s);

if(filter!=="all"&&filter!==s){

list.splice(position,1);

}else{

position++;

}

show("onomatopoeiaCard");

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

var listLimit=30;

function renderList(c){

c.innerHTML="<h2>📚 擬聲詞教材總表</h2>";

button(c,"返回專區",function(){

listLimit=30;
show("onomatopoeia");

});

var rows=filtered();

text(c,"共 "+rows.length+" 項");

rows.slice(0,listLimit).forEach(function(row){

var card=box(c);

text(card,row[0]+"｜"+row[1],"h3");

text(card,row[2]+"｜"+row[3]);

text(card,row[5]);

audioButtons(card,row[2]);

button(card,"學習此項",function(){

start([row]);

});

});

if(rows.length>listLimit){

button(c,"顯示更多",function(){

listLimit+=30;

show("onomatopoeiaList");

});

}

}

function renderCompare(c){

c.innerHTML="<h2>🔍 相似詞比較</h2>";

button(c,"返回專區",function(){

show("onomatopoeia");

});

comparisons.forEach(function(pair){

var card=box(c);

text(card,pair[0]+" VS "+pair[1],"h2");

text(card,pair[2]);

[pair[0],pair[1]].forEach(function(word){

var row=data.find(function(a){

return a[1]===word;

});

if(row){

text(card,row[1]+"："+row[5],"h3");

text(card,row[6]);
text(card,row[7]);

audioButtons(card,row[6]);

}

});

});

}

/* 專屬測驗 */

function buildQuestions(){

var result=[];

pool().forEach(function(row){

var candidates=data.filter(function(a){

return a[4]===row[4]&&
a[1]!==row[1]&&
a[5]!==row[5];

});

var options=Array.from(new Set(

candidates.map(function(a){

return a[5];

})

));

if(options.length<3){

options=Array.from(new Set(

data.filter(function(a){

return a[1]!==row[1]&&a[5]!==row[5];

}).map(function(a){

return a[5];

})

));

}

if(options.length<3)return;

result.push({

row:row,

prompt:row[1]+"（"+row[4]+"）的中文意思是？",

correct:row[5],

options:shuffle(

[row[5]].concat(
shuffle(options).slice(0,3)
)

)

});

});

return shuffle(result).slice(0,quizCount);

}

function startQuiz(){

questions=buildQuestions();

if(!questions.length){

alert("此分類目前沒有測驗題目。");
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

show("onomatopoeiaQuiz");

}

function renderQuiz(c){

if(quizIndex>=questions.length){

show("onomatopoeiaResult");
return;

}

var q=questions[quizIndex];

c.innerHTML="<h2>📝 擬聲詞測驗</h2>";

text(c,(quizIndex+1)+" / "+questions.length);

text(c,q.prompt,"h2");

audioButtons(c,q.row[2]);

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

renderMaterial(feedback,q.row);

button(feedback,

quizIndex===questions.length-1?

"查看成績":"下一題",

function(){

quizIndex++;
locked=false;
selected="";

show("onomatopoeiaQuiz");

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

save(q.row,"weak");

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

show("onomatopoeia");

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

wrong.forEach(function(item){

var card=box(c);

text(card,item.question.prompt,"h3");

text(card,"你的答案："+item.selected);

text(card,"正確答案："+item.question.correct);

renderMaterial(card,item.question.row);

});

button(c,"重新測驗",startQuiz,"green");

button(c,"複習不熟悉單字",function(){

level="all";
category="all";
filter="weak";
keyword="";

start(filtered());

});

button(c,"返回專區",function(){

show("onomatopoeia");

});

}

/* 左右螢幕點擊翻頁 */

var touch=null;

document.addEventListener("touchstart",function(e){

touch=null;

if(page!=="onomatopoeiaCard")return;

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

if(page!=="onomatopoeiaCard"||!list.length)return;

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

/* App整合 */

var originalShow=show;

show=function(p){

if([

"onomatopoeia",
"onomatopoeiaCard",
"onomatopoeiaList",
"onomatopoeiaCompare",
"onomatopoeiaQuiz",
"onomatopoeiaResult"

].includes(p)){

stopAudio();

page=p;

document.getElementById("level").style.display="none";

var c=document.getElementById("content");

c.innerHTML="";

if(p==="onomatopoeia")renderHome(c);

if(p==="onomatopoeiaCard")renderCard(c);

if(p==="onomatopoeiaList")renderList(c);

if(p==="onomatopoeiaCompare")renderCompare(c);

if(p==="onomatopoeiaQuiz")renderQuiz(c);

if(p==="onomatopoeiaResult")renderResult(c);

return;

}

originalShow.apply(this,arguments);

};

button(

document.querySelector("nav"),

"🎵 擬聲擬態詞",

function(){

show("onomatopoeia");

}

);

var footer=document.querySelector("footer");

if(footer){

footer.textContent="日語進階 V2.4.0";

}

})();
