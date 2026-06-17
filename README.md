# Adjustable AI Chatbot

Configurable OpenAI-powered chatbot that runs on Telegram today and has a web adapter stub ready for later.

## Installation

```sh
cd chatbot
npm install
```

## Telegram Token

Create a Telegram bot with [BotFather](https://t.me/BotFather):

1. Open BotFather in Telegram.
2. Send `/newbot`.
3. Choose a display name and username.
4. Copy the bot token into `.env`.

## Environment

Copy the example file:

```sh
cp .env.example .env
```

Fill in:

```sh
OPENAI_API_KEY=your_openai_key_here
TELEGRAM_BOT_TOKEN=your_telegram_bot_token_here
```

Optionally set `OPENAI_MODEL` if you want to override the default model in code. The default is `gpt-5.4-mini`.

## Configuration

Edit `config.yaml` to change the bot without touching code.

Examples of useful rules:

```yaml
rules:
  - Always answer in a calm and concise tone.
  - Ask one clarifying question if the request is ambiguous.
  - Do not provide legal, medical, or financial advice.
```

Restart the bot after editing `config.yaml`.

## Knowledge Documents

Drop `.txt`, `.md`, or `.pdf` files into `knowledge/`.

The bot reads documents at startup and includes their content in the system prompt. If you add or update files while the bot is running, reload knowledge without restarting:

```sh
kill -HUP <pid>
```

## Run

```sh
npm run dev
```

For production:

```sh
npm run build
npm run start:prod
```

## Telegram Commands

- `/start` welcomes the user using `bot_name`
- `/reset` clears that user's in-memory conversation history

## Switch To Web Later

Change:

```yaml
platform: "web"
```

The stub starts an Express server with `POST /message`, currently returning `501`. Wire that endpoint to session history plus `ChatBot.reply(history)` when you are ready to add a website or webhook.
