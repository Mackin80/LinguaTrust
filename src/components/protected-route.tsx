
'use client';

import React, { useContext, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AuthContext } from '@/hooks/auth-provider';

const publicPaths = ['/login', '/signup'];

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useContext(AuthContext);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isLoading) {
      return; // Wait until authentication status is loaded
    }

    const isPublic = publicPaths.some(path => pathname.startsWith(path));

    if (!isAuthenticated && !isPublic) {
      router.replace('/login');
    } else if (isAuthenticated && isPublic) {
      router.replace('/');
    }
  }, [isAuthenticated, isLoading, router, pathname]);

  if (isLoading) {
    // You can return a loading spinner here
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-primary"></div>
        </div>
    );
  }

  const isPublic = publicPaths.some(path => pathname.startsWith(path));
  if (!isAuthenticated && !isPublic) {
    return null; // Don't render children while redirecting
  }
  
  if (isAuthenticated && isPublic) {
    return null; // Don't render login/signup if authenticated
  }

  return <>{children}</>;
};

export default ProtectedRoute;
