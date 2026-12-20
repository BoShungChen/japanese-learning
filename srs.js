var srsData={};

var srsDay=24*60*60*1000;

var srsIntervals=[7];

var srsScope="all";

var srsPosition=0;

try{
srsData=JSON.parse(
localStorage.getItem("jpSRS")||"{}"
)||{};
}catch(e){}

function saveSRS(){

try{

localStorage.setItem(
"jpSRS",
JSON.stringify(srsData)
);

}catch(e){

alert("目前無法儲存智能複習紀錄");

}

}

function updateSRS(key,status){

var normalized={

"不熟悉":"weak",
"有印象":"middle",
"熟悉":"known",
"已熟悉":"known",
"weak":"weak",
"middle":"middle",
"known":"known"

}[status];

if(!normalized)return;

var now=Date.now();

var old=srsData[key]||{

reviews:0,
streak:0,
last:0,
due:0

};

old.reviews=(old.reviews||0)+1;
old.last=now;
old.status=status;

var next=new Date(now);

if(normalized==="known"){

old.streak=(old.streak||0)+1;

next.setDate(next.getDate()+7);

}else{

old.streak=0;

next.setDate(next.getDate()+1);

}

next.setHours(0,0,0,0);

old.due=next.getTime();

srsData[key]=old;

saveSRS();

}

var now=Date.now();

var old=srsData[key]||{
reviews:0,
streak:0,
last:0,
due:0
};

old.reviews=(old.reviews||0)+1;

old.last=now;

old.status=status;

if(status==="不熟悉"){

old.streak=0;

old.due=now+10*60*1000;

}else if(status==="有印象"){

old.streak=0;

old.due=now+srsDay;

}else if(status==="熟悉"){

old.streak=(old.streak||0)+1;

var index=Math.min(
old.streak-1,
srsIntervals.length-1
);

old.due=now+
srsIntervals[index]*srsDay;

}

srsData[key]=old;

saveSRS();

}

function migrateSRS(){

var changed=false;

var now=Date.now();

Object.keys(progress).forEach(function(key){

if(srsData[key])return;

var status=progress[key];

if(
status!=="熟悉"&&
status!=="有印象"&&
status!=="不熟悉"
)return;

srsData[key]={

status:status,

reviews:0,

streak:0,

last:0,

due:now

};

changed=true;

});

if(changed)saveSRS();

}

function srsItems(){

return items().filter(function(a){

return !!srsData[a.key];

});

}

function srsDue(scope){

var now=Date.now();

return srsItems().filter(function(a){

var record=srsData[a.key];

return record.due<=now&&
(scope==="all"||a.level===scope);

}).sort(function(a,b){

return srsData[a.key].due-
srsData[b.key].due;

});

}

function srsDate(time){

if(!time)return "尚無紀錄";

return new Date(time).toLocaleString(
"zh-TW",
{
year:"numeric",
month:"2-digit",
day:"2-digit",
hour:"2-digit",
minute:"2-digit",
hour12:false
}
);

}

function renderSRSInfo(parent,key){

var record=srsData[key];

var box=document.createElement("div");

box.className="example";

box.style.fontSize="14px";

if(!record){

box.innerHTML=
"<strong>📅 智能複習紀錄</strong>"+
"<p>尚未建立複習排程。</p>";

parent.appendChild(box);

return;

}

var due=record.due<=Date.now();

box.innerHTML=
"<strong>📅 智能複習紀錄</strong>"+
"<br>累計評分次數："+record.reviews+
"<br>連續熟悉次數："+record.streak+
"<br>上次學習："+srsDate(record.last)+
"<br>下次複習："+srsDate(record.due)+
"<br>複習狀態："+
(due?"🔴 待複習":"🟢 尚未到期");

parent.appendChild(box);

}

function srsForecast(){

var result=[];

var now=new Date();

for(var i=0;i<7;i++){

var start=new Date(
now.getFullYear(),
now.getMonth(),
now.getDate()+i
);

var end=new Date(
now.getFullYear(),
now.getMonth(),
now.getDate()+i+1
);

var count=srsItems().filter(function(a){

var due=srsData[a.key].due;

if(i===0){

return due<end.getTime();

}

return due>=start.getTime()&&
due<end.getTime();

}).length;

result.push({

label:i===0?"今天（含逾期）":
(start.getMonth()+1)+"/"+start.getDate(),

count:count

});

}

return result;

}

