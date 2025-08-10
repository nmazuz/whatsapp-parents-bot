### WhatsApp AI Bot

Automate WhatsApp using `whatsapp-web.js` and an `n8n` workflow.

### Prerequisites
- **Node.js** 18+
- **n8n** running locally or remotely with a webhook endpoint

### Install
```bash
npm install
```

### Configure
- The bot posts incoming message data to your n8n webhook.
- Default webhook URL is:
  - `http://localhost:5678/webhook/custom_wa_bot`
- To override, set the environment variable before running:
```bash
export N8N_WEBHOOK_URL="https://your-n8n-host/webhook/custom_wa_bot"
```

Your n8n workflow should accept JSON like:
```json
{ "msg": "hi", "from": "<wa-id>", "from_name": "<name>" }
```
and respond with JSON containing:
```json
{ "output": "Hello back!" }
```

### Run
1) Start n8n and ensure the webhook is reachable at the configured URL.
2) Start the bot:
```bash
node index.js
```
3) Scan the QR code shown in the terminal with WhatsApp (linked devices).

### Notes
- This uses WhatsApp Web. Avoid spam; follow WhatsApp policies.

