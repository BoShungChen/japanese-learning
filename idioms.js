(function(){

/*
資料格式：
等級、分類、日文、假名、羅馬拼音、
中文意思、例句、翻譯、注意事項
*/

var data=[

["N2","身體慣用語","頭が下がる","あたまがさがる","atama ga sagaru","令人敬佩","彼の努力には頭が下がります。","他的努力令人敬佩。","表示由衷佩服。"],

["N3","身體慣用語","頭に来る","あたまにくる","atama ni kuru","生氣、火大","彼の態度には頭に来ました。","他的態度讓我很生氣。","較口語的生氣表現。"],

["N2","身體慣用語","頭を抱える","あたまをかかえる","atama o kakaeru","傷腦筋、苦惱","難しい問題に頭を抱えています。","正為困難的問題苦惱。","形容不知如何解決問題。"],

["N2","身體慣用語","頭が切れる","あたまがきれる","atama ga kireru","頭腦敏銳","彼は頭が切れる人です。","他是個頭腦敏銳的人。","表示思考及判斷能力優秀。"],

["N2","身體慣用語","顔が広い","かおがひろい","kao ga hiroi","人脈廣泛","彼は業界で顔が広いです。","他在業界人脈廣泛。","並非指臉部大小。"],

["N2","身體慣用語","顔を立てる","かおをたてる","kao o tateru","給面子","上司の顔を立てました。","給了主管面子。","表示維護對方的名譽或立場。"],

["N2","身體慣用語","顔を出す","かおをだす","kao o dasu","露面、出席","会議に少し顔を出します。","我會稍微出席一下會議。","常指短暫出現。"],

["N2","身體慣用語","口が堅い","くちがかたい","kuchi ga katai","守口如瓶","彼女は口が堅いです。","她很能保守秘密。","表示值得信任。"],

["N2","身體慣用語","口が軽い","くちがかるい","kuchi ga karui","容易洩漏秘密","彼は口が軽いです。","他很容易洩漏秘密。","通常帶有負面語感。"],

["N2","身體慣用語","口を出す","くちをだす","kuchi o dasu","插嘴、干涉","他人の仕事に口を出さないでください。","請不要干涉別人的工作。","常指不必要的干涉。"],

["N2","身體慣用語","耳が痛い","みみがいたい","mimi ga itai","聽到切中自己缺點的話","その指摘は耳が痛いです。","那項指正說中了我的缺點。","不一定表示耳朵真的疼痛。"],

["N2","身體慣用語","耳を傾ける","みみをかたむける","mimi o katamukeru","仔細傾聽","お客様の意見に耳を傾けます。","仔細傾聽客戶的意見。","表示認真聽取。"],

["N2","身體慣用語","耳に入る","みみにはいる","mimi ni hairu","聽聞、得知","その話が耳に入りました。","我聽說了那件事。","常指間接得知資訊。"],

["N2","身體慣用語","目がない","めがない","me ga nai","非常喜愛","私は甘い物に目がありません。","我非常喜歡甜食。","常使用名詞＋に目がない。"],

["N2","身體慣用語","目を通す","めをとおす","me o toosu","瀏覽、過目","報告書に目を通してください。","請過目報告書。","不一定表示仔細閱讀。"],

["N2","身體慣用語","目を疑う","めをうたがう","me o utagau","不敢相信自己的眼睛","その結果に目を疑いました。","我不敢相信那個結果。","表示非常驚訝。"],

["N1","身體慣用語","目をつぶる","めをつぶる","me o tsuburu","睜一隻眼閉一隻眼","小さなミスには目をつぶりました。","對小錯誤不予追究。","也有實際閉眼的意思。"],

["N3","身體慣用語","手を貸す","てをかす","te o kasu","提供幫助","少し手を貸してください。","請稍微幫我一下。","表示協助他人。"],

["N2","身體慣用語","手を抜く","てをぬく","te o nuku","敷衍、偷工減料","点検作業で手を抜いてはいけません。","檢查作業不可敷衍。","表示未盡應有的努力。"],

["N2","身體慣用語","手が空く","てがあく","te ga aku","有空、騰出時間","手が空いたら連絡してください。","有空時請聯絡我。","表示暫時沒有工作。"],

["N2","身體慣用語","手に負えない","てにおえない","te ni oenai","無法應付","私には手に負えない問題です。","這是我無法應付的問題。","表示超出處理能力。"],

["N2","身體慣用語","手を打つ","てをうつ","te o utsu","採取對策","早めに手を打つ必要があります。","有必要及早採取對策。","也可依情境表示達成協議。"],

["N2","身體慣用語","足を引っ張る","あしをひっぱる","ashi o hipparu","扯後腿","チームの足を引っ張りたくありません。","我不想拖累團隊。","表示妨礙他人進展。"],

["N2","身體慣用語","足を運ぶ","あしをはこぶ","ashi o hakobu","親自前往","現場まで足を運びました。","親自前往了現場。","強調特地前往。"],

["N2","身體慣用語","腕を磨く","うでをみがく","ude o migaku","磨練技術","毎日練習して腕を磨きます。","每天練習磨練技術。","腕在此表示技能。"],

["N2","身體慣用語","肩の荷が下りる","かたのにがおりる","kata no ni ga oriru","卸下重擔","仕事が終わって肩の荷が下りました。","工作結束後終於卸下重擔。","表示責任或壓力解除。"],

["N3","心情慣用語","腹が立つ","はらがたつ","hara ga tatsu","生氣","彼の発言に腹が立ちました。","他的發言讓我生氣。","表示憤怒。"],

["N2","心情慣用語","腹を割る","はらをわる","hara o waru","坦誠相待","腹を割って話しましょう。","坦誠地談談吧。","表示毫無隱瞞地交流。"],

["N5","心情慣用語","気をつける","きをつける","ki o tsukeru","注意、小心","帰り道に気をつけてください。","回家路上請小心。","常使用名詞＋に気をつける。"],

["N4","心情慣用語","気になる","きになる","ki ni naru","在意、掛念","試験の結果が気になります。","我很在意考試結果。","表示某事引起注意或掛念。"],

["N4","心情慣用語","気に入る","きにいる","ki ni iru","喜歡、中意","この服が気に入りました。","我很喜歡這件衣服。","表示對某事物感到滿意。"],

["N3","心情慣用語","気が合う","きがあう","ki ga au","合得來","彼とは気が合います。","我和他很合得來。","表示個性或想法相合。"],

["N3","心情慣用語","気が重い","きがおもい","ki ga omoi","心情沉重","明日の会議を考えると気が重いです。","想到明天的會議就心情沉重。","表示不情願或感到壓力。"],

["N3","心情慣用語","気が済む","きがすむ","ki ga sumu","心滿意足、安心","確認してやっと気が済みました。","確認後終於安心了。","表示心理上的滿足。"],

["N3","心情慣用語","気を配る","きをくばる","ki o kubaru","留意、細心照顧","周囲の安全に気を配ります。","留意周圍的安全。","表示對多方面保持注意。"],

["N3","心情慣用語","気を抜く","きをぬく","ki o nuku","放鬆警戒","最後まで気を抜かないでください。","直到最後都不要放鬆警戒。","常用於工作及比賽。"],

["N3","心情慣用語","気が変わる","きがかわる","ki ga kawaru","改變心意","途中で気が変わりました。","中途改變了心意。","表示意願發生變化。"],

["N3","心情慣用語","気にする","きにする","ki ni suru","放在心上、介意","小さな失敗を気にしないでください。","請不要介意小失敗。","與気になる的主動性不同。"],

["N3","心情慣用語","気を失う","きをうしなう","ki o ushinau","失去意識","彼は一時的に気を失いました。","他一度失去意識。","表示昏厥或失去意識。"],

["N2","心情慣用語","心を打つ","こころをうつ","kokoro o utsu","打動人心","彼の言葉は心を打ちました。","他的話打動了人心。","表示深受感動。"],

["N2","心情慣用語","心を開く","こころをひらく","kokoro o hiraku","敞開心扉","少しずつ心を開きました。","逐漸敞開了心扉。","表示開始信任對方。"],

["N5","固定搭配","写真を撮る","しゃしんをとる","shashin o toru","拍照","京都で写真を撮りました。","在京都拍了照片。","拍照使用撮る。"],

["N5","固定搭配","電話をかける","でんわをかける","denwa o kakeru","打電話","友達に電話をかけます。","打電話給朋友。","對象使用に。"],

["N5","固定搭配","シャワーを浴びる","しゃわーをあびる","shawaa o abiru","淋浴","毎朝シャワーを浴びます。","每天早上淋浴。","使用動詞浴びる。"],

["N5","固定搭配","薬を飲む","くすりをのむ","kusuri o nomu","服藥","食後に薬を飲みます。","飯後服藥。","口服藥物通常使用飲む。"],

["N5","固定搭配","眼鏡をかける","めがねをかける","megane o kakeru","戴眼鏡","父は眼鏡をかけています。","父親戴著眼鏡。","眼鏡使用かける。"],

["N4","固定搭配","約束を守る","やくそくをまもる","yakusoku o mamoru","遵守約定","約束を守ってください。","請遵守約定。","守る也可表示保護。"],

["N4","固定搭配","時間を守る","じかんをまもる","jikan o mamoru","遵守時間","集合時間を守ります。","遵守集合時間。","表示守時。"],

["N4","固定搭配","夢を叶える","ゆめをかなえる","yume o kanaeru","實現夢想","努力して夢を叶えます。","努力實現夢想。","叶える為他動詞。"],

["N4","固定搭配","役に立つ","やくにたつ","yaku ni tatsu","有幫助、派上用場","この資料は役に立ちます。","這份資料很有幫助。","固定搭配使用に。"],

["N3","固定搭配","責任を取る","せきにんをとる","sekinin o toru","承擔責任","責任を取る必要があります。","有必要承擔責任。","也可能表示為結果負責。"],

["N3","固定搭配","経験を積む","けいけんをつむ","keiken o tsumu","累積經驗","現場で経験を積みます。","在現場累積經驗。","経験常與積む搭配。"],

["N3","固定搭配","努力を重ねる","どりょくをかさねる","doryoku o kasaneru","持續努力","合格に向けて努力を重ねます。","為了考試合格而持續努力。","表示反覆累積努力。"],

["N3","固定搭配","影響を与える","えいきょうをあたえる","eikyou o ataeru","造成影響","天候が作業に影響を与えます。","天候會影響作業。","受到影響則可用影響を受ける。"],

["N3","固定搭配","結論を出す","けつろんをだす","ketsuron o dasu","得出結論","調査後に結論を出します。","調查後得出結論。","表示完成判斷。"],

["N2","固定搭配","措置を講じる","そちをこうじる","sochi o koujiru","採取措施","必要な措置を講じます。","採取必要措施。","正式書面用語。"],

["N2","固定搭配","対策を練る","たいさくをねる","taisaku o neru","研擬對策","再発防止の対策を練ります。","研擬防止再次發生的對策。","表示仔細思考對策。"],

["N2","固定搭配","課題を克服する","かだいをこくふくする","kadai o kokufuku suru","克服課題","技術的な課題を克服します。","克服技術上的課題。","常用於技術及工作場合。"],

["N2","固定搭配","信頼を得る","しんらいをえる","shinrai o eru","獲得信任","お客様の信頼を得ます。","獲得客戶的信任。","也可使用信頼を築く。"],

["N2","固定搭配","成果を上げる","せいかをあげる","seika o ageru","取得成果","研修で成果を上げました。","在研習中取得成果。","表示獲得良好結果。"],

["N2","四字熟語","一石二鳥","いっせきにちょう","isseki nichou","一石二鳥","この方法は一石二鳥です。","這個方法一舉兩得。","一次行動獲得兩種好處。"],

["N2","四字熟語","一期一会","いちごいちえ","ichigo ichie","珍惜每次相遇","一期一会を大切にします。","珍惜每一次相遇。","強調相遇的珍貴。"],

["N2","四字熟語","一生懸命","いっしょうけんめい","isshou kenmei","拼命、竭盡全力","一生懸命勉強します。","非常努力地學習。","日常生活常用。"],

["N2","四字熟語","自業自得","じごうじとく","jigou jitoku","自作自受","約束を破ったのだから自業自得です。","因為違反約定，所以是自作自受。","通常用於負面結果。"],

["N1","四字熟語","臨機応変","りんきおうへん","rinki ouhen","隨機應變","状況に応じて臨機応変に対応します。","依照情況隨機應變。","常用於工作能力。"],

["N1","四字熟語","試行錯誤","しこうさくご","shikou sakugo","反覆嘗試與修正","試行錯誤を繰り返します。","反覆嘗試及修正。","常見於研究及開發。"],

["N1","四字熟語","切磋琢磨","せっさたくま","sessa takuma","互相砥礪","仲間と切磋琢磨します。","與夥伴互相砥礪。","表示共同提升能力。"],

["N1","四字熟語","温故知新","おんこちしん","onko chishin","溫故知新","温故知新の精神を大切にします。","重視溫故知新的精神。","從過去獲得新知。"],

["N1","四字熟語","優柔不断","ゆうじゅうふだん","yuujuu fudan","優柔寡斷","優柔不断な態度を改めたいです。","想改善優柔寡斷的態度。","表示難以下定決心。"],

["N1","四字熟語","異口同音","いくどうおん","ikudouon","異口同聲","全員が異口同音に賛成しました。","所有人異口同聲地贊成。","表示多人意見一致。"],

["N1","四字熟語","前途多難","ぜんとたなん","zento tanan","前途多難","新しい計画は前途多難です。","新計畫前途多難。","表示未來可能面臨許多困難。"],

["N1","四字熟語","七転八起","しちてんはっき","shichiten hakki","屢敗屢起、不屈不撓","七転八起の精神で挑戦します。","以不屈不撓的精神挑戰。","也常見七転び八起き。"],

["N2","諺語","石の上にも三年","いしのうえにもさんねん","ishi no ue ni mo sannen","持之以恆終有成果","石の上にも三年という言葉があります。","有句話說持之以恆終有成果。","強調耐心與持續努力。"],

["N2","諺語","猿も木から落ちる","さるもきからおちる","saru mo ki kara ochiru","高手也會失誤","猿も木から落ちるものです。","即使高手也會失誤。","提醒任何人都可能犯錯。"],

["N2","諺語","急がば回れ","いそがばまわれ","isogaba maware","欲速則不達","急がば回れです。","欲速則不達。","安全可靠的方法可能更有效率。"],

["N2","諺語","継続は力なり","けいぞくはちからなり","keizoku wa chikara nari","持續就是力量","継続は力なりを信じています。","我相信持續就是力量。","適用於長期學習。"],

["N2","諺語","塵も積もれば山となる","ちりもつもればやまとなる","chiri mo tsumoreba yama to naru","積少成多","塵も積もれば山となります。","積少成多。","表示微小累積也能形成成果。"],

["N1","諺語","能ある鷹は爪を隠す","のうあるたかはつめをかくす","nou aru taka wa tsume o kakusu","真人不露相","能ある鷹は爪を隠すと言います。","俗話說真人不露相。","有能力的人不必刻意炫耀。"],

["N1","諺語","二兎を追う者は一兎をも得ず","にとをおうものはいっとをもえず","nito o ou mono wa itto o mo ezu","貪多反而一無所得","二兎を追う者は一兎をも得ずです。","同時追求太多可能一無所得。","提醒專注目標。"],

["N1","諺語","備えあれば憂いなし","そなえあればうれいなし","sonae areba urei nashi","有備無患","備えあれば憂いなしです。","有備無患。","強調事前準備。"],

["N3","商務用語","確認を取る","かくにんをとる","kakunin o toru","取得確認","担当者に確認を取ります。","向負責人取得確認。","常見於工作溝通。"],

["N3","商務用語","報告を行う","ほうこくをおこなう","houkoku o okonau","進行報告","点検結果の報告を行います。","進行檢查結果報告。","正式工作表現。"],

["N3","商務用語","原因を調べる","げんいんをしらべる","genin o shiraberu","調查原因","不具合の原因を調べます。","調查異常原因。","常用於故障排查。"],

["N3","商務用語","動作を確認する","どうさをかくにんする","dousa o kakunin suru","確認運作狀態","機器の動作を確認します。","確認設備運作狀態。","常用於設備檢查。"],

["N3","商務用語","手順を守る","てじゅんをまもる","tejun o mamoru","遵守操作程序","作業手順を守ってください。","請遵守作業程序。","常用於操作及安全管理。"],

["N2","商務用語","再発を防ぐ","さいはつをふせぐ","saihatsu o fusegu","防止再次發生","同じ不具合の再発を防ぎます。","防止相同異常再次發生。","常用於品質管理。"],

["N2","商務用語","改善を図る","かいぜんをはかる","kaizen o hakaru","謀求改善","作業効率の改善を図ります。","謀求作業效率改善。","正式書面表現。"],

["N2","商務用語","認識を共有する","にんしきをきょうゆうする","ninshiki o kyouyuu suru","共享認知、建立共識","問題について認識を共有します。","針對問題建立共同認知。","常用於團隊溝通。"],

["N2","商務用語","引き継ぎを行う","ひきつぎをおこなう","hikitsugi o okonau","進行工作交接","担当業務の引き継ぎを行います。","進行負責業務的交接。","常用於人員交接。"],

["N2","商務用語","進捗を把握する","しんちょくをはあくする","shinchoku o haaku suru","掌握進度","作業の進捗を把握します。","掌握作業進度。","常用於專案管理。"],

["N2","商務用語","飛行試験を実施する","ひこうしけんをじっしする","hikou shiken o jisshi suru","實施飛行測試","機体の飛行試験を実施します。","實施機體飛行測試。","技術測試用語。"],

["N2","商務用語","安全性を確保する","あんぜんせいをかくほする","anzensei o kakuho suru","確保安全性","作業中の安全性を確保します。","確保作業期間的安全性。","常見於安全管理。"]

];

/* 學習紀錄 */

var storageKey="jpIdiomProgress";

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
var quizType="mixed";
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
return row[1]+":"+row[2];
}

function status(row){
var r=records[key(row)];
return r?r.status:"new";
}

function save(row,value){

var now=Date.now();
var next=new Date(now);

next.setDate(
next.getDate()+(value==="known"?7:1)
);

next.setHours(0,0,0,0);

records[key(row)]={
status:value,
last:now,
due:next.getTime()
};

try{
localStorage.setItem(
storageKey,
JSON.stringify(records)
);
}catch(e){
alert("無法儲存學習紀錄。");
}

}

function isDue(row){

var r=records[key(row)];

return !!r&&r.due<=Date.now();

}

function normalize(value){

return String(value)
.normalize("NFKC")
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
(category==="all"||row[1]===category);

});

}

