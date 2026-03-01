/**
 * Test script to verify Telegram bot connection
 * 
 * Usage:
 *   node scripts/test-bot.js
 * 
 * Make sure to set TELEGRAM_BOT_TOKEN in .env
 */

const TelegramBot = require('node-telegram-bot-api');

const botToken = process.env.TELEGRAM_BOT_TOKEN;

if (!botToken) {
  console.error('❌ TELEGRAM_BOT_TOKEN not set in .env');
  process.exit(1);
}

const bot = new TelegramBot(botToken, { polling: false });

async function testBot() {
  try {
    console.log('🤖 Testing bot connection...\n');

    // Get bot info
    const botInfo = await bot.getMe();
    console.log('✅ Bot connected successfully!');
    console.log(`   Name: ${botInfo.first_name}`);
    console.log(`   Username: @${botInfo.username}`);
    console.log(`   ID: ${botInfo.id}\n`);

    // Instructions for next steps
    console.log('📋 Next steps:');
    console.log('1. Add this bot as admin to your Telegram channel');
    console.log('2. Give it permission to post messages');
    console.log('3. Get your channel ID by forwarding a message from your channel to @userinfobot');
    console.log('4. Use the channel ID (negative number) to connect in Rexo\n');

  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('\nMake sure:');
    console.log('- TELEGRAM_BOT_TOKEN is correct');
    console.log('- You copied the full token from @BotFather');
    console.log('- Token looks like: 123456789:ABCdefGHIjklMNOpqrsTUVwxyz');
  }
}

testBot();
