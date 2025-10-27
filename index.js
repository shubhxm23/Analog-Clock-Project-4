let hour = document.querySelector('#hour');
let min = document.querySelector('#min');
let sec = document.querySelector('#sec');

let marksContainer = document.querySelector('.marks');

// Create 60 tick marks evenly around the clock
for (let i = 0; i < 60; i++) {
    let mark = document.createElement('span');
    mark.style.transform = `rotate(${i * 6}deg) translateY(0px)`;
    marksContainer.appendChild(mark);
}

function displayTime(){
    let date = new Date();

    let hh = date.getHours();
    let mm = date.getMinutes();
    let ss = date.getSeconds();
    let ms = date.getMilliseconds();

    let hRotation = (hh % 12) * 30 + (mm / 60) * 30;
    let mRotation = mm * 6 + (ss / 60) * 6;
    let sRotation = ss * 6 + (ms / 1000) * 6;

    hour.style.transform = `rotate(${hRotation}deg)`;
    min.style.transform = `rotate(${mRotation}deg)`;
    sec.style.transform = `rotate(${sRotation}deg)`;
}

setInterval(displayTime, 16);
displayTime();
