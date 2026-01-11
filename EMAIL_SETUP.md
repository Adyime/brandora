# Email API Setup Guide

This guide will help you set up the email API for the contact forms in your Brandora Creations website.

## Overview

The email API is a separate Node.js/Express server that handles sending emails when users submit contact forms. It uses Nodemailer to send emails via SMTP.

## Step-by-Step Setup

### 1. Install Backend Dependencies

Navigate to the server directory and install dependencies:

```bash
cd server
npm install
```

### 2. Configure Email Settings

#### Option A: Using Gmail (Recommended for Testing)

1. **Enable 2-Factor Authentication** on your Google account
2. **Create an App Password:**
   - Go to [Google Account Settings](https://myaccount.google.com/)
   - Navigate to Security → 2-Step Verification → App passwords
   - Generate a new app password for "Mail"
   - Copy the 16-character password

3. **Create `.env` file in the `server` directory:**
```bash
cd server
cp .env.example .env
```

4. **Edit `server/.env` with your Gmail credentials:**
```env
PORT=3001
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-16-character-app-password
EMAIL_FROM_NAME=Brandora Creations
RECIPIENT_EMAIL=info@brandoracreations.com
```

#### Option B: Using Custom SMTP (Other Providers)

For Outlook, SendGrid, Resend, or other providers:

```env
PORT=3001
EMAIL_SERVICE=custom
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
EMAIL_USER=your-email@example.com
EMAIL_PASS=your-password
EMAIL_FROM_NAME=Brandora Creations
RECIPIENT_EMAIL=info@brandoracreations.com
```

**Common SMTP Settings:**

- **Gmail:** `smtp.gmail.com:587`
- **Outlook:** `smtp-mail.outlook.com:587`
- **SendGrid:** `smtp.sendgrid.net:587`
- **Resend:** Check Resend documentation for SMTP settings

### 3. Configure Frontend API URL

1. **Create `.env` file in the root directory:**
```bash
# From the root directory
cp .env.example .env
```

2. **Edit `.env` with your API URL:**
```env
# For local development
VITE_API_URL=http://localhost:3001

# For production (update when deploying)
# VITE_API_URL=https://your-api-domain.com
```

### 4. Start the Servers

**Terminal 1 - Backend Server:**
```bash
cd server
npm run dev
```

You should see: `🚀 Email API server running on http://localhost:3001`

**Terminal 2 - Frontend:**
```bash
# From the root directory
npm run dev
```

### 5. Test the Contact Form

1. Open your website in the browser (usually `http://localhost:8080`)
2. Navigate to the Contact page
3. Fill out and submit the contact form
4. Check your email inbox (the address in `RECIPIENT_EMAIL`)

## Troubleshooting

### "Failed to send email" Error

1. **Check your email credentials:**
   - For Gmail, make sure you're using an App Password, not your regular password
   - Verify 2FA is enabled on your Google account

2. **Check SMTP settings:**
   - Verify the SMTP host and port are correct
   - Some providers require `SMTP_SECURE=true` for port 465

3. **Check server logs:**
   - Look at the terminal running the backend server for error messages

4. **Test the API directly:**
```bash
curl -X POST http://localhost:3001/api/send-email \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "message": "Test message"
  }'
```

### CORS Errors

If you see CORS errors in the browser console, make sure:
- The backend server is running
- The `VITE_API_URL` in your frontend `.env` matches the backend URL
- The backend server allows CORS (already configured in the code)

### Email Not Received

1. **Check spam folder**
2. **Verify `RECIPIENT_EMAIL` is correct** in `server/.env`
3. **Check server logs** for any errors
4. **Test with a different email provider** to rule out provider-specific issues

## Production Deployment

### Backend Deployment

You can deploy the backend server to:
- **Heroku**
- **Railway**
- **Render**
- **DigitalOcean**
- **AWS EC2**
- **Vercel** (serverless functions)

Make sure to:
1. Set environment variables in your hosting platform
2. Update `VITE_API_URL` in your frontend to point to the deployed API
3. Enable CORS for your production domain

### Environment Variables for Production

Set these in your hosting platform:
- `PORT` (usually auto-set by hosting)
- `EMAIL_SERVICE`
- `EMAIL_USER`
- `EMAIL_PASS`
- `EMAIL_FROM_NAME`
- `RECIPIENT_EMAIL`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE` (if using custom SMTP)

## Alternative Email Services

For production, consider using dedicated email services:

### Resend (Recommended)
- Modern API, easy setup
- Free tier: 3,000 emails/month
- [resend.com](https://resend.com)

### SendGrid
- Industry standard
- Free tier: 100 emails/day
- [sendgrid.com](https://sendgrid.com)

### AWS SES
- Very cost-effective at scale
- Requires AWS account setup
- [aws.amazon.com/ses](https://aws.amazon.com/ses)

To use these services, you'll need to modify `server/src/services/emailService.ts` to use their APIs instead of SMTP.

## Security Notes

- **Never commit `.env` files** to version control
- **Use App Passwords** for Gmail (not your main password)
- **Rotate credentials** regularly
- **Use environment variables** in production, never hardcode credentials

## Support

If you encounter issues:
1. Check the server logs for detailed error messages
2. Verify all environment variables are set correctly
3. Test the API endpoint directly using curl or Postman
4. Check your email provider's documentation for SMTP settings
