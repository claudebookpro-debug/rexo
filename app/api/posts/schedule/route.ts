import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/client';

export async function POST(request: NextRequest) {
  try {
    const { channelId, messageText, scheduledFor, options } = await request.json();

    if (!channelId || !messageText || !scheduledFor) {
      return NextResponse.json(
        { error: 'Channel ID, message text, and scheduled time required' },
        { status: 400 }
      );
    }

    // Validate scheduled time is in future
    const scheduledDate = new Date(scheduledFor);
    if (scheduledDate <= new Date()) {
      return NextResponse.json(
        { error: 'Scheduled time must be in the future' },
        { status: 400 }
      );
    }

    // Save scheduled post to database
    const { data, error } = await supabaseAdmin
      .from('scheduled_posts')
      .insert({
        channel_id: channelId,
        message_text: messageText,
        scheduled_for: scheduledDate.toISOString(),
        status: 'scheduled',
        disable_notification: options?.disableNotification || false,
        pin_message: options?.pinMessage || false,
      })
      .select()
      .single();

    if (error) {
      throw error;
    }

    // TODO: Add to job queue (BullMQ)
    // For MVP, we'll process this via a cron job that checks every minute

    return NextResponse.json({
      success: true,
      post: data,
    });

  } catch (error: any) {
    console.error('Error scheduling post:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to schedule post' },
      { status: 500 }
    );
  }
}

/**
 * Get scheduled posts for a channel
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const channelId = searchParams.get('channelId');

    if (!channelId) {
      return NextResponse.json(
        { error: 'Channel ID required' },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from('scheduled_posts')
      .select('*')
      .eq('channel_id', channelId)
      .order('scheduled_for', { ascending: true });

    if (error) {
      throw error;
    }

    return NextResponse.json({
      success: true,
      posts: data,
    });

  } catch (error: any) {
    console.error('Error fetching scheduled posts:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch posts' },
      { status: 500 }
    );
  }
}
