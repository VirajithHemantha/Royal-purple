import { useState } from 'react';
import { Copy, Link2, MessageCircle } from 'lucide-react';
import { Toaster, toast } from 'sonner';

const prefixes = [
  'Mr.',
  'Mrs.',
  'Miss',
  'Mr. & Mrs.',
  'Family',
  'Dear',
  'Rev.',
  'Dr.',
  'Prof.',
  'Dr. & Dr.(Mrs)'
];

export function Admin() {
  const [prefix, setPrefix] = useState(prefixes[0]);
  const [guestName, setGuestName] = useState('');
  const [generatedLink, setGeneratedLink] = useState('');
  const [generatedMessage, setGeneratedMessage] = useState('');

  const handleGenerate = () => {
    if (!guestName.trim()) {
      toast.error('Please enter a guest name');
      return;
    }

    const fullName = `${prefix} ${guestName}`.trim();
    const encodedName = btoa(encodeURIComponent(fullName));
    const url = `${window.location.origin}/?to=${encodedName}`;
    
    setGeneratedLink(url);

    const message = `Dear ${fullName} ❤️\n\nWith joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.\n\nPlease view our wedding invitation and all the event details through the link below 🌐:\n\n${url}\n\nYour presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.\n\nWith love,\n❤️ Amasha & Tharindu`;
    
    setGeneratedMessage(message);
  };

  const copyLink = () => {
    if (generatedLink) {
      navigator.clipboard.writeText(generatedLink);
      toast.success('Link copied to clipboard!');
    }
  };

  const copyMessage = () => {
    if (generatedMessage) {
      navigator.clipboard.writeText(generatedMessage);
      toast.success('Full message copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 font-sans">
      <Toaster position="top-center" />
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="bg-[#183d72] p-8 text-white text-center">
          <h1 className="text-3xl font-serif mb-2">Invitation Link Generator</h1>
          <p className="text-blue-200">Create personalized links for your guests</p>
        </div>

        <div className="p-8 space-y-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Prefix</label>
              <select
                value={prefix}
                onChange={(e) => setPrefix(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent outline-none transition-all bg-slate-50"
              >
                {prefixes.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Guest Name</label>
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g. Sanjaya"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent outline-none transition-all bg-slate-50"
              />
            </div>
          </div>

          <button
            onClick={handleGenerate}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B8941F] text-white font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
          >
            <Link2 className="w-5 h-5" />
            Generate Link
          </button>

          {generatedLink && (
            <div className="mt-8 pt-8 border-t border-gray-100 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Generated Link Format:</h3>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    readOnly
                    value={generatedLink}
                    className="flex-1 px-4 py-3 rounded-xl bg-slate-100 text-gray-600 outline-none text-sm font-mono"
                  />
                  <button
                    onClick={copyLink}
                    className="px-6 py-3 rounded-xl bg-[#183d72] text-white font-medium hover:bg-[#112d54] transition-colors flex items-center gap-2"
                  >
                    <Copy className="w-4 h-4" />
                    Copy Link
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Generated Invitation Message Template:</h3>
                <div className="relative">
                  <textarea
                    readOnly
                    value={generatedMessage}
                    rows={12}
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 text-gray-700 outline-none text-sm resize-none whitespace-pre-wrap"
                  />
                  <button
                    onClick={copyMessage}
                    className="absolute bottom-4 right-4 px-6 py-2 rounded-xl bg-[#D4AF37] text-white font-medium hover:bg-[#B8941F] transition-colors flex items-center gap-2 shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Copy Message
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