function filtered(){

return pool().filter(function(row){

if(filter==="due"&&!isDue(row)){
return false;
}

if(filter!=="all"&&filter!=="due"&&
status(row)!==filter){
return false;
}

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

show("idiomCard");

}

/* 首頁 */

function renderHome(c){

c.innerHTML="<h2>📖 慣用語及固定搭配</h2>";

var known=data.filter(function(row){
return status(row)==="known";
}).length;

var due=data.filter(isDue).length;

text(c,"教材總數："+data.length+" 項");

text(c,"整體掌握率："+Math.round(
known/data.length*100
)+"%","h3");

text(c,"今日待複習："+due+" 項","h3");

button(c,"開始今日複習",function(){

level="all";
category="all";
filter="due";
keyword="";

start(filtered());

},"green");

select(c,"JLPT參考等級",[

["all","全部等級"],
["N5","N5"],
["N4","N4"],
["N3","N3"],
["N2","N2"],
["N1","N1"]

],level,function(v){

level=v;
show("idioms");

});

var categories=Array.from(new Set(

data.map(function(row){
return row[1];
})

));

select(c,"教材分類",

[["all","全部分類"]].concat(

categories.map(function(v){
return [v,v];
})

),category,function(v){

category=v;
show("idioms");

});

select(c,"熟悉程度",[

["all","全部教材"],
["new","尚未學習"],
["weak","不熟悉"],
["middle","有印象"],
["known","已熟悉"],
["due","今日待複習"]

],filter,function(v){

filter=v;
show("idioms");

});

var input=document.createElement("input");

input.type="search";
input.placeholder="搜尋日文、假名、中文、拼音";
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

show("idiomList");

});

var quiz=box(c);

text(quiz,"📝 慣用語專屬測驗","h3");

text(quiz,
"依等級及教材分類出題，不受搜尋與熟悉度限制。",
"small");

select(quiz,"測驗類型",[

["mixed","綜合測驗"],
["meaning","日文選中文"],
["japanese","中文選日文"],
["fill","情境填空"]

],quizType,function(v){

quizType=v;

});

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
"JLPT等級為參考分類，並非官方教材清單。",
"small");

}

