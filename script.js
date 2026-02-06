const chat = document.getElementById("chat");

async function loadMessages() {
  const res = await fetch("/.netlify/functions/chat");
  const data = await res.json();

  chat.innerHTML = "";
  data.forEach(m => {
    if (m.type === "text") {
      chat.innerHTML += `<p>📝 ${m.text}</p>`;
    }
    if (m.type === "file") {
      chat.innerHTML += `
        <p>📁 CSV:
          <a download="${m.name}" 
             href="data:text/csv;base64,${m.data}">
             Download
          </a>
        </p>`;
    }
  });
}

async function sendMsg() {
  const text = msg.value;
  msg.value = "";

  await fetch("/.netlify/functions/chat", {
    method: "POST",
    body: JSON.stringify({ type: "text", text })
  });

  loadMessages();
}

async function sendFile() {
  const file = document.getElementById("file").files[0];
  if (!file) return;

  const base64 = await toBase64(file);

  await fetch("/.netlify/functions/chat", {
    method: "POST",
    body: JSON.stringify({
      type: "file",
      name: file.name,
      data: base64.split(",")[1]
    })
  });

  loadMessages();
}

function toBase64(file) {
  return new Promise((res, rej) => {
    const reader = new FileReader();
    reader.onload = () => res(reader.result);
    reader.onerror = rej;
    reader.readAsDataURL(file);
  });
}

setInterval(loadMessages, 2000);
loadMessages();
