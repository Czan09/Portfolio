/**
 * @fileOverview Email service for sending emails.
 */
'use server';

import type { SendEmailInput, SendEmailOutput } from "@/ai/flows/send-email-flow";
import { Resend } from 'resend';

/**
 * Sends an email using the Resend service.
 *
 * It retrieves the API key from environment variables and sends the email
 * to a predefined address.
 *
 * @param {SendEmailInput} input - The email content, including name, email, and message.
 * @returns {Promise<SendEmailOutput>} A promise that resolves with a success message or rejects on error.
 */
export async function sendEmail(input: SendEmailInput): Promise<SendEmailOutput> {
  const resendApiKey = process.env.RESEND_API_KEY;

  if (!resendApiKey) {
    console.error('RESEND_API_KEY is not set in the environment variables.');
    throw new Error('Server configuration error: Email service is not configured.');
  }

  const resend = new Resend(resendApiKey);

  try {
    await resend.emails.send({
      from: 'Portfolio Contact Form <onboarding@resend.dev>', // 'from' address must be from a verified domain on Resend.
      to: 'shrijanmansingh@gmail.com', // The email address where you want to receive messages.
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

    return {
      message: "Thank you for your message! I'll get back to you soon.",
    };
  } catch (error) {
    console.error('Error sending email:', error);
    throw new Error('Failed to send the message. Please try again later.');
  }
}