/* 學習卡 */

function renderMaterial(parent,row){

text(parent,row[0]+"｜"+row[1],"small");

var title=text(parent,row[2],"h1");

title.style.textAlign="center";
title.style.fontSize="32px";

text(parent,row[3],"h2");

text(parent,row[4]);

audioButtons(parent,row[3]);

text(parent,"中文意思："+row[5],"h3");

var example=box(parent);

text(example,row[6],"h3");
text(example,row[7]);

audioButtons(example,row[6]);

text(parent,"注意事項："+row[8]);

}

function move(step){

if(!list.length)return;

position+=step;

show("idiomCard");

window.scrollTo(0,0);

}

function renderCard(c){

c.innerHTML="<h2>📖 慣用語學習</h2>";

button(c,"返回專區",function(){

show("idioms");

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

var record=records[key(row)];

if(record){

text(c,
"下次複習："+new Date(record.due)
.toLocaleDateString("zh-TW"),
"small");

}

function rate(s){

save(row,s);

if(filter==="due"||
(filter!=="all"&&filter!==s)){

list.splice(position,1);

}else{

position++;

}

show("idiomCard");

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
"不熟悉及有印象：隔天複習；已熟悉：七天後複習。",
"small");

}

/* 教材總表 */

var listLimit=30;

function renderList(c){

c.innerHTML="<h2>📚 慣用語教材總表</h2>";

button(c,"返回專區",function(){

listLimit=30;

show("idioms");

});

var rows=filtered();

text(c,"共 "+rows.length+" 項教材");

rows.slice(0,listLimit).forEach(function(row){

var card=box(c);

text(card,row[0]+"｜"+row[1],"small");

text(card,row[2],"h3");

text(card,row[3]);

text(card,row[5]);

audioButtons(card,row[3]);

button(card,"學習此項",function(){

start([row]);

});

});

if(rows.length>listLimit){

button(c,"顯示更多",function(){

listLimit+=30;

show("idiomList");

});

}

}

/* 情境填空題庫 */

var fillData=[

["頭が下がる","彼の努力には（　）思いです。","頭が下がる",["頭に来る","気が変わる","腹が立つ"],"表示由衷佩服。"],

["顔が広い","彼は知り合いが多く、業界で（　）。","顔が広い",["口が軽い","気が重い","耳が痛い"],"表示人脈廣泛。"],

["口が堅い","秘密を守る人は（　）。","口が堅い",["口が軽い","顔が広い","気が重い"],"表示能夠保守秘密。"],

["目を通す","会議の前に資料に（　）必要があります。","目を通す",["手を抜く","腹を割る","気を失う"],"表示先瀏覽資料。"],

["手を貸す","困っている人に（　）。","手を貸す",["手を抜く","足を引っ張る","気を失う"],"表示提供協助。"],

["手を抜く","安全のため、点検作業で（　）ことは禁止です。","手を抜く",["手を貸す","腕を磨く","気を配る"],"表示敷衍或偷工減料。"],

["腕を磨く","技術を向上させるために（　）。","腕を磨く",["気を失う","腹が立つ","口が軽い"],"表示磨練技術。"],

["気をつける","事故を防ぐために安全に（　）。","気をつける",["気に入る","気が合う","気が変わる"],"表示注意安全。"],

["気になる","まだ分からない試験結果が（　）。","気になる",["気を失う","気を抜く","気を配る"],"表示在意或掛念。"],

["気に入る","デザインが好きなので、この商品を（　）。","気に入りました",["気を失いました","気を抜きました","腹が立ちました"],"表示對商品感到中意。"],

["約束を守る","信頼を得るためには（　）ことが大切です。","約束を守る",["手を抜く","足を引っ張る","気を抜く"],"表示遵守約定。"],

["経験を積む","技術者として成長するために現場で（　）。","経験を積む",["気を失う","腹が立つ","手を抜く"],"表示累積工作經驗。"],

["一石二鳥","運動しながら日本語を勉強できるので（　）です。","一石二鳥",["自業自得","前途多難","優柔不断"],"表示一次獲得兩種好處。"],

["臨機応変","予想外の状況にも（　）に対応します。","臨機応変",["優柔不断","自業自得","異口同音"],"表示隨機應變。"],

["試行錯誤","新しい製品の開発では（　）を繰り返します。","試行錯誤",["一期一会","異口同音","自業自得"],"表示反覆嘗試與修正。"],

["切磋琢磨","仲間と（　）しながら能力を高めます。","切磋琢磨",["自業自得","優柔不断","前途多難"],"表示互相砥礪。"],

["猿も木から落ちる","熟練者でも失敗することを表す諺は（　）です。","猿も木から落ちる",["急がば回れ","継続は力なり","石の上にも三年"],"表示高手也可能犯錯。"],

["備えあれば憂いなし","事前準備の大切さを表す諺は（　）です。","備えあれば憂いなし",["猿も木から落ちる","急がば回れ","石の上にも三年"],"表示有備無患。"]

];

/* 測驗組題 */

function optionsFor(correct,values){

var wrong=Array.from(new Set(values))

.filter(function(v){

return v&&v!==correct;

});

if(wrong.length<3)return null;

return shuffle(

[correct].concat(
shuffle(wrong).slice(0,3)
)

);

}

function buildQuestions(){

var rows=pool();

var result=[];

rows.forEach(function(row){

var others=data.filter(function(a){

return a[2]!==row[2]&&
a[5]!==row[5];

});

if(quizType==="meaning"||quizType==="mixed"){

var choices=optionsFor(

row[5],

others.map(function(a){
return a[5];
})

);

if(choices){

result.push({

row:row,
prompt:row[2]+" 的中文意思是？",
correct:row[5],
options:choices,
explanation:row[8]

});

}

}

if(quizType==="japanese"||quizType==="mixed"){

var choices=optionsFor(

row[2],

others.map(function(a){
return a[2];
})

);

if(choices){

result.push({

row:row,
prompt:row[5]+" 的教材對應日文是？",
correct:row[2],
options:choices,
explanation:row[8]

});

}

}

});

if(quizType==="fill"||quizType==="mixed"){

fillData.forEach(function(q){

var row=rows.find(function(a){

return a[2]===q[0];

});

if(!row)return;

result.push({

row:row,
prompt:q[1],
correct:q[2],
options:shuffle([q[2]].concat(q[3])),
explanation:q[4]

});

});

}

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

show("idiomQuiz");

}

function renderQuiz(c){

if(quizIndex>=questions.length){

show("idiomResult");
return;

}

var q=questions[quizIndex];

c.innerHTML="<h2>📝 慣用語測驗</h2>";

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

renderMaterial(feedback,q.row);

button(feedback,

quizIndex===questions.length-1?

"查看成績":"下一題",

function(){

quizIndex++;
locked=false;
selected="";

show("idiomQuiz");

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

show("idioms");

}

});

}

function renderResult(c){

c.innerHTML="<h2>🎉 慣用語測驗完成</h2>";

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

renderMaterial(card,item.question.row);

});

