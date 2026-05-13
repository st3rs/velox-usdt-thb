import React, { useState } from 'react';
import { Check, AlertTriangle, X, ShieldCheck } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

interface SettingsPageProps {
}

export default function SettingsPage({}: SettingsPageProps) {
  const [is2FAModalOpen, setIs2FAModalOpen] = useState(false);
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);
  const [totpCode, setTotpCode] = useState('');
  const [setupStep, setSetupStep] = useState<1 | 2>(1);

  const MOCK_SECRET = 'JBSWY3DPEHPK3PXP';
  const MOCK_QR_VALUE = `otpauth://totp/Velox:pro@velox.app?secret=${MOCK_SECRET}&issuer=Velox`;

  const handleEnable2FA = () => {
    setIs2FAModalOpen(true);
    setSetupStep(1);
    setTotpCode('');
  };

  const handleVerify2FA = () => {
    if (totpCode.length === 6) {
      setIs2FAEnabled(true);
      setIs2FAModalOpen(false);
      setTotpCode('');
    }
  };

  const handleDisable2FA = () => {
    setIs2FAEnabled(false);
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto pb-12">
      <h1 className="text-2xl font-hanken font-bold text-primary mb-2">Account Settings</h1>
      
      {/* Profile Settings */}
      <div className="bg-surface-container-lowest border border-outline-variant shadow-sm rounded-xl p-6">
        <h2 className="text-xl font-hanken font-semibold text-primary mb-4 pb-2 border-b border-outline-variant">Profile Information</h2>
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-surface-container-highest overflow-hidden border border-outline-variant flex items-center justify-center relative group cursor-pointer">
              <img 
                 src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHLnsvR2PEio2_IEb37gdV6YB1CjUSSEwqKg85QfjwgBN9a-q-9o5r2i6kiktvVjpn8_cEHU6zDwgt9Q_qQQbwUu-4PMOy9wXXYFkh-FlsZtvb5fvDakeKACG0C36Qp62U1JcfYjuptKK_IMrH3MqymSn-IxUYZtATYRExoUPlveg5YX6hPQw6qUHasvdsH-haHZZheD7Y4CjALQ1eCyfKo1yY4IDWabmZgvlhOdUYh4XDmu2_aLiXIpiJEW8GRXGZfWtYtHh27tUi" 
                 alt="User avatar" 
                 className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-black/40 hidden group-hover:flex items-center justify-center text-white text-xs font-semibold">Edit</div>
            </div>
            <div>
              <h3 className="font-semibold text-lg text-primary">Pro Trader</h3>
              <p className="text-sm text-on-surface-variant">Member since Oct 2024</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-on-surface-variant mb-1">Display Name</label>
              <input type="text" className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-2 text-primary focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors" defaultValue="Pro Trader" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-on-surface-variant mb-1">Email Address</label>
              <input type="email" className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-2 text-primary focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors" defaultValue="pro@velox.app" disabled />
            </div>
          </div>
          <button className="bg-primary text-on-primary font-semibold px-6 py-2 rounded-lg w-max hover:opacity-90 transition-opacity">Save Changes</button>
        </div>
      </div>

      {/* Security Settings */}
      <div className="bg-surface-container-lowest border border-outline-variant shadow-sm rounded-xl p-6">
        <h2 className="text-xl font-hanken font-semibold text-primary mb-4 pb-2 border-b border-outline-variant">Security</h2>
        <div className="flex flex-col gap-6">
          <div className="flex justify-between items-center bg-surface-bright p-4 border border-outline-variant rounded-lg">
            <div>
              <h3 className="font-semibold text-primary flex items-center gap-2">
                Two-Factor Authentication (2FA)
                {is2FAEnabled && <ShieldCheck className="w-4 h-4 text-secondary" />}
              </h3>
              <p className="text-sm text-on-surface-variant">
                {is2FAEnabled ? 'Your account is secured with 2FA.' : 'Secure your account with an authenticator app.'}
              </p>
            </div>
            {is2FAEnabled ? (
              <button 
                onClick={handleDisable2FA}
                className="border border-error text-error hover:bg-error/10 font-semibold px-4 py-1.5 rounded-lg transition-colors whitespace-nowrap bg-surface-container-lowest"
              >
                Disable 2FA
              </button>
            ) : (
              <button 
                onClick={handleEnable2FA}
                className="bg-secondary text-on-secondary font-semibold px-4 py-1.5 rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                Enable 2FA
              </button>
            )}
          </div>
          
          <div className="flex justify-between items-center bg-surface-bright p-4 border border-outline-variant rounded-lg">
            <div>
              <h3 className="font-semibold text-primary">Password</h3>
              <p className="text-sm text-on-surface-variant">Update your account password.</p>
            </div>
            <button className="border border-outline-variant text-primary hover:bg-surface-container-low font-semibold px-4 py-1.5 rounded-lg transition-colors whitespace-nowrap bg-surface-container-lowest">Change Password</button>
          </div>
        </div>
      </div>

      {/* API Keys */}
      <div className="bg-surface-container-lowest border border-outline-variant shadow-sm rounded-xl p-6">
        <div className="flex justify-between items-center mb-4 pb-2 border-b border-outline-variant">
          <h2 className="text-xl font-hanken font-semibold text-primary">API Keys</h2>
          <button className="bg-secondary text-on-secondary font-semibold px-4 py-1.5 rounded-lg hover:opacity-90 transition-opacity flex items-center gap-1 text-sm"><Check className="w-4 h-4"/> Create New Key</button>
        </div>
        <p className="text-sm text-on-surface-variant mb-4">Manage your API keys for programmatic access to Velox.</p>
        
        <div className="bg-surface border border-outline-variant rounded-lg divide-y divide-outline-variant">
          <div className="flex justify-between items-center p-4">
            <div>
              <div className="font-semibold text-primary font-mono text-sm leading-none mb-1">vlx_live_9f8d...a2b1</div>
              <div className="text-xs text-on-surface-variant">Created Oct 20 • Last used Today</div>
            </div>
            <div className="flex items-center gap-2">
               <span className="bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded-full font-semibold text-[10px] uppercase tracking-wider">Active</span>
              <button className="text-error hover:underline text-sm font-semibold ml-2">Revoke</button>
            </div>
          </div>
        </div>
      </div>

      {/* 2FA Setup Modal */}
      {is2FAModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-6 border-b border-outline-variant">
              <h3 className="font-hanken font-bold text-xl text-primary flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-secondary" />
                Set up 2FA
              </h3>
              <button 
                onClick={() => setIs2FAModalOpen(false)}
                className="text-on-surface-variant hover:text-primary transition-colors p-1 rounded-full hover:bg-surface-container-low"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6">
              {setupStep === 1 ? (
                <>
                  <p className="text-sm text-on-surface-variant mb-4">
                    Scan this QR code with Google Authenticator or another TOTP app.
                  </p>
                  <div className="flex justify-center mb-6 bg-white p-4 rounded-xl border border-outline-variant w-max mx-auto">
                    <QRCodeSVG value={MOCK_QR_VALUE} size={200} />
                  </div>
                  <div className="mb-6">
                    <p className="text-xs text-on-surface-variant font-semibold mb-1 uppercase tracking-wider">Manual Setup Key</p>
                    <div className="font-mono text-sm font-bold text-primary bg-surface p-3 rounded-lg border border-outline-variant text-center break-all select-all">
                      {MOCK_SECRET}
                    </div>
                  </div>
                  <button 
                    onClick={() => setSetupStep(2)}
                    className="w-full bg-primary text-on-primary font-bold py-3 rounded-lg hover:opacity-90 transition-opacity"
                  >
                    Next Step
                  </button>
                </>
              ) : (
                <>
                  <p className="text-sm text-on-surface-variant mb-4">
                    Enter the 6-digit code shown in your authenticator app to verify setup.
                  </p>
                  <div className="mb-6">
                    <label className="block text-sm font-semibold text-on-surface-variant mb-1">Authenticator Code</label>
                    <input 
                      type="text" 
                      placeholder="000000"
                      maxLength={6}
                      value={totpCode}
                      onChange={(e) => setTotpCode(e.target.value.replace(/[^0-9]/g, ''))}
                      className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-primary text-center font-mono text-2xl tracking-[0.5em] focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors" 
                      autoFocus
                    />
                  </div>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => setSetupStep(1)}
                      className="flex-1 bg-surface-container-high hover:bg-surface-container-highest text-primary font-semibold py-3 rounded-lg transition-colors border border-outline-variant"
                    >
                      Back
                    </button>
                    <button 
                      onClick={handleVerify2FA}
                      disabled={totpCode.length !== 6}
                      className="flex-1 bg-primary text-on-primary font-bold py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Verify & Enable
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
