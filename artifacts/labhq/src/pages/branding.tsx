import React, { useState, useRef } from 'react';
import { Upload, Check } from 'lucide-react';

const ACCENT_SWATCHES = [
  { hex: '#7C4DFF', label: 'Violet' },
  { hex: '#2563EB', label: 'Blue' },
  { hex: '#16A34A', label: 'Green' },
  { hex: '#EA580C', label: 'Orange' },
  { hex: '#DB2777', label: 'Pink' },
  { hex: '#111827', label: 'Slate' },
];

const WELCOME_MAX = 280;

function UploadField({
  label,
  help,
  previewSize,
  onChange,
}: {
  label: string;
  help: string;
  previewSize: number;
  onChange?: () => void;
}) {
  const [preview, setPreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    onChange?.();
  };

  return (
    <div className="flex items-start justify-between py-5 border-b border-[#E8E8EF]">
      <div className="max-w-[320px]">
        <p className="text-[13px] font-medium text-[#111827]">{label}</p>
        <p className="text-[12px] text-[#9CA3AF] mt-0.5">{help}</p>
      </div>
      <div className="flex items-center gap-3">
        {preview ? (
          <img
            src={preview}
            alt={label}
            style={{ width: previewSize, height: previewSize }}
            className="rounded-[4px] object-contain border border-[#E8E8EF] bg-[#FAFAFA]"
          />
        ) : (
          <div
            style={{ width: previewSize, height: previewSize }}
            className="rounded-[4px] border border-dashed border-[#D1D5DB] bg-[#FAFAFA] flex items-center justify-center text-[#9CA3AF]"
          >
            <Upload size={14} />
          </div>
        )}
        <input ref={inputRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
        <button
          onClick={() => inputRef.current?.click()}
          className="h-[30px] px-3 text-[12px] font-medium text-[#374151] border border-[#E8E8EF] rounded-[6px] bg-white hover:bg-[#FAFAFA] transition-colors"
        >
          {preview ? 'Replace' : 'Upload'}
        </button>
      </div>
    </div>
  );
}

export default function BrandingPage() {
  const [accent, setAccent] = useState('#7C4DFF');
  const [hexInput, setHexInput] = useState('#7C4DFF');
  const [hexError, setHexError] = useState(false);
  const [welcome, setWelcome] = useState(
    'Welcome to your new client portal. Your system is being set up and will be ready shortly.'
  );
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);

  const markDirty = () => { setDirty(true); setSaved(false); };

  const handleAccentSwatch = (hex: string) => {
    setAccent(hex);
    setHexInput(hex);
    setHexError(false);
    markDirty();
  };

  const handleHexInput = (val: string) => {
    setHexInput(val);
    const valid = /^#[0-9A-Fa-f]{6}$/.test(val);
    setHexError(!valid);
    if (valid) { setAccent(val); markDirty(); }
  };

  const handleSave = () => {
    setDirty(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="text-[20px] font-semibold text-[#111827] leading-tight">Branding</h1>
        <p className="text-[13px] text-[#6B6980] mt-1">Customise how your workspace looks to clients.</p>
      </div>

      {/* Full-width form — rows use justify-between internally */}
      <div>
        {/* Logo upload */}
        <UploadField
          label="Logo"
          help="Shown in the client portal header. PNG or SVG, min 200×60px recommended."
          previewSize={40}
          onChange={markDirty}
        />

        {/* Favicon upload */}
        <UploadField
          label="Favicon"
          help="Browser tab icon. 32×32 or 64×64 PNG."
          previewSize={24}
          onChange={markDirty}
        />

        {/* Accent colour */}
        <div className="flex items-start justify-between py-5 border-b border-[#E8E8EF]">
          <div className="max-w-[320px]">
            <p className="text-[13px] font-medium text-[#111827]">Accent colour</p>
            <p className="text-[12px] text-[#9CA3AF] mt-0.5">
              Used for buttons, links, and highlights across the portal.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {/* Swatches */}
            <div className="flex gap-1.5">
              {ACCENT_SWATCHES.map((s) => (
                <button
                  key={s.hex}
                  title={s.label}
                  onClick={() => handleAccentSwatch(s.hex)}
                  style={{ background: s.hex }}
                  className="w-[22px] h-[22px] rounded-full flex items-center justify-center transition-transform hover:scale-110"
                >
                  {accent === s.hex && <Check size={11} strokeWidth={3} className="text-white" />}
                </button>
              ))}
            </div>
            {/* Hex input */}
            <div className="relative">
              <div
                style={{ background: hexError ? '#EF4444' : accent }}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 w-[12px] h-[12px] rounded-full pointer-events-none"
              />
              <input
                value={hexInput}
                onChange={(e) => handleHexInput(e.target.value)}
                className={`w-[94px] h-[30px] pl-8 pr-2 text-[12px] font-mono border rounded-[6px] outline-none transition-colors ${
                  hexError
                    ? 'border-[#EF4444] focus:ring-1 focus:ring-[#EF4444]'
                    : 'border-[#E8E8EF] focus:border-[#7C4DFF] focus:ring-1 focus:ring-[#7C4DFF]'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Welcome message */}
        <div className="flex items-start justify-between py-5 border-b border-[#E8E8EF] gap-8">
          <div className="max-w-[280px] flex-shrink-0">
            <p className="text-[13px] font-medium text-[#111827]">Welcome message</p>
            <p className="text-[12px] text-[#9CA3AF] mt-0.5">
              Shown to clients on their first login. Max {WELCOME_MAX} characters.
            </p>
          </div>
          <div className="flex-1 min-w-0 max-w-[560px]">
            <textarea
              value={welcome}
              onChange={(e) => {
                if (e.target.value.length <= WELCOME_MAX) {
                  setWelcome(e.target.value);
                  markDirty();
                }
              }}
              rows={4}
              className="w-full text-[13px] text-[#111827] border border-[#E8E8EF] rounded-[6px] px-3 py-2 resize-none outline-none focus:border-[#7C4DFF] focus:ring-1 focus:ring-[#7C4DFF] transition-colors"
            />
            <div className="flex justify-end mt-1">
              <span className={`text-[11px] ${welcome.length > WELCOME_MAX * 0.9 ? 'text-[#F59E0B]' : 'text-[#9CA3AF]'}`}>
                {welcome.length} / {WELCOME_MAX}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Save bar — fixed bottom-right, only when dirty */}
      {dirty && (
        <div className="fixed bottom-6 right-6 z-50">
          <div className="flex items-center gap-2 bg-white border border-[#E8E8EF] rounded-[8px] shadow-[0_4px_20px_rgba(0,0,0,0.12)] px-4 py-3">
            <span className="text-[13px] text-[#6B6980]">Unsaved changes</span>
            <button
              onClick={handleSave}
              className="h-[30px] px-3 text-[13px] font-medium text-white bg-[#7C4DFF] rounded-[6px] hover:bg-[#6b42e0] transition-colors"
            >
              {saved ? '✓ Saved' : 'Save changes'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