button(c,"重新測驗",startQuiz,"green");

button(c,"複習不熟悉教材",function(){

level="all";
category="all";
filter="weak";
keyword="";

start(filtered());

});

button(c,"返回專區",function(){

show("idioms");

});

}

/* 左右點擊翻頁 */

var touch=null;

document.addEventListener("touchstart",function(e){

touch=null;

if(page!=="idiomCard")return;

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

if(page!=="idiomCard"||!list.length)return;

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

/* App頁面整合 */

var originalShow=show;

show=function(p){

if([

"idioms",
"idiomCard",
"idiomList",
"idiomQuiz",
"idiomResult"

].includes(p)){

stopAudio();

page=p;

document.getElementById("level").style.display="none";

var c=document.getElementById("content");

c.innerHTML="";

if(p==="idioms")renderHome(c);

if(p==="idiomCard")renderCard(c);

if(p==="idiomList")renderList(c);

if(p==="idiomQuiz")renderQuiz(c);

if(p==="idiomResult")renderResult(c);

return;

}

originalShow.apply(this,arguments);

};

button(

document.querySelector("nav"),

"📖 慣用語",

function(){

show("idioms");

}

);

var footer=document.querySelector("footer");

if(footer){

footer.textContent="日語進階 V2.5.0";

}

})();
