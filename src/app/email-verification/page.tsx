
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { KeyRound } from 'lucide-react';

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
  verificationCode: z.string().min(6, 'Verification code must be 6 characters').max(6, 'Verification code must be 6 characters'),
});

export default function EmailVerificationPage() {
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      verificationCode: '',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log('Verification code submitted', values);
    // On successful verification, redirect the user
    router.push('/');
  };

  return (
    <div className="bg-muted/40">
      <div className="relative mx-auto flex min-h-screen max-w-lg flex-col border-x bg-background shadow-2xl">
        <AppHeader />
        <main className="flex-1 overflow-y-auto p-4 pb-28 flex items-center justify-center">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Email Verification</CardTitle>
              <CardDescription>A verification code has been sent to your email. Please enter it below:</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="verificationCode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Verification Code</FormLabel>
                        <FormControl>
                          <div className="relative">
                             <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                             <Input
                              placeholder="Enter code"
                              className="pl-10 tracking-widest text-lg"
                              maxLength={6}
                              {...field}
                             />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full">
                    Verify Email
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
