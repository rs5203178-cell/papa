// music autoplay fix
window.addEventListener("load", function(){

let music = document.getElementById("music")

music.play().catch(()=>{

document.body.addEventListener("click",function(){
music.play()
})

})

})


// typing message animation
function showWish(){

let text="🎂 Love you Papa! May your life always be full of happiness, health and success ❤️"

let wish=document.getElementById("wish")

wish.innerHTML=""

let i=0

let typing=setInterval(function(){

wish.innerHTML+=text.charAt(i)

i++

if(i>=text.length){

clearInterval(typing)

createConfetti()

}

},50)

}


// confetti function
function createConfetti(){

for(let i=0;i<60;i++){

let confetti=document.createElement("div")

confetti.style.position="fixed"
confetti.style.width="10px"
confetti.style.height="10px"

confetti.style.background="hsl("+Math.random()*360+",100%,50%)"

confetti.style.left=Math.random()*100+"%"
confetti.style.top="-10px"

document.body.appendChild(confetti)

let fall=Math.random()*3+2

confetti.animate([
{transform:"translateY(0px)"},
{transform:"translateY(100vh)"}
],{
duration:fall*1000,
iterations:1
})

setTimeout(()=>{
confetti.remove()
},fall*1000)

}

}


// balloons
function createBalloons(){

for(let i=0;i<15;i++){

let balloon=document.createElement("div")

balloon.className="balloon"

balloon.style.left=Math.random()*100+"%"

balloon.style.background="hsl("+Math.random()*360+",80%,60%)"

balloon.style.animationDuration=(Math.random()*5+5)+"s"

document.body.appendChild(balloon)

}

}

createBalloons()




// 🎬 INTRO SCREEN HIDE CODE (YEH LAST ME DAALNA HAI)

setTimeout(function(){

document.getElementById("intro").style.display="none"

},6000)