let seconds = 59
let minutes = 59
let hours = 11

let intervall = null
const timer = document.getElementById("timer")
const btn = document.getElementById('gradiant3')
const button = document.getElementById('gradiant4')

function update() {
    let h = hours < 10 ? "0" + hours : hours
    let m = minutes < 10 ? "0" + minutes : minutes
    let s = seconds < 10 ? "0" + seconds : seconds

    timer.textContent = `${h}:${m}:${s}`
}

function countdown() {
    if (seconds === 0) {
        if (minutes === 0) {
            if (hours === 0) {
                clearInterval(intervall)
                return
            }
            hours--
            minutes = 59
            seconds = 59
        }
        minutes--
        seconds = 59
    } else {
        seconds--
    }
    update()
}

btn.addEventListener("click", () => {
    if (intervall === null) {
        intervall = setInterval(countdown, 1000)
        btn.textContent = 'STAR'
    }
    else {
        clearInterval(intervall)
        intervall = null
        btn.textContent = 'STOP'

    }

})



