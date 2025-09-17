
import AppHeader from '@/components/header';
import BottomNav from '@/components/bottom-nav';

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-muted/40">
      <div className="relative mx-auto flex min-h-screen max-w-lg flex-col border-x bg-background shadow-2xl">
        <AppHeader />
        <main className="flex-1 overflow-y-auto p-6 pb-28 space-y-6">
          <h1 className="text-2xl font-bold text-primary">Terms and Conditions</h1>
          <p className="text-muted-foreground text-sm">
            These Terms and Conditions govern your use of banking services provided by Innovest Pacific Trust, a financial institution established in 2007 and committed to delivering innovative and secure banking solutions across the Pacific region. By opening an account, using our services, or accessing our online platforms, you agree to be bound by this Agreement, as well as any applicable laws, regulations, and additional terms specific to products or services you select.
          </p>
          <p className="text-muted-foreground text-sm">
            Please read this Agreement carefully. It includes important information about your rights and obligations, including limitations on liability, dispute resolution, and electronic communications. If you do not agree with any part of this Agreement, do not proceed with opening an account or using our services.
          </p>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold border-b pb-2">1. Account Opening and Eligibility</h2>
            <div className="space-y-2 text-sm">
              <h4 className="font-semibold">Eligibility:</h4>
              <p className="text-muted-foreground">To open an account, you must be at least 18 years old and provide valid identification, proof of address, and other required documentation. Accounts may be opened for individuals, businesses, trusts, or other entities, subject to our approval.</p>
              <h4 className="font-semibold">Account Types:</h4>
              <p className="text-muted-foreground">We offer various account types, including checking, savings, certificates of deposit (CDs), and money market accounts. Specific terms for each type are provided at account opening or upon request.</p>
              <h4 className="font-semibold">Joint Accounts:</h4>
              <p className="text-muted-foreground">For joint accounts, all owners are jointly and severally liable. Any owner may conduct transactions without the consent of others, unless otherwise specified.</p>
              <h4 className="font-semibold">Verification:</h4>
              <p className="text-muted-foreground">We may verify your identity through third-party services and report suspicious activity as required by law under the USA PATRIOT regulations.</p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold border-b pb-2">2. Deposits and Funds Availability</h2>
            <div className="space-y-2 text-sm">
                <h4 className="font-semibold">Deposits:</h4>
                <p className="text-muted-foreground">Deposits can be made via cash, checks, electronic transfers, or other methods we accept. We reserve the right to refuse any deposit.</p>
                <h4 className="font-semibold">Funds Availability:</h4>
                <p className="text-muted-foreground">Funds from deposits may not be immediately available. Our funds availability policy complies with applicable regulations of the FDIC Generally:</p>
                <ul className="list-disc list-inside text-muted-foreground pl-4">
                    <li>Cash and electronic deposits: Next business day.</li>
                    <li>Checks: Up to 2 business days for local checks; longer for others.</li>
                </ul>
                <h4 className="font-semibold">Interest-Bearing Accounts:</h4>
                <p className="text-muted-foreground">Interest rates are variable and subject to change without notice. Rates are available on our website or upon request. Interest is calculated and compounded as specified for each account type.</p>
                <h4 className="font-semibold">Overdrafts:</h4>
                <p className="text-muted-foreground">If your account is overdrawn, you agree to repay the amount immediately, plus any fees. We may, at our discretion, pay or return items causing overdrafts.</p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold border-b pb-2">3. Withdrawals and Transactions</h2>
            <div className="space-y-2 text-sm">
                <h4 className="font-semibold">Withdrawals:</h4>
                <p className="text-muted-foreground">You may withdraw funds via ATM, debit card, checks, wire transfers, or other authorized methods. Limits may apply (e.g., daily ATM withdrawal limits).</p>
                <h4 className="font-semibold">Transaction Limits:</h4>
                <p className="text-muted-foreground">For security, we impose limits on transaction amounts and frequencies. These are disclosed at account opening.</p>
                <h4 className="font-semibold">Stop Payments:</h4>
                <p className="text-muted-foreground">You may request a stop payment on checks or pre-authorized transfers for a fee. Requests must be made in writing or via secure channels and are effective for 6 months (renewable).</p>
                <h4 className="font-semibold">Electronic Funds Transfers (EFTs):</h4>
                <p className="text-muted-foreground">Governed by Regulation E (or equivalent). You authorize us to process EFTs as instructed. Report unauthorized transactions within 60 days of statement issuance to limit liability.</p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold border-b pb-2">4. Fees and Charges</h2>
             <div className="space-y-2 text-sm">
                <h4 className="font-semibold">Schedule of Fees:</h4>
                <p className="text-muted-foreground">A current fee schedule is available on our website, in branches, or upon request. Fees may include monthly maintenance, overdraft, wire transfer, ATM usage for non-network ATMs and inactivity fees.</p>
                <h4 className="font-semibold">Changes to Fees:</h4>
                <p className="text-muted-foreground">We may change fees with at least 30 days notice, unless prohibited by law.</p>
                <h4 className="font-semibold">Waivers:</h4>
                <p className="text-muted-foreground">Fees may be waived based on account balance, relationship banking, or promotions.</p>
            </div>
          </section>

           <section className="space-y-4">
                <h2 className="text-xl font-semibold border-b pb-2">5. Statements and Notices</h2>
                <div className="space-y-2 text-sm">
                    <h4 className="font-semibold">Statements:</h4>
                    <p className="text-muted-foreground">We provide periodic statements monthly for fiat accounts; quarterly for savings. Review statements promptly and report errors within 60 days.</p>
                    <h4 className="font-semibold">Electronic Communications:</h4>
                    <p className="text-muted-foreground">You consent to receive statements, notices, and disclosures electronically via email or our online portal. You must maintain a valid email address and notify us of changes.</p>
                    <h4 className="font-semibold">Dormant Accounts:</h4>
                    <p className="text-muted-foreground">Accounts inactive for 6 months may be classified as dormant and subject to fees or escheatment to the state as required by law.</p>
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-xl font-semibold border-b pb-2">6. Privacy and Security</h2>
                <div className="space-y-2 text-sm">
                    <h4 className="font-semibold">Privacy Policy:</h4>
                    <p className="text-muted-foreground">We protect your personal information in accordance with our Privacy Policy, available on our website. We may share information with affiliates, service providers, or as required by law.</p>
                    <h4 className="font-semibold">Security Measures:</h4>
                    <p className="text-muted-foreground">You are responsible for safeguarding your account credentials, devices, and access methods. Report lost/stolen cards or suspected fraud immediately.</p>
                    <h4 className="font-semibold">Data Usage:</h4>
                    <p className="text-muted-foreground">We may collect and use data for fraud prevention, marketing, and service improvement, subject to applicable privacy laws.</p>
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-xl font-semibold border-b pb-2">7. Liability and Disputes</h2>
                <div className="space-y-2 text-sm">
                    <h4 className="font-semibold">Your Liability:</h4>
                    <p className="text-muted-foreground">You are liable for unauthorized transactions if due to your negligence (e.g., sharing PINs). Liability limits apply under applicable laws.</p>
                    <h4 className="font-semibold">Our Liability:</h4>
                    <p className="text-muted-foreground">We are not liable for indirect, consequential, or punitive damages. Our liability is limited to actual damages proven, except where prohibited by law.</p>
                    <h4 className="font-semibold">Dispute Resolution:</h4>
                    <p className="text-muted-foreground">Disputes shall be resolved through binding arbitration under the rules of FDIC and State banking laws.</p>
                    <h4 className="font-semibold">Errors and Questions:</h4>
                    <p className="text-muted-foreground">Contact us at <a href="mailto:support@Innovestpacifictrust.com" className="text-primary hover:underline">support@Innovestpacifictrust.com</a> for account inquiries. We investigate reported errors within required timelines.</p>
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-xl font-semibold border-b pb-2">8. Account Closure and Termination</h2>
                <div className="space-y-2 text-sm">
                    <h4 className="font-semibold">Closure by You:</h4>
                    <p className="text-muted-foreground">You may close your account at any time, subject to settling outstanding balances.</p>
                    <h4 className="font-semibold">Closure by Us:</h4>
                    <p className="text-muted-foreground">We may close your account for reasons including inactivity, fraud, or violation of this Agreement, with notice where required.</p>
                    <h4 className="font-semibold">Surviving Terms:</h4>
                    <p className="text-muted-foreground">Sections on liability, disputes, and governing law survive termination.</p>
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-xl font-semibold border-b pb-2">9. Governing Law and Amendments</h2>
                <div className="space-y-2 text-sm">
                    <h4 className="font-semibold">Governing Law:</h4>
                    <p className="text-muted-foreground">This Agreement is governed by the laws of the State of Maryland and federal U.S. laws, without regard to conflict of laws principles.</p>
                    <h4 className="font-semibold">Amendments:</h4>
                    <p className="text-muted-foreground">We may amend this Agreement with notice. Continued use constitutes acceptance.</p>
                    <h4 className="font-semibold">Severability:</h4>
                    <p className="text-muted-foreground">If any provision is invalid, the remainder remains enforceable.</p>
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-xl font-semibold border-b pb-2">10. Contact Information</h2>
                <div className="space-y-2 text-sm text-muted-foreground">
                    <p>For questions or concerns:</p>
                    <ul className="list-disc list-inside pl-4">
                        <li>Innovest Pacific Trust</li>
                        <li>910 17th St NW</li>
                        <li>Washington D.C</li>
                        <li><a href="mailto:support@Innovestpacifictrust.com" className="text-primary hover:underline">support@Innovestpacifictrust.com</a></li>
                        <li><a href="mailto:info@Innovestpacifictrust.com" className="text-primary hover:underline">info@Innovestpacifictrust.com</a></li>
                        <li>Website: <a href="https://www.innovestpacifictrust.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Innovestpacifictrust.com</a></li>
                    </ul>
                </div>
            </section>

            <p className="text-muted-foreground text-sm italic pt-4 border-t mt-6">
                By signing or electronically accepting this Agreement, you acknowledge that you have read, understood, and agree to its terms.
            </p>
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
