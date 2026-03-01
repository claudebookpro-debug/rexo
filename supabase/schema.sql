-- Rexo Database Schema
-- Run this in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  avatar_url TEXT,
  subscription_tier VARCHAR(50) DEFAULT 'free', -- 'free' | 'pro' | 'business'
  subscription_expires_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Telegram Channels
CREATE TABLE telegram_channels (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Telegram data
  telegram_id BIGINT UNIQUE NOT NULL,
  username VARCHAR(255),
  title VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL, -- 'channel' | 'group' | 'supergroup'
  description TEXT,
  photo_url TEXT,
  
  -- Bot credentials (encrypted)
  bot_token_encrypted TEXT NOT NULL,
  is_connected BOOLEAN DEFAULT TRUE,
  
  -- Cached stats
  subscriber_count INTEGER DEFAULT 0,
  post_count INTEGER DEFAULT 0,
  avg_engagement_rate DECIMAL(5,2),
  
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  last_synced_at TIMESTAMP
);

-- Scheduled Posts
CREATE TABLE scheduled_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  channel_id UUID REFERENCES telegram_channels(id) ON DELETE CASCADE,
  
  -- Content
  message_text TEXT,
  media_url TEXT,
  media_type VARCHAR(50), -- 'photo' | 'video' | 'document' | null
  
  -- Scheduling
  scheduled_for TIMESTAMP NOT NULL,
  status VARCHAR(50) DEFAULT 'scheduled', -- 'scheduled' | 'sent' | 'failed' | 'cancelled'
  sent_at TIMESTAMP,
  telegram_message_id BIGINT,
  error_message TEXT,
  
  -- Options
  disable_notification BOOLEAN DEFAULT FALSE,
  pin_message BOOLEAN DEFAULT FALSE,
  
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Message Templates
CREATE TABLE message_templates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  name VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  variables JSONB, -- ["name", "date", "link"]
  category VARCHAR(100), -- 'welcome' | 'cta' | 'announcement'
  
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Channel Analytics (daily aggregates)
CREATE TABLE channel_analytics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  channel_id UUID REFERENCES telegram_channels(id) ON DELETE CASCADE,
  
  date DATE NOT NULL,
  subscriber_count INTEGER,
  new_subscribers INTEGER,
  posts_sent INTEGER,
  total_views INTEGER,
  total_forwards INTEGER,
  avg_engagement_rate DECIMAL(5,2),
  
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(channel_id, date)
);

-- Media Library
CREATE TABLE media_files (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  filename VARCHAR(255) NOT NULL,
  file_url TEXT NOT NULL,
  file_type VARCHAR(50) NOT NULL, -- 'image' | 'video' | 'document'
  file_size_bytes BIGINT,
  
  created_at TIMESTAMP DEFAULT NOW()
);

-- Paid Memberships (for monetization feature)
CREATE TABLE memberships (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  channel_id UUID REFERENCES telegram_channels(id) ON DELETE CASCADE,
  
  telegram_user_id BIGINT NOT NULL,
  telegram_username VARCHAR(255),
  telegram_first_name VARCHAR(255),
  
  tier VARCHAR(100) NOT NULL,
  price_paid INTEGER NOT NULL, -- in paise/cents
  payment_method VARCHAR(50),
  payment_id VARCHAR(255),
  
  status VARCHAR(50) DEFAULT 'active',
  started_at TIMESTAMP DEFAULT NOW(),
  expires_at TIMESTAMP,
  
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_channels_user_id ON telegram_channels(user_id);
CREATE INDEX idx_posts_channel_id ON scheduled_posts(channel_id);
CREATE INDEX idx_posts_scheduled_for ON scheduled_posts(scheduled_for);
CREATE INDEX idx_posts_status ON scheduled_posts(status);
CREATE INDEX idx_analytics_channel_date ON channel_analytics(channel_id, date);
CREATE INDEX idx_templates_user_id ON message_templates(user_id);
CREATE INDEX idx_memberships_channel_id ON memberships(channel_id);
CREATE INDEX idx_memberships_telegram_user_id ON memberships(telegram_user_id);

-- Updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at triggers
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_channels_updated_at BEFORE UPDATE ON telegram_channels
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_posts_updated_at BEFORE UPDATE ON scheduled_posts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_templates_updated_at BEFORE UPDATE ON message_templates
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_memberships_updated_at BEFORE UPDATE ON memberships
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
