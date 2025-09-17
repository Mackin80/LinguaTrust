
'use client';

import React from 'react';
import Image from 'next/image';
import {
  ArrowRightLeft,
  Landmark,
  Bitcoin,
  Users,
  UserPlus,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AppHeader from '@/components/header';
import BottomNav from '@/components/bottom-nav';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function TransferPage() {
  const seamlessTransferImage = PlaceHolderImages.find(
    (p) => p.id === 'seamless-transfer'
  );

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
                <CardContent className="p-0 flex flex-col md:flex-row items-center">
                    <div className="p-6 flex-1">
                        <h3 className="text-xl font-bold font-headline">Experience Seamless Transfers</h3>
                        <p className="text-sm text-muted-foreground">Effortless & Secure Transactions</p>
                        <p className="text-sm mt-2">Experience seamless transfers with Innovest Pacific Trust, where sending and receiving funds is effortless and efficient.</p>
                    </div>
                    {seamlessTransferImage && (
                    <div className="w-full md:w-1/3 h-48 md:h-full flex-shrink-0">
                        <Image
                            src={seamlessTransferImage.imageUrl}
                            alt={seamlessTransferImage.description}
                            width={300}
                            height={300}
                            className="w-full h-full object-cover"
                            data-ai-hint={seamlessTransferImage.imageHint}
                        />
                    </div>
                    )}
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
                    <p className="text-muted-foreground text-center">No saved beneficiaries yet.</p>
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

        <BottomNav />
      </div>
    </div>
  );
}
