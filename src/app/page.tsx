'use client';

import React, { useState, useRef, useEffect, useContext } from 'react';
import {
  Bell,
  Building2,
  CheckCircle,
  CreditCard,
  Eye,
  EyeOff,
  Hand,
  Landmark,
  User,
} from 'lucide-react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import AccountCards from '@/components/account-cards';
import BottomNav from '@/components/bottom-nav';
import AppHeader from '@/components/header';
import { LanguageContext } from '@/hooks/language-provider';
import { adaptCss } from '@/ai/flows/css-adaptation';
import { translateHomepage } from '@/ai/flows/homepage-translation';
import { notifications, user } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollArea } from '@/components/ui/scroll-area';
import NotificationsSheet from '@/components/notifications-sheet';
import LoanDialogs from '@/components/loan-dialogs';
import VisaIcon from '@/components/visa-icon';

export default function HomePage() {
  const { language, setDirection } = useContext(LanguageContext);
  const [translatedHtml, setTranslatedHtml] = useState<string | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const originalContentRef = useRef<string | null>(null);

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

  useEffect(() => {
    if (language.code === 'en') {
      setTranslatedHtml(null);
      setDirection('ltr');
      document.documentElement.dir = 'ltr';
      return;
    }

    const translateContent = async () => {
      if (contentRef.current) {
        if (!originalContentRef.current) {
          originalContentRef.current = contentRef.current.innerHTML;
        }
        
        setIsTranslating(true);
        try {
          const result = await translateHomepage({
            htmlContent: originalContentRef.current,
            targetLanguage: language.name,
          });
          setTranslatedHtml(result.translatedHtmlContent);

          if (language.dir === 'rtl') {
            setDirection('rtl');
            document.documentElement.dir = 'rtl';
          } else {
            setDirection('ltr');
            document.documentElement.dir = 'ltr';
          }
        } catch (error) {
          console.error('Translation failed:', error);
          setTranslatedHtml('<p>Sorry, translation failed. Please try again.</p>');
        } finally {
          setIsTranslating(false);
        }
      }
    };

    translateContent();
  }, [language, setDirection]);

  const promoImage = PlaceHolderImages.find(p => p.id === 'promo-image');

  const MainContent = () => (
    <div ref={contentRef} className="space-y-6">
      {/* Welcome Section */}
      <Card className="overflow-hidden shadow-sm">
        <CardContent className="p-4 flex items-center gap-4">
          <div className="bg-primary/10 rounded-full p-1">
             <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center">
                <User className="w-8 h-8 text-primary" />
              </div>
          </div>
          <div>
            <h3 className="text-muted-foreground flex items-center gap-2">
              Good Morning <Hand className="w-4 h-4 text-accent" />
            </h3>
            <h2 className="text-2xl font-bold font-headline">{user.name}</h2>
          </div>
        </CardContent>
      </Card>

      {/* Account Cards */}
      <AccountCards />

      {/* Promo Image */}
      <div className="relative rounded-lg overflow-hidden shadow-lg">
        {promoImage && (
          <Image
            src={promoImage.imageUrl}
            alt={promoImage.description}
            width={800}
            height={300}
            className="w-full h-auto aspect-[2/1] object-cover"
            data-ai-hint={promoImage.imageHint}
          />
        )}
        <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <p className="w-full text-white font-bold text-lg whitespace-nowrap animate-marquee">
            Banking At Your Fingertips
          </p>
        </div>
      </div>
      
      {/* Card Section */}
      <Card className="shadow-lg bg-gradient-to-br from-primary via-blue-800 to-indigo-900 text-primary-foreground">
        <CardHeader className="flex flex-row items-center justify-between">
          <p className="font-semibold">Credit Card</p>
          <VisaIcon className="w-16 h-auto" />
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-2xl font-code tracking-widest">**** **** **** 1234</p>
          <div className="flex justify-between text-sm opacity-80">
            <span>Exp: 12/25</span>
            <span>CVV: ***</span>
          </div>
           <Button variant="secondary" className="w-full">Manage Card</Button>
        </CardContent>
      </Card>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                 <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-full">
                  <Landmark className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                </div>
                <h3 className="font-semibold font-headline">Loans</h3>
              </div>
              <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full">Available</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">Quick approval process</p>
            <LoanDialogs />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 dark:bg-orange-900/50 rounded-full">
                  <CreditCard className="w-5 h-5 text-orange-600 dark:text-orange-300" />
                </div>
                <h3 className="font-semibold font-headline">Virtual Cards</h3>
              </div>
              <span className="text-xs bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300 px-2 py-1 rounded-full">Active</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">Card ending in •••• 7360</p>
            <Button variant="outline" className="w-full bg-orange-500 hover:bg-orange-600 text-white border-0">
              <CreditCard className="me-2" /> Manage Cards
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="bg-muted/40">
      <div className="relative mx-auto flex min-h-screen max-w-lg flex-col border-x bg-background shadow-2xl">
        <AppHeader />

        <main className="flex-1 overflow-y-auto p-4 pb-20">
          {isTranslating ? (
            <div className="space-y-6">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-48 w-full" />
              <Skeleton className="h-40 w-full" />
              <div className="grid grid-cols-2 gap-4">
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-32 w-full" />
              </div>
            </div>
          ) : translatedHtml ? (
            <div dangerouslySetInnerHTML={{ __html: translatedHtml }} />
          ) : (
            <MainContent />
          )}
        </main>
        
        <BottomNav />
      </div>
    </div>
  );
}
