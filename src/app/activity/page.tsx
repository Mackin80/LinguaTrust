
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowUp, ChevronDown } from 'lucide-react';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { ChartConfig } from '@/components/ui/chart';

const chartConfig = {
  positive: {
    label: 'Income',
    color: 'hsl(var(--chart-2))',
  },
  negative: {
    label: 'Expense',
    color: 'hsl(var(--chart-1))',
  },
} satisfies ChartConfig;

export default function ActivityPage() {
  const [visibleItems, setVisibleItems] = useState(4);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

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

  const cardsPromoImage = PlaceHolderImages.find((p) => p.id === 'cards-promo');

  const showMoreItems = () => {
    setVisibleItems(activityFeed.length);
  };

  const handleViewDetails = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setIsDialogOpen(true);
  };

  const chartData = activityFeed.slice(0, 7).reverse().map(item => ({
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    amount: parseFloat(item.amount.replace(/[^0-9.-]+/g,"")),
  }));


  return (
    <div className="bg-muted/40">
      <div className="relative mx-auto flex min-h-screen max-w-lg flex-col border-x bg-background shadow-2xl">
        <AppHeader />

        <main className="flex-1 overflow-y-auto p-4 pb-20">
          <div className="space-y-4">
             {/* Financial Summary Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="pl-2">
                <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={chartData}>
                      <XAxis
                        dataKey="date"
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => `$${value/1000}k`}
                      />
                       <ChartTooltip
                        cursor={{ fill: 'hsla(var(--muted))' }}
                        content={<ChartTooltipContent
                          formatter={(value, name) => (
                            <div className="flex flex-col">
                              <span>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value as number)}</span>
                            </div>
                          )}
                          labelFormatter={(label) => new Date(label).toLocaleDateString()}
                        />}
                      />
                      <Bar
                        dataKey="amount"
                        radius={[4, 4, 0, 0]}
                        fill="var(--color-positive)"
                        >
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>


            {/* Promo Image */}
            <div className="relative rounded-lg overflow-hidden shadow-lg">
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
                  Your Financial Security is Our Top Priority.
                </p>
              </div>
            </div>

            {/* Activity List */}
            <Card>
              <CardHeader>
                <CardTitle>All Transactions</CardTitle>
              </CardHeader>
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
