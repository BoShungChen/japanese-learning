(function(){

var edgeRatio=0.10;

var previousAction=null;

var nextAction=null;

var startX=0;

var startY=0;

var startTime=0;

var tracking=false;

function isWordPage(){

return [

"word",
"review",
"srs",
"searchCard",
"priorityCard",
"adjectiveCard"

].includes(page);

}

function isInteractive(target){

return target.closest(
"button,a,select,input,textarea,label,summary,details,[contenteditable]"
);

}

var originalRender=renderWordCard;

renderWordCard=function(
parent,a,index,total,onRate,onPrev,onNext
){

previousAction=onPrev;

nextAction=onNext;

originalRender.apply(this,arguments);

};

document.addEventListener("touchstart",function(e){

tracking=false;

if(!isWordPage())return;

if(e.touches.length!==1)return;

if(isInteractive(e.target))return;

if(!e.target.closest("main"))return;

startX=e.touches[0].clientX;

startY=e.touches[0].clientY;

startTime=Date.now();

tracking=true;

},{passive:true});

document.addEventListener("touchmove",function(e){

if(!tracking)return;

if(e.touches.length!==1){

tracking=false;

return;

}

var x=e.touches[0].clientX;

var y=e.touches[0].clientY;

if(
Math.abs(x-startX)>12||
Math.abs(y-startY)>12
){

tracking=false;

}

},{passive:true});

document.addEventListener("touchcancel",function(){

tracking=false;

});

document.addEventListener("touchend",function(e){

if(!tracking)return;

tracking=false;

if(!isWordPage())return;

if(Date.now()-startTime>350)return;

if(isInteractive(e.target))return;

var selection=window.getSelection();

if(selection&&selection.toString())return;

var x=e.changedTouches[0].clientX;

var y=e.changedTouches[0].clientY;

if(
Math.abs(x-startX)>12||
Math.abs(y-startY)>12
)return;

var width=window.innerWidth;

if(
startX<=width*edgeRatio&&
typeof previousAction==="function"
){

if(e.cancelable)e.preventDefault();

previousAction();

window.scrollTo(0,0);

}else if(
startX>=width*(1-edgeRatio)&&
typeof nextAction==="function"
){

if(e.cancelable)e.preventDefault();

nextAction();

window.scrollTo(0,0);

}

},{passive:false});

var originalShow=show;

show=function(p){

previousAction=null;

nextAction=null;

originalShow.apply(this,arguments);

if(
isWordPage()&&
previousAction&&
nextAction
){

var hint=document.createElement("p");

hint.textContent=
"◀ 點擊左側：上一個｜點擊右側：下一個 ▶";

hint.style.fontSize="12px";

hint.style.textAlign="center";

hint.style.color="#64756e";

var content=document.getElementById("content");

content.insertBefore(hint,content.firstChild);

}

};

var footer=document.querySelector("footer");

if(footer){

footer.textContent="日語進階 V1.0.2";

}

show(page);

})();
