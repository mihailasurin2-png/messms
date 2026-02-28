const ws = new WebSocket("wss://abc123.ngrok-free.app");

const messages = document.getElementById("messages");

ws.onmessage = (event)=>{

const div = document.createElement("div");

div.textContent = event.data;

messages.appendChild(div);

};

function sendMessage(){

const name = document.getElementById("name").value;

const text = document.getElementById("text").value;

ws.send(name + ": " + text);

}
