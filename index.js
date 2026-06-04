require("dotenv").config();
const { App } = require("@slack/bolt");
const axios = require("axios"); 

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/sb-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Pong!\nLatency: ${latency}ms` });
});

app.command("/sb-help", async ({ ack, respond }) => {
  await ack();
  await respond({
    text: `Available Commands:
/sb-ping - Check bot latency
/sb-help - Show available commands
/sb-catfact - Get a cat fact
/sb-joke - Get a random joke`
  });
});

app.command("/sb-catfact", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://catfact.ninja/fact");
    await respond({ text: `Cat Fact: \n${response.data.fact}` });
  } catch (err) {
    console.error(err);
    await respond({ text: "Failed to fetch a cat fact." });
  }
});

app.command("/sb-joke", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://official-joke-api.appspot.com/random_joke");
    await respond({
      text: `Joke: \n${response.data.setup}\n\n_${response.data.punchline}_`
    });
  } catch (err) {
    console.error(err);
    await respond({ text: "Failed to fetch a joke." });
  }
});

(async () => {
  await app.start();
  console.log("Bot is running!");
})();