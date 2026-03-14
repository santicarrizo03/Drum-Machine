const pads = document.querySelectorAll(".drum-pad")
const display = document.getElementById("display")
const volumeSlider = document.getElementById("volume")

const recordBtn = document.getElementById("record-btn")
const playBtn = document.getElementById("play-btn")
const bankBtn = document.getElementById("bank-btn")

let volume = 0.5
let recording = false
let recordedBeat = []
let bank = 1

const bank1 = {
Q:"https://cdn.freecodecamp.org/curriculum/drum/Heater-1.mp3",
W:"https://cdn.freecodecamp.org/curriculum/drum/Heater-2.mp3",
E:"https://cdn.freecodecamp.org/curriculum/drum/Heater-3.mp3",
A:"https://cdn.freecodecamp.org/curriculum/drum/Heater-4_1.mp3",
S:"https://cdn.freecodecamp.org/curriculum/drum/Heater-6.mp3",
D:"https://cdn.freecodecamp.org/curriculum/drum/Dsc_Oh.mp3",
Z:"https://cdn.freecodecamp.org/curriculum/drum/Kick_n_Hat.mp3",
X:"https://cdn.freecodecamp.org/curriculum/drum/RP4_KICK_1.mp3",
C:"https://cdn.freecodecamp.org/curriculum/drum/Cev_H2.mp3"
}

const bank2 = {
Q:"https://s3.amazonaws.com/freecodecamp/drums/Chord_1.mp3",
W:"https://s3.amazonaws.com/freecodecamp/drums/Chord_2.mp3",
E:"https://s3.amazonaws.com/freecodecamp/drums/Chord_3.mp3",
A:"https://s3.amazonaws.com/freecodecamp/drums/Give_us_a_light.mp3",
S:"https://s3.amazonaws.com/freecodecamp/drums/Dry_Ohh.mp3",
D:"https://s3.amazonaws.com/freecodecamp/drums/Bld_H1.mp3",
Z:"https://s3.amazonaws.com/freecodecamp/drums/punchy_kick_1.mp3",
X:"https://s3.amazonaws.com/freecodecamp/drums/side_stick_1.mp3",
C:"https://s3.amazonaws.com/freecodecamp/drums/Brk_Snr.mp3"
}

function loadBank(){

const sounds = bank === 1 ? bank1 : bank2

pads.forEach(pad=>{

const key = pad.innerText
const audio = document.getElementById(key)

audio.src = sounds[key]

})

}

loadBank()

volumeSlider.addEventListener("input",(e)=>{

volume = e.target.value

})

function playSound(pad){

const key = pad.innerText
const audio = document.getElementById(key)

audio.volume = volume
audio.currentTime = 0
audio.play()

display.innerText = pad.id

pad.classList.add("active")

setTimeout(()=>{
pad.classList.remove("active")
},100)

if(recording){
recordedBeat.push(key)
}

}

pads.forEach(pad=>{

pad.addEventListener("click",()=>{
playSound(pad)
})

})

document.addEventListener("keydown",(e)=>{

const key = e.key.toUpperCase()

const pad = [...pads].find(p=>p.innerText === key)

if(pad){
playSound(pad)
}

})

recordBtn.addEventListener("click",()=>{

recording = !recording

if(recording){

recordedBeat = []
display.innerText = "Recording..."

}else{

display.innerText = "Recording stopped"

}

})

playBtn.addEventListener("click",()=>{

let i = 0

const interval = setInterval(()=>{

const key = recordedBeat[i]

const pad = [...pads].find(p=>p.innerText === key)

if(pad){
playSound(pad)
}

i++

if(i >= recordedBeat.length){

clearInterval(interval)

}

},300)

})

bankBtn.addEventListener("click",()=>{

bank = bank === 1 ? 2 : 1

loadBank()

display.innerText = "Bank " + bank

})
