(function(){const tool=document.querySelector(".buyer-note .widget"),run=function pairCalc(...a){let n=a.reduce((s,x)=>s+Math.floor(x/2),0),extra=a.reduce((s,x)=>s+x%2,0);
return n+' identical pairs · '+extra+' unpaired · '+(n*2+extra)+' pieces total'};
tool.addEventListener("input",function(){const inputs=Array.from(tool.querySelectorAll("input"));
tool.querySelector("output").textContent=inputs.every(el=>el.validity.valid)?run(...inputs.map(el=>el.valueAsNumber)):"Check all four entries."})})();

