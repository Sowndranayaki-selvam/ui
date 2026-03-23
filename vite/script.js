const API_URL = "http://localhost:5000/chat";

let isWaitingForName = false;
let username = "";

// TOGGLE PANEL
function toggleChat() {
  document.getElementById("chatPanel").classList.toggle("active");
}

document.getElementById("chatToggle").addEventListener("click", toggleChat);

// ADD MESSAGE
function addMessage(text, sender) {
  const chatBox = document.getElementById("chatBox");
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.innerText = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// SEND MESSAGE
async function sendMessage() {
  const input = document.getElementById("userInput");
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  // Step 1: Greeting
  if (text.toLowerCase() === "hi" && !username) {
    addMessage("Hello! What's your name?", "bot");
    isWaitingForName = true;
    return;
  }

  // Step 2: Username
  if (isWaitingForName) {
    username = text;
    isWaitingForName = false;
    addMessage(`Welcome ${username}! 👋`, "bot");
    return;
  }

  // Step 3: API call
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: text, user: username })
    });

    const data = await response.json();
    addMessage(data.answer || "No response", "bot");

  } catch (err) {
    addMessage("Server error", "bot");
  }
}

// ENTER KEY
document.getElementById("userInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") sendMessage();
});

// THEME TOGGLE
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
});