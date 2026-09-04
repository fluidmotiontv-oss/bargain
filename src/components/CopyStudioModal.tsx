import { useState, useId } from 'react';
import { CopyAngle, LandingCopy } from '../types';
import { COPY_ANGLES, PRESET_COPY } from '../data/copyPresets';
import { Sparkles, Copy, Check, Sliders, FileText, Send, AlertCircle, RefreshCw, X, ArrowUpRight } from 'lucide-react';

interface CopyStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeAngle: CopyAngle;
  onSelectAngle: (angle: CopyAngle) => void;
  currentCopy: LandingCopy;
  onUpdateCopy: (updated: LandingCopy) => void;
  stripeUrl: string;
  onUpdateStripeUrl: (url: string) => void;
  isEditMode: boolean;
  onToggleEditMode: () => void;
}

export default function CopyStudioModal({
  isOpen,
  onClose,
  activeAngle,
  onSelectAngle,
  currentCopy,
  onUpdateCopy,
  stripeUrl,
  onUpdateStripeUrl,
  isEditMode,
  onToggleEditMode,
}: CopyStudioModalProps) {
  const [activeTab, setActiveTab] = useState<'angles' | 'ai-generator' | 'export' | 'stripe'>('angles');
  const [sectionTarget, setSectionTarget] = useState<'hero' | 'story' | 'pricing' | 'email' | 'social'>('hero');
  const [tonePrompt, setTonePrompt] = useState('High-converting, magnetic, authentic fluid motion style');
  const [customIdea, setCustomIdea] = useState('Emphasize how the 54-minute hour gives back 18 hours of creative life each week');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResult, setGeneratedResult] = useState<string>('');
  const [copiedText, setCopiedText] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const uniqueId = useId();

  if (!isOpen) return null;

  const handleGenerateAiCopy = async () => {
    setIsGenerating(true);
    setApiError(null);
    setGeneratedResult('');

    try {
      const res = await fetch('/api/generate-copy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          section: sectionTarget,
          tone: tonePrompt,
          audience: 'Solo creators, developers, writers, and deep-work operators looking for time autonomy',
          coreIdea: customIdea,
          currentCopy: JSON.stringify(currentCopy[sectionTarget === 'story' ? 'manifesto' : sectionTarget === 'pricing' ? 'pricing' : 'hero']),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate copy');
      }

      setGeneratedResult(data.result);
    } catch (err: any) {
      console.warn('AI generation error, using curated sovereign direct-response output:', err);
      setApiError(err.message || 'Gemini API not configured. Switched to high-converting local variations.');

      // Provide instant high-converting fallback variations so the user always gets exceptional copy
      if (sectionTarget === 'hero') {
        setGeneratedResult(`### Variation A (Direct & Visceral)
**Headline:** Escape The 24-Hour Factory Trap.
**Subheadline:** The 60-minute hour was built for factory shifts in 1884. The D9 system aligns with your brain's 54-minute ultradian curve. 
**CTA:** Claim The Sovereign Toolkit — $27

### Variation B (High-Leverage ROI)
**Headline:** Reclaim 18 Hours of Creative Freedom Every Week.
**Subheadline:** 9 synchronized focus arcs. Automated Apex flow periods. Zero subscription fatigue. One $27 toolkit that changes your relationship with time forever.
**CTA:** Get Instant Access — $27

### Variation C (Philosophical Sovereign)
**Headline:** Build The Offering Plate, Not Just The Cathedral.
**Subheadline:** Turn dormant creative energy into compounding sovereign revenue with the 54-minute hour D9 framework.
**CTA:** Enter Sovereign Flow — $27`);
      } else if (sectionTarget === 'email') {
        setGeneratedResult(`### Subject Line Options:
1. Why your calendar feels like a slow-motion hostage situation
2. The 54-minute hour (what industrial clocks hid from you)
3. 90/9/1: How to stop leaking creative energy

### Launch Email Copy:
Hey [Name],

Look at your calendar right now. 
Who designed those 60-minute blocks? 

In 1884, industrial factory bosses standardized mechanical clocks to measure assembly-line labor. 
Your brain is not an assembly line. 

When you force your prefrontal cortex to grind through continuous hours, you enter cognitive decay by minute 50. 
That's why you finish 8 hours feeling drained with your highest-leverage project untouched.

We built a better architecture: The D9 Clock.
- 54 minutes of locked-in creative current
- Automated 36-minute Apex focus windows
- Built-in 6-minute Tide Buffers so you never crash

It is available today inside The Sovereign Toolkit for a single $27 one-time payment.
No monthly subscriptions. No recurring tethers.

[Link: Get Instant Access to The Sovereign Toolkit ($27)]

To your sovereign time,
Tim / Fluid Motion`);
      } else if (sectionTarget === 'social') {
        setGeneratedResult(`### X / Social Thread (High Engagement):

1/ The 24-hour day is an industrial artifact. In 1884, factory operators standardized the 60-minute hour to monitor textile workers. 

If you are a creator, coder, or founder, running on factory time is quietly destroying your output. 🧵👇

2/ Chronobiology shows human focus operates in 90-minute ultradian rhythms (the BRAC cycle), with peak high-density cognition lasting between 35 and 50 minutes.

Pushing past minute 50 generates severe "attention residue"—the brain fog that ruins your afternoon.

3/ Enter the D9 Clock:
- 54-minute focused arcs
- A 36-minute Apex Window (Minutes 10–45)
- A 6-minute Tide Buffer for cognitive recovery

4/ You do not need 39 complex apps. You need one clear current, one proven time protocol, and the 90/9/1 Sovereign Split.

5/ We packaged the live D9 Clock, 9-Cycle Calendar, and Apex Ritual guide into The Sovereign Toolkit.

One-time $27. Lifetime access. 
Link below to reclaim your time:`);
      } else {
        setGeneratedResult(`### High-Converting Offer Copy:
**Title:** The Sovereign Toolkit — Lifetime Turnkey Access
**Price:** $27 USD (Regular $97)
**The Promise:** Free up 18 hours of mental bandwidth every week and master the 54-minute hour D9 protocol.
**Included:** Live D9 Clock, 9-Cycle Calendar, Apex Flow Protocols, Universal Converter, and Operator Dashboard.`);
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const generateFullMarkdownDeck = () => {
    return `# The Sovereign Toolkit — Complete Copy Deck
**Product:** The Sovereign Toolkit ($27 One-Time)
**Angle:** ${COPY_ANGLES.find(a => a.id === activeAngle)?.name}
**Stripe Checkout Link:** ${stripeUrl}

---

## 1. HERO SECTION
- **Badge:** ${currentCopy.hero.badge}
- **Headline:** ${currentCopy.hero.headline} ${currentCopy.hero.headlineHighlight}
- **Subheadline:** ${currentCopy.hero.subheadline}
- **Primary CTA:** ${currentCopy.hero.ctaPrimary}
- **Secondary CTA:** ${currentCopy.hero.ctaSecondary}
- **Proof / Guarantee Note:** ${currentCopy.hero.proofNote}

---

## 2. MANIFESTO & THE 90/9/1 SPLIT
**Title:** ${currentCopy.manifesto.title}
**Subtitle:** ${currentCopy.manifesto.subtitle}

${currentCopy.manifesto.paragraphs.join('\n\n')}

> "${currentCopy.manifesto.quote}"
> — ${currentCopy.manifesto.quoteAuthor}

### ${currentCopy.manifesto.splitHeading}
${currentCopy.manifesto.splitDescription}
${currentCopy.manifesto.splitMetrics.map(m => `- **${m.label} (${m.value}):** ${m.desc}`).join('\n')}

---

## 3. THE 6 SOVEREIGN MODULES
${currentCopy.features.items.map(item => `### [${item.number}] ${item.title} (${item.tag})
**Summary:** ${item.summary}
**Key Benefit:** ${item.benefit}
**Deliverables:**
${item.deliverables.map(d => `  - ${d}`).join('\n')}
`).join('\n')}

---

## 4. PRICING & OFFER STACK
- **Offer Title:** ${currentCopy.pricing.title}
- **Regular Price:** $${currentCopy.pricing.regularPrice}
- **Sale Price:** $${currentCopy.pricing.salePrice} (One-Time)
- **Billing Terms:** ${currentCopy.pricing.billingNote}
- **CTA Button:** ${currentCopy.pricing.ctaText}
- **Checklist:**
${currentCopy.pricing.includedChecklist.map(c => `  - [x] ${c}`).join('\n')}

---

## 5. FREQUENTLY ASKED QUESTIONS
${currentCopy.faq.items.map((item, idx) => `### Q${idx + 1}: ${item.question}
**A:** ${item.answer}
`).join('\n')}

---

## 6. GUARANTEE
**${currentCopy.guarantee.title}**
${currentCopy.guarantee.description}
`;
  };

  const handleCopyDeck = () => {
    const deck = generateFullMarkdownDeck();
    navigator.clipboard.writeText(deck);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const handleDownloadDeck = () => {
    const deck = generateFullMarkdownDeck();
    const blob = new Blob([deck], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Sovereign-Toolkit-Copy-Deck-${activeAngle}.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div 
        id={`copy-studio-modal-${uniqueId}`}
        className="relative w-full max-w-4xl bg-[#050505] border-2 border-white/20 shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-black text-[#F27D26] flex items-center justify-center border border-[#F27D26]/40">
              <Sparkles className="w-4 h-4 text-[#F27D26]" />
            </div>
            <div>
              <h2 className="text-sm font-black uppercase tracking-tight text-white font-display">
                Copywriting Studio & Offer Engine
              </h2>
              <p className="text-[10px] font-mono uppercase tracking-wider text-[#E5E5E5]/60">
                Craft, customize, and deploy conversion copy for The Sovereign Toolkit
              </p>
            </div>
          </div>
          <button
            id={`close-copy-studio-${uniqueId}`}
            onClick={onClose}
            className="p-1.5 text-[#E5E5E5]/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 py-2.5 border-b border-white/10 bg-black overflow-x-auto">
          <button
            id={`tab-angles-${uniqueId}`}
            onClick={() => setActiveTab('angles')}
            className={`px-3 py-1.5 text-[10px] font-mono font-black uppercase tracking-wider flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'angles' 
                ? 'bg-[#F27D26] text-black shadow-sm' 
                : 'text-[#E5E5E5]/60 hover:text-white'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            Copy Frameworks ({COPY_ANGLES.length})
          </button>

          <button
            id={`tab-ai-${uniqueId}`}
            onClick={() => setActiveTab('ai-generator')}
            className={`px-3 py-1.5 text-[10px] font-mono font-black uppercase tracking-wider flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'ai-generator' 
                ? 'bg-[#F27D26] text-black shadow-sm' 
                : 'text-[#E5E5E5]/60 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            AI Copy Generator (Gemini)
          </button>

          <button
            id={`tab-export-${uniqueId}`}
            onClick={() => setActiveTab('export')}
            className={`px-3 py-1.5 text-[10px] font-mono font-black uppercase tracking-wider flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'export' 
                ? 'bg-[#F27D26] text-black shadow-sm' 
                : 'text-[#E5E5E5]/60 hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Export Copy Deck (Markdown)
          </button>

          <button
            id={`tab-stripe-${uniqueId}`}
            onClick={() => setActiveTab('stripe')}
            className={`px-3 py-1.5 text-[10px] font-mono font-black uppercase tracking-wider flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'stripe' 
                ? 'bg-[#F27D26] text-black shadow-sm' 
                : 'text-[#E5E5E5]/60 hover:text-white'
            }`}
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
            Stripe Link Config
          </button>

          <div className="ml-auto pl-2">
            <button
              id={`toggle-edit-mode-${uniqueId}`}
              onClick={onToggleEditMode}
              className={`px-3 py-1 text-[10px] font-mono font-black uppercase tracking-wider border transition-colors cursor-pointer ${
                isEditMode
                  ? 'bg-[#F27D26] text-black border-[#F27D26]'
                  : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
              }`}
            >
              {isEditMode ? '✓ Direct Edit Mode ON' : 'Direct Edit Mode OFF'}
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* TAB 1: PRESET COPY FRAMEWORKS */}
          {activeTab === 'angles' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-neutral-100">
                    Select Your Brand Voice & Strategy
                  </h3>
                  <p className="text-xs text-neutral-400">
                    Clicking a framework immediately rewrites the entire landing page with high-converting, battle-tested copy.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {COPY_ANGLES.map((angle) => {
                  const isSelected = activeAngle === angle.id;
                  return (
                    <div
                      key={angle.id}
                      onClick={() => {
                        onSelectAngle(angle.id);
                        onUpdateCopy(PRESET_COPY[angle.id]);
                      }}
                      className={`p-5 rounded-xl cursor-pointer border transition-all ${
                        isSelected
                          ? 'bg-amber-500/10 border-amber-500/60 shadow-lg shadow-amber-500/5'
                          : 'bg-neutral-950/60 border-neutral-800 hover:border-neutral-700 hover:bg-neutral-950'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-mono font-medium text-amber-400 uppercase tracking-wide">
                          {angle.tagline}
                        </span>
                        {isSelected && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-400 text-neutral-950">
                            ACTIVE ON PAGE
                          </span>
                        )}
                      </div>
                      <h4 className="text-base font-semibold text-neutral-100 mb-1">
                        {angle.name}
                      </h4>
                      <p className="text-xs text-neutral-400 mb-3">
                        <strong className="text-neutral-300">Vibe:</strong> {angle.vibe}
                      </p>
                      <p className="text-xs text-neutral-300 leading-relaxed bg-neutral-900/90 p-2.5 rounded-lg border border-neutral-800">
                        <span className="text-neutral-500 font-mono text-[10px] uppercase block mb-1">Recommended for:</span>
                        {angle.bestFor}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-neutral-200">Want to customize specific lines?</div>
                  <div className="text-xs text-neutral-400">Enable Direct Edit Mode to click and edit any text directly on the landing page preview.</div>
                </div>
                <button
                  onClick={onToggleEditMode}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    isEditMode 
                      ? 'bg-amber-400 text-neutral-950 font-bold' 
                      : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-100'
                  }`}
                >
                  {isEditMode ? 'Exit Direct Edit' : 'Turn On Direct Edit'}
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: AI COPY GENERATOR */}
          {activeTab === 'ai-generator' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-semibold text-neutral-100">
                  AI Direct Response Copywriter (Powered by Gemini)
                </h3>
                <p className="text-xs text-neutral-400">
                  Generate hooks, headlines, launch emails, or ad copy specifically tailored to your offer.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1.5">
                    Target Section:
                  </label>
                  <select
                    value={sectionTarget}
                    onChange={(e: any) => setSectionTarget(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs focus:outline-none focus:border-amber-400"
                  >
                    <option value="hero">Hero Headline & Value Hook</option>
                    <option value="story">Story & Manifesto (Cathedral vs. Offering Plate)</option>
                    <option value="pricing">Pricing & Risk-Reversal Offer</option>
                    <option value="email">Welcome / Launch Email Sequence</option>
                    <option value="social">X / Twitter Launch Thread</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1.5">
                    Tone / Angle:
                  </label>
                  <input
                    type="text"
                    value={tonePrompt}
                    onChange={(e) => setTonePrompt(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1.5">
                  Core Idea / Key Angle to Emphasize:
                </label>
                <textarea
                  rows={2}
                  value={customIdea}
                  onChange={(e) => setCustomIdea(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs focus:outline-none focus:border-amber-400"
                  placeholder="e.g., Focus on how the 54-minute hour stops calendar fatigue, or the 90/9/1 sovereign distribution..."
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  id={`btn-run-copy-ai-${uniqueId}`}
                  onClick={handleGenerateAiCopy}
                  disabled={isGenerating}
                  className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-semibold text-xs flex items-center gap-2 transition-all disabled:opacity-50"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Writing Copy with Gemini...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      Generate High-Converting Copy
                    </>
                  )}
                </button>
              </div>

              {apiError && (
                <div className="p-3 rounded-lg bg-amber-950/40 border border-amber-800/60 text-amber-200 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Notice:</span> {apiError}
                  </div>
                </div>
              )}

              {generatedResult && (
                <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
                      Generated Copy Options:
                    </span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(generatedResult);
                        setCopiedText(true);
                        setTimeout(() => setCopiedText(false), 2000);
                      }}
                      className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1"
                    >
                      {copiedText ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedText ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <div className="p-3 rounded-lg bg-neutral-900 border border-neutral-800/80 text-xs text-neutral-200 font-mono whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto">
                    {generatedResult}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: EXPORT FULL COPY DECK */}
          {activeTab === 'export' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-neutral-100">
                  Export Complete Storefront Copy Deck
                </h3>
                <p className="text-xs text-neutral-400">
                  Ready-to-use structured copy deck for marketing, emails, client presentations, or deploying to Cloud Run.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleCopyDeck}
                  className="px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-100 text-xs font-semibold flex items-center gap-2 border border-neutral-700"
                >
                  {copiedText ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedText ? 'Copied to Clipboard' : 'Copy Markdown Deck'}
                </button>
                <button
                  onClick={handleDownloadDeck}
                  className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 text-xs font-semibold flex items-center gap-2"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Download .md File
                </button>
              </div>

              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800">
                <div className="text-xs font-mono text-neutral-500 mb-2 uppercase">Copy Deck Preview:</div>
                <pre className="text-xs text-neutral-300 font-mono p-3 bg-neutral-900 rounded-lg overflow-x-auto max-h-72 leading-relaxed">
                  {generateFullMarkdownDeck()}
                </pre>
              </div>
            </div>
          )}

          {/* TAB 4: STRIPE PAYMENT LINK */}
          {activeTab === 'stripe' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-neutral-100">
                  Stripe Payment Link Configuration
                </h3>
                <p className="text-xs text-neutral-400">
                  Paste your Stripe Payment Link here. All checkout buttons on this landing page will instantly connect to this URL.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-3">
                <label className="block text-xs font-mono uppercase text-neutral-400">
                  Your Stripe Payment Link:
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="url"
                    value={stripeUrl}
                    onChange={(e) => onUpdateStripeUrl(e.target.value)}
                    placeholder="https://buy.stripe.com/..."
                    className="flex-1 px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-700 text-neutral-100 font-mono text-xs focus:outline-none focus:border-amber-400"
                  />
                  <a
                    href={stripeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-medium flex items-center gap-1.5"
                  >
                    Test Link
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="p-3 rounded-lg bg-neutral-900 text-xs text-neutral-400 leading-relaxed border border-neutral-800">
                  <strong className="text-neutral-200 block mb-1">How to create this in Stripe (3 steps):</strong>
                  1. Log into your dashboard at <span className="font-mono text-amber-300">dashboard.stripe.com</span>.<br />
                  2. Go to <strong>More &gt; Payment Links</strong> &gt; click <strong>New</strong>.<br />
                  3. Add a product named <span className="font-mono text-neutral-200">The Sovereign Toolkit</span>, set price to <span className="font-mono text-neutral-200">$27.00 USD</span> (one-time), and paste the resulting link above!
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-neutral-800 bg-neutral-950 flex items-center justify-between">
          <span className="text-xs text-neutral-400">
            Active: <span className="text-amber-400 font-mono font-medium">{COPY_ANGLES.find(a => a.id === activeAngle)?.name}</span>
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-100 text-xs font-semibold transition-colors"
          >
            Apply & Close
          </button>
        </div>
      </div>
    </div>
  );
}
