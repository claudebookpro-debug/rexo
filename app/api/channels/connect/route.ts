import { NextRequest, NextResponse } from 'next/server';
import TelegramBot from 'node-telegram-bot-api';
import { supabaseAdmin } from '@/lib/supabase/client';
import { encrypt } from '@/lib/utils/encryption';
import { getChannelInfo, getSubscriberCount, verifyBotIsAdmin } from '@/lib/telegram/bot';

export async function POST(request: NextRequest) {
  try {
    const { botToken, userId } = await request.json();

    if (!botToken || !userId) {
      return NextResponse.json(
        { error: 'Bot token and user ID required' },
        { status: 400 }
      );
    }

    // Create bot instance
    const bot = new TelegramBot(botToken, { polling: false });

    // Verify token is valid
    const botInfo = await bot.getMe();

    // Get list of channels where bot is admin
    // Note: We need the channel ID/username from the user
    // For now, we'll just verify the token works
    
    // Encrypt and store the token
    const encryptedToken = encrypt(botToken);

    // TODO: Get actual channel info from user input
    // For MVP, we'll create a placeholder entry
    
    return NextResponse.json({
      success: true,
      botInfo,
      message: 'Bot token verified. Please provide channel ID or username to complete connection.'
    });

  } catch (error: any) {
    console.error('Error connecting channel:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to connect channel' },
      { status: 500 }
    );
  }
}

/**
 * Complete channel connection with channel ID
 */
export async function PUT(request: NextRequest) {
  try {
    const { botToken, channelId, userId } = await request.json();

    if (!botToken || !channelId || !userId) {
      return NextResponse.json(
        { error: 'Bot token, channel ID, and user ID required' },
        { status: 400 }
      );
    }

    const bot = new TelegramBot(botToken, { polling: false });

    // Verify bot is admin
    const isAdmin = await verifyBotIsAdmin(bot, channelId);
    if (!isAdmin) {
      return NextResponse.json(
        { error: 'Bot must be admin in the channel' },
        { status: 403 }
      );
    }

    // Get channel info
    const channelInfo = await getChannelInfo(bot, channelId);
    const subscriberCount = await getSubscriberCount(bot, channelId);

    // Encrypt token
    const encryptedToken = encrypt(botToken);

    // Save to database
    const { data, error } = await supabaseAdmin
      .from('telegram_channels')
      .insert({
        user_id: userId,
        telegram_id: channelInfo.id,
        username: channelInfo.username,
        title: channelInfo.title || 'Unnamed Channel',
        type: channelInfo.type,
        description: channelInfo.description,
        bot_token_encrypted: encryptedToken,
        subscriber_count: subscriberCount,
        is_connected: true,
      })
      .select()
      .single();

    if (error) {
      throw error;
    }

    return NextResponse.json({
      success: true,
      channel: data,
    });

  } catch (error: any) {
    console.error('Error completing channel connection:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to connect channel' },
      { status: 500 }
    );
  }
}
