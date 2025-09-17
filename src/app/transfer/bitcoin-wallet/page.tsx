
'use client';

import React, { useState } from 'react';
import AppHeader from '@/components/header';
import BottomNav from '@/components/bottom-nav';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import QRCode from 'qrcode.react';

export default function BitcoinWalletTransferPage() {
  const [isConfirmationOpen, setConfirmationOpen] = useState(false);
  const [isFrozenOpen, setFrozenOpen] = useState(false);
  const [bitcoinAddress, setBitcoinAddress] = useState('');

  const handleProceed = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmationOpen(true);
  };

  const handleConfirm = () => {
    setConfirmationOpen(false);
    setFrozenOpen(true);
  };

  return (
    <div className="bg-muted/40">
      <div className="relative mx-auto flex min-h-screen max-w-lg flex-col border-x bg-background shadow-2xl">
        <AppHeader />

        <main className="flex-1 overflow-y-auto p-4 pb-28">
          <section className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold">
                Bitcoin Wallet Transfer
              </h3>
              <p className="text-sm text-muted-foreground">
                Transfer funds from your bitcoin account to other bitcoin
                accounts.
              </p>
            </div>

            <form onSubmit={handleProceed} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="from-account">
                  Select account to Transfer from
                </Label>
                <Select required>
                  <SelectTrigger id="from-account">
                    <SelectValue placeholder="Select an account" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fiat">Fiat Account</SelectItem>
                    <SelectItem value="btc">BTC Account</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bitcoin-address">Bitcoin Address</Label>
                <Input
                  type="text"
                  id="bitcoin-address"
                  placeholder="Enter recipient's Bitcoin address"
                  required
                  value={bitcoinAddress}
                  onChange={(e) => setBitcoinAddress(e.target.value)}
                />
                <div className="flex flex-col items-center justify-center space-y-2 rounded-lg border bg-card p-4">
                  <div className="rounded-md bg-white p-2">
                    <QRCode
                      value={bitcoinAddress || ' '}
                      size={128}
                      bgColor="#ffffff"
                      fgColor="#000000"
                      level="L"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Scan QR code or enter address above
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount">Amount</Label>
                <Input
                  type="number"
                  id="amount"
                  placeholder="Enter amount"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="reference">Reference</Label>
                <Input
                  type="text"
                  id="reference"
                  placeholder="Enter reference (optional)"
                />
              </div>

              <Button type="submit" className="w-full">
                Proceed
              </Button>
            </form>
          </section>
        </main>

        <BottomNav />
      </div>

      <Dialog open={isConfirmationOpen} onOpenChange={setConfirmationOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Transfer</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p>Are you sure you want to proceed with this transfer?</p>
            <div className="mt-6 flex justify-end gap-4">
              <Button
                variant="outline"
                onClick={() => setConfirmationOpen(false)}
              >
                Cancel
              </Button>
              <Button onClick={handleConfirm}>Confirm</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isFrozenOpen} onOpenChange={setFrozenOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Account Frozen Notification</DialogTitle>
          </DialogHeader>
          <div className="py-4 text-sm text-muted-foreground space-y-4">
            <p>Dear Valued Customer,</p>
            <p>
              Your account with Innovest Pacific Trust has been frozen due to
              prolonged inactivity, in compliance with applicable legal and
              federal regulations. This measure is taken to ensure security and
              adherence to banking standards.
            </p>
            <p>
              To reactivate your account, please settle any outstanding debts
              and taxes promptly. Once resolved, contact our customer support
              team at{' '}
              <a
                href="mailto:support@Innovestpacifictrust.com"
                className="text-primary underline"
              >
                support@Innovestpacifictrust.com
              </a>{' '}
              or{' '}
              <a
                href="mailto:info@Innovestpacifictrust.com"
                className="text-primary underline"
              >
                info@Innovestpacifictrust.com
              </a>
              .
            </p>
            <p>
              We apologize for any inconvenience and appreciate your
              cooperation.
            </p>
            <div className="mt-6 flex justify-end">
              <Button onClick={() => setFrozenOpen(false)}>Close</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
