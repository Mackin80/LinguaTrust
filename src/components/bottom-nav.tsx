'use client';

import React from 'react';
import Link from 'next/link';
import { Home, LineChart, ArrowRightLeft, CreditCard, Settings } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/activity', icon: LineChart, label: 'Activity' },
  { href: '/transfer', icon: ArrowRightLeft, label: 'Transfer' },
  { href: '/', icon: Home, label: 'Home' },
  { href: '/cards', icon: CreditCard, label: 'Cards' },
  { href: '/settings', icon: Settings, label: 'Settings' },
];

const BottomNav = () => {
  const pathname = usePathname();

  return (
    <footer className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg border-t bg-background/80 backdrop-blur-sm">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = (item.href === '/' && pathname === item.href) || (item.href !== '/' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center gap-1 w-full text-muted-foreground hover:text-primary transition-colors',
                isActive && 'text-primary'
              )}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </footer>
  );
};

export default BottomNav;