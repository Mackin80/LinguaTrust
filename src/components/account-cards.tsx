'use client';

import React, { useState } from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Eye, EyeOff } from 'lucide-react';
import { Button } from './ui/button';
import { accounts } from '@/lib/data';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';

const AccountCards = () => {
  const [showBalance, setShowBalance] = useState(true);
  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)
  const { user } = useAuth();
 
  React.useEffect(() => {
    if (!api) {
      return
    }
 
    setCurrent(api.selectedScrollSnap())
 
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap())
    })
  }, [api])


  return (
    <div className="w-full">
      <Carousel setApi={setApi} className="w-full">
        <CarouselContent>
          {accounts.map((account, index) => (
            <CarouselItem key={index}>
              <Card className={cn(
                "text-white overflow-hidden shadow-lg",
                account.type === 'Fiat' ? "bg-gradient-to-br from-primary to-indigo-700" : "bg-gradient-to-br from-gray-800 to-black"
                )}>
                <CardContent className="p-5 flex flex-col justify-between h-48">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-bold text-sm tracking-wider">{account.title}</p>
                      <p className="text-xs opacity-80">{user?.displayName || 'Valued Customer'}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-xs bg-white/10 px-2 py-1 rounded-full">{account.accountLabel}</p>
                      <p className="text-xs opacity-80 mt-1">{account.accountNumber}</p>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-xs opacity-80">{account.balanceLabel}</p>
                     <div className="flex items-center justify-center gap-2">
                       <h2 className="text-3xl font-bold font-headline">
                        {showBalance ? account.balance : '••••••••'}
                       </h2>
                       <Button variant="ghost" size="icon" className="h-8 w-8 text-white hover:bg-white/20 hover:text-white" onClick={() => setShowBalance(!showBalance)}>
                        {showBalance ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4" />}
                       </Button>
                     </div>
                    {account.usdEquivalent && <p className="text-sm opacity-80">{account.usdEquivalent}</p>}
                  </div>
                  <div className="flex justify-between items-center text-xs opacity-80">
                     {account.status && (
                       <div className="flex items-center gap-2">
                         <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                         <span>{account.status}</span>
                       </div>
                     )}
                     {account.exchangeRate && <span>{account.exchangeRate}</span>}
                     {account.rateType && <span className="font-semibold">{account.rateType}</span>}
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="py-2 flex justify-center gap-2">
        {accounts.map((_, index) => (
          <button
            key={index}
            onClick={() => api?.scrollTo(index)}
            className={cn("w-2 h-2 rounded-full", current === index ? "bg-primary" : "bg-primary/30")}
          />
        ))}
      </div>
    </div>
  );
};

export default AccountCards;
