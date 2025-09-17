
'use client';

import React from 'react';
import Link from 'next/link';
import {
  ChevronRight,
  FileText,
  Fingerprint,
  Key,
  Landmark,
  Lock,
  Shield,
} from 'lucide-react';
import AppHeader from '@/components/header';
import BottomNav from '@/components/bottom-nav';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
  const { logOut } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logOut();
      toast({
        title: "Logged Out",
        description: "You have been successfully logged out.",
      });
      router.push('/login');
    } catch (error: any) {
      toast({
        title: "Logout Failed",
        description: error.message || "An unexpected error occurred.",
        variant: "destructive",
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
              <CardTitle>CREDENTIALS</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                variant="ghost"
                className="w-full justify-between h-auto py-3 px-4"
                asChild
              >
                <Link href="/settings/change-password">
                  <div className="flex items-center gap-3">
                    <Lock className="w-5 h-5 text-muted-foreground" />
                    <span>Change Password</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </Link>
              </Button>
              <Separator />
              <Button
                variant="ghost"
                className="w-full justify-between h-auto py-3 px-4"
                asChild
              >
                <Link href="/settings/change-pin">
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-muted-foreground" />
                    <span>Change PIN</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </Link>
              </Button>
              <Separator />
              <Button
                variant="ghost"
                className="w-full justify-between h-auto py-3 px-4"
                asChild
              >
                <Link href="/settings/forgot-pin">
                  <div className="flex items-center gap-3">
                    <Key className="w-5 h-5 text-muted-foreground" />
                    <span>Forgot PIN</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </Link>
              </Button>
            </CardContent>
          </Card>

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
          
          <Button className="w-full" variant="destructive" onClick={handleLogout}>Logout</Button>
        </main>

        <BottomNav />
      </div>
    </div>
  );
}
