
'use client';

import React, { useContext } from 'react';
import Link from 'next/link';
import {
  ChevronRight,
  FileText,
  Fingerprint,
  Landmark,
  LogOut,
  KeyRound,
  Mail,
  User,
} from 'lucide-react';
import AppHeader from '@/components/header';
import BottomNav from '@/components/bottom-nav';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { AuthContext } from '@/hooks/auth-provider';
import { useRouter } from 'next/navigation';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

export default function SettingsPage() {
    const { logout } = useContext(AuthContext);
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

  return (
    <div className="bg-muted/40">
      <div className="relative mx-auto flex min-h-screen max-w-lg flex-col border-x bg-background shadow-2xl">
        <AppHeader />

        <main className="flex-1 overflow-y-auto p-4 pb-28 space-y-6">
          <Card>
            <CardHeader>
                <CardTitle>PROFILE</CardTitle>
            </CardHeader>
            <CardContent>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button variant="outline" className="w-full justify-between">
                            <div className="flex items-center gap-3">
                                <User className="w-5 h-5 text-muted-foreground" />
                                <span>Edit Profile</span>
                            </div>
                            <ChevronRight className="w-5 h-5 text-muted-foreground" />
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Edit Profile</DialogTitle>
                        </DialogHeader>
                        <div className="flex flex-col gap-4 py-4">
                            <Button asChild variant="outline">
                                <Link href="/profile/change-password">
                                    <KeyRound className="mr-2" /> Change Password
                                </Link>
                            </Button>
                             <Button asChild variant="outline">
                                <Link href="/profile/forgot-password">
                                    <Mail className="mr-2" /> Forgot Password
                                </Link>
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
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
            <CardContent className="divide-y">
              <Button
                variant="ghost"
                className="w-full justify-between h-auto py-3 px-4 rounded-none"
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
               <Button
                variant="ghost"
                className="w-full justify-between h-auto py-3 px-4 text-red-500 hover:text-red-600 rounded-none"
                onClick={handleLogout}
              >
                <div className="flex items-center gap-3">
                  <LogOut className="w-5 h-5" />
                  <span>Log Out</span>
                </div>
                <ChevronRight className="w-5 h-5" />
              </Button>
            </CardContent>
          </Card>
        </main>

        <BottomNav />
      </div>
    </div>
  );
}
