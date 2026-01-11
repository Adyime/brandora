import nodemailer from 'nodemailer';

interface EmailData {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
}

// Create transporter based on environment variables
const createTransporter = () => {
  // Option 1: Gmail SMTP (most common)
  if (process.env.EMAIL_SERVICE === 'gmail') {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // Use App Password for Gmail
      },
    });
  }

  // Option 2: Custom SMTP (works with any email provider)
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

export const sendEmail = async (data: EmailData): Promise<void> => {
  const transporter = createTransporter();

  // Recipient email (where you want to receive contact form submissions)
  const recipientEmail = process.env.RECIPIENT_EMAIL || process.env.EMAIL_USER || 'info@brandoracreations.com';

  // Email content
  const mailOptions = {
    from: `"${process.env.EMAIL_FROM_NAME || 'Brandora Creations'}" <${process.env.EMAIL_USER}>`,
    to: recipientEmail,
    replyTo: data.email, // So you can reply directly to the sender
    subject: `New Contact Form Submission - ${data.service || 'General Inquiry'}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .header {
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              padding: 30px;
              text-align: center;
              border-radius: 10px 10px 0 0;
            }
            .content {
              background: #f9f9f9;
              padding: 30px;
              border-radius: 0 0 10px 10px;
            }
            .field {
              margin-bottom: 20px;
              padding: 15px;
              background: white;
              border-left: 4px solid #667eea;
              border-radius: 5px;
            }
            .field-label {
              font-weight: bold;
              color: #667eea;
              margin-bottom: 5px;
              text-transform: uppercase;
              font-size: 12px;
              letter-spacing: 1px;
            }
            .field-value {
              color: #333;
              font-size: 16px;
            }
            .message-box {
              background: white;
              padding: 20px;
              border-left: 4px solid #764ba2;
              border-radius: 5px;
              margin-top: 20px;
            }
            .footer {
              text-align: center;
              margin-top: 30px;
              padding-top: 20px;
              border-top: 1px solid #ddd;
              color: #666;
              font-size: 12px;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>New Contact Form Submission</h1>
            <p>You have received a new message from your website</p>
          </div>
          <div class="content">
            <div class="field">
              <div class="field-label">Name</div>
              <div class="field-value">${data.name}</div>
            </div>
            <div class="field">
              <div class="field-label">Email</div>
              <div class="field-value"><a href="mailto:${data.email}">${data.email}</a></div>
            </div>
            <div class="field">
              <div class="field-label">Phone</div>
              <div class="field-value">${data.phone}</div>
            </div>
            <div class="field">
              <div class="field-label">Company</div>
              <div class="field-value">${data.company}</div>
            </div>
            <div class="field">
              <div class="field-label">Service Interested In</div>
              <div class="field-value">${data.service}</div>
            </div>
            <div class="message-box">
              <div class="field-label">Message</div>
              <div class="field-value" style="white-space: pre-wrap;">${data.message}</div>
            </div>
            <div class="footer">
              <p>This email was sent from the Brandora Creations contact form.</p>
              <p>Reply directly to this email to respond to ${data.name}.</p>
            </div>
          </div>
        </body>
      </html>
    `,
    text: `
New Contact Form Submission

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Company: ${data.company}
Service: ${data.service}

Message:
${data.message}
    `.trim(),
  };

  await transporter.sendMail(mailOptions);
};
