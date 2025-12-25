/* ================= THEME TOGGLE (YOUR CODE) ================= */

const toggleBtn = document.getElementById("themeToggle");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  toggleBtn.textContent = "☀️";
}

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    toggleBtn.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "light");
    toggleBtn.textContent = "🌙";
  }
});

/* ================= CHATBOT LOGIC ================= */

const chatbot = document.getElementById("chatbot");
const chatBody = document.getElementById("chatBody");
const userInput = document.getElementById("userInput");

let botData = {};

// Load chatbot data from JSON
fetch("data.json")
  .then(response => response.json())
  .then(data => botData = data);

/* Toggle chatbot open / close */
function toggleChat() {
  chatbot.classList.toggle("hidden");
}

/* Add message */
function addMessage(text, type) {
  const msg = document.createElement("div");
  msg.className = type;
  msg.innerHTML = text;
  chatBody.appendChild(msg);
  chatBody.scrollTop = chatBody.scrollHeight;
}

/* Typing animation for bot */
function typeBot(text) {
  let i = 0;
  const msg = document.createElement("div");
  msg.className = "bot";
  chatBody.appendChild(msg);

  const typing = setInterval(() => {
    msg.textContent += text.charAt(i);
    i++;
    if (i === text.length) clearInterval(typing);
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 25);
}

/* Bot response logic */
function respond(message) {
  message = message.toLowerCase();

  if (message.includes("name") || message.includes("who")) {
    typeBot(botData.name);
  }
  else if (message.includes("about") || message.includes("objective")) {
    typeBot(botData.about);
  }
  else if (message.includes("education")) {
    typeBot(botData.education);
  }
  else if (message.includes("skill")) {
    typeBot(botData.technical_skills);
  }
  else if (message.includes("intern")) {
    typeBot(botData.internships);
  }
  else if (message.includes("project")) {
    typeBot(botData.projects);
  }
  else if (message.includes("certification")) {
    typeBot(botData.certifications);
  }
  else if (message.includes("achievement") || message.includes("award")) {
    typeBot(botData.achievements);
  }
  else if (message.includes("contact")) {
    typeBot(botData.contact);
  }
  else if (message.includes("resume")) {
    typeBot(
      `${botData.resume}<br>
       <a href="assets/NityaReddy_CV.pdf" download>📄 Download Resume</a>`
    );
  }
  else {
    typeBot("You can ask me about skills, projects, internships, education, or resume 😊");
  }
}

/* Send user message */
function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  userInput.value = "";

  setTimeout(() => respond(text), 400);
}

/* Quick buttons */
function quickSend(text) {
  addMessage(text, "user");
  respond(text);
}

/* Enter key support */
userInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});

/* Voice input */
function startVoice() {
  if (!("webkitSpeechRecognition" in window)) {
    alert("Voice input not supported in this browser");
    return;
  }

  const recognition = new webkitSpeechRecognition();
  recognition.lang = "en-US";
  recognition.start();

  recognition.onresult = function (event) {
    userInput.value = event.results[0][0].transcript;
    sendMessage();
  };
}
