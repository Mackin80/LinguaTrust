'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowUp, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import AppHeader from '@/components/header';
import BottomNav from '@/components/bottom-nav';
import { activityFeed, Transaction } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

export default function ActivityPage() {
  const [visibleItems, setVisibleItems] = useState(4);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const promoImage = PlaceHolderImages.find((p) => p.id === 'promo-image');

  const showMoreItems = () => {
    setVisibleItems(activityFeed.length);
  };

  const handleViewDetails = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setIsDialogOpen(true);
  };

  return (
    <div className="bg-muted/40">
      <div className="relative mx-auto flex min-h-screen max-w-lg flex-col border-x bg-background shadow-2xl">
        <AppHeader />

        <main className="flex-1 overflow-y-auto p-4 pb-20">
          <div className="space-y-4">
            {/* Promo Image */}
            <div className="relative rounded-lg overflow-hidden shadow-lg">
              {promoImage && (
                <Image
                  src="https://picsum.photos/seed/customer-satisfaction/800/300"
                  alt="Customer Satisfaction"
                  width={800}
                  height={300}
                  className="w-full h-auto aspect-[2/1] object-cover"
                  data-ai-hint="customer satisfaction"
                />
              )}
              <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 w-full overflow-hidden">
                <p className="w-full text-white font-bold text-lg whitespace-nowrap animate-marquee">
                  Your Financial Security is Our Top Priority.
                </p>
              </div>
            </div>

            {/* Activity List */}
            <Card>
              <CardContent className="p-0">
                <div className="divide-y">
                  {activityFeed.slice(0, visibleItems).map((item, index) => (
                    <div key={index} className="flex items-center p-4">
                      <div
                        className={cn(
                          'w-10 h-10 rounded-full flex items-center justify-center mr-4',
                          item.amount.startsWith('+')
                            ? 'bg-green-100 dark:bg-green-900/50'
                            : 'bg-red-100 dark:bg-red-900/50'
                        )}
                      >
                        {item.amount.startsWith('+') ? (
                          <ArrowDown className="w-5 h-5 text-green-600 dark:text-green-300" />
                        ) : (
                          <ArrowUp className="w-5 h-5 text-red-600 dark:text-red-300" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{item.type}</p>
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                        <p
                          className={cn(
                            'font-bold',
                            item.amount.startsWith('+')
                              ? 'text-green-600'
                              : 'text-red-600'
                          )}
                        >
                          {item.amount}
                        </p>
                         <p className="text-xs text-muted-foreground">{item.date}</p>
                      </div>
                      <Button variant="link" size="sm" onClick={() => handleViewDetails(item)}>
                        View Details
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {visibleItems < activityFeed.length && (
              <Button onClick={showMoreItems} variant="outline" className="w-full">
                <ChevronDown className="mr-2 h-4 w-4" /> More Details
              </Button>
            )}
          </div>
        </main>
        
        {selectedTransaction && (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Transaction Details</DialogTitle>
              </DialogHeader>
              <div className="space-y-2 py-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <span className="font-medium">{selectedTransaction.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Description:</span>
                  <span className="font-medium">{selectedTransaction.description}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount:</span>
                  <span className={cn(
                      'font-medium',
                      selectedTransaction.amount.startsWith('+')
                        ? 'text-green-600'
                        : 'text-red-600'
                    )}
                  >{selectedTransaction.amount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date:</span>
                  <span className="font-medium">{selectedTransaction.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <span className="font-medium text-green-600">Completed</span>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}


        <BottomNav />
      </div>
    </div>
  );
}
