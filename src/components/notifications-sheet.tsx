
'use client';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from './ui/button';
import { Bell } from 'lucide-react';
import { notifications } from '@/lib/data';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';

export default function NotificationsSheet() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-[1.2rem] w-[1.2rem]" />
          <span className="absolute top-1 right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-400"></span>
          </span>
          <span className="sr-only">Toggle notifications</span>
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Notifications</SheetTitle>
        </SheetHeader>
        <ScrollArea className="h-[calc(100vh-80px)] pr-4">
            <div className="space-y-4 py-4">
            {notifications.map((item, index) => (
                <div key={index}>
                <div className="mb-2">
                    <p className="text-sm font-semibold">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.date}</p>
                </div>
                <p className="text-sm text-muted-foreground">{item.description}</p>
                 {index < notifications.length - 1 && <Separator className="mt-4" />}
                </div>
            ))}
            </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
