(function(){

var core={

N5:"食べる 行く 来る 見る する ある いる 飲む 読む 書く 聞く 話す 買う 帰る 起きる 寝る 入る 出る 学校 今日 明日 昨日 時間 毎日 好き 大きい 小さい 高い 安い 多い 少ない",

N4:"始める 始まる 続ける 続く 決める 決まる 変える 変わる 増える 増やす 減る 減らす 必要 経験 準備 約束 予定 連絡 相談 間に合う 忘れる 覚える 調べる 伝える",

N3:"確認 改善 影響 判断 比較 対応 原因 結果 状況 環境 責任 能力 可能 解決 説明 提案 努力 成功 失敗 認める 避ける 求める 慣れる 理解 意識",

N2:"把握 検討 措置 傾向 削減 促進 維持 妥当 伴う 基準 根拠 課題 効率 需要 供給 確保 考慮 検証 分析 評価 実施 対策 適用 適応 認識",

N1:"懸念 是正 遂行 遵守 逸脱 弊害 顧みる 損なう 覆す 顕著 趣旨 経緯 見解 妥協 打開 模索 緩和 抑制 克服 踏まえる 見据える 鑑みる 精査 払拭 示唆"

};

var high={

N5:"会う 売る 歩く 走る 泳ぐ 待つ 持つ 使う 作る 開ける 閉める 働く 遊ぶ 教える 習う 借りる 貸す 返す 新しい 古い 便利 楽しい 難しい 忙しい",

N4:"集める 集まる 落ちる 落とす 壊れる 壊す 届ける 届く 直す 直る 選ぶ 急ぐ 遅れる 予約 注意 安全 危険 特別 簡単 丁寧 親切 十分",

N3:"参加 協力 適切 防ぐ 支える 確かめる 含む 応じる 発生 調整 操作 点検 管理 変更 設定 正確 確実 慎重 積極的 消極的 具体的 一般的",

N2:"概念 方針 実態 普及 推進 導入 制限 扱う 及ぼす 占める 障害 精度 構造 機能 規模 負担 損失 限界 柔軟 承認 審査 識別 条件",

N1:"掌握 携わる 阻む 委ねる 滞る 危ぶむ 著実 施策 指針 所見 兆候 脅威 過失 不備 齟齬 勘案 網羅 是認 講じる 見極める 顕在化"

};

var collocations={

"食べる":[
"ご飯を食べる｜吃飯",
"朝ご飯を食べる｜吃早餐"
],

"行く":[
"学校へ行く｜去學校",
"買い物に行く｜去購物"
],

"聞く":[
"音楽を聞く｜聽音樂",
"先生に聞く｜詢問老師"
],

"見る":[
"映画を見る｜看電影",
"景色を見る｜看風景"
],

"乗る":[
"電車に乗る｜搭乘電車",
"バスに乗る｜搭乘公車"
],

"降りる":[
"電車を降りる｜下電車",
"駅で降りる｜在車站下車"
],

"必要":[
"必要がある｜有必要",
"必要な書類｜必要文件"
],

"間に合う":[
"時間に間に合う｜趕得上時間",
"電車に間に合う｜趕上電車"
],

"約束":[
"約束を守る｜遵守約定",
"約束を破る｜違背約定"
],

"経験":[
"経験を積む｜累積經驗",
"経験を生かす｜活用經驗"
],

"確認":[
"安全を確認する｜確認安全",
"内容を確認する｜確認內容"
],

"影響":[
"影響を受ける｜受到影響",
"影響を与える｜造成影響",
"影響を及ぼす｜產生影響"
],

"判断":[
"判断を下す｜作出判斷",
"適切に判断する｜適當判斷"
],

"責任":[
"責任を取る｜負起責任",
"責任を負う｜承擔責任",
"責任を果たす｜履行責任"
],

"努力":[
"努力を重ねる｜持續努力",
"努力を惜しまない｜不吝付出努力"
],

"対応":[
"問題に対応する｜處理問題",
"迅速に対応する｜迅速應對"
],

"慣れる":[
"仕事に慣れる｜習慣工作",
"環境に慣れる｜適應環境"
],

"把握":[
"状況を把握する｜掌握狀況",
"全体像を把握する｜掌握全貌"
],

"検討":[
"対策を検討する｜研議對策",
"導入を検討する｜考慮導入"
],

"措置":[
"措置を講じる｜採取措施",
"必要な措置｜必要措施"
],

"維持":[
"品質を維持する｜維持品質",
"現状を維持する｜維持現狀"
],

"根拠":[
"根拠に基づく｜以根據為基礎",
"根拠を示す｜提出依據"
],

"確保":[
"安全を確保する｜確保安全",
"人材を確保する｜確保人才"
],

"懸念":[
"懸念を抱く｜抱有疑慮",
"懸念を示す｜表達疑慮",
"懸念を払拭する｜消除疑慮"
],

"遂行":[
"任務を遂行する｜執行任務",
"業務を遂行する｜執行業務"
],

"遵守":[
"法律を遵守する｜遵守法律",
"規則を遵守する｜遵守規則"
],

"是正":[
"格差を是正する｜改善差距",
"問題点を是正する｜糾正問題"
],

"踏まえる":[
"結果を踏まえる｜考量結果",
"現状を踏まえる｜考量現況"
],

"鑑みる":[
"状況に鑑みる｜鑑於情況",
"過去の事例に鑑みる｜鑑於過去案例"
],

"講じる":[
"対策を講じる｜採取對策",
"措置を講じる｜採取措施"
]

};

var comparisons=[

["聞く","聴く",
"聞く：一般聽見、聽取或詢問。",
"聴く：專注聆聽，例如音樂。"],

["見る","観る",
"見る：一般觀看。",
"観る：觀賞電影、比賽等。"],

["早い","速い",
"早い：時間早。",
"速い：速度快。"],

["暑い","熱い",
"暑い：天氣或環境炎熱。",
"熱い：物體溫度高。"],

["始まる","始める",
"始まる：自動詞，事情開始。",
"始める：他動詞，開始某件事。"],

["開く","開ける",
"開く（あく）：門窗等自行打開。",
"開ける：主動打開某物。"],

["閉まる","閉める",
"閉まる：自行關閉。",
"閉める：主動關閉某物。"],

["増える","増やす",
"増える：數量增加。",
"増やす：使數量增加。"],

["減る","減らす",
"減る：數量減少。",
"減らす：使數量減少。"],

["壊れる","壊す",
"壊れる：物品損壞。",
"壊す：使物品損壞。"],

["直る","直す",
"直る：恢復正常。",
"直す：修理或修正。"],

["届く","届ける",
"届く：物品送達。",
"届ける：將物品送達。"],

["落ちる","落とす",
"落ちる：物品掉落。",
"落とす：使物品掉落。"],

["変わる","変える",
"変わる：發生變化。",
"変える：主動改變。"],

["決まる","決める",
"決まる：事情已決定。",
"決める：主動決定。"],

["尋ねる","訪ねる",
"尋ねる：詢問事情。",
"訪ねる：拜訪某人或地點。"],

["治る","治す",
"治る：疾病痊癒。",
"治す：治療疾病。"],

["確認","認識",
"確認：核對並確定內容。",
"認識：理解或意識到事物。"],

["適用","適応",
"適用：將規則或方法用於對象。",
"適応：適應環境或條件。"],

["保証","保障",
"保証：保證品質、信用等。",
"保障：保障權利、安全或生活。"],

["補償","保証",
"補償：補償損失。",
"保証：保證某項事物。"],

["改善","是正",
"改善：使情況變得更好。",
"是正：糾正不適當的狀況。"],

["維持","継続",
"維持：保持既有狀態。",
"継続：持續某個行為或活動。"],

["懸念","危惧",
"懸念：對可能發生的問題感到憂慮。",
"危惧：擔心危險或不良結果。"],

["顕著","著しい",
"顕著：明顯突出，多作な形容詞。",
"著しい：程度顯著，屬い形容詞。"]

];

var state={
level:"all",
stars:"all",
status:"all"
};

var list=[];
var position=0;

function priority(a){

var word=a.w[0];

if((core[a.level]||"").split(" ").includes(word)){
return 3;
}

if((high[a.level]||"").split(" ").includes(word)){
return 2;
}

return 1;

}

function stars(n){

return "⭐".repeat(n);

}

function status(a){

var s=progress[a.key];

if(s==="weak"||s==="不熟悉")return "weak";

if(s==="middle"||s==="有印象")return "middle";

if(["known","熟悉","已熟悉"].includes(s))return "known";

return "new";

}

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

var temp=arr[i];

arr[i]=arr[j];

arr[j]=temp;

}

return arr;

}

