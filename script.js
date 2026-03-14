let images=[
"https://picsum.photos/600/300?1",
"https://picsum.photos/600/300?2",
"https://picsum.photos/600/300?3"
]

let index=0

function showImage(){
document.getElementById("carouselImage").src=images[index]
}

function nextImage(){
index++
if(index>=images.length) index=0
showImage()
}

function prevImage(){
index--
if(index<0) index=images.length-1
showImage()
}

let quiz=[
{
q:"Which language is used for web structure?",
a:["HTML","CSS","Python","Java"],
correct:0
},
{
q:"Which language styles web pages?",
a:["C++","CSS","Java","Python"],
correct:1
},
{
q:"Which language adds interactivity?",
a:["HTML","JavaScript","SQL","PHP"],
correct:1
}
]

let current=0
let score=0

function loadQuestion(){

if(current>=quiz.length){
document.getElementById("question").innerText="Quiz Finished"
document.getElementById("answers").innerHTML=""
document.getElementById("score").innerText="Score: "+score+"/"+quiz.length
return
}

document.getElementById("question").innerText=quiz[current].q

let answersHTML=""

quiz[current].a.forEach((ans,i)=>{
answersHTML+=`<button onclick="checkAnswer(${i})">${ans}</button>`
})

document.getElementById("answers").innerHTML=answersHTML

}

function checkAnswer(i){

if(i===quiz[current].correct){
score++
}

current++
loadQuestion()

}

loadQuestion()

function getJoke(){

fetch("https://official-joke-api.appspot.com/random_joke")
.then(res=>res.json())
.then(data=>{
document.getElementById("joke").innerText=data.setup+" - "+data.punchline
})

}