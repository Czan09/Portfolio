"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { submitContactForm, type FormState } from "@/app/actions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Send } from 'lucide-react';
import Link from 'next/link';

const initialState: FormState = {
  message: "",
  errors: undefined,
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? "Sending..." : <>Send Message <Send className="ml-2 h-4 w-4" /></>}
    </Button>
  );
}

export function ContactSection() {
  const [state, formAction] = useActionState(submitContactForm, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      toast({
        title: "Success!",
        description: state.message,
      });
      formRef.current?.reset();
    } else if (state.message && (state.errors?.name || state.errors?.email || state.errors?.message)) {
      // Concatenate all error messages
      const errorMessages = [
        ...(state.errors?.name || []),
        ...(state.errors?.email || []),
        ...(state.errors?.message || []),
      ].join(' ');

      toast({
        title: "Something went wrong",
        description: errorMessages || state.message,
        variant: "destructive",
      });
    }
  }, [state, toast]);
  
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto grid items-center justify-center gap-8 px-4 text-center md:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-4 text-left lg:text-left">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Get In Touch</h2>
          <p className="text-foreground/80 md:text-xl/relaxed">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is always open. I'll get back to you as soon as I can!
          </p>
          <div className="flex gap-4 pt-4 justify-center lg:justify-start">
              <Link href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="h-8 w-8 text-foreground/80 hover:text-primary transition-colors" />
              </Link>
              <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="h-8 w-8 text-foreground/80 hover:text-primary transition-colors" />
              </Link>
          </div>
        </div>
        <Card className="w-full max-w-md text-left">
          <CardHeader>
            <CardTitle className="text-2xl">Contact Me</CardTitle>
            <CardDescription>Fill out the form below and I'll be in touch.</CardDescription>
          </CardHeader>
          <CardContent>
            <form ref={formRef} action={formAction} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" placeholder="John Doe" aria-describedby="name-error" />
                <p id="name-error" aria-live="polite" className="text-sm text-destructive min-h-[1.25rem]">
                  {state.errors?.name?.[0]}
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" placeholder="john.doe@example.com" aria-describedby="email-error" />
                 <p id="email-error" aria-live="polite" className="text-sm text-destructive min-h-[1.25rem]">
                  {state.errors?.email?.[0]}
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" name="message" placeholder="Your message here..." aria-describedby="message-error" />
                 <p id="message-error" aria-live="polite" className="text-sm text-destructive min-h-[1.25rem]">
                  {state.errors?.message?.[0]}
                </p>
              </div>
              <SubmitButton />
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
