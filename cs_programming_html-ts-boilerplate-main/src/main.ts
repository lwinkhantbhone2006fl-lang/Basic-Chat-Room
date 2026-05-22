type Message = {
    author: string;
    message: string;
};

let messageHistory: Message[] = [];

const nameInput = document.getElementById("nameInput") as HTMLInputElement;
const messageInput = document.getElementById("messageInput") as HTMLInputElement;
const sendBtn = document.getElementById("sendButton") as HTMLButtonElement;
const messagediv = document.getElementById("messages") as HTMLDivElement;

const linkURL= "https://679b5a9533d3168463239040.mockapi.io/message-history/7";

async function fetchMessageHistory() {
    const response = await fetch(linkURL);
    const data = await response.json();

    if (!data.messageHistory){
        messageHistory = [];

    }else {
        messageHistory = data.messageHistory;
        displayMessages()
    }
}

async function saveMessageHistory() {
    await fetch(linkURL, {
        method: "PUT",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({messageHistory})
    });
}

function displayMessages() {
    messagediv.innerHTML = '';

    messageHistory.forEach(message => {
        const p = document.createElement("p");
        p.textContent = message.author+ " : " + message.message;
        messagediv.appendChild(p);
    });
}

sendBtn.addEventListener("click", async() => {
    const author = nameInput.value;
    const message = messageInput.value;

    if ( author ===" " || message == "" ) {
        return;
    }

    messageHistory.push({author, message});

    await saveMessageHistory()
    displayMessages();

    messageInput.value = "";
});

window.addEventListener("load",()  => {
    fetchMessageHistory();

    setInterval(() => {
        fetchMessageHistory();
    }, 3000);
});