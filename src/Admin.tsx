import React, { useState } from 'react';

export default function Admin() {
  const [prefix, setPrefix] = useState('Mr. & Mrs.');
  const [name, setName] = useState('');
  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState(false);

  const prefixes = ['Mr. & Mrs.', 'Mr.', 'Mrs.', 'Ms.', 'Dr.', 'Rev.', 'Family'];

  const handleGenerate = () => {
    if (!name.trim()) return;
    const url = new URL(window.location.origin);
    url.searchParams.set('prefix', prefix);
    url.searchParams.set('name', name.trim());
    setGeneratedLink(url.toString());
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!generatedLink) return;
    try {
      await navigator.clipboard.writeText(generatedLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  return (
    <div className="min-h-screen bg-paper text-zinc-800 flex flex-col items-center justify-center p-6 selection:bg-sage/20">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-md border border-sage/20 p-8 rounded-3xl shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-sage via-rust to-sage" />
        
        <h1 className="serif text-3xl text-sage mb-2 text-center font-medium">Link Generator</h1>
        <p className="text-xs uppercase tracking-widest text-taupe text-center mb-8">Admin Dashboard</p>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest font-bold text-umber">Prefix</label>
            <select
              value={prefix}
              onChange={(e) => setPrefix(e.target.value)}
              className="w-full rounded-xl border border-sage/30 bg-white px-4 py-3 text-sm text-zinc-700 outline-none focus:border-sage focus:ring-1 focus:ring-sage transition-all"
            >
              {prefixes.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest font-bold text-umber">Guest Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. John Doe"
              className="w-full rounded-xl border border-sage/30 bg-white px-4 py-3 text-sm text-zinc-700 outline-none focus:border-sage focus:ring-1 focus:ring-sage transition-all"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={!name.trim()}
            className="w-full bg-sage text-white py-3 rounded-xl text-xs uppercase tracking-widest font-bold hover:bg-rust transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2"
          >
            Generate Link
          </button>

          {generatedLink && (
            <div className="mt-8 pt-6 border-t border-sage/20 animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-4">
              <p className="text-xs font-bold text-umber uppercase tracking-widest text-center">Your Generated Link</p>
              
              <div className="p-3 bg-sage/5 border border-sage/20 rounded-xl break-all text-xs text-zinc-600 font-mono">
                {generatedLink}
              </div>

              <button
                onClick={handleCopy}
                className={`w-full py-3 rounded-xl text-xs uppercase tracking-widest font-bold transition-all ${
                  copied 
                    ? 'bg-green-600 text-white border-transparent' 
                    : 'bg-white text-sage border border-sage hover:bg-sage/5'
                }`}
              >
                {copied ? 'Copied to Clipboard!' : 'Copy Link'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
