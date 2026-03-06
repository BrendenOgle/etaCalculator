let result = document.getElementById("results")
let html = ""

function calculateResults(){
    let distance = document.getElementById("inputDistance").value
    let speed = document.getElementById("inputSpeed").value
    let hours = (distance/speed)
    let minutes = hours * 60
    let milliseconds = minutes * 60 * 1000
    let currentTime = new Date()
    let etaMilliseconds = currentTime.getTime() + milliseconds
    let eta = new Date(etaMilliseconds)
    let newMinutes = Math.round(minutes)
    let newTime = eta.toLocaleTimeString()

    if(speed <= 0 || distance <= 0){
        document.getElementById("results").innerHTML = `
            <p class = "resultText"><strong>You must input both a distance AND a speed</strong></p>
        `
        return
    }

    html = `
        <p class="resultText"><strong>Travel Time: ${newMinutes} minutes</strong></p>
        <p class="resultText"><strong>Arrival Time: ${newTime} </strong></p>
    `
    result.innerHTML = html
}