import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDown,
  ArrowUp,
  Copy,
  Layers,
  Sliders,
  Trash2,
} from 'lucide-react';
import { STUDIO_FONTS, STUDIO_TEXT_COLOURS } from '../../data/studioGarments';

export default function PropertiesAndLayersPanel({
  elements,
  selectedElement,
  onSelectElement,
  onUpdateElement,
  onDuplicateElement,
  onDeleteElement,
  onMoveLayer,
  mode = 'all', // 'all' | 'properties' | 'layers'
}) {
  const orderedLayers = [...elements].reverse(); // Topmost layer first

  const renderProperties = () => {
    if (!selectedElement) {
      return (
        <div className="rounded-xl border border-dashed border-borderSubtle bg-bgPrimary p-4 text-center text-xs text-textSecondary">
          Click or tap any image or text layer on the garment canvas to edit size, rotation,
          colour, or position.
        </div>
      );
    }

    return (
      <div className="space-y-3.5">
        {/* Quick actions */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onDuplicateElement(selectedElement.id)}
            className="tb-btn-secondary py-2 text-xs"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>Duplicate</span>
          </button>
          <button
            type="button"
            onClick={() => onDeleteElement(selectedElement.id)}
            className="inline-flex items-center justify-center gap-1.5 rounded-btn border-[1.5px] border-borderStrong bg-accentSoft px-3 py-2 text-xs font-semibold text-accent transition hover:bg-accent hover:text-white"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Delete</span>
          </button>
        </div>

        {/* Text-specific controls */}
        {selectedElement.type === 'text' && (
          <div className="space-y-3 border-t border-borderSubtle pt-3">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-textSecondary">
                Text Content
              </label>
              <input
                type="text"
                value={selectedElement.text}
                onChange={(e) =>
                  onUpdateElement({ ...selectedElement, text: e.target.value })
                }
                className="tb-input py-1.5 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-textSecondary">
                  Font Size ({selectedElement.fontSize}px)
                </label>
                <input
                  type="range"
                  min={12}
                  max={96}
                  value={selectedElement.fontSize || 28}
                  onChange={(e) =>
                    onUpdateElement({ ...selectedElement, fontSize: Number(e.target.value) })
                  }
                  className="w-full accent-accent"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-textSecondary">
                  Align
                </label>
                <div className="grid grid-cols-3 gap-1">
                  {[
                    { id: 'left', icon: AlignLeft },
                    { id: 'center', icon: AlignCenter },
                    { id: 'right', icon: AlignRight },
                  ].map(({ id, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onUpdateElement({ ...selectedElement, align: id })}
                      aria-label={`Align ${id}`}
                      className={`flex h-8 items-center justify-center rounded-lg border ${
                        (selectedElement.align || 'center') === id
                          ? 'border-borderStrong bg-textPrimary text-bgPrimary'
                          : 'border-borderSubtle bg-bgSurface'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-semibold text-textSecondary">
                Font Family
              </label>
              <select
                value={selectedElement.fontFamily || 'Space Grotesk'}
                onChange={(e) =>
                  onUpdateElement({ ...selectedElement, fontFamily: e.target.value })
                }
                className="tb-input py-1.5 text-xs"
              >
                {STUDIO_FONTS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-semibold text-textSecondary">
                Text Colour
              </label>
              <div className="flex flex-wrap gap-1.5">
                {STUDIO_TEXT_COLOURS.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => onUpdateElement({ ...selectedElement, fill: hex })}
                    aria-label={`Set colour ${hex}`}
                    className={`h-6 w-6 rounded-full border ${
                      selectedElement.fill === hex
                        ? 'scale-110 border-2 border-accent'
                        : 'border-borderStrong'
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Image-specific dimensions */}
        {selectedElement.type === 'image' && (
          <div className="grid grid-cols-2 gap-2 border-t border-borderSubtle pt-3">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-textSecondary">
                Width (px)
              </label>
              <input
                type="number"
                min={24}
                max={460}
                value={Math.round(selectedElement.width)}
                onChange={(e) =>
                  onUpdateElement({
                    ...selectedElement,
                    width: Math.max(24, Number(e.target.value) || 24),
                  })
                }
                className="tb-input py-1.5 font-mono text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-textSecondary">
                Height (px)
              </label>
              <input
                type="number"
                min={24}
                max={540}
                value={Math.round(selectedElement.height)}
                onChange={(e) =>
                  onUpdateElement({
                    ...selectedElement,
                    height: Math.max(24, Number(e.target.value) || 24),
                  })
                }
                className="tb-input py-1.5 font-mono text-xs"
              />
            </div>
          </div>
        )}

        {/* Common Position & Rotation */}
        <div className="space-y-2.5 border-t border-borderSubtle pt-3">
          <div>
            <div className="mb-1 flex justify-between text-[11px] font-semibold text-textSecondary">
              <span>Rotation</span>
              <span className="font-mono text-textPrimary">
                {Math.round(selectedElement.rotation || 0)}°
              </span>
            </div>
            <input
              type="range"
              min={-180}
              max={180}
              value={Math.round(selectedElement.rotation || 0)}
              onChange={(e) =>
                onUpdateElement({ ...selectedElement, rotation: Number(e.target.value) })
              }
              className="w-full accent-accent"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-textSecondary">
                Pos X
              </label>
              <input
                type="number"
                value={Math.round(selectedElement.x)}
                onChange={(e) =>
                  onUpdateElement({ ...selectedElement, x: Number(e.target.value) || 0 })
                }
                className="tb-input py-1.5 font-mono text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-textSecondary">
                Pos Y
              </label>
              <input
                type="number"
                value={Math.round(selectedElement.y)}
                onChange={(e) =>
                  onUpdateElement({ ...selectedElement, y: Number(e.target.value) || 0 })
                }
                className="tb-input py-1.5 font-mono text-xs"
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderLayers = () => (
    <div>
      {orderedLayers.length === 0 ? (
        <p className="rounded-xl border border-dashed border-borderSubtle bg-bgPrimary p-4 text-center text-xs text-textSecondary">
          No design elements on this view yet. Upload an artwork or add text.
        </p>
      ) : (
        <ul className="space-y-2">
          {orderedLayers.map((el, revIdx) => {
            const isSelected = selectedElement?.id === el.id;
            const actualIndex = elements.length - 1 - revIdx;
            return (
              <li
                key={el.id}
                className={`flex items-center justify-between gap-2 rounded-btn border-[1.5px] px-3 py-2 text-xs transition ${
                  isSelected
                    ? 'border-borderStrong bg-accentSoft'
                    : 'border-borderSubtle bg-bgSurface hover:border-borderStrong'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectElement(el.id)}
                  className="min-w-0 flex-1 text-left font-medium"
                >
                  <span className="mr-1.5 font-mono text-[10px] uppercase text-accent">
                    {el.type === 'image' ? 'IMG' : 'TXT'}
                  </span>
                  <span className="truncate">
                    {el.type === 'image' ? el.label || 'Uploaded Artwork' : el.text}
                  </span>
                </button>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onMoveLayer(el.id, 'up')}
                    disabled={actualIndex === elements.length - 1}
                    title="Bring forward"
                    aria-label="Bring layer forward"
                    className="rounded p-1 hover:bg-bgSecondary disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onMoveLayer(el.id, 'down')}
                    disabled={actualIndex === 0}
                    title="Send backward"
                    aria-label="Send layer backward"
                    className="rounded p-1 hover:bg-bgSecondary disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteElement(el.id)}
                    title="Delete layer"
                    aria-label="Delete layer"
                    className="rounded p-1 text-textSecondary hover:bg-bgSecondary hover:text-accent"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );

  return (
    <div className="space-y-5">
      {(mode === 'all' || mode === 'properties') && (
        <div>
          <h2 className="mb-2.5 flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-textSecondary">
            <Sliders className="h-3.5 w-3.5 text-accent" />
            <span>Element Properties</span>
          </h2>
          {renderProperties()}
        </div>
      )}

      {(mode === 'all' || mode === 'layers') && (
        <div className={mode === 'all' ? 'border-t border-borderSubtle pt-4' : ''}>
          <h2 className="mb-2.5 flex items-center justify-between font-mono text-xs font-bold uppercase tracking-wider text-textSecondary">
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-accent" />
              <span>Layers ({elements.length})</span>
            </span>
          </h2>
          {renderLayers()}
        </div>
      )}
    </div>
  );
}
