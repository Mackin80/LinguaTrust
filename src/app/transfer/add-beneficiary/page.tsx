
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, User, Wallet, Phone, BookUser, CheckCircle } from 'lucide-react';
import AppHeader from '@/components/header';
import BottomNav from '@/components/bottom-nav';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function AddBeneficiaryPage() {
  const router = useRouter();
  const [isSuccessOpen, setSuccessOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessOpen(true);
  };

  const handleCloseSuccessDialog = () => {
    setSuccessOpen(false);
    router.push('/transfer');
  }

  return (
    <div className="bg-muted/40">
      <div className="relative mx-auto flex min-h-screen max-w-lg flex-col border-x bg-background shadow-2xl">
        <AppHeader />

        <main className="flex-1 overflow-y-auto p-4 pb-28">
          <div className="flex items-center mb-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
              <ChevronLeft />
            </Button>
            <h2 className="text-xl font-semibold ml-2">Create Beneficiary</h2>
          </div>

          <Card>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="alias-name">ACCOUNT NAME</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input id="alias-name" placeholder="Enter Account Name" className="pl-10" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="account-number">ACCOUNT NUMBER</Label>
                   <div className="relative">
                    <Wallet className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input type="text" id="account-number" placeholder="Account Number" className="pl-10" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone-number">ROUTING NUMBER</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input type="text" id="phone-number" placeholder="Routing Number" className="pl-10" required />
                    <BookUser className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  </div>
                </div>
                <Button type="submit" className="w-full">
                  ADD BENEFICIARY
                </Button>
              </form>
            </CardContent>
          </Card>
        </main>

        <BottomNav />

        <Dialog open={isSuccessOpen} onOpenChange={handleCloseSuccessDialog}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle className="text-center">Beneficiary Added!</DialogTitle>
                </DialogHeader>
                <div className="flex flex-col items-center text-center gap-4 py-4">
                    <CheckCircle className="w-16 h-16 text-green-500" />
                    <p className="text-muted-foreground">
                        Your new beneficiary has been successfully added.
                    </p>
                    <Button onClick={handleCloseSuccessDialog} className="w-full">
                        OK
                    </Button>
                </div>
            </DialogContent>
        </Dialog>

      </div>
    </div>
  );
}
