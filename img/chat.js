const chatbox = document.getElementById("chatbox");
const input = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const clearBtn = document.getElementById("clearBtn");

// Lấy lịch sử cũ từ localStorage
let messages = JSON.parse(localStorage.getItem("chatMessages")) || [];

// Hiển thị tin nhắn ra màn hình
function renderMessages() {
  chatbox.innerHTML = messages
    .map(msg => `<div class="message user">${msg}</div>`)
    .join("");
  chatbox.scrollTop = chatbox.scrollHeight;
}

// Gửi tin nhắn
sendBtn.addEventListener("click", sendMessage);
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

function sendMessage() {
  const text = input.value.trim();
  if (text === "") return;
  messages.push(text);
  localStorage.setItem("chatMessages", JSON.stringify(messages));
  input.value = "";
  renderMessages();
}

// Nút xóa lịch sử
clearBtn.addEventListener("click", () => {
  if (confirm("Bạn có chắc muốn xóa toàn bộ lịch sử chat?")) {
    localStorage.removeItem("chatMessages");
    messages = [];
    renderMessages();
  }
});

// Hiển thị tin nhắn khi tải trang
renderMessages();
