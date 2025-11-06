"use server";

import { sendEmail } from "@/services/email";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export type FormState = {
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
  };
  success: boolean;
};

export async function submitContactForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Please correct the errors below.",
      success: false,
    };
  }

  const resendApiKey = process.env.RESEND_API_KEY;

  if (!resendApiKey) {
    return {
      message: 'Server configuration error: Email service is not configured.',
      success: false,
    };
  }

  try {
    const result = await sendEmail(validatedFields.data, resendApiKey);
    if (result.success) {
      return {
        message: result.message,
        success: true,
      };
    } else {
      return {
        message: result.message,
        success: false,
      };
    }
  } catch (e: any) {
    return {
      message: `An unexpected error occurred: ${e.message}`,
      success: false,
    };
  }
}
