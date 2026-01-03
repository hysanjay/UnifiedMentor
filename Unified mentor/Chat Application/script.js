let currentUser = "";

function setUsername() {
  const usernameInput = document.getElementById("username");
  if (usernameInput.value === "") {
    alert("Please enter username");
    return;
  }
  currentUser = usernameInput.value;
  usernameInput.disabled = true;
}

function sendMessage() {
  const messageInput = document.getElementById("messageInput");
  const chatBox = document.getElementById("chatBox");

  if (messageInput.value === "" || currentUser === "") {
    alert("Enter username and message");
    return;
  }

  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message");

  const time = new Date().toLocaleTimeString();

  messageDiv.innerHTML = `
    <span class="username">${currentUser}</span>: 
    ${messageInput.value}
    <small>(${time})</small>
  `;

  chatBox.appendChild(messageDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
  messageInput.value = "";
}
