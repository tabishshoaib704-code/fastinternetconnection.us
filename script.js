(function(){
  var m=document.getElementById("pop"),shown=false;
  function open(){if(shown||!window.matchMedia("(hover:none) and (pointer:coarse)").matches)return;try{if(sessionStorage.getItem("popSeen"))return}catch(e){}shown=true;m.classList.add("show");document.getElementById("px").focus()}
  function close(){m.classList.remove("show");try{sessionStorage.setItem("popSeen","1")}catch(e){}}
  document.getElementById("px").onclick=close;
  m.addEventListener("click",function(e){if(e.target===m)close()});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
  setTimeout(open,8000);
})();
document.getElementById("y").textContent=new Date().getFullYear();
document.getElementById("f").addEventListener("submit",function(e){
  e.preventDefault();
  var b="Name: "+n.value+"\nPhone: "+p.value+"\nAddress: "+a.value+"\nInterested in: "+s.value;
  location.href="mailto:spectrumsolutions@gmail.com?subject="+encodeURIComponent("Spectrum quote request")+"&body="+encodeURIComponent(b);
  document.getElementById("ok").textContent="Thanks! Your email app should open to send the request.";
});
