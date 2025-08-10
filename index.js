const { Client, LocalAuth } = require("whatsapp-web.js");
//axios
const axios = require("axios");

const qrcode = require("qrcode-terminal");

// Webhook URL for n8n. You can override this via the N8N_WEBHOOK_URL environment variable.
const N8N_WEBHOOK_URL =
  process.env.N8N_WEBHOOK_URL || "http://localhost:5678/webhook/custom_wa_bot";

const client = new Client({
  authStrategy: new LocalAuth(),
});

client.on("qr", (qr) => {
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  console.log("Client is ready!");
});

client.on("message_create", async (msg) => {
  console.log("MESSAGE RECEIVED", msg, msg.from, msg.to, msg.body, msg.author);

  // Ignore messages sent by me to myself no.  
  if (msg.id.fromMe) {
    console.log("Ignore : Message sent by me");
    return;
  }

  respond_to_message(msg);
});

client.initialize();

const respond_to_message = async (msg) => {
  if (msg.body) {
    let data = { msg: msg.body, from: msg.from, from_name: msg._data.notifyName };
    console.log("Data to n8n", data);
    let response = await axios.post(N8N_WEBHOOK_URL, data);
    console.log("Response from n8n", response.data.output);
    if (response.data.output) {
      msg.reply(response.data.output);
    } else {
      console.log("No response from n8n");
    }
  } else {
    console.log("No message body");
  }
};
