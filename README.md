# Slack Utility Bot

A lightweight Slack Bot built using Node.js and the Slack Bolt framework. Operating via **Socket Mode**, this bot provides several helpful and entertaining slash commands including a latency ping, a help menu, random cat facts, and jokes.

## Features

- **Socket Mode Enabled**: No need to expose a public HTTP endpoint via tools like Ngrok during development.
- **Slash Commands**:
  - `/sb-ping`: Checks the bot's response latency.
  - `/sb-help`: Displays all available commands.
  - `/sb-catfact`: Fetches a random trivia fact about cats using the CatFact API.
  - `/sb-joke`: Fetches a random setup-and-punchline joke using the Official Joke API.

## Prerequisites

Before running the bot, ensure you have:
- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- A [Slack Workspace](https://slack.com/) where you have permission to install apps.

## Slack App Configuration

1. Go to the [Slack API Dashboard](https://api.slack.com/apps) and click **Create New App** (choose "From scratch").
2. Under **Settings > Basic Information**, scroll down to **App-Level Tokens** and click **Generate Token**. Give it the `connections:write` scope and copy the generated token (it will start with `xapp-`).
3. Under **Features > Socket Mode**, toggle the switch to **Enable Socket Mode**.
4. Under **Features > Slash Commands**, click **Create New Command** to add each of the following commands:
   - Command: `/sb-ping` | Short Description: Check bot latency
   - Command: `/sb-help` | Short Description: Show available commands
   - Command: `/sb-catfact` | Short Description: Get a cat fact
   - Command: `/sb-joke` | Short Description: Get a random joke
5. Under **Features > OAuth & Permissions**, scroll down to **Scopes > Bot Token Scopes** and add `commands`.
6. At the top of the **OAuth & Permissions** page, click **Install to Workspace**. Copy the generated **Bot User OAuth Token** (it will start with `xoxb-`).