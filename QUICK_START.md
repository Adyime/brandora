# Quick Start - Email API

## Setup (One-time)

1. **Install backend dependencies:**
```bash
cd server
npm install
```

2. **Configure email (Gmail example):**
```bash
# In server/.env
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password  # Get from Google App Passwords
RECIPIENT_EMAIL=info@brandoracreations.com
```

3. **Configure frontend API URL:**
```bash
# In root .env
VITE_API_URL=http://localhost:3001
```

## Running the Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

## Gmail App Password Setup

1. Go to https://myaccount.google.com/apppasswords
2. Select "Mail" and "Other (Custom name)"
3. Enter "Brandora API"
4. Copy the 16-character password
5. Use it as `EMAIL_PASS` in `server/.env`

That's it! The contact forms will now send real emails.
