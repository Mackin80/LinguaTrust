
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ChevronLeft, Eye, EyeOff, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppHeader from '@/components/header';
import BottomNav from '@/components/bottom-nav';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const formSchema = z.object({
  oldPin: z.string().length(4, 'PIN must be 4 digits'),
  newPin: z.string().length(4, 'PIN must be 4 digits'),
  confirmNewPin: z.string(),
}).refine(data => data.newPin === data.confirmNewPin, {
  message: 'PINs do not match',
  path: ['confirmNewPin'],
});

export default function ChangePinPage() {
  const router = useRouter();
  const [showOldPin, setShowOldPin] = useState(false);
  const [showNewPin, setShowNewPin] = useState(false);
  const [showConfirmPin, setShowConfirmPin] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      oldPin: '',
      newPin: '',
      confirmNewPin: '',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log('PIN change submitted', values);
    setIsSuccessOpen(true);
  };

  const handleSuccessDialogClose = () => {
    setIsSuccessOpen(false);
    router.push('/settings');
  };

  return (
    <div className="bg-muted/40">
      <div className="relative mx-auto flex min-h-screen max-w-lg flex-col border-x bg-background shadow-2xl">
        <AppHeader />
        <main className="flex-1 overflow-y-auto p-4 pb-28">
          <div className="flex items-center mb-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
              <ChevronLeft />
            </Button>
            <h2 className="text-xl font-semibold ml-2">Change PIN</h2>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Update PIN</CardTitle>
              <CardDescription>Update your 4-digit account PIN</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="oldPin"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Old PIN</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input
                              type={showOldPin ? 'text' : 'password'}
                              placeholder="Enter old PIN"
                              maxLength={4}
                              {...field}
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                              onClick={() => setShowOldPin(prev => !prev)}
                            >
                              {showOldPin ? <EyeOff /> : <Eye />}
                            </Button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="newPin"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>New PIN</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input
                              type={showNewPin ? 'text' : 'password'}
                              placeholder="Enter new 4-digit PIN"
                              maxLength={4}
                              {...field}
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                              onClick={() => setShowNewPin(prev => !prev)}
                            >
                              {showNewPin ? <EyeOff /> : <Eye />}
                            </Button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="confirmNewPin"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Confirm New PIN</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input
                              type={showConfirmPin ? 'text' : 'password'}
                              placeholder="Confirm new PIN"
                              maxLength={4}
                              {...field}
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                              onClick={() => setShowConfirmPin(prev => !prev)}
                            >
                              {showConfirmPin ? <EyeOff /> : <Eye />}
                            </Button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full">
                    Change PIN
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </main>
        <BottomNav />
        <Dialog open={isSuccessOpen} onOpenChange={setIsSuccessOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="text-center">PIN Changed!</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col items-center text-center gap-4 py-4">
              <CheckCircle className="w-16 h-16 text-green-500" />
              <p className="text-muted-foreground">Your PIN has been updated successfully.</p>
              <Button onClick={handleSuccessDialogClose} className="w-full">
                OK
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
