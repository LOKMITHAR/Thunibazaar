import { useRef, useState } from 'react';
import { Check, Eraser, ImagePlus, Shirt, Sparkles, Type } from 'lucide-react';
import { BRAND_ASSETS } from '../../data/assets';
import { STUDIO_FONTS, STUDIO_GARMENTS, STUDIO_TEXT_COLOURS } from '../../data/studioGarments';
import { formatINR } from '../../utils/currency';

export default function ToolsPanel({
  garmentKey,
  onSelectGarment,
  colourId,
  onSelectColour,
  cleanPrintZone,
  onToggleCleanPrintZone,
  onUploadImage,
  onAddText,
  onAddBrandBadge,
}) {
  const fileInputRef = useRef(null);
  const [textDraft, setTextDraft] = useState('THUNIBAZAAR');
  const [fontFamily, setFontFamily] = useState('Space Grotesk');
  const [textColour, setTextColour] = useState('#111111');

  const activeGarment = STUDIO_GARMENTS[garmentKey];

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onUploadImage(file);
    e.target.value = '';
  };

  const handleTextSubmit = (e) => {
    e.preventDefault();
    if (!textDraft.trim()) return;
    onAddText({
      text: textDraft.trim(),
      fontFamily,
      fill: textColour,
    });
  };

  return (
    <div className="space-y-5">
      {/* 1. Garment Selector */}
      <div>
        <h2 className="mb-2.5 flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-textSecondary">
          <Shirt className="h-3.5 w-3.5 text-accent" />
          <span>1. Select Garment</span>
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {Object.values(STUDIO_GARMENTS).map((g) => {
            const isActive = g.id === garmentKey;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => onSelectGarment(g.id)}
                className={`rounded-btn border-[1.5px] px-3 py-2.5 text-left transition ${
                  isActive
                    ? 'border-borderStrong bg-textPrimary text-bgPrimary shadow-[2px_2px_0px_#D94826]'
                    : 'border-borderStrong bg-bgSurface text-textPrimary hover:bg-bgSecondary'
                }`}
              >
                <p className="font-display text-xs font-bold">{g.label}</p>
                <p
                  className={`font-mono text-[10px] ${
                    isActive ? 'text-bgPrimary/75' : 'text-textSecondary'
                  }`}
                >
                  {formatINR(g.basePrice)}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Garment Colour */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-textSecondary">
            2. Garment Colour
          </h2>
          <span className="text-xs font-semibold text-textPrimary">
            {activeGarment.colours.find((c) => c.id === colourId)?.name}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {activeGarment.colours.map((c) => {
            const isActive = c.id === colourId;
            const isLight = ['#F', '#E', '#D'].some((p) => c.hex.toUpperCase().startsWith(p));
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectColour(c.id)}
                title={c.name}
                aria-label={`Garment colour ${c.name}`}
                className={`flex h-8 w-8 items-center justify-center rounded-full border-2 transition ${
                  isActive
                    ? 'scale-110 border-accent ring-2 ring-borderStrong ring-offset-1'
                    : 'border-borderStrong hover:scale-105'
                }`}
                style={{ backgroundColor: c.hex }}
              >
                {isActive && (
                  <Check className={`h-3.5 w-3.5 ${isLight ? 'text-textPrimary' : 'text-white'}`} />
                )}
              </button>
            );
          })}
        </div>

        {/* Clean Print Zone Toggle */}
        <label className="mt-3 flex cursor-pointer items-center justify-between rounded-btn border border-borderSubtle bg-bgPrimary px-3 py-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-textPrimary">
            <Eraser className="h-3.5 w-3.5 text-accent" />
            <span>Clean Print Zone Mask</span>
          </span>
          <input
            type="checkbox"
            checked={cleanPrintZone}
            onChange={(e) => onToggleCleanPrintZone(e.target.checked)}
            className="h-4 w-4 accent-accent"
          />
        </label>
      </div>

      {/* 3. Upload Image */}
      <div className="border-t border-borderSubtle pt-4">
        <h2 className="mb-2.5 flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-textSecondary">
          <ImagePlus className="h-3.5 w-3.5 text-accent" />
          <span>3. Upload Artwork</span>
        </h2>
        <input
          ref={fileInputRef}
          type="file"
          accept=".png,.jpg,.jpeg,image/png,image/jpeg"
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="tb-btn-primary w-full py-2.5 text-xs"
        >
          <ImagePlus className="h-4 w-4" />
          <span>Upload PNG / JPG / JPEG</span>
        </button>

        <button
          type="button"
          onClick={() => onAddBrandBadge(BRAND_ASSETS.logoWordmark)}
          className="tb-btn-secondary mt-2 w-full py-2 text-xs"
        >
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          <span>Insert Sample TB Crest</span>
        </button>
      </div>

      {/* 4. Add Text */}
      <form onSubmit={handleTextSubmit} className="space-y-3 border-t border-borderSubtle pt-4">
        <h2 className="flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-textSecondary">
          <Type className="h-3.5 w-3.5 text-accent" />
          <span>4. Add Custom Text</span>
        </h2>

        <input
          type="text"
          value={textDraft}
          onChange={(e) => setTextDraft(e.target.value)}
          placeholder="Enter custom text..."
          aria-label="Custom text to add"
          className="tb-input py-2 text-xs"
        />

        <div className="grid grid-cols-1 gap-2">
          <select
            value={fontFamily}
            onChange={(e) => setFontFamily(e.target.value)}
            aria-label="Choose font family"
            className="tb-input py-2 text-xs"
          >
            {STUDIO_FONTS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {STUDIO_TEXT_COLOURS.map((hex) => (
            <button
              key={hex}
              type="button"
              onClick={() => setTextColour(hex)}
              aria-label={`Text colour ${hex}`}
              className={`h-6 w-6 rounded-full border ${
                textColour === hex ? 'border-2 border-accent scale-110' : 'border-borderStrong'
              }`}
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>

        <button type="submit" className="tb-btn-accent w-full py-2.5 text-xs">
          <Type className="h-3.5 w-3.5" />
          <span>Add Text to Garment</span>
        </button>
      </form>
    </div>
  );
}