function renderSRSHome(parent){

var all=srsItems();

var due=srsDue("all");

var total=all.length;

var scheduled=total-due.length;

var box=document.createElement("div");

box.className="example";

box.innerHTML=
"<h2>🧠 智能間隔複習</h2>"+
"目前待複習："+due.length+" 個<br>"+
"已建立排程："+total+" 個<br>"+
"尚未到期："+scheduled+" 個<br>";

button(box,

"開始智能複習 ("+due.length+")",

function(){

srsScope="all";

srsPosition=0;

show("srs");

},"green");

var forecast=document.createElement("details");

forecast.innerHTML=
"<summary>📊 未來7天複習預覽</summary>";

var data=srsForecast();

var max=Math.max.apply(
null,
data.map(function(d){
return d.count;
})
);

data.forEach(function(d){

var row=document.createElement("div");

row.style.margin="12px 0";

var title=document.createElement("div");

title.textContent=
d.label+"："+d.count+" 個";

row.appendChild(title);

var track=document.createElement("div");

track.style.background="#dce5df";

track.style.height="12px";

track.style.borderRadius="8px";

var bar=document.createElement("div");

bar.style.background="#438866";

bar.style.height="12px";

bar.style.borderRadius="8px";

bar.style.width=
(max?d.count/max*100:0)+"%";

track.appendChild(bar);

row.appendChild(track);

forecast.appendChild(row);

});

box.appendChild(forecast);

parent.appendChild(box);

}

function renderSRS(c){

c.innerHTML=
"<h2>🧠 智能間隔複習</h2>"+
"<p>優先複習已到期的單字。</p>";

var select=document.createElement("select");

select.innerHTML=
'<option value="all">全部等級</option>'+
["N5","N4","N3","N2","N1"]
.map(function(l){

return "<option>"+l+"</option>";

}).join("");

select.value=srsScope;

select.onchange=function(){

srsScope=select.value;

srsPosition=0;

show("srs");

};

c.appendChild(select);

var arr=srsDue(srsScope);

var count=document.createElement("p");

count.textContent=
"目前待複習："+arr.length+" 個";

c.appendChild(count);

if(!arr.length){

var done=document.createElement("div");

done.className="example";

done.innerHTML=
"<h3>🎉 目前沒有待複習單字</h3>"+
"<p>可以繼續學習新單字，或等待下一次複習時間。</p>";

c.appendChild(done);

button(c,"學習新單字",function(){

scope=srsScope;

openReview("new");

});

button(c,"返回首頁",function(){

show("home");

});

return;

}

srsPosition=(

srsPosition%arr.length+arr.length

)%arr.length;

var a=arr[srsPosition];

renderWordCard(

c,

a,

srsPosition,

arr.length,

function(status){

saveProgress(a.key,status);

show("srs");

},

function(){

srsPosition--;

show("srs");

},

function(){

srsPosition++;

show("srs");

}

);

}

function installSRS(){

migrateSRS();

if(localStorage.getItem("jpSRSVersion")!=="1.0.1"){

Object.keys(srsData).forEach(function(key){

var record=srsData[key];

if(!record.last)return;

var next=new Date(record.last);

var days=record.status==="熟悉"?7:1;

next.setDate(next.getDate()+days);

next.setHours(0,0,0,0);

record.due=next.getTime();

});

saveSRS();

localStorage.setItem("jpSRSVersion","1.0.1");

}

var originalSaveProgress=saveProgress;

saveProgress=function(key,status){

originalSaveProgress(key,status);

updateSRS(key,status);

};

var originalRenderWordCard=renderWordCard;

renderWordCard=function(

parent,a,index,total,onRate,onPrev,onNext

){

originalRenderWordCard(

parent,a,index,total,onRate,onPrev,onNext

);

renderSRSInfo(parent,a.key);

};

var originalShow=show;

show=function(p){

if(p==="srs"){

stopAudio();

page=p;

document.getElementById(
"level"
).style.display="none";

renderSRS(
document.getElementById("content")
);

return;

}

originalShow(p);

if(p==="home"){

renderSRSHome(
document.getElementById("content")
);

}

};

var nav=document.querySelector("nav");

button(nav,"🧠 智能複習",function(){

srsPosition=0;

show("srs");

});

var footer=document.querySelector("footer");

if(footer){

footer.textContent=
"日語進階 V1.0.0";

}

show("home");

}

installSRS();
