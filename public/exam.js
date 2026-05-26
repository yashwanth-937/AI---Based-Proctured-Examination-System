const urlParams = new URLSearchParams(window.location.search)

const examCode = urlParams.get("code")

let timeLeft = 6000

let cheatingLogs = []

let cheatingSettings = {}

let examSubmitted = false


async function startCamera(){

const stream = await navigator.mediaDevices.getUserMedia({video:true})

const video = document.getElementById("webcam")

video.srcObject = stream

}

startCamera()


async function loadExam(){

const res = await fetch("/api/exam/" + examCode)

const exam = await res.json()
console.log(exam)

cheatingSettings = exam.settings || {}

document.getElementById("examTitle").innerText = exam.title

const container = document.getElementById("questions")

exam.questions.forEach((q,index)=>{

const div = document.createElement("div")

div.innerHTML = `
<p>${index+1}. ${q.question}</p>

<label>
<input type="radio" name="q${index}" value="${q.option1}">
${q.option1}
</label><br>

<label>
<input type="radio" name="q${index}" value="${q.option2}">
${q.option2}
</label><br>

<label>
<input type="radio" name="q${index}" value="${q.option3}">
${q.option3}
</label><br>

<label>
<input type="radio" name="q${index}" value="${q.option4}">
${q.option4}
</label><br><br>
`

container.appendChild(div)

})

}

loadExam()


// Timer

setInterval(()=>{

timeLeft--

document.getElementById("time").innerText = timeLeft

if(timeLeft<=0){

document.getElementById("examForm").submit()

}

},1000)


// AI cheating detection

setInterval(async()=>{

const res = await fetch("http://127.0.0.1:5000/detect")

const data = await res.json()

const time = new Date().toLocaleTimeString()

if(data.event === "multiple persons detected" && cheatingSettings.multiplePersons){

cheatingLogs.push("Multiple persons detected at " + time)

console.log("Multiple persons detected")

}

if(data.event === "phone detected" && cheatingSettings.phoneDetection){

cheatingLogs.push("Mobile phone detected at " + time)

console.log("Phone detected")

}

},3000)


// Tab switch detection

document.addEventListener("visibilitychange",()=>{

if(document.hidden && !examSubmitted && cheatingSettings.tabSwitch){

const time = new Date().toLocaleTimeString()

cheatingLogs.push("Tab switched at " + time)

alert("Tab switching detected!")

}

})


// Submit exam

document.getElementById("examForm").addEventListener("submit", async function(e){

e.preventDefault()

const res = await fetch("/api/exam/" + examCode)

const exam = await res.json()

let score = 0

exam.questions.forEach((q,index)=>{

const selected = document.querySelector(`input[name="q${index}"]:checked`)

if(selected && selected.value === q.correct){
score++
}

})

await fetch("/api/result/submit",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

studentEmail:"student@test.com",
examCode:examCode,
score:score,
cheatingLogs:cheatingLogs

})

})

examSubmitted = true

document.getElementById("examForm").style.display="none"

const box = document.getElementById("resultBox")

box.style.display="block"

box.innerHTML = `
<h2>Exam Submitted Successfully</h2>
<p>Your Score: ${score}</p>
<p>Redirecting to dashboard...</p>
`

setTimeout(()=>{

window.location = "student.html"

},4000)

})