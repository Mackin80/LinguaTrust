'use client';

import React from 'react';
import { Bell, Globe } from 'lucide-react';
import { Button } from './ui/button';
import LanguageSwitcher from './language-switcher';
import ThemeToggle from './theme-toggle';
import NotificationsSheet from './notifications-sheet';
import LogoIcon from './logo-icon';

const AppHeader = () => {
  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <LogoIcon className="h-10 w-auto" />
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
