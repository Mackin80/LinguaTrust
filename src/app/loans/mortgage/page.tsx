
'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppHeader from '@/components/header';
import BottomNav from '@/components/bottom-nav';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { CheckCircle } from 'lucide-react';

const formSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  dob: z.string().min(1, 'Date of birth is required'),
  ssn: z.string().regex(/^\d{3}-\d{2}-\d{4}$/, 'Invalid SSN format'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(1, 'Phone number is required'),
  propertyAddress: z.string().min(1, 'Property address is required'),
  propertyCity: z.string().min(1, 'City is required'),
  propertyState: z.string().min(1, 'State is required'),
  propertyZipCode: z.string().min(1, 'Zip code is required'),
  propertyType: z.string().min(1, 'Property type is required'),
  employmentStatus: z.string().min(1, 'Employment status is required'),
  employerName: z.string().optional(),
  annualIncome: z.string().min(1, 'Annual income is required'),
  desiredLoanAmount: z.string().min(1, 'Desired loan amount is required'),
  downPayment: z.string().min(1, 'Down payment is required'),
  loanTerm: z.string().min(1, 'Loan term is required'),
  termsAgree: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the terms and conditions',
  }),
});

export default function MortgageLoanPage() {
  const [isSuccessDialogOpen, setIsSuccessDialogOpen] = useState(false);
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        firstName: '',
        lastName: '',
        dob: '',
        ssn: '',
        email: '',
        phone: '',
        propertyAddress: '',
        propertyCity: '',
        propertyState: '',
        propertyZipCode: '',
        propertyType: '',
        employmentStatus: '',
        employerName: '',
        annualIncome: '',
        desiredLoanAmount: '',
        downPayment: '',
        loanTerm: '',
        termsAgree: false,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    setIsSuccessDialogOpen(true);
  }

  const handleCloseSuccessDialog = () => {
    setIsSuccessDialogOpen(false);
    router.push('/');
  };

  const states = [
    'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'
  ];

  return (
     <div className="bg-muted/40">
      <div className="relative mx-auto flex min-h-screen max-w-4xl flex-col border-x bg-background shadow-2xl">
        <AppHeader />
        <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-28">
            <Card>
                <CardHeader>
                    <CardTitle className="text-center text-primary text-2xl md:text-3xl font-bold">Mortgage Loan Application Form</CardTitle>
                </CardHeader>
                <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <section>
                <h3 className="text-xl font-semibold mb-4 pb-2 border-b">Personal Information</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField control={form.control} name="firstName" render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl><Input placeholder="First Name" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField control={form.control} name="lastName" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Last Name</FormLabel>
                        <FormControl><Input placeholder="Last Name" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                 <div className="grid md:grid-cols-2 gap-6 mt-6">
                     <FormField control={form.control} name="dob" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Date of Birth</FormLabel>
                            <FormControl><Input type="date" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField control={form.control} name="ssn" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Social Security Number (SSN)</FormLabel>
                            <FormControl><Input placeholder="XXX-XX-XXXX" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                 </div>
                 <div className="grid md:grid-cols-2 gap-6 mt-6">
                     <FormField control={form.control} name="email" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl><Input placeholder="your@email.com" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField control={form.control} name="phone" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl><Input placeholder="(XXX) XXX-XXXX" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                 </div>
              </section>

              <section>
                 <h3 className="text-xl font-semibold mb-4 pb-2 border-b">Property Information</h3>
                 <FormField control={form.control} name="propertyAddress" render={({ field }) => (
                      <FormItem className='mb-6'>
                        <FormLabel>Property Address</FormLabel>
                        <FormControl><Input placeholder="123 Main St" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                 <div className="grid md:grid-cols-3 gap-6">
                    <FormField control={form.control} name="propertyCity" render={({ field }) => (
                          <FormItem>
                            <FormLabel>City</FormLabel>
                            <FormControl><Input placeholder="Anytown" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                     <FormField control={form.control} name="propertyState" render={({ field }) => (
                          <FormItem>
                            <FormLabel>State</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger><SelectValue placeholder="Select State" /></SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {states.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                       <FormField control={form.control} name="propertyZipCode" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Zip Code</FormLabel>
                            <FormControl><Input placeholder="12345" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                 </div>
                 <div className="mt-6">
                    <FormField control={form.control} name="propertyType" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Property Type</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger><SelectValue placeholder="Select Property Type" /></SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="single_family">Single-Family Home</SelectItem>
                                    <SelectItem value="multi_family">Multi-Family Home</SelectItem>
                                    <SelectItem value="condo">Condominium</SelectItem>
                                    <SelectItem value="townhouse">Townhouse</SelectItem>
                                    <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                 </div>
              </section>

                <section>
                    <h3 className="text-xl font-semibold mb-4 pb-2 border-b">Employment Information</h3>
                    <div className="grid md:grid-cols-3 gap-6">
                        <FormField control={form.control} name="employmentStatus" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Employment Status</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger><SelectValue placeholder="Select Status" /></SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="employed">Employed</SelectItem>
                                    <SelectItem value="self-employed">Self-Employed</SelectItem>
                                    <SelectItem value="unemployed">Unemployed</SelectItem>
                                    <SelectItem value="retired">Retired</SelectItem>
                                </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <FormField control={form.control} name="employerName" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Employer Name</FormLabel>
                                <FormControl><Input placeholder="Employer Name" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <FormField control={form.control} name="annualIncome" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Annual Income ($)</FormLabel>
                                <FormControl><Input placeholder="e.g., 75,000" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                    </div>
                </section>
                
                <section>
                    <h3 className="text-xl font-semibold mb-4 pb-2 border-b">Loan Details</h3>
                     <div className="grid md:grid-cols-3 gap-6">
                        <FormField control={form.control} name="desiredLoanAmount" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Desired Loan Amount ($)</FormLabel>
                                <FormControl><Input placeholder="e.g., 300,000" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <FormField control={form.control} name="downPayment" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Down Payment ($)</FormLabel>
                                <FormControl><Input placeholder="e.g., 60,000" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <FormField control={form.control} name="loanTerm" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Desired Loan Term (Years)</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger><SelectValue placeholder="Select Term" /></SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="15">15 Years</SelectItem>
                                        <SelectItem value="20">20 Years</SelectItem>
                                        <SelectItem value="30">30 Years</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                     </div>
                </section>

              <FormField control={form.control} name="termsAgree" render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>
                        I agree to the <Link href="#" className="text-primary hover:underline">Terms and Conditions</Link>
                      </FormLabel>
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full">Submit Application</Button>
            </form>
          </Form>
           </CardContent>
            </Card>
        </main>

        <Dialog open={isSuccessDialogOpen} onOpenChange={setIsSuccessDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="text-center">Application Submitted!</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col items-center text-center gap-4 py-4">
              <CheckCircle className="w-16 h-16 text-green-500" />
              <p className="text-muted-foreground">
                Application Submitted Successfully. You will receive a confirmation email in 24 hours. A loan officer will contact you within 1-3 business days.
              </p>
              <Button onClick={handleCloseSuccessDialog} className="w-full">
                OK
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <BottomNav />
      </div>
    </div>
  );
}
