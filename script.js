const audio = new Audio("hour-chime.mp3");
let lastPlayedHour = -1;

function updateClock() {
  const now = new Date();
  const hoursRaw = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  const is24Hour = document.getElementById('formatToggle').checked;

  // Greeting
  const greetingEl = document.getElementById('greeting');
  if (hoursRaw >= 5 && hoursRaw < 12) {
    greetingEl.textContent = "Good Morning ☀️";
  } else if (hoursRaw >= 12 && hoursRaw < 17) {
    greetingEl.textContent = "Good Afternoon 🌤";
  } else if (hoursRaw >= 17 && hoursRaw < 21) {
    greetingEl.textContent = "Good Evening 🌇";
  } else {
    greetingEl.textContent = "Good Night 🌙";
  }

  // Format hours
  let displayHours = hoursRaw;
  let ampm = '';
  if (!is24Hour) {
    ampm = hoursRaw >= 12 ? 'PM' : 'AM';
    displayHours = hoursRaw % 12 || 12;
  }

  const hourStr = String(displayHours).padStart(2, '0');
  const currentTime = `${hourStr}:${minutes}:${seconds} ${ampm}`;
  document.getElementById('clock').textContent = currentTime;

  // Date display
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const currentDate = now.toLocaleDateString('en-US', options);
  document.getElementById('date').textContent = currentDate;

  // Sound alert every hour at exactly HH:00:00
  if (minutes === "00" && seconds === "00") {
    if (lastPlayedHour !== hoursRaw) {
      audio.play();
      lastPlayedHour = hoursRaw;
    }
  }
}

// Theme toggle
document.getElementById('themeToggle').addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
});

// Run clock immediately and every second
updateClock();
setInterval(updateClock, 1000);
