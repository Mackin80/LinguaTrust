
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ShieldCheck } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppHeader from '@/components/header';
import BottomNav from '@/components/bottom-nav';

const formSchema = z.object({
  captcha: z.string().refine((val) => val.toLowerCase() === 'abc7d', {
    message: 'Incorrect CAPTCHA. Please try again.',
  }),
});

const captchaChars = ['A', 'b', 'C', '7', 'D'];

export default function CaptchaPage() {
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      captcha: '',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log('CAPTCHA verified successfully', values);
    // On successful verification, you can redirect the user
    // For now, let's redirect to the homepage as an example
    router.push('/');
  };

  return (
    <div className="bg-muted/40">
      <div className="relative mx-auto flex min-h-screen max-w-lg flex-col border-x bg-background shadow-2xl">
        <AppHeader />
        <main className="flex-1 overflow-y-auto p-4 pb-28 flex items-center justify-center">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">CAPTCHA Verification</CardTitle>
              <CardDescription>Please enter the characters you see in the image below to continue.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center items-center my-6 p-4 bg-muted rounded-lg select-none">
                {captchaChars.map((char, index) => (
                  <span
                    key={index}
                    className="text-3xl font-bold text-foreground mx-1"
                    style={{
                      transform: `rotate(${Math.random() * 20 - 10}deg)`,
                      textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
                      fontStyle: Math.random() > 0.5 ? 'italic' : 'normal',
                    }}
                  >
                    {char}
                  </span>
                ))}
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="captcha"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Enter CAPTCHA</FormLabel>
                        <FormControl>
                          <div className="relative">
                             <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                             <Input
                              placeholder="Enter characters"
                              className="pl-10 tracking-widest text-lg"
                              {...field}
                             />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full">
                    Verify
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
