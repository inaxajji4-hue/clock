const day = document.querySelector("#day")
const month = document.querySelector("#month")
const year = document.querySelector("#year")
const hour = document.querySelector("#hour")
const minutus = document.querySelector("#minutus")
const secound = document.querySelector("#secound")
const AmPm = document.querySelector("#AmPm")

let Bil = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November","December"]

const clock = () => {
    let dataTime = new Date()
    day.textContent = dataTime.getDate()
    month.textContent = Bil[dataTime.getMonth()]
    year.textContent = dataTime.getFullYear()


    // hour.textcontect = datatime.hethours() + " : "
    
    if(dataTime.getHours() % 12 < 10){
        hour.textContent = `0${dataTime.getHours() % 12}:`
    }else{
        hour.textContentn = dataTime.getHours() + " :"
    }


    // dataTime.getHours() < 10 ? hour.textContent = `0${dataTime.getHours()}` : hour.textContent = dataTime.getHours()

    hour.textContent = dataTime.getHours() + " : "

    minutus.textContent = dataTime.getMinutes() + " : "

    dataTime.getSeconds() < 10 ? secound.textContent = `0${dataTime.getSecond()}` : secound.textContent = dataTime.getSeconds()

    // dataTime.getMinutes() < 10 ? minutus.textContent = `0${dataTime.getMinutes()}` : secound.textContent = dataTime.getMinutes()

}


setInterval(clock)

