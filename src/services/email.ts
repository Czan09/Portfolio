/**
 * @fileOverview Email service for sending emails.
 */
'use server';

import 'dotenv/config';
import { Resend } from 'resend';

type EmailInput = {
  name: string;
  email: string;
  message: string;
};

type EmailOutput = {
  success: boolean;
  message: string;
};

/**
 * Sends an email using the Resend service.
 *
 * It retrieves the API key from environment variables and sends the email
 * to a predefined address.
 *
 * @param {EmailInput} input - The email content, including name, email, and message.
 * @returns {Promise<EmailOutput>} A promise that resolves with a success message or rejects on error.
 */
export async function sendEmail(input: EmailInput): Promise<EmailOutput> {
  const resendApiKey = process.env.RESEND_API_KEY;

  if (!resendApiKey) {
    console.error('RESEND_API_KEY is not set in the environment variables.');
    return {
      success: false,
      message: 'Server configuration error: Email service is not configured.',
    };
  }

  const resend = new Resend(resendApiKey);

  try {
    const { data, error } = await resend.emails.send({
      from: 'Portfolio Contact Form <onboarding@resend.dev>', // 'from' address must be from a verified domain on Resend.
      to: 'czanmansingh@gmail.com', // The email address where you want to receive messages.
      subject: `New Message from ${input.name} via your Portfolio`,
      reply_to: input.email,
      html: `
        <p>You have received a new message from your portfolio contact form.</p>
        <p><strong>Name:</strong> ${input.name}</p>
        <p><strong>Email:</strong> ${input.email}</p>
        <p><strong>Message:</strong></p>
        <p>${input.message}</p>
      `,
    });

    if (error) {
      console.error('Error sending email from Resend:', error);
      return { success: false, message: `Failed to send message: ${error.message}` };
    }

    return {
      success: true,
      message: "Thank you for your message! I'll get back to you soon.",
    };
  } catch (error) {
    console.error('An unexpected error occurred in sendEmail:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return { success: false, message: `Failed to send the message. Please try again later. Error: ${errorMessage}` };
  }
}
