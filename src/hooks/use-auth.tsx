
'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { onAuthStateChanged, User, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter, usePathname } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';

interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  signUp: typeof createUserWithEmailAndPassword;
  logIn: typeof signInWithEmailAndPassword;
  logOut: typeof signOut;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (loading) return;

    const isAuthPage = pathname === '/login' || pathname === '/signup';

    if (!currentUser && !isAuthPage) {
      router.push('/signup');
    } else if (currentUser && isAuthPage) {
      router.push('/');
    }
  }, [currentUser, loading, pathname, router]);

  const signUp = (email: any, pass: any) => createUserWithEmailAndPassword(auth, email, pass);
  const logIn = (email: any, pass: any) => signInWithEmailAndPassword(auth, email, pass);
  const logOut = () => signOut(auth);

  const value = {
    currentUser,
    loading,
    signUp,
    logIn,
    logOut,
  };
  
  const isAuthPage = pathname === '/login' || pathname === '/signup';
  if (loading && !isAuthPage) {
     return (
      <div className="bg-muted/40">
        <div className="relative mx-auto flex min-h-screen max-w-lg flex-col border-x bg-background shadow-2xl p-4 space-y-6">
            <Skeleton className="h-16 w-full" />
            <div className="space-y-6">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-48 w-full" />
              <Skeleton className="h-40 w-full" />
              <div className="grid grid-cols-2 gap-4">
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-32 w-full" />
              </div>
            </div>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
