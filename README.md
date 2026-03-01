# Rexo - Telegram Channel Management Platform

**Status:** 🚧 Under Active Development (MVP Phase)

Rexo is a SaaS platform for managing Telegram channels - schedule posts, track analytics, and monetize your community.

---

## 🚀 Current Status

### ✅ Completed (Week 1)
- [x] Next.js 14 + TypeScript setup
- [x] Tailwind CSS + UI components
- [x] Supabase database schema
- [x] Telegram Bot API integration
- [x] Basic API routes (connect channel, schedule posts)
- [x] Encryption for bot tokens
- [x] Landing page

### 🔨 In Progress
- [ ] Dashboard UI
- [ ] Post scheduling interface
- [ ] Calendar view
- [ ] Analytics charts

### 📅 Next Up (Week 2)
- [ ] Authentication (NextAuth)
- [ ] Channel management dashboard
- [ ] Job queue for scheduled posts (BullMQ)
- [ ] Media upload (S3/R2)

---

## 🛠️ Tech Stack

- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend:** Node.js, Telegram Bot API
- **Database:** PostgreSQL (Supabase)
- **Cache/Queue:** Redis, BullMQ
- **Storage:** AWS S3 / Cloudflare R2
- **Auth:** NextAuth.js
- **Deployment:** Vercel

---

## 🏃 Quick Start

### Prerequisites
- Node.js 18+
- Telegram account
- Supabase account (free tier)

### Installation

```bash
# Clone & install
git clone <repo-url>
cd rexo
npm install

# Set up environment variables
cp .env.example .env
# Edit .env and fill in your credentials

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Setting Up Telegram Bot

1. Message [@BotFather](https://t.me/BotFather) on Telegram
2. Send `/newbot`
3. Follow the prompts to create your bot
4. Copy the token and add to `.env` as `TELEGRAM_BOT_TOKEN`

### Test Bot Connection

```bash
node scripts/test-bot.js
```

---

## 📁 Project Structure

```
rexo/
├── app/
│   ├── api/          # API routes
│   ├── dashboard/    # Dashboard pages
│   └── page.tsx      # Landing page
├── components/
│   ├── ui/           # Reusable UI components
│   ├── dashboard/    # Dashboard-specific components
│   └── channels/     # Channel management components
├── lib/
│   ├── supabase/     # Database client
│   ├── telegram/     # Telegram Bot utilities
│   └── utils/        # Helper functions
├── supabase/
│   └── schema.sql    # Database schema
└── scripts/
    └── test-bot.js   # Bot connection test
```

---

## 🔐 Environment Variables

See `.env.example` for full list. Key variables:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_key

# Telegram
TELEGRAM_BOT_TOKEN=123456789:ABCdefGHIjklMNOpqrsTUVwxyz

# Redis (for job queue)
REDIS_URL=redis://localhost:6379

# Encryption (generate with: openssl rand -hex 16)
ENCRYPTION_KEY=your_32_char_hex_string
```

---

## 📚 Documentation

- [Setup Guide](./SETUP.md) - Detailed setup instructions
- [Implementation Plan](./rexo-implementation-plan.md) - Full feature roadmap

---

## 🎯 MVP Features (4 weeks)

1. **Channel Connection** - Connect multiple TG channels via bot
2. **Post Scheduling** - Schedule text/media posts with calendar view
3. **Analytics** - Growth charts, engagement tracking
4. **Templates** - Reusable message templates
5. **Basic Monetization** - Paid channel access tracking

---

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy!

Database and Redis should be hosted separately (Supabase + Upstash).

---

## 🤝 Contributing

This is a personal project currently under active development. 

---

## 📄 License

MIT

---

## 🐛 Issues & Roadmap

See `rexo-implementation-plan.md` for detailed roadmap and timeline.

---

**Built with ❤️ by N**
