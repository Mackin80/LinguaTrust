
'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import AppHeader from '@/components/header';
import BottomNav from '@/components/bottom-nav';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import VisaIcon from '@/components/visa-icon';
import { CheckCircle } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

export default function CardsPage() {
  const cardsPromoImage = PlaceHolderImages.find((p) => p.id === 'cards-promo');
  const { user } = useAuth();

  useEffect(() => {
    // Add marquee animation styles
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes marquee {
        0% { transform: translateX(100%); }
        100% { transform: translateX(-100%); }
      }
      .animate-marquee {
        animation: marquee 15s linear infinite;
        display: inline-block;
        padding-left: 100%;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const cardDetails = {
    cardType: 'Black',
    bankName: 'Innovest Pacific Trust',
    cardNumber: '**** **** **** 7360',
    cardHolder: user?.displayName || 'Valued Customer',
    validThru: '08/28',
    balance: 'USD 10,500.00',
    dailyLimit: 'USD 1,000.00',
  };

  return (
    <div className="bg-muted/40">
      <div className="relative mx-auto flex min-h-screen max-w-lg flex-col border-x bg-background shadow-2xl">
        <AppHeader />

        <main className="flex-1 overflow-y-auto p-4 pb-20 space-y-6">
          <section className="relative rounded-lg overflow-hidden shadow-lg">
            {cardsPromoImage && (
              <Image
                src={cardsPromoImage.imageUrl}
                alt={cardsPromoImage.description}
                width={800}
                height={300}
                className="w-full h-auto aspect-[2/1] object-cover"
                data-ai-hint={cardsPromoImage.imageHint}
              />
            )}
             <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black/70 to-transparent" />
             <div className="absolute bottom-0 left-0 w-full overflow-hidden">
                <p className="w-full text-white font-bold text-lg whitespace-nowrap animate-marquee">
                    Your Partner in Progressive Banking. Great Service, Always.
                </p>
             </div>
          </section>

          <section>
            <div className="flex justify-between items-center mb-4 text-sm">
                <div className="flex items-center text-green-600 font-medium">
                    <CheckCircle className="w-5 h-5 mr-2"/>
                    <span>Active</span>
                </div>
                <span className="font-semibold px-2 py-1 rounded-full bg-muted text-muted-foreground">{cardDetails.cardType}</span>
            </div>
            
            <Card className="shadow-lg bg-gradient-to-br from-gray-900 via-gray-800 to-black text-primary-foreground">
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="font-semibold">{cardDetails.bankName}</p>
                            <p className="text-xs opacity-80">Virtual Card</p>
                        </div>
                         <VisaIcon className="w-16 h-auto" />
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-2xl font-code tracking-widest">{cardDetails.cardNumber}</p>
                    <div className="flex justify-between items-end">
                       <div>
                         <span className="text-xs opacity-80 block">CARD HOLDER</span>
                         <p className="font-medium">{cardDetails.cardHolder}</p>
                       </div>
                        <div className="text-right">
                             <span className="text-xs opacity-80 block">VALID THRU</span>
                             <span className="font-medium text-sm">{cardDetails.validThru}</span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4 mt-6">
                 <Dialog>
                    <DialogTrigger asChild>
                        <Button variant="default" className="w-full">View Details</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Card Details</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-3 py-4 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Card Type:</span>
                                <span className="font-medium">{cardDetails.cardType}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Bank Name:</span>
                                <span className="font-medium">{cardDetails.bankName}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Card Number:</span>
                                <span className="font-medium">{cardDetails.cardNumber}</span>
                            </div>
                             <div className="flex justify-between">
                                <span className="text-muted-foreground">Card Holder:</span>
                                <span className="font-medium">{cardDetails.cardHolder}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Valid Thru:</span>
                                <span className="font-medium">{cardDetails.validThru}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Balance:</span>
                                <span className="font-medium">{cardDetails.balance}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Daily Limit:</span>
                                <span className="font-medium">{cardDetails.dailyLimit}</span>
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>
                <Button variant="secondary" asChild>
                    <Link href="/activity">Transactions</Link>
                </Button>
            </div>
          </section>
        </main>

        <BottomNav />
      </div>
    </div>
  );
}