function filtered(){

return items().filter(function(a){

if(state.level!=="all"&&
a.level!==state.level)return false;

if(state.stars!=="all"&&
priority(a)!==Number(state.stars))return false;

if(state.status!=="all"&&
status(a)!==state.status)return false;

return true;

}).sort(function(a,b){

return priority(b)-priority(a);

});

}

function renderDetails(parent,a){

var word=a.w[0];

var card=box(parent);

var n=priority(a);

text(card,stars(n)+" 學習重要程度","h3");

text(card,[
"",
"一般學習單字",
"高優先學習單字",
"核心必學單字"
][n]);

text(card,
"星級為學習參考，非官方考試頻率。",
"small");

if(collocations[word]){

text(card,"📘 常見搭配用語","h3");

collocations[word].forEach(function(line){

var parts=line.split("｜");

text(card,parts[0],"strong");

text(card,parts[1]||"");

audioButtons(card,parts[0]);

});

}

var related=comparisons.filter(function(row){

return row[0]===word||row[1]===word;

});

if(related.length){

text(card,"⚠️ 易混淆單字比較","h3");

related.forEach(function(row){

var detail=box(card);

text(detail,row[0]+" ／ "+row[1],"strong");

text(detail,row[2]);

text(detail,row[3]);

audioButtons(detail,row[0]);

audioButtons(detail,row[1]);

});

}

}

