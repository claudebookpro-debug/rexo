# Rexo Setup Guide

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Telegram Bot

1. Open Telegram and message [@BotFather](https://t.me/BotFather)
2. Send `/newbot`
3. Choose a name: "Rexo Dev Bot"
4. Choose a username: `rexo_dev_bot` (must be unique)
5. Copy the bot token (looks like: `123456789:ABCdefGHIjklMNOpqrsTUVwxyz`)
6. Paste it in `.env` as `TELEGRAM_BOT_TOKEN`

**To connect bot to a channel:**
1. Add your bot as admin to your TG channel
2. Give it permission to post messages
3. The bot will now be able to send messages

### 3. Set Up Supabase

1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Go to Settings → API
4. Copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - Anon/Public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Service Role key → `SUPABASE_SERVICE_ROLE_KEY`

### 4. Run Database Migrations

1. Go to Supabase Dashboard → SQL Editor
2. Copy contents of `supabase/schema.sql`
3. Run the SQL script
4. Verify tables were created in Table Editor

### 5. Set Up Redis (Optional for local dev)

**Option A: Use Upstash (Free tier)**
1. Go to [upstash.com](https://upstash.com)
2. Create Redis database
3. Copy the REST URL → `REDIS_URL`

**Option B: Local Redis**
```bash
brew install redis
brew services start redis
# Use REDIS_URL=redis://localhost:6379
```

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🔐 Generate Secrets

```bash
# NEXTAUTH_SECRET
openssl rand -base64 32

# ENCRYPTION_KEY (must be 32 chars)
openssl rand -hex 16
```

---

## 📝 Testing the Bot

Once your bot is set up, test it:

```bash
node scripts/test-bot.js
```

This will send a test message to your connected channel.

---

## 🚀 Deployment (Vercel)

1. Push code to GitHub
2. Import to Vercel
3. Add all environment variables
4. Deploy!

Vercel will auto-deploy on every push to `main`.

---

## 🐛 Troubleshooting

**Bot not sending messages?**
- Check bot is admin in channel
- Verify `TELEGRAM_BOT_TOKEN` is correct
- Check channel ID is correct (should be negative number for channels)

**Database connection failed?**
- Verify Supabase URL and keys
- Check database migrations ran successfully
- Enable RLS policies if needed

**Redis connection failed?**
- For dev: Just disable scheduling (will use in-memory queue)
- For prod: Must have Redis for job queue
