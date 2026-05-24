function sendMessage() {
    const input = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");

    const userText = input.value.trim();

    if(userText === "") return;

    const userMessage = document.createElement("div");
    userMessage.classList.add("message", "user");
    userMessage.innerText = userText;
    chatBox.appendChild(userMessage);

    const botMessage = document.createElement("div");
    botMessage.classList.add("message", "bot");

    let reply = "I'm still learning!";

    if(userText.toLowerCase().includes("hello")) {
        reply = "Hello! How can I help you today?";
    }
    else if(userText.toLowerCase().includes("weather")) {
        reply = "The weather looks amazing today! ☀️";
    }
    else if(userText.toLowerCase().includes("your name")) {
        reply = "I am Smart AI Assistant 🤖";
    }
    else if(userText.toLowerCase().includes("bye")) {
        reply = "Goodbye! Have a great day 😊";
    }

    setTimeout(() => {
        botMessage.innerText = reply;
        chatBox.appendChild(botMessage);
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 500);

    input.value = "";
}
