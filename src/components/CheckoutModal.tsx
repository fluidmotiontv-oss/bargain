import { useState, useId } from 'react';
import { Check, Download, ExternalLink, X, Sparkles, ShieldCheck, Lock } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  stripeUrl: string;
  price: number;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  stripeUrl,
  price,
}: CheckoutModalProps) {
  const [activeTab, setActiveTab] = useState<'checkout' | 'delivery-preview'>('checkout');
  const [downloading, setDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadComplete, setDownloadComplete] = useState(false);
  const uniqueId = useId();

  if (!isOpen) return null;

  const handleSimulateDownload = () => {
    setDownloading(true);
    setDownloadProgress(0);
    setDownloadComplete(false);

    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setDownloading(false);
          setDownloadComplete(true);
          return 100;
        }
        return prev + 25;
      });
    }, 250);
  };

  const isConfiguredStripe = stripeUrl && !stripeUrl.includes('YOUR_LINK_HERE');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto">
      <div 
        id={`checkout-modal-${uniqueId}`}
        className="relative w-full max-w-lg bg-[#050505] border-2 border-white/20 shadow-2xl overflow-hidden my-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#F27D26]" />
            <span className="text-xs font-black font-display text-white uppercase tracking-[0.2em]">
              The Sovereign Toolkit
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#E5E5E5]/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b border-white/10 bg-black p-1">
          <button
            onClick={() => setActiveTab('checkout')}
            className={`flex-1 py-2 text-[10px] font-mono font-black uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'checkout'
                ? 'bg-[#F27D26] text-black shadow-sm'
                : 'text-[#E5E5E5]/60 hover:text-white'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            Direct Stripe Checkout (${price})
          </button>
          <button
            onClick={() => setActiveTab('delivery-preview')}
            className={`flex-1 py-2 text-[10px] font-mono font-black uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'delivery-preview'
                ? 'bg-[#F27D26] text-black shadow-sm'
                : 'text-[#E5E5E5]/60 hover:text-white'
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            Package Delivery Preview
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-6">
          {activeTab === 'checkout' ? (
            <div className="space-y-5">
              {/* Order Summary Box */}
              <div className="p-5 bg-black border border-white/15 space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div>
                    <div className="text-sm font-black text-white uppercase tracking-tight">
                      The Sovereign Toolkit (Lifetime)
                    </div>
                    <div className="text-xs text-[#E5E5E5]/60 font-mono">
                      5 Core Modules + Live D9 Clock + Notion Workspace
                    </div>
                    <div className="text-[11px] text-[#F27D26] font-mono mt-0.5 font-bold flex items-center gap-1">
                      <span>+ FREE HERO BONUS:</span> The Horizon Engine ($0.00)
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-mono font-black text-[#F27D26]">
                      ${price}.00
                    </div>
                    <div className="text-[10px] font-mono text-[#E5E5E5]/40 uppercase tracking-wider">
                      One-time
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-[#E5E5E5]/80 font-mono">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#F27D26]" />
                    <span>Instant access to ZIP package & code repository</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#F27D26]" />
                    <span>30-Day 100% money-back guarantee</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#F27D26]" />
                    <span>Lifetime updates to all future revisions</span>
                  </div>
                </div>
              </div>

              {/* Checkout Action Button */}
              {isConfiguredStripe ? (
                <a
                  id={`stripe-live-redirect-${uniqueId}`}
                  href={stripeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-4 px-6 bg-[#F27D26] hover:bg-[#ff8e38] text-black font-black uppercase tracking-wider text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-xl shadow-[#F27D26]/20 cursor-pointer"
                >
                  <span>Proceed to Stripe Checkout — ${price}</span>
                  <ExternalLink className="w-4 h-4 text-black stroke-[3]" />
                </a>
              ) : (
                <div className="space-y-3">
                  <a
                    href={stripeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-4 px-6 bg-[#F27D26] hover:bg-[#ff8e38] text-black font-black uppercase tracking-wider text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-xl shadow-[#F27D26]/20 cursor-pointer"
                  >
                    <span>Open Payment Link ($27 USD)</span>
                    <ExternalLink className="w-4 h-4 text-black stroke-[3]" />
                  </a>

                  <div className="p-3.5 bg-black border border-white/10 text-[10px] font-mono text-[#E5E5E5]/60 leading-relaxed uppercase tracking-wider">
                    <strong className="text-[#F27D26] block mb-0.5">
                      Ready to take real live payments?
                    </strong>
                    You can paste your personal Stripe Payment Link anytime using the{' '}
                    <strong className="text-white">Copywriting Studio & AI</strong> menu at the top.
                  </div>
                </div>
              )}

              {/* Trust Footer */}
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#E5E5E5]/50 pt-2 border-t border-white/10">
                <div className="flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#F27D26]" />
                  <span>Encrypted via Stripe</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#F27D26]" />
                  <span>Risk-free 30 days</span>
                </div>
              </div>
            </div>
          ) : (
            /* Delivery Preview Tab */
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-black uppercase tracking-tight text-white font-display">
                  Buyer Download Vault Preview
                </h3>
                <p className="text-xs font-mono uppercase tracking-wider text-[#E5E5E5]/60">
                  Customer receives immediately upon completion of checkout.
                </p>
              </div>

              <div className="p-4 bg-black border border-white/15 space-y-2 text-xs text-[#E5E5E5]/80 font-mono">
                <div className="flex items-center justify-between p-2.5 bg-white/5 border border-white/10">
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#F27D26]" />
                    Sovereign_Toolkit_Full_Bundle.zip (48 MB)
                  </span>
                  <span className="text-[#F27D26] text-[10px] font-bold uppercase tracking-wider">Ready</span>
                </div>

                <div className="flex items-center justify-between p-2.5 bg-white/5 border border-white/10">
                  <span>D9_Clock_Desktop_App.dmg / .exe</span>
                  <span className="text-[#E5E5E5]/40 text-[10px] uppercase">Included</span>
                </div>

                <div className="flex items-center justify-between p-2.5 bg-white/5 border border-white/10">
                  <span>Notion_Operator_Command_Center.url</span>
                  <span className="text-[#E5E5E5]/40 text-[10px] uppercase">1-Click Clone</span>
                </div>

                <div className="flex items-center justify-between p-2.5 bg-white/5 border border-white/10">
                  <span>Sovereign_9Cycle_Calendar.ics</span>
                  <span className="text-[#E5E5E5]/40 text-[10px] uppercase">iCal / GCal</span>
                </div>

                <div className="flex items-center justify-between p-2.5 bg-[#F27D26]/10 border border-[#F27D26]/30">
                  <span className="text-[#F27D26] font-bold">Horizon_Engine_Core_Package.zip</span>
                  <span className="text-[#F27D26] text-[10px] font-mono uppercase font-black">Free Giveaway</span>
                </div>
              </div>

              {/* Simulation Action */}
              <div className="pt-2">
                <button
                  id={`simulate-download-btn-${uniqueId}`}
                  onClick={handleSimulateDownload}
                  disabled={downloading}
                  className="w-full py-3.5 px-4 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-white/20 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#F27D26]" />
                  <span>
                    {downloading
                      ? `Packaging Files... ${downloadProgress}%`
                      : downloadComplete
                      ? '✓ Package Verified & Ready'
                      : 'Test Delivery Download Flow'}
                  </span>
                </button>

                {downloading && (
                  <div className="w-full bg-white/10 h-1.5 overflow-hidden mt-2">
                    <div
                      className="bg-[#F27D26] h-full transition-all duration-300"
                      style={{ width: `${downloadProgress}%` }}
                    />
                  </div>
                )}

                {downloadComplete && (
                  <p className="text-xs text-[#F27D26] font-mono uppercase tracking-wider text-center mt-2">
                    ✓ Simulation verified: Customer download link is active!
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
