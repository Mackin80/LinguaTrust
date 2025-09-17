
'use client';

import React from 'react';
import Link from 'next/link';
import {
  ChevronRight,
  FileText,
  Fingerprint,
  Landmark,
  LogOut,
} from 'lucide-react';
import AppHeader from '@/components/header';
import BottomNav from '@/components/bottom-nav';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';


export default function SettingsPage() {
  const { toast } = useToast();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({
        title: 'Logged Out',
        description: 'You have been successfully logged out.',
      });
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error);
      toast({
        variant: 'destructive',
        title: 'Logout Failed',
        description: 'Something went wrong. Please try again.',
      });
    }
  };

  return (
    <div className="bg-muted/40">
      <div className="relative mx-auto flex min-h-screen max-w-lg flex-col border-x bg-background shadow-2xl">
        <AppHeader />

        <main className="flex-1 overflow-y-auto p-4 pb-28 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>ACTIVATIONS</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <Landmark className="w-5 h-5 text-red-500" />
                  <span>Fast Balance Activation</span>
                </div>
                <Switch />
              </div>
              <Separator />
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <Fingerprint className="w-5 h-5 text-green-500" />
                  <span>Biometric Login Activation</span>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>OTHERS</CardTitle>
            </CardHeader>
            <CardContent>
              <Button
                variant="ghost"
                className="w-full justify-between h-auto py-3 px-4"
                asChild
              >
                <Link href="/terms-and-conditions">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-muted-foreground" />
                    <span>Terms & Conditions</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Button onClick={handleLogout} variant="destructive" className="w-full">
            <LogOut className="mr-2 h-4 w-4" /> Logout
          </Button>
        </main>

        <BottomNav />
      </div>
    </div>
  );
}
