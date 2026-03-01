import TelegramBot from 'node-telegram-bot-api';
import { decrypt } from '../utils/encryption';

/**
 * Create a Telegram bot instance from encrypted token
 */
export function createBot(encryptedToken: string): TelegramBot {
  const token = decrypt(encryptedToken);
  return new TelegramBot(token, { polling: false });
}

/**
 * Send a text message to a channel
 */
export async function sendMessage(
  bot: TelegramBot,
  chatId: number,
  text: string,
  options?: {
    disableNotification?: boolean;
    pinMessage?: boolean;
  }
): Promise<TelegramBot.Message> {
  const message = await bot.sendMessage(chatId, text, {
    disable_notification: options?.disableNotification,
    parse_mode: 'HTML', // Support HTML formatting
  });

  if (options?.pinMessage) {
    await bot.pinChatMessage(chatId, message.message_id);
  }

  return message;
}

/**
 * Send a photo to a channel
 */
export async function sendPhoto(
  bot: TelegramBot,
  chatId: number,
  photoUrl: string,
  caption?: string,
  options?: {
    disableNotification?: boolean;
  }
): Promise<TelegramBot.Message> {
  return bot.sendPhoto(chatId, photoUrl, {
    caption,
    disable_notification: options?.disableNotification,
    parse_mode: 'HTML',
  });
}

/**
 * Send a video to a channel
 */
export async function sendVideo(
  bot: TelegramBot,
  chatId: number,
  videoUrl: string,
  caption?: string,
  options?: {
    disableNotification?: boolean;
  }
): Promise<TelegramBot.Message> {
  return bot.sendVideo(chatId, videoUrl, {
    caption,
    disable_notification: options?.disableNotification,
    parse_mode: 'HTML',
  });
}

/**
 * Get channel information
 */
export async function getChannelInfo(bot: TelegramBot, chatId: number | string) {
  const chat = await bot.getChat(chatId);
  return {
    id: chat.id,
    title: chat.title,
    username: chat.username,
    type: chat.type,
    description: chat.description,
    photo: chat.photo,
  };
}

/**
 * Get subscriber count
 */
export async function getSubscriberCount(bot: TelegramBot, chatId: number): Promise<number> {
  return bot.getChatMemberCount(chatId);
}

/**
 * Verify bot is admin in channel
 */
export async function verifyBotIsAdmin(bot: TelegramBot, chatId: number): Promise<boolean> {
  try {
    const botInfo = await bot.getMe();
    const member = await bot.getChatMember(chatId, botInfo.id);
    return member.status === 'administrator' || member.status === 'creator';
  } catch (error) {
    return false;
  }
}
