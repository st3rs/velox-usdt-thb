import React from 'react';
import { ShieldCheck, KeyRound, Smartphone, Mail, History } from 'lucide-react';

export default function Security() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto pb-12">
      <div className="mb-2">
        <h1 className="text-[28px] leading-[36px] font-hanken font-bold text-primary">Security Settings</h1>
        <p className="text-sm text-on-surface-variant mt-1">Manage your account security, passwords, and authentication methods.</p>
      </div>

      <div className="bg-white border border-outline-variant shadow-sm rounded-xl overflow-hidden">
        <div className="p-6 border-b border-outline-variant">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-xl font-hanken font-bold text-primary">Two-Factor Authentication (2FA)</h2>
            <span className="bg-secondary-container text-on-secondary-container text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full">Recommended</span>
          </div>
          <p className="text-sm text-on-surface-variant">Protect your account with an extra layer of security. Once configured, you'll be required to enter both your password and an authentication code from your mobile phone in order to sign in.</p>
        </div>
        
        <div className="divide-y divide-outline-variant">
          <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-surface-bright">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center shrink-0">
                <Smartphone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-primary mb-1">Authenticator App</h3>
                <p className="text-sm text-on-surface-variant">Use Google Authenticator or Authy to generate one-time security codes.</p>
              </div>
            </div>
            <button className="bg-primary text-on-primary font-semibold px-6 py-2.5 rounded-lg hover:opacity-90 transition-opacity shrink-0">
              Enable
            </button>
          </div>
          
          <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-primary">Email Verification</h3>
                  <ShieldCheck className="w-4 h-4 text-secondary" />
                </div>
                <p className="text-sm text-on-surface-variant">You receive withdrawal and security codes at <span className="font-semibold text-primary">bom***@gmail.com</span></p>
              </div>
            </div>
            <button className="bg-surface border border-outline-variant text-primary font-semibold px-6 py-2.5 rounded-lg hover:bg-surface-container-low transition-colors shrink-0">
              Change Email
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white border border-outline-variant shadow-sm rounded-xl overflow-hidden">
        <div className="p-6 border-b border-outline-variant">
          <h2 className="text-xl font-hanken font-bold text-primary">Password Management</h2>
          <p className="text-sm text-on-surface-variant mt-1">Ensure your account is using a long, random password to stay secure.</p>
        </div>
        
        <div className="p-6 bg-surface-bright">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center shrink-0">
                <KeyRound className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-primary mb-1">Login Password</h3>
                <p className="text-sm text-on-surface-variant">Last changed: 3 months ago</p>
              </div>
            </div>
            <button className="bg-surface border border-outline-variant text-primary font-semibold px-6 py-2.5 rounded-lg hover:bg-surface-container-low transition-colors shrink-0">
              Update Password
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white border border-outline-variant shadow-sm rounded-xl overflow-hidden">
        <div className="p-6 border-b border-outline-variant">
           <h2 className="text-xl font-hanken font-bold text-primary flex items-center gap-2">
            <History className="w-5 h-5" />
            Recent Device Activity
          </h2>
          <p className="text-sm text-on-surface-variant mt-1">If you notice any unfamiliar activity, please change your password immediately.</p>
        </div>
        
        <div className="divide-y divide-outline-variant text-sm">
          <div className="p-5 flex justify-between items-center bg-white">
            <div>
              <div className="font-bold text-primary mb-1 flex items-center gap-2">
                Chrome on Mac OS X
                <span className="bg-secondary/10 text-secondary px-2 py-0.5 rounded text-xs font-semibold">Current Session</span>
              </div>
              <div className="text-on-surface-variant">Bangkok, Thailand • IP: 171.97.xxx.xxx</div>
            </div>
            <div className="text-on-surface-variant text-right">
              Just now
            </div>
          </div>
          <div className="p-5 flex justify-between items-center bg-white">
            <div>
              <div className="font-bold text-primary mb-1">Safari on iOS</div>
              <div className="text-on-surface-variant">Phuket, Thailand • IP: 49.230.xxx.xxx</div>
            </div>
            <div className="text-on-surface-variant text-right">
              Yesterday, 14:32
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
