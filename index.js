

const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const TOKEN = 'T0K3N_R3M0V3D'; // oui oui c'est moche, je sais

client.once('ready', () => {
  console.log(`logged as ${client.user.tag}`);
  console.log('pret a repondre pong comme un bot profondement inutile');
});

client.on('messageCreate', async (msg) => {
  if (msg.author.bot) return; 

  const content = msg.content.trim();

  if (content === 'ping') {
    msg.reply('pong');
    return;
  }

});

client.login(TOKEN);

