import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import type { ReactNode } from 'react';

interface LegalDialogProps {
  title: string;
  trigger: ReactNode;
  children: ReactNode;
}

export function LegalDialog({ title, trigger, children }: LegalDialogProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        {trigger}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] animate-in fade-in duration-300" />
        <Dialog.Content className="fixed left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%] w-[90vw] max-w-3xl max-h-[85vh] bg-[#0B1022] border border-white/10 rounded-2xl p-8 md:p-10 z-[101] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-300">
          <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-6">
            <Dialog.Title className="font-display text-2xl md:text-3xl text-white">
              {title}
            </Dialog.Title>
            <Dialog.Close className="p-2 rounded-full hover:bg-white/5 text-[#A7B1C8] hover:text-white transition-colors">
              <X className="w-6 h-6" />
            </Dialog.Close>
          </div>
          
          <div className="prose prose-invert prose-sm max-w-none text-[#A7B1C8] leading-relaxed space-y-4">
            {children}
          </div>

          <div className="mt-10 pt-6 border-t border-white/5 text-center">
            <Dialog.Close asChild>
              <button className="btn-primary px-8">Close</button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function PrivacyPolicy() {
  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-white font-bold mb-2">1. Introduction</h3>
        <p>Vinkalam Aerospace ("we", "us", or "our") respects your privacy and is committed to protecting it through our compliance with this policy. This policy describes the types of information we may collect from you or that you may provide when you visit vinkalamaerospace.com.</p>
      </section>
      <section>
        <h3 className="text-white font-bold mb-2">2. Information Collection</h3>
        <p>We collect information you provide directly to us through contact forms, newsletter subscriptions, and email inquiries. This may include your name, email address, phone number, and organization details.</p>
      </section>
      <section>
        <h3 className="text-white font-bold mb-2">3. Use of Information</h3>
        <p>We use information to provide you with aerial data services, respond to inquiries, send company updates (if opted-in), and comply with regulatory requirements for UAV operations in India.</p>
      </section>
      <section>
        <h3 className="text-white font-bold mb-2">4. Data Security</h3>
        <p>We implement industry-standard security measures, including AES-256 encryption for flight data, to protect your information from unauthorized access or disclosure.</p>
      </section>
    </div>
  );
}

export function TermsOfService() {
  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-white font-bold mb-2">1. Service Terms</h3>
        <p>All Vinkalam Aerospace flight operations are conducted in accordance with the DGCA (Directorate General of Civil Aviation) regulations of India. Service delivery is subject to airspace clearance and weather conditions.</p>
      </section>
      <section>
        <h3 className="text-white font-bold mb-2">2. Data Ownership</h3>
        <p>Unless otherwise agreed in a specific contract, raw data collected during missions remains the property of the client upon full payment of services, while processing methodology remains the intellectual property of Vinkalam Aerospace.</p>
      </section>
      <section>
        <h3 className="text-white font-bold mb-2">3. Liability</h3>
        <p>Vinkalam Aerospace maintains third-party insurance for all commercial operations. However, we are not liable for delays caused by regulatory restrictions beyond our control.</p>
      </section>
    </div>
  );
}

export function CookiePolicy() {
  return (
    <div className="space-y-6">
      <p>We use very few cookies on this site. Those we do use are solely for technical performance and to understand site traffic through basic analytics.</p>
      <section>
        <h3 className="text-white font-bold mb-2">Essential Cookies</h3>
        <p>Necessary for the operation of the contact form and basic navigation. They do not track personal behavior.</p>
      </section>
      <section>
        <h3 className="text-white font-bold mb-2">Analytics</h3>
        <p>We use anonymized analytics to improve our site's accessibility and performance for our global clients.</p>
      </section>
    </div>
  );
}
