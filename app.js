let current = 0;
const screens = document.querySelectorAll(".screen");

function nextPage(index) {
  screens[current].classList.remove("active");
  screens[current].classList.add("prev");

  current = index;

  screens[current].classList.add("active");
}

function toggleDrawer() {
  document.getElementById("drawer").classList.toggle("open");
  document.querySelector(".overlay").classList.toggle("show");
}

document.addEventListener("click", e => {
  if (e.target.classList.contains("sos-btn")) {
    alert("🚨 SOS sent!\nLive location shared.");
  }
});
let slides = document.querySelectorAll(".slide");
let slideIndex = 0;
let slideInterval = setInterval(nextSlide, 3000);

function showSlide(index) {
  slides.forEach(s => s.classList.remove("active"));
  slides[index].classList.add("active");
}

function nextSlide() {
  slideIndex = (slideIndex + 1) % slides.length;
  showSlide(slideIndex);
}

function prevSlide() {
  slideIndex = (slideIndex - 1 + slides.length) % slides.length;
  showSlide(slideIndex);
}

/* Pause auto slide when user clicks arrows */
document.querySelectorAll(".arrow").forEach(arrow => {
  arrow.addEventListener("click", () => {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 3000);
  });
});
const CORRECT_OTP = "123456";

function checkPhoneLength() {
  const phone = document.getElementById("phone").value;
  document.getElementById("sendOtpBtn").disabled = phone.length !== 10;
}

function sendOTP() {
  document.getElementById("otpBox").classList.remove("hidden");
  document.getElementById("otpStatus").innerText = "📩 OTP sent successfully";
}

function verifyOTP() {
  const enteredOtp = document.getElementById("otp").value;

  if (enteredOtp === CORRECT_OTP) {
    document.getElementById("otpStatus").innerText = "✅ Phone number verified";
    document.getElementById("otpStatus").style.color = "#2e7d32";
  } else {
    document.getElementById("otpStatus").innerText = "❌ Invalid OTP";
    document.getElementById("otpStatus").style.color = "#c62828";
  }
}

// MICROPHONE PERMISSION
document.querySelectorAll(".card input")[1].addEventListener("change", async function () {
  if (this.checked) {
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      alert("🎤 Microphone access granted");
    } catch (err) {
      alert("Microphone permission denied");
      this.checked = false;
    }
  }
});
// ================= AI VOICE DETECTION SYSTEM =================

const transcriptDisplay = document.getElementById('live-transcript');
const sentimentVal = document.getElementById('sentiment-val');
const alertLevel = document.getElementById('alert-level');
const sosModal = document.getElementById('sos-modal');
const countdownEl = document.getElementById('countdown');

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.continuous = true;
recognition.interimResults = true;

const emergencyKeywords = ['help', 'stop', 'police', 'emergency', "don't touch", 'leave me'];

recognition.onresult = (event) => {
  let interimTranscript = '';
  for (let i = event.resultIndex; i < event.results.length; ++i) {
    if (event.results[i].isFinal) {
      const text = event.results[i][0].transcript.toLowerCase();
      processText(text);
    } else {
      interimTranscript += event.results[i][0].transcript;
    }
  }
  transcriptDisplay.innerText = interimTranscript || "Listening...";
};

function processText(text) {
  let match = emergencyKeywords.some(keyword => text.includes(keyword));
  let score = match ? -0.85 : 0.10;

  sentimentVal.innerText = score.toFixed(2);

  if (score < -0.7) {
    triggerAlert();
  }
}

let countdownTimer;
function triggerAlert() {
  sosModal.classList.remove('hidden');
  alertLevel.innerText = "DANGER";
  alertLevel.style.color = "red";

  let timeLeft = 5;
  countdownTimer = setInterval(() => {
    timeLeft--;
    countdownEl.innerText = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(countdownTimer);
      sendSOS();
    }
  }, 1000);
}

function sendSOS() {
  navigator.geolocation.getCurrentPosition(pos => {
    let link = `https://maps.google.com/?q=${pos.coords.latitude},${pos.coords.longitude}`;
    alert("🚨 SOS Triggered!\nLocation: " + link);
  });
}

function cancelSOS() {
  clearInterval(countdownTimer);
  sosModal.classList.add('hidden');
  alertLevel.innerText = "Safe";
  alertLevel.style.color = "white";
}

// Start listening ONLY on home page
setTimeout(() => recognition.start(), 3000);
