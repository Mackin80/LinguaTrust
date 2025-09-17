
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from './ui/button';
import { CheckCircle, Landmark } from 'lucide-react';

export default function LoanDialogs() {
  const [isSelectionOpen, setSelectionOpen] = useState(false);
  const [isSuccessOpen, setSuccessOpen] = useState(false);
  const router = useRouter();

  const handleLoanTypeSelect = (loanType: 'personal' | 'mortgage' | 'auto') => {
    setSelectionOpen(false);
    if (loanType === 'personal') {
      router.push('/loans/personal');
    } else if (loanType === 'mortgage') {
      router.push('/loans/mortgage');
    } else if (loanType === 'auto') {
      router.push('/loans/auto');
    } else {
      // For other loan types, we can show the success message for now
      setSuccessOpen(true);
    }
  };

  return (
    <>
      <Dialog open={isSelectionOpen} onOpenChange={setSelectionOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" className="w-full bg-blue-500 hover:bg-blue-600 text-white border-0">
            <Landmark className="me-2" /> Apply Now
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Select Loan Type</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-4">
            <Button onClick={() => handleLoanTypeSelect('personal')}>Personal Loan</Button>
            <Button onClick={() => handleLoanTypeSelect('mortgage')}>Mortgage Loan</Button>
            <Button onClick={() => handleLoanTypeSelect('auto')}>Auto Loan</Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isSuccessOpen} onOpenChange={setSuccessOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-center">Application Submitted!</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center text-center gap-4 py-4">
            <CheckCircle className="w-16 h-16 text-green-500" />
            <p className="text-muted-foreground">
              You will receive a confirmation email in 24 hours. A loan officer will contact you within 1-3 business days.
            </p>
            <Button onClick={() => setSuccessOpen(false)} className="w-full">
              OK
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
