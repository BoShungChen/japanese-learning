(function(){

var searchState={
keyword:"",
level:"all",
type:"all",
verb:"all",
trans:"all",
status:"all",
example:false
};

var searchResults=[];

var searchIndex=0;

var searchLimit=50;

var shuffled=false;

function normalizeSearch(text){

return String(text||"")
.normalize("NFKC")
.toLowerCase()
.replace(/[ァ-ヶ]/g,function(c){
return String.fromCharCode(c.charCodeAt(0)-96);
})
.normalize("NFD")
.replace(/[\u0304\u0302]/g,"")
.normalize("NFC")
.trim();

}

function searchStatus(a){

var s=progress[a.key];

if(s==="weak"||s==="不熟悉"){
return "weak";
}

if(s==="middle"||s==="有印象"){
return "middle";
}

if(s==="known"||s==="熟悉"||s==="已熟悉"){
return "known";
}

return "new";

}

function statusName(a){

var names={
weak:"🔴 不熟悉",
middle:"🟡 有印象",
known:"🟢 已熟悉",
new:"⚪ 尚未學習"
};

return names[searchStatus(a)];

}

function searchType(pos,type){

if(type==="all")return true;

if(type==="noun"){
return pos.includes("名詞");
}

if(type==="verb"){
return /動詞|五段|一段|變格|第一類|第二類|第三類/.test(pos)
&&!/^(副詞|助詞|助動詞)$/.test(pos);
}

if(type==="i"){
return /い形容詞|イ形容詞|^形容詞$/.test(pos);
}

if(type==="na"){
return /な形容詞|ナ形容詞|形容動詞/.test(pos);
}

if(type==="adverb"){
return pos.includes("副詞");
}

if(type==="other"){
return !/名詞|動詞|形容詞|副詞|五段|一段|變格/.test(pos);
}

return true;

}

function searchVerb(pos,type){

if(type==="all")return true;

if(type==="godan"){
return /五段|第一類/.test(pos);
}

if(type==="ichidan"){
return /一段|第二類/.test(pos);
}

if(type==="upper"){
return pos.includes("上一段");
}

if(type==="lower"){
return pos.includes("下一段");
}

if(type==="irregular"){
return /第三類|變格|サ變|カ變/.test(pos);
}

return true;

}

function searchTrans(pos,type){

if(type==="all")return true;

if(type==="intransitive"){
return /自動詞|自他兩用/.test(pos);
}

if(type==="transitive"){
return /他動詞|自他兩用/.test(pos);
}

if(type==="both"){
return pos.includes("自他兩用");
}

return true;

}

function findWords(){

var keyword=normalizeSearch(
searchState.keyword
);

var tokens=keyword.split(/\s+/).filter(Boolean);

return items().filter(function(a){

var w=a.w;

var pos=w[4]||"";

if(
searchState.level!=="all"&&
a.level!==searchState.level
)return false;

if(!searchType(pos,searchState.type)){
return false;
}

if(!searchVerb(pos,searchState.verb)){
return false;
}

if(!searchTrans(pos,searchState.trans)){
return false;
}

if(
searchState.status!=="all"&&
searchStatus(a)!==searchState.status
)return false;

var fields=[
w[0],w[1],w[2],w[3],w[4]
];

if(searchState.example){

fields.push(w[5],w[6]);

}

var text=normalizeSearch(
fields.join(" ")
);

return tokens.every(function(t){

return text.includes(t);

});

});

}

function shuffleWords(arr){

for(var i=arr.length-1;i>0;i--){

var j=Math.floor(Math.random()*(i+1));

var temp=arr[i];

arr[i]=arr[j];

arr[j]=temp;

}

return arr;

}

function makeSelect(parent,title,key,options){

var label=document.createElement("label");

label.textContent=title;

label.style.display="block";

label.style.fontSize="14px";

label.style.marginTop="10px";

parent.appendChild(label);

var select=document.createElement("select");

select.style.width="100%";

options.forEach(function(o){

var option=document.createElement("option");

option.value=o[0];

option.textContent=o[1];

select.appendChild(option);

});

select.value=searchState[key];

select.onchange=function(){

searchState[key]=select.value;

refreshResults();

};

parent.appendChild(select);

}

function refreshResults(){

searchLimit=50;

searchResults=findWords();

if(shuffled){

shuffleWords(searchResults);

}

renderSearchResults();

}

function renderSearchResults(){

var box=document.getElementById(
"searchResults"
);

if(!box)return;

box.innerHTML="";

var count=document.createElement("h3");

count.textContent=
"搜尋結果："+searchResults.length+" 個單字";

box.appendChild(count);

if(!searchResults.length){

var empty=document.createElement("p");

empty.textContent=
"找不到符合條件的單字，請調整搜尋條件。";

box.appendChild(empty);

return;

}

button(box,"開始學習搜尋結果",function(){

searchIndex=0;

show("searchCard");

},"green");

button(box,"🔀 隨機排序",function(){

shuffled=true;

shuffleWords(searchResults);

renderSearchResults();

});

button(box,"恢復原始排序",function(){

shuffled=false;

refreshResults();

});

searchResults.slice(0,searchLimit)
.forEach(function(a,i){

var w=a.w;

var row=document.createElement("div");

row.className="example";

row.style.cursor="pointer";

var title=document.createElement("h3");

title.textContent=
w[0]+"　"+a.level;

row.appendChild(title);

var kana=document.createElement("p");

kana.textContent=w[1]+" / "+w[2];

row.appendChild(kana);

var meaning=document.createElement("p");

meaning.textContent=w[3];

row.appendChild(meaning);

var type=document.createElement("small");

type.textContent=
w[4]+"｜"+statusName(a);

row.appendChild(type);

row.onclick=function(){

searchIndex=i;

show("searchCard");

};

box.appendChild(row);

});

if(searchLimit<searchResults.length){

button(box,"顯示更多單字",function(){

searchLimit+=50;

renderSearchResults();

});

}

}

function renderSearch(c){

c.innerHTML=
"<h2>🔍 單字搜尋</h2>"+
"<p>支援日文、中文、假名及羅馬拼音。</p>";

var input=document.createElement("input");

input.type="search";

input.placeholder=
"輸入單字、中文意思或拼音";

input.value=searchState.keyword;

input.style.width="100%";

input.style.padding="14px";

input.style.fontSize="17px";

input.style.boxSizing="border-box";

input.style.border="1px solid #b8c9c0";

input.style.borderRadius="10px";

input.oninput=function(){

searchState.keyword=input.value;

refreshResults();

};

c.appendChild(input);

var filter=document.createElement("details");

filter.open=true;

filter.innerHTML=
"<summary><strong>⚙️ 進階篩選條件</strong></summary>";

makeSelect(filter,"JLPT 等級","level",[
["all","全部等級"],
["N5","N5"],
["N4","N4"],
["N3","N3"],
["N2","N2"],
["N1","N1"]
]);

makeSelect(filter,"詞性","type",[
["all","全部詞性"],
["noun","名詞"],
["verb","動詞"],
["i","い形容詞"],
["na","な形容詞"],
["adverb","副詞"],
["other","其他"]
]);

makeSelect(filter,"動詞分類","verb",[
["all","全部類型"],
["godan","第一類・五段動詞"],
["ichidan","第二類・一段動詞"],
["upper","上一段動詞"],
["lower","下一段動詞"],
["irregular","第三類・不規則動詞"]
]);

makeSelect(filter,"自他動詞","trans",[
["all","全部"],
["intransitive","自動詞"],
["transitive","他動詞"],
["both","自他兩用"]
]);

makeSelect(filter,"熟悉程度","status",[
["all","全部單字"],
["new","尚未學習"],
["weak","不熟悉"],
["middle","有印象"],
["known","已熟悉"]
]);

var label=document.createElement("label");

label.style.display="block";

label.style.margin="15px 0";

var check=document.createElement("input");

check.type="checkbox";

check.checked=searchState.example;

check.onchange=function(){

searchState.example=check.checked;

refreshResults();

};

label.appendChild(check);

label.appendChild(
document.createTextNode(" 同時搜尋日文及中文例句")
);

filter.appendChild(label);

button(filter,"清除全部篩選條件",function(){

searchState={
keyword:"",
level:"all",
type:"all",
verb:"all",
trans:"all",
status:"all",
example:false
};

shuffled=false;

show("search");

});

c.appendChild(filter);

var results=document.createElement("div");

results.id="searchResults";

c.appendChild(results);

refreshResults();

}

function renderSearchCard(c){

c.innerHTML="<h2>🔍 搜尋結果學習</h2>";

button(c,"返回搜尋結果",function(){

show("search");

});

if(!searchResults.length){

c.appendChild(
document.createTextNode("目前沒有符合條件的單字")
);

return;

}

searchIndex=(
searchIndex%searchResults.length+
searchResults.length
)%searchResults.length;

var a=searchResults[searchIndex];

var previous=function(){

searchIndex--;

show("searchCard");

window.scrollTo(0,0);

};

var next=function(){

searchIndex++;

show("searchCard");

window.scrollTo(0,0);

};

var hint=document.createElement("p");

hint.textContent=
"◀ 點擊左側：上一個｜點擊右側：下一個 ▶";

hint.style.fontSize="12px";

hint.style.textAlign="center";

c.appendChild(hint);

renderWordCard(

c,

a,

searchIndex,

searchResults.length,

function(status){

saveProgress(a.key,status);

if(searchState.status!=="all"){

searchResults=searchResults.filter(
function(item){

return searchStatus(item)===searchState.status;

});

}else{

searchIndex++;

}

show("searchCard");

},

previous,

next

);

}

var originalShow=show;

show=function(p){

if(p==="search"||p==="searchCard"){

stopAudio();

page=p;

document.getElementById(
"level"
).style.display="none";

var c=document.getElementById("content");

if(p==="search"){

renderSearch(c);

}else{

renderSearchCard(c);

}

return;

}

originalShow.apply(this,arguments);

};

button(
document.querySelector("nav"),
"🔍 單字搜尋",
function(){

show("search");

}
);

var footer=document.querySelector("footer");

if(footer){

footer.textContent="日語進階 V1.1.0";

}

})();
