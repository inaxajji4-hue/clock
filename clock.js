function updateClock() {
  let now = new Date();

  // Date
  let dateOptions = { day: "2-digit", month: "long", year: "numeric" };
  document.getElementById("date").innerText =
    now.toLocaleDateString("en-GB", dateOptions);

  // Time
  let hours = now.getHours();   
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  hours = hours === 0 ? 12 : hours; // 15 → 03

  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  document.getElementById("time").innerText =
    `${hours} : ${minutes} : ${seconds} ${ampm}`;
}

setInterval(updateClock, 1000);
updateClock();