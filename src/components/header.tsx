'use client';

import React from 'react';
import Image from 'next/image';
import { Bell, Globe } from 'lucide-react';
import { Button } from './ui/button';
import LanguageSwitcher from './language-switcher';
import ThemeToggle from './theme-toggle';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import NotificationsSheet from './notifications-sheet';

const AppHeader = () => {
  const logo = PlaceHolderImages.find((p) => p.id === 'logo');

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        {logo ? (
            <Image
                src={logo.imageUrl}
                alt={logo.description}
                width={35}
                height={35}
                className="rounded-full"
                data-ai-hint={logo.imageHint}
            />
        ) : (
            <div className="w-[35px] h-[35px] bg-muted rounded-full" />
        )}
        <h1 className="text-lg font-bold font-headline">INNOVEST PACIFIC TRUST</h1>
      </div>
      <div className="flex items-center gap-2">
        <LanguageSwitcher />
        <ThemeToggle />
        <NotificationsSheet />
      </div>
    </header>
  );
};

export default AppHeader;
