
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '@/hooks/use-auth';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Eye, EyeOff, Lock, Mail, Pin } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import ThemeToggle from '@/components/theme-toggle';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
  pin: z.string().length(4, 'PIN must be 4 digits'),
});

export default function LoginPage() {
  const router = useRouter();
  const { logIn } = useAuth();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const loginImage = PlaceHolderImages.find((p) => p.id === 'login-promo');
  const logo = PlaceHolderImages.find((p) => p.id === 'logo');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
      pin: '',
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      await logIn(values.email, values.password);
      toast({
        title: "Login Successful",
        description: "Welcome back!",
      });
      router.push('/');
    } catch (error: any) {
      console.error('Login failed', error);
      toast({
        title: "Login Failed",
        description: error.message || "An unexpected error occurred.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="bg-muted/40">
        <div className="relative mx-auto flex min-h-screen max-w-lg flex-col border-x bg-background shadow-2xl">
            <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                    {logo ? (
                        <Image
                            src={logo.imageUrl}
                            alt={logo.description}
                            width={35}
                            height={35}
                            className="rounded-full"
                            data-ai-hint={logo.imageHint}
                        />
                    ) : (
                        <div className="w-[35px] h-[35px] bg-muted rounded-full" />
                    )}
                    <h1 className="text-lg font-bold font-headline">INNOVEST PACIFIC TRUST</h1>
                </div>
                <div className="flex items-center gap-2">
                    <ThemeToggle />
                </div>
            </header>
            <main className="flex-1 overflow-y-auto p-4 pb-8">
                 <Card className="border-0 shadow-none">
                    <CardHeader className="p-0">
                        <div className="relative rounded-lg overflow-hidden mb-4">
                            {loginImage && (
                            <Image
                                src={loginImage.imageUrl}
                                alt={loginImage.description}
                                width={800}
                                height={300}
                                className="w-full h-auto aspect-[16/9] object-cover"
                                data-ai-hint={loginImage.imageHint}
                            />
                            )}
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                <div className="text-center text-white p-4">
                                    <h2 className="text-2xl font-bold">Empowering Your Financial Journey</h2>
                                    <p className="text-lg">Safe today, Thriving tomorrow</p>
                                </div>
                            </div>
                        </div>
                        <CardTitle className="text-center text-2xl">Login</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                            <Input
                                            type="email"
                                            placeholder="Enter your email"
                                            className="pl-10"
                                            {...field}
                                            />
                                        </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="password"
                                    render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Password</FormLabel>
                                        <FormControl>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                            <Input
                                            type={showPassword ? 'text' : 'password'}
                                            placeholder="Enter your password"
                                            className="pl-10"
                                            {...field}
                                            />
                                            <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                                            onClick={() => setShowPassword(prev => !prev)}
                                            >
                                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                            </Button>
                                        </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="pin"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>4-Digit PIN</FormLabel>
                                            <FormControl>
                                            <div className="relative">
                                                <Pin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                                <Input
                                                    type="password"
                                                    maxLength={4}
                                                    placeholder="Enter your 4-digit PIN"
                                                    className="pl-10"
                                                    {...field}
                                                />
                                            </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                                    {form.formState.isSubmitting ? 'Logging in...' : 'Login'}
                                </Button>
                            </form>
                        </Form>
                        <p className="text-center text-sm text-muted-foreground mt-6">
                            Don't have an account?{' '}
                            <Link href="/signup" className="text-primary hover:underline">
                                Sign Up
                            </Link>
                        </p>
                    </CardContent>
                </Card>
            </main>
        </div>
    </div>
  );
}
