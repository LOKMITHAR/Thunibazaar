import { useEffect, useRef, useState } from 'react';
import {
  Download,
  Eye,
  EyeOff,
  Layers,
  Palette,
  Redo2,
  RotateCcw,
  Shirt,
  ShoppingBag,
  Sliders,
  Undo2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import PropertiesAndLayersPanel from '../../components/editor/PropertiesAndLayersPanel';
import StudioCanvas, { STAGE_HEIGHT, STAGE_WIDTH } from '../../components/editor/StudioCanvas';
import ToolsPanel from '../../components/editor/ToolsPanel';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { STUDIO_GARMENTS } from '../../data/studioGarments';
import { formatINR } from '../../utils/currency';

const VALID_GARMENTS = ['tshirt', 'hoodie', 'croptop', 'sweatshirt'];

const EMPTY_SIDES = { front: [], back: [] };

export default function CustomDesignPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedGarment = searchParams.get('garment');
  const initialGarment = VALID_GARMENTS.includes(requestedGarment) ? requestedGarment : 'tshirt';

  const [garmentKey, setGarmentKey] = useState(initialGarment);
  const [colourId, setColourId] = useState(STUDIO_GARMENTS[initialGarment].defaultColourId);
  const [activeSide, setActiveSide] = useState('front');
  const [cleanPrintZone, setCleanPrintZone] = useState(true);
  const [showGuide, setShowGuide] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');

  // Atomic history state for Undo / Redo across front & back elements
  const [history, setHistory] = useState({
    past: [],
    present: EMPTY_SIDES,
    future: [],
  });
  const sides = history.present;
  const past = history.past;
  const future = history.future;
  const [selectedId, setSelectedId] = useState(null);

  // Mobile bottom drawer tab: null | 'garment' | 'tools' | 'properties' | 'layers'
  const [mobileSheet, setMobileSheet] = useState(null);

  const stageRef = useRef(null);
  const { addItem, openDrawer } = useCart();
  const { showToast } = useToast();

  useEffect(() => {
    const param = searchParams.get('garment');
    if (param && VALID_GARMENTS.includes(param) && param !== garmentKey) {
      setGarmentKey(param);
      setColourId(STUDIO_GARMENTS[param].defaultColourId);
      setActiveSide('front');
      setSelectedId(null);
    }
  }, [searchParams, garmentKey]);

  const activeGarment = STUDIO_GARMENTS[garmentKey];
  const activeColour =
    activeGarment.colours.find((c) => c.id === colourId) || activeGarment.colours[0];
  const garmentSrc =
    activeSide === 'back' && activeGarment.supportsBack && activeColour.back
      ? activeColour.back
      : activeColour.front;

  const currentElements = sides[activeSide] || [];
  const selectedElement = currentElements.find((el) => el.id === selectedId) || null;
  const activePrintZone = activeGarment.printZone[activeSide] || activeGarment.printZone.front;

  const commitSides = (updater) => {
    setHistory((prev) => {
      const nextPresent = typeof updater === 'function' ? updater(prev.present) : updater;
      return {
        past: [...prev.past.slice(-24), prev.present],
        present: nextPresent,
        future: [],
      };
    });
  };

  const handleUndo = () => {
    setHistory((prev) => {
      if (prev.past.length === 0) return prev;
      const previous = prev.past[prev.past.length - 1];
      return {
        past: prev.past.slice(0, -1),
        present: previous,
        future: [prev.present, ...prev.future],
      };
    });
    setSelectedId(null);
  };

  const handleRedo = () => {
    setHistory((prev) => {
      if (prev.future.length === 0) return prev;
      const next = prev.future[0];
      return {
        past: [...prev.past, prev.present],
        present: next,
        future: prev.future.slice(1),
      };
    });
    setSelectedId(null);
  };

  const handleSelectGarment = (nextKey) => {
    setGarmentKey(nextKey);
    setColourId(STUDIO_GARMENTS[nextKey].defaultColourId);
    if (!STUDIO_GARMENTS[nextKey].supportsBack) {
      setActiveSide('front');
    }
    setSelectedId(null);
    setSearchParams({ garment: nextKey }, { replace: true });
  };

  const handleUploadImage = (file) => {
    const validTypes = ['image/png', 'image/jpeg', 'image/jpg'];
    const isExtValid = /\.(png|jpe?g)$/i.test(file.name);
    if (!validTypes.includes(file.type) && !isExtValid) {
      showToast('Please upload a PNG, JPG, or JPEG image.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      const img = new window.Image();
      img.onload = () => {
        const maxDim = 170;
        const scale = Math.min(maxDim / img.width, maxDim / img.height, 1);
        const w = Math.max(48, Math.round(img.width * scale));
        const h = Math.max(48, Math.round(img.height * scale));
        const id = `img-${Date.now()}`;
        const zoneCenter = activePrintZone
          ? {
              x: Math.round(activePrintZone.x + activePrintZone.width / 2),
              y: Math.round(activePrintZone.y + activePrintZone.height / 2),
            }
          : { x: STAGE_WIDTH / 2, y: STAGE_HEIGHT / 2 };

        const newEl = {
          id,
          type: 'image',
          label: file.name.slice(0, 22),
          src: dataUrl,
          x: zoneCenter.x,
          y: zoneCenter.y,
          width: w,
          height: h,
          rotation: 0,
        };
        commitSides((prev) => ({
          ...prev,
          [activeSide]: [...prev[activeSide], newEl],
        }));
        setSelectedId(id);
        showToast('Artwork placed on canvas. Drag, resize, or rotate freely!');
        if (mobileSheet) setMobileSheet(null);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleAddBrandBadge = (badgeSrc) => {
    const id = `img-${Date.now()}`;
    const zoneCenter = activePrintZone
      ? {
          x: Math.round(activePrintZone.x + activePrintZone.width / 2),
          y: Math.round(activePrintZone.y + activePrintZone.height / 2),
        }
      : { x: STAGE_WIDTH / 2, y: STAGE_HEIGHT / 2 };

    const newEl = {
      id,
      type: 'image',
      label: 'Thunibazaar Crest',
      src: badgeSrc,
      x: zoneCenter.x,
      y: zoneCenter.y,
      width: 150,
      height: 78,
      rotation: 0,
    };
    commitSides((prev) => ({
      ...prev,
      [activeSide]: [...prev[activeSide], newEl],
    }));
    setSelectedId(id);
    showToast('Inserted Thunibazaar crest onto canvas.');
    if (mobileSheet) setMobileSheet(null);
  };

  const handleAddText = ({ text, fontFamily, fill }) => {
    const id = `txt-${Date.now()}`;
    const zoneCenter = activePrintZone
      ? {
          x: Math.round(activePrintZone.x + activePrintZone.width / 2),
          y: Math.round(activePrintZone.y + activePrintZone.height / 2),
        }
      : { x: STAGE_WIDTH / 2, y: STAGE_HEIGHT / 2 };

    const newEl = {
      id,
      type: 'text',
      text,
      fontFamily,
      fontSize: 30,
      fill,
      align: 'center',
      width: 210,
      x: zoneCenter.x,
      y: zoneCenter.y,
      rotation: 0,
    };
    commitSides((prev) => ({
      ...prev,
      [activeSide]: [...prev[activeSide], newEl],
    }));
    setSelectedId(id);
    showToast('Added text layer to canvas.');
    if (mobileSheet) setMobileSheet(null);
  };

  const handleUpdateElement = (updated) => {
    commitSides((prev) => ({
      ...prev,
      [activeSide]: prev[activeSide].map((el) => (el.id === updated.id ? updated : el)),
    }));
  };

  const handleDuplicateElement = (id) => {
    const source = currentElements.find((el) => el.id === id);
    if (!source) return;
    const copyId = `${source.type === 'image' ? 'img' : 'txt'}-${Date.now()}`;
    const duplicate = {
      ...source,
      id: copyId,
      x: Math.min(STAGE_WIDTH - 30, source.x + 18),
      y: Math.min(STAGE_HEIGHT - 30, source.y + 18),
    };
    commitSides((prev) => ({
      ...prev,
      [activeSide]: [...prev[activeSide], duplicate],
    }));
    setSelectedId(copyId);
    showToast('Layer duplicated.');
  };

  const handleDeleteElement = (id) => {
    commitSides((prev) => ({
      ...prev,
      [activeSide]: prev[activeSide].filter((el) => el.id !== id),
    }));
    if (selectedId === id) setSelectedId(null);
    showToast('Layer removed.', 'info');
  };

  const handleMoveLayer = (id, direction) => {
    const list = [...currentElements];
    const index = list.findIndex((el) => el.id === id);
    if (index === -1) return;
    const targetIndex = direction === 'up' ? index + 1 : index - 1;
    if (targetIndex < 0 || targetIndex >= list.length) return;
    const [item] = list.splice(index, 1);
    list.splice(targetIndex, 0, item);
    commitSides((prev) => ({
      ...prev,
      [activeSide]: list,
    }));
  };

  const handleResetDesign = () => {
    if (sides.front.length === 0 && sides.back.length === 0) {
      setZoom(1);
      showToast('Preview reset.', 'info');
      return;
    }
    commitSides(EMPTY_SIDES);
    setSelectedId(null);
    setZoom(1);
    showToast('Cleared custom design layers.', 'info');
  };

  // Capture clean canvas image without selection box or dashed guide
  const captureStageDataUrl = (options) =>
    new Promise((resolve) => {
      const prevSelected = selectedId;
      const prevGuide = showGuide;
      setSelectedId(null);
      setShowGuide(false);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const uri = stageRef.current?.toDataURL(options) || null;
          setSelectedId(prevSelected);
          setShowGuide(prevGuide);
          resolve(uri);
        });
      });
    });

  const handleDownloadPreview = async () => {
    const dataUrl = await captureStageDataUrl({ pixelRatio: 2, mimeType: 'image/png' });
    if (!dataUrl) {
      showToast('Could not export preview image.', 'error');
      return;
    }
    const link = document.createElement('a');
    link.download = `thunibazaar-${garmentKey}-${activeColour.id}-${activeSide}.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Downloaded high-resolution PNG preview!');
  };

  const handleAddCustomToCart = async () => {
    const totalCustomElements = sides.front.length + sides.back.length;
    const thumbnail = await captureStageDataUrl({
      pixelRatio: 0.7,
      mimeType: 'image/jpeg',
      quality: 0.8,
    });

    addItem({
      productId: `custom-${garmentKey}-${colourId}`,
      name: `Custom ${activeGarment.label}`,
      price: activeGarment.basePrice,
      image: thumbnail || garmentSrc,
      size: selectedSize,
      colourName: activeColour.name,
      colourHex: activeColour.hex,
      quantity: 1,
      category: activeGarment.label,
      isCustom: true,
      customSummary: `Front layers: ${sides.front.length} • Back layers: ${sides.back.length}${
        totalCustomElements === 0 ? ' (Blank Garment)' : ''
      }`,
    });
    showToast(`Added Custom ${activeGarment.label} (${selectedSize}) to cart!`);
    openDrawer();
  };

  const availableSizes = garmentKey === 'croptop' ? ['XS', 'S', 'M', 'L'] : ['S', 'M', 'L', 'XL', 'XXL'];

  return (
    <div className="bg-bgPrimary pb-24 lg:pb-10">
      {/* Studio Top Header Bar */}
      <div className="border-b-[1.5px] border-borderStrong bg-bgSurface py-3">
        <div className="tb-container flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-borderStrong bg-accentSoft px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-accent">
                Custom Studio
              </span>
              <h1 className="font-display text-lg font-bold sm:text-xl">
                {activeGarment.label} — {activeColour.name}
              </h1>
            </div>
            <p className="hidden text-xs text-textSecondary sm:block">
              {activeGarment.description} • {formatINR(activeGarment.basePrice)}
            </p>
          </div>

          {/* Primary Studio Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Undo / Redo */}
            <div className="inline-flex overflow-hidden rounded-btn border-[1.5px] border-borderStrong bg-bgPrimary">
              <button
                type="button"
                onClick={handleUndo}
                disabled={past.length === 0}
                title="Undo"
                aria-label="Undo last action"
                className="flex h-9 w-9 items-center justify-center border-r border-borderStrong hover:bg-bgSecondary disabled:opacity-35"
              >
                <Undo2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleRedo}
                disabled={future.length === 0}
                title="Redo"
                aria-label="Redo last action"
                className="flex h-9 w-9 items-center justify-center hover:bg-bgSecondary disabled:opacity-35"
              >
                <Redo2 className="h-4 w-4" />
              </button>
            </div>

            {/* Front / Back View Toggle */}
            <div className="inline-flex overflow-hidden rounded-btn border-[1.5px] border-borderStrong bg-bgPrimary">
              <button
                type="button"
                onClick={() => {
                  setActiveSide('front');
                  setSelectedId(null);
                }}
                className={`px-3 py-2 text-xs font-semibold transition ${
                  activeSide === 'front'
                    ? 'bg-textPrimary text-bgPrimary'
                    : 'text-textPrimary hover:bg-bgSecondary'
                }`}
              >
                Front
              </button>
              <button
                type="button"
                disabled={!activeGarment.supportsBack}
                onClick={() => {
                  setActiveSide('back');
                  setSelectedId(null);
                }}
                title={
                  activeGarment.supportsBack
                    ? 'Switch to back view'
                    : 'Back view unavailable for Crop Top'
                }
                className={`border-l border-borderStrong px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
                  activeSide === 'back'
                    ? 'bg-textPrimary text-bgPrimary'
                    : 'text-textPrimary hover:bg-bgSecondary'
                }`}
              >
                Back
              </button>
            </div>

            <button
              type="button"
              onClick={handleResetDesign}
              className="tb-btn-secondary px-3 py-2 text-xs"
              title="Reset Preview & Layers"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPreview}
              className="tb-btn-primary px-3.5 py-2 text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Download Preview</span>
              <span className="sm:hidden">Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main 3-Column Desktop Workspace / Maximized Mobile Canvas */}
      <div className="tb-container pt-4 lg:pt-6">
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Desktop Left Panel: Design Tools & Garment Selection */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="tb-card max-h-[calc(100vh-170px)] overflow-y-auto p-4">
              <ToolsPanel
                garmentKey={garmentKey}
                onSelectGarment={handleSelectGarment}
                colourId={colourId}
                onSelectColour={setColourId}
                cleanPrintZone={cleanPrintZone}
                onToggleCleanPrintZone={setCleanPrintZone}
                onUploadImage={handleUploadImage}
                onAddText={handleAddText}
                onAddBrandBadge={handleAddBrandBadge}
              />
            </div>
          </aside>

          {/* Center Garment Preview & Konva Canvas */}
          <section className="min-w-0 lg:col-span-6">
            {/* Canvas Micro-Toolbar */}
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 rounded-btn border border-borderSubtle bg-bgSurface px-3 py-2 text-xs">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))))}
                  aria-label="Zoom out"
                  className="rounded-md border border-borderSubtle p-1.5 hover:bg-bgSecondary"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[46px] text-center font-mono font-semibold">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
                  aria-label="Zoom in"
                  className="rounded-md border border-borderSubtle p-1.5 hover:bg-bgSecondary"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
                {zoom !== 1 && (
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    className="font-mono text-[11px] font-semibold text-accent hover:underline"
                  >
                    100%
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setShowGuide((g) => !g)}
                className="inline-flex items-center gap-1.5 rounded-md border border-borderSubtle px-2.5 py-1 font-medium hover:bg-bgSecondary"
              >
                {showGuide ? (
                  <Eye className="h-3.5 w-3.5 text-accent" />
                ) : (
                  <EyeOff className="h-3.5 w-3.5 text-textSecondary" />
                )}
                <span>{showGuide ? 'Hide Print Guide' : 'Show Print Guide'}</span>
              </button>
            </div>

            <StudioCanvas
              stageRef={stageRef}
              garmentSrc={garmentSrc}
              tintHex={activeColour.tintHex}
              patchHex={activeColour.patchHex}
              cleanPrintZone={cleanPrintZone}
              printZone={activePrintZone}
              showGuide={showGuide}
              elements={currentElements}
              selectedId={selectedId}
              onSelectElement={setSelectedId}
              onUpdateElement={handleUpdateElement}
              zoom={zoom}
            />

            {/* Size & Add Custom Design to Cart Strip */}
            <div className="tb-card mt-3 flex flex-wrap items-center justify-between gap-3 p-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold uppercase text-textSecondary">
                  Size:
                </span>
                {availableSizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold ${
                      selectedSize === s
                        ? 'border-borderStrong bg-textPrimary text-bgPrimary'
                        : 'border-borderSubtle bg-bgPrimary text-textPrimary'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleAddCustomToCart}
                className="tb-btn-accent flex-1 py-2.5 text-xs sm:flex-none"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add Custom to Cart • {formatINR(activeGarment.basePrice)}</span>
              </button>
            </div>
          </section>

          {/* Desktop Right Panel: Selected Element Properties & Layers */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="tb-card max-h-[calc(100vh-170px)] overflow-y-auto p-4">
              <PropertiesAndLayersPanel
                elements={currentElements}
                selectedElement={selectedElement}
                onSelectElement={setSelectedId}
                onUpdateElement={handleUpdateElement}
                onDuplicateElement={handleDuplicateElement}
                onDeleteElement={handleDeleteElement}
                onMoveLayer={handleMoveLayer}
                mode="all"
              />
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile Compact Bottom Tool Navigation */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-borderStrong bg-bgSurface lg:hidden">
        <div className="grid grid-cols-4 divide-x divide-borderSubtle">
          {[
            { id: 'garment', label: 'Garment', icon: Shirt },
            { id: 'tools', label: 'Add Art', icon: Palette },
            { id: 'properties', label: 'Edit', icon: Sliders },
            { id: 'layers', label: `Layers (${currentElements.length})`, icon: Layers },
          ].map(({ id, label, icon: Icon }) => {
            const isActive = mobileSheet === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setMobileSheet(isActive ? null : id)}
                className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-semibold transition ${
                  isActive ? 'bg-textPrimary text-bgPrimary' : 'text-textPrimary'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Bottom Sheet Drawer */}
      {mobileSheet && (
        <div className="fixed inset-x-0 bottom-[58px] z-30 max-h-[60vh] overflow-y-auto rounded-t-2xl border-t-2 border-borderStrong bg-bgSurface p-4 shadow-[0_-8px_30px_rgba(0,0,0,0.18)] lg:hidden">
          <div className="mb-3 flex items-center justify-between border-b border-borderSubtle pb-2">
            <span className="font-display text-sm font-bold uppercase">
              {mobileSheet === 'garment' && 'Garment & Colour'}
              {mobileSheet === 'tools' && 'Upload Image or Add Text'}
              {mobileSheet === 'properties' && 'Selected Element Properties'}
              {mobileSheet === 'layers' && 'Design Layers'}
            </span>
            <button
              type="button"
              onClick={() => setMobileSheet(null)}
              aria-label="Close studio panel"
              className="rounded-lg border border-borderStrong p-1.5"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {(mobileSheet === 'garment' || mobileSheet === 'tools') && (
            <ToolsPanel
              garmentKey={garmentKey}
              onSelectGarment={handleSelectGarment}
              colourId={colourId}
              onSelectColour={setColourId}
              cleanPrintZone={cleanPrintZone}
              onToggleCleanPrintZone={setCleanPrintZone}
              onUploadImage={handleUploadImage}
              onAddText={handleAddText}
              onAddBrandBadge={handleAddBrandBadge}
            />
          )}

          {(mobileSheet === 'properties' || mobileSheet === 'layers') && (
            <PropertiesAndLayersPanel
              elements={currentElements}
              selectedElement={selectedElement}
              onSelectElement={setSelectedId}
              onUpdateElement={handleUpdateElement}
              onDuplicateElement={handleDuplicateElement}
              onDeleteElement={handleDeleteElement}
              onMoveLayer={handleMoveLayer}
              mode={mobileSheet}
            />
          )}
        </div>
      )}
    </div>
  );
}
