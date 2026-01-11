# Email API Server

This is the backend API server for handling email submissions from the contact forms.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Copy `.env.example` to `.env` and fill in your email credentials:
```bash
cp .env.example .env
```

3. Configure your email settings in `.env`:
   - For Gmail: Use an App Password (not your regular password)
   - For other providers: Configure SMTP settings

## Running the Server

### Development
```bash
npm run dev
```

### Production
```bash
npm run build
npm start
```

The server will run on `http://localhost:3001` by default.

## API Endpoints

### POST /api/send-email

Send an email from the contact form.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+971 50 123 4567",
  "company": "Example Corp",
  "service": "Website Development",
  "message": "I'm interested in your services..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Email sent successfully"
}
```

## Email Configuration

### Gmail Setup
1. Enable 2-Factor Authentication on your Google account
2. Generate an App Password: https://myaccount.google.com/apppasswords
3. Use the App Password in `EMAIL_PASS`

### Other Email Providers
- **Outlook/Hotmail**: Use SMTP settings
- **SendGrid**: Use SMTP API
- **Resend**: Use SMTP settings
- **AWS SES**: Use SMTP settings

## Environment Variables

- `PORT`: Server port (default: 3001)
- `EMAIL_SERVICE`: Either "gmail" or "custom"
- `EMAIL_USER`: Your email address
- `EMAIL_PASS`: Your email password or app password
- `EMAIL_FROM_NAME`: Name shown as sender
- `RECIPIENT_EMAIL`: Where to send contact form submissions
- `SMTP_HOST`: SMTP server host (for custom SMTP)
- `SMTP_PORT`: SMTP server port (for custom SMTP)
- `SMTP_SECURE`: Use SSL/TLS (true/false)