var originalRender=renderWordCard;

renderWordCard=function(parent,a){

originalRender.apply(this,arguments);

renderDetails(parent,a);

};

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

el.value=state[key];

el.onchange=function(){

state[key]=el.value;

show("priority");

};

parent.appendChild(el);

}

function renderStats(parent){

text(parent,"📊 核心單字掌握率","h2");

["N5","N4","N3","N2","N1"].forEach(function(level){

var words=items().filter(function(a){

return a.level===level&&priority(a)===3;

});

var known=words.filter(function(a){

return status(a)==="known";

}).length;

var percent=words.length?
Math.round(known/words.length*100):0;

var card=box(parent);

text(card,level+" ⭐⭐⭐","h3");

text(card,
"已熟悉："+known+"/"+words.length+" 個");

var track=document.createElement("div");

track.style.height="12px";

track.style.background="#dce5df";

track.style.borderRadius="8px";

var bar=document.createElement("div");

bar.style.height="12px";

bar.style.background="#438866";

bar.style.borderRadius="8px";

bar.style.width=percent+"%";

track.appendChild(bar);

card.appendChild(track);

text(card,"掌握率："+percent+"%");

});

}

function start(arr){

list=arr.slice();

position=0;

if(!list.length){

alert("目前沒有符合條件的單字。");

return;

}

show("priorityCard");

}

function renderHome(c){

c.innerHTML="<h2>⭐ JLPT 重點單字</h2>";

text(c,"依照學習重要程度安排複習。");

select(c,"JLPT 等級","level",[

["all","全部等級"],
["N5","N5"],
["N4","N4"],
["N3","N3"],
["N2","N2"],
["N1","N1"]

]);

select(c,"重要程度","stars",[

["all","全部星級"],
["3","⭐⭐⭐ 核心必學"],
["2","⭐⭐ 高優先"],
["1","⭐ 一般單字"]

]);

select(c,"熟悉程度","status",[

["all","全部"],
["new","尚未學習"],
["weak","不熟悉"],
["middle","有印象"],
["known","已熟悉"]

]);

var words=filtered();

text(c,"符合條件："+words.length+" 個單字","h3");

button(c,"開始重點單字學習",function(){

start(words);

},"green");

button(c,"🔀 隨機學習",function(){

start(shuffle(words));

});

button(c,"核心必學單字",function(){

state.stars="3";

show("priority");

});

button(c,"易混淆單字總表",function(){

show("priorityCompare");

});

renderStats(c);

}

function renderCard(c){

c.innerHTML="<h2>⭐ 重點單字學習</h2>";

button(c,"返回重點單字專區",function(){

show("priority");

});

if(!list.length){

text(c,"目前沒有符合條件的單字。");

return;

}

position=(position%list.length+list.length)%list.length;

var a=list[position];

text(c,
"◀ 左側上一個｜右側下一個 ▶",
"small");

renderWordCard(

c,

a,

position,

list.length,

function(s){

saveProgress(a.key,s);

if(state.status!=="all"){

list=list.filter(function(item){

return status(item)===state.status;

});

}else{

position++;

}

show("priorityCard");

},

function(){

position--;

show("priorityCard");

window.scrollTo(0,0);

},

function(){

position++;

show("priorityCard");

window.scrollTo(0,0);

}

);

}

function renderCompare(c){

c.innerHTML="<h2>⚠️ 易混淆單字比較</h2>";

button(c,"返回重點單字專區",function(){

show("priority");

});

comparisons.forEach(function(row){

var card=box(c);

text(card,row[0]+" ／ "+row[1],"h3");

text(card,row[2]);

audioButtons(card,row[0]);

text(card,row[3]);

audioButtons(card,row[1]);

});

}

var originalShow=show;

show=function(p){

if([
"priority",
"priorityCard",
"priorityCompare"
].includes(p)){

stopAudio();

page=p;

document.getElementById("level").style.display="none";

var c=document.getElementById("content");

c.innerHTML="";

if(p==="priority")renderHome(c);

if(p==="priorityCard")renderCard(c);

if(p==="priorityCompare")renderCompare(c);

return;

}

originalShow.apply(this,arguments);

};

button(
document.querySelector("nav"),
"⭐ 重點單字",
function(){

show("priority");

}
);

var footer=document.querySelector("footer");

if(footer){

footer.textContent="日語進階 V1.5.0";

}

})();
