
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ArrowRightLeft,
  Landmark,
  Bitcoin,
  Users,
  UserPlus,
  Trash2,
  ChevronRight,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppHeader from '@/components/header';
import BottomNav from '@/components/bottom-nav';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const beneficiaries = [
    {
        name: 'Edward Sharp',
        bank: 'Bank of America',
        accountNumber: '355012237794',
        routingNumber: '260182690'
    }
]

export default function TransferPage() {
  const seamlessTransferImage = PlaceHolderImages.find(
    (p) => p.id === 'seamless-transfer'
  );
  
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<(typeof beneficiaries)[0] | null>(null);
  const [isDetailOpen, setDetailOpen] = useState(false);

  const handleViewDetails = (beneficiary: (typeof beneficiaries)[0]) => {
    setSelectedBeneficiary(beneficiary);
    setDetailOpen(true);
  }

  const handleCloseDetails = () => {
    setDetailOpen(false);
    setSelectedBeneficiary(null);
  }

  return (
    <div className="bg-muted/40">
      <div className="relative mx-auto flex min-h-screen max-w-lg flex-col border-x bg-background shadow-2xl">
        <AppHeader />

        <main className="flex-1 overflow-y-auto p-4 pb-20 space-y-6">
          <section>
            <h3 className="text-lg font-semibold mb-4">Transfer Options</h3>
            <div className="grid grid-cols-1 gap-3">
              <Button variant="outline" className="justify-start" asChild>
                <Link href="/transfer/own-account">
                  <ArrowRightLeft className="mr-3" /> Own Account Transfer
                </Link>
              </Button>
              <Button variant="outline" className="justify-start" asChild>
                <Link href="/transfer/bank-account">
                  <Landmark className="mr-3" /> Transfer to Bank Account
                </Link>
              </Button>
              <Button variant="outline" className="justify-start" asChild>
                <Link href="/transfer/bitcoin-wallet">
                  <Bitcoin className="mr-3" /> Transfer to Bitcoin Wallet
                </Link>
              </Button>
            </div>
          </section>

          <section>
            <Card className="overflow-hidden">
              {seamlessTransferImage && (
                 <div className="relative h-48 w-full">
                    <Image
                        src={seamlessTransferImage.imageUrl}
                        alt={seamlessTransferImage.description}
                        fill
                        style={{ objectFit: 'cover' }}
                        data-ai-hint={seamlessTransferImage.imageHint}
                    />
                 </div>
              )}
              <CardHeader>
                <CardTitle>Experience Seamless Transfers</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Experience seamless transfers with Innovest Pacific Trust, where sending and receiving funds is effortless and efficient.
                </p>
              </CardContent>
            </Card>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-4">Beneficiaries</h3>
            <div className="space-y-3">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1" className="border rounded-lg">
                  <AccordionTrigger className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Users />
                      <span>Saved Beneficiaries</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="p-4 border-t">
                    {beneficiaries.length > 0 ? (
                        <div className="space-y-4">
                            {beneficiaries.map((beneficiary, index) => (
                                <div key={index} className="flex items-center justify-between">
                                    <div>
                                        <p className="font-semibold">{beneficiary.name}</p>
                                        <p className="text-sm text-muted-foreground">{beneficiary.bank}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button variant="link" className="text-primary px-0" onClick={() => handleViewDetails(beneficiary)}>
                                            View Details <ChevronRight className="w-4 h-4 ml-1" />
                                        </Button>
                                        <Button variant="ghost" size="icon" className="text-red-500 hover:bg-red-100 hover:text-red-600">
                                            <Trash2 className="w-5 h-5" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-muted-foreground text-center">No saved beneficiaries yet.</p>
                    )}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              <Button asChild variant="outline" className="w-full justify-start">
                <Link href="/transfer/add-beneficiary">
                  <UserPlus className="mr-3" /> Add new Beneficiary
                </Link>
              </Button>
            </div>
          </section>
        </main>

        {selectedBeneficiary && (
          <Dialog open={isDetailOpen} onOpenChange={setDetailOpen}>
            <DialogContent className="p-0">
              <DialogHeader className="p-4 bg-primary text-primary-foreground">
                <DialogTitle>Beneficiary Details</DialogTitle>
              </DialogHeader>
              <div className="p-4 space-y-3">
                <div className="flex justify-between items-center text-sm border-b pb-2">
                  <span className="text-muted-foreground">Bank Name:</span>
                  <span className="font-semibold">{selectedBeneficiary.bank}</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b pb-2">
                  <span className="text-muted-foreground">Account Name:</span>
                  <span className="font-semibold">{selectedBeneficiary.name}</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b pb-2">
                  <span className="text-muted-foreground">Account Number:</span>
                  <span className="font-semibold">{selectedBeneficiary.accountNumber}</span>
                </div>
                <div className="flex justify-between items-center text-sm pb-2">
                  <span className="text-muted-foreground">Routing Number:</span>
                  <span className="font-semibold">{selectedBeneficiary.routingNumber}</span>
                </div>
              </div>
              <div className="flex justify-between items-center p-4 bg-muted/50 rounded-b-lg">
                <Button variant="ghost" onClick={handleCloseDetails}>Close</Button>
                <Button asChild>
                    <Link href="/transfer/bank-account">Transfer Now</Link>
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}

        <BottomNav />
      </div>
    </div>
  );
}
