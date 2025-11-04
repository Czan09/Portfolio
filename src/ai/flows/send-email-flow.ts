/**
 * @fileOverview A flow for sending an email from the contact form.
 */

import { ai } from '@/ai/genkit';
import { sendEmail as sendEmailService } from '@/services/email';
import { z } from 'zod';

export const SendEmailInputSchema = z.object({
  name: z.string().describe('The name of the person sending the message.'),
  email: z.string().email().describe('The email address of the sender.'),
  message: z.string().describe('The content of the message.'),
});

export const SendEmailOutputSchema = z.object({
  message: z.string().describe('A confirmation message.'),
});

export type SendEmailInput = z.infer<typeof SendEmailInputSchema>;
export type SendEmailOutput = z.infer<typeof SendEmailOutputSchema>;

const sendEmailTool = ai.defineTool(
  {
    name: 'sendEmail',
    description: 'Sends an email with the provided content.',
    inputSchema: SendEmailInputSchema,
    outputSchema: SendEmailOutputSchema,
  },
  async (input) => {
    return await sendEmailService(input);
  }
);

const emailerPrompt = ai.definePrompt({
  name: 'emailerPrompt',
  system: 'You are an email sending assistant. When asked to send an email, use the provided sendEmail tool with the exact name, email, and message content you are given.',
  tools: [sendEmailTool],
});

export const sendEmailFlow = ai.defineFlow(
  {
    name: 'sendEmailFlow',
    inputSchema: SendEmailInputSchema,
    outputSchema: SendEmailOutputSchema,
  },
  async (input) => {
    const llmResponse = await emailerPrompt({
      prompt: `Please send an email from ${input.name} <${input.email}> with the following message: ${input.message}`,
    });

    const toolRequest = llmResponse.toolRequest;
    if (!toolRequest) {
      throw new Error('The model did not request to use the sendEmail tool.');
    }

    // Execute the tool requested by the model.
    const toolResponse = await toolRequest.tool.fn(toolRequest.input);

    return toolResponse;
  }
);

export async function sendEmail(input: SendEmailInput): Promise<SendEmailOutput> {
  return await sendEmailFlow(input);
}
