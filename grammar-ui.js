var grammarIndex={
N5:0,N4:0,N3:0,N2:0,N1:0
};

function grammarList(l){

var list=[grammar[l]];

if(typeof extraGrammar!=="undefined" && extraGrammar[l]){

extraGrammar[l].forEach(function(g){

if(!list.some(function(old){
return old[0]===g[0];
})){
list.push(g);
}

});

}

return list;

}

function renderGrammar(c,l){

var list=grammarList(l);

var i=grammarIndex[l]||0;

i=(i%list.length+list.length)%list.length;

grammarIndex[l]=i;

var g=list[i];

c.innerHTML="<h2>"+l+" 文法學習</h2>";

var select=document.createElement("select");

select.style.width="100%";

list.forEach(function(item,n){

var option=document.createElement("option");

option.value=n;

option.textContent=(n+1)+". "+item[0];

select.appendChild(option);

});

select.value=i;

select.onchange=function(){

grammarIndex[l]=Number(select.value);

show("grammar");

};

c.appendChild(select);

var info=document.createElement("div");

info.innerHTML=
"<small>文法進度 "+(i+1)+" / "+list.length+"</small>"+
"<h2>"+g[0]+"</h2>"+
"<p><strong>中文意思：</strong>"+g[1]+"</p>"+
"<p><strong>接續方式：</strong>"+g[2]+"</p>"+
"<hr><h3>例句練習</h3>";

c.appendChild(info);

for(var n=0;n<2;n++){

var jp=g[3+n*2];

var cn=g[4+n*2];

var box=document.createElement("div");

box.className="example";

box.innerHTML=
"<small>例句 "+(n+1)+"</small>"+
"<p style='font-size:21px'>"+jp+"</p>"+
"<p>"+cn+"</p>";

audioButtons(box,jp);

c.appendChild(box);

}

var note=document.createElement("div");

note.className="example";

note.innerHTML=
"<strong>📘 使用時機與注意事項</strong>"+
"<p>"+g[7]+"</p>";

c.appendChild(note);

var navigation=document.createElement("div");

navigation.className="navigation";

button(navigation,"⬅ 上一個",function(){

grammarIndex[l]--;

show("grammar");

});

button(navigation,"下一個 ➡",function(){

grammarIndex[l]++;

show("grammar");

});

c.appendChild(navigation);

}
