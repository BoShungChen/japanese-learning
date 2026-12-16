var readingIndex={
N5:0,N4:0,N3:0,N2:0,N1:0
};

var readingColors={
N5:"#bde8c8",
N4:"#bcdcff",
N3:"#e0c7fa",
N2:"#ffdaa8",
N1:"#ffbcbc"
};

var readingProgress={};

try{
readingProgress=JSON.parse(
localStorage.getItem("jpReadingProgress")||"{}"
)||{};
}catch(e){}

function readingList(l){

var old=reading[l];
var g=grammar[l];

var list=[{
id:l+"-001",
title:old[0],
sentences:[[old[1],old[2]]],
points:[[l,g[0],g[1],g[2]]]
}];

if(typeof extraReading!=="undefined"&&extraReading[l]){
list=list.concat(extraReading[l]);
}

return list;

}

function readingPlain(text){

var div=document.createElement("div");

div.innerHTML=text;

return div.textContent;

}

function saveReading(id){

readingProgress[id]=true;

try{
localStorage.setItem(
"jpReadingProgress",
JSON.stringify(readingProgress)
);
}catch(e){
alert("目前無法永久儲存閱讀紀錄");
}

}

function renderReading(c,l){

var list=readingList(l);

var i=readingIndex[l]||0;

i=(i%list.length+list.length)%list.length;

readingIndex[l]=i;

var r=list[i];

c.innerHTML="<h2>"+l+" 分級閱讀</h2>";

var count=list.filter(function(item){
return readingProgress[item.id];
}).length;

var info=document.createElement("p");

info.textContent=
"已完成 "+count+" / "+list.length+" 篇";

c.appendChild(info);

var select=document.createElement("select");

select.style.width="100%";

list.forEach(function(item,n){

var option=document.createElement("option");

option.value=n;

option.textContent=
(readingProgress[item.id]?"✓ ":"")+
(n+1)+". "+item.title;

select.appendChild(option);

});

select.value=i;

select.onchange=function(){

readingIndex[l]=Number(select.value);

show("read");

};

c.appendChild(select);

var title=document.createElement("h2");

title.textContent=r.title;

c.appendChild(title);

var status=document.createElement("small");

status.textContent=
"文章 "+(i+1)+" / "+list.length+
"・"+(readingProgress[r.id]?"已完成":"尚未完成");

c.appendChild(status);

var article=document.createElement("div");

article.style.fontSize="21px";
article.style.lineHeight="2.2";
article.lang="ja";

r.sentences.forEach(function(s){

var p=document.createElement("p");

p.innerHTML=s[0];

article.appendChild(p);

});

c.appendChild(article);

article.querySelectorAll("mark").forEach(function(m){

var level=m.dataset.level||l;

m.style.background=readingColors[level]||readingColors[l];

});

var fullText=r.sentences.map(function(s){

return readingPlain(s[0]);

}).join("\n");

audioButtons(c,fullText);

var legend=document.createElement("div");

legend.style.marginTop="15px";

Object.keys(readingColors).forEach(function(level){

var tag=document.createElement("span");

tag.textContent=level;

tag.style.background=readingColors[level];
tag.style.padding="4px 8px";
tag.style.margin="3px";
tag.style.borderRadius="5px";

legend.appendChild(tag);

});

c.appendChild(legend);

var points=document.createElement("div");

points.innerHTML="<hr><h3>📘 重點文法解析</h3>";

r.points.forEach(function(g){

var box=document.createElement("div");

box.className="example";

box.style.borderLeft=
"5px solid "+readingColors[g[0]];

box.innerHTML=
"<small>"+g[0]+"</small>"+
"<h3>"+g[1]+"</h3>"+
"<p>意思："+g[2]+"</p>"+
"<p>接續："+g[3]+"</p>";

points.appendChild(box);

});

c.appendChild(points);

var translation=document.createElement("details");

translation.innerHTML=
"<summary><strong>📖 查看逐句中文翻譯</strong></summary>";

r.sentences.forEach(function(s,n){

var box=document.createElement("div");

box.className="example";

box.innerHTML=
"<small>第 "+(n+1)+" 句</small>"+
"<p>"+s[0]+"</p>"+
"<p>"+s[1]+"</p>";

audioButtons(box,readingPlain(s[0]));

translation.appendChild(box);

});

c.appendChild(translation);

if(r.question){

var quiz=document.createElement("div");

quiz.innerHTML=
"<hr><h3>📝 閱讀理解測驗</h3>"+
"<p>"+r.question+"</p>";

var result=document.createElement("p");

var choices=[];

r.options.forEach(function(option,n){

var b=button(quiz,option,function(){

choices.forEach(function(x){
x.className="";
});

if(n===r.answer){

b.className="green";

result.textContent=
"✓ 答對了！"+r.explanation;

result.style.color="#21463b";

}else{

b.className="red";

choices[r.answer].className="green";

result.textContent=
"✗ 正確答案："+r.options[r.answer]+
"。"+r.explanation;

result.style.color="#a33131";

}

choices.forEach(function(x){
x.disabled=true;
});

});

b.style.display="block";
b.style.width="100%";
b.style.textAlign="left";
b.style.margin="8px 0";

choices.push(b);

});

quiz.appendChild(result);

button(quiz,"重新作答",function(){

choices.forEach(function(b){
b.disabled=false;
b.className="";
});

result.textContent="";

});

c.appendChild(quiz);

}

c.appendChild(document.createElement("hr"));

button(c,
readingProgress[r.id]?"✓ 已完成閱讀":"標記為已完成",
function(){

saveReading(r.id);

show("read");

},"green");

var navigation=document.createElement("div");

navigation.className="navigation";

button(navigation,"⬅ 上一篇",function(){

readingIndex[l]--;

show("read");

});

button(navigation,"下一篇 ➡",function(){

readingIndex[l]++;

show("read");

});

c.appendChild(navigation);

}
