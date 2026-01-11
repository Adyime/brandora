# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS
- Express (Backend API)
- Nodemailer (Email service)

## Email API Setup

This project includes a backend API server for handling contact form submissions via email.

### Quick Start

1. **Install backend dependencies:**
```bash
cd server
npm install
```

2. **Configure email settings:**
```bash
# Copy the example environment file
cp .env.example .env

# Edit .env and add your email credentials
# For Gmail, you'll need to create an App Password
```

3. **Start the backend server:**
```bash
# From the server directory
npm run dev
```

4. **Configure frontend API URL:**
```bash
# From the root directory
cp .env.example .env

# Edit .env and set VITE_API_URL=http://localhost:3001
```

5. **Start the frontend (in a new terminal):**
```bash
# From the root directory
npm run dev
```

### Email Configuration

#### Gmail Setup (Recommended for Testing)
1. Enable 2-Factor Authentication on your Google account
2. Go to [Google App Passwords](https://myaccount.google.com/apppasswords)
3. Generate a new app password for "Mail"
4. Use this app password in `server/.env` as `EMAIL_PASS`

#### Other Email Providers
You can use any SMTP-compatible email service:
- Outlook/Hotmail
- SendGrid
- Resend
- AWS SES
- Mailgun

See `server/README.md` for detailed configuration instructions.

### API Endpoint

The email API is available at:
- **Local:** `http://localhost:3001/api/send-email`
- **Production:** Update `VITE_API_URL` in your frontend `.env`

For more details, see the [server README](server/README.md).

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
