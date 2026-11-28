import { useEffect, useRef, useState } from 'react';
import { Image as KonvaImage, Layer, Rect, Stage, Text as KonvaText, Transformer } from 'react-konva';
import { useGarmentImage } from '../../hooks/useGarmentImage';

export const STAGE_WIDTH = 520;
export const STAGE_HEIGHT = 620;

function UploadedImageNode({ element, isSelected, onSelect, onChange }) {
  const shapeRef = useRef(null);
  const [img, setImg] = useState(null);

  useEffect(() => {
    if (!element.src) return;
    let active = true;
    const image = new window.Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => {
      if (active) setImg(image);
    };
    image.src = element.src;
    return () => {
      active = false;
    };
  }, [element.src]);

  if (!img) return null;

  return (
    <KonvaImage
      id={element.id}
      ref={shapeRef}
      image={img}
      x={element.x}
      y={element.y}
      width={element.width}
      height={element.height}
      rotation={element.rotation || 0}
      offsetX={element.width / 2}
      offsetY={element.height / 2}
      draggable
      dragBoundFunc={(pos) => ({
        x: Math.max(24, Math.min(STAGE_WIDTH - 24, pos.x)),
        y: Math.max(24, Math.min(STAGE_HEIGHT - 24, pos.y)),
      })}
      onClick={onSelect}
      onTap={onSelect}
      onDragEnd={(e) => {
        onChange({
          ...element,
          x: Math.round(e.target.x()),
          y: Math.round(e.target.y()),
        });
      }}
      onTransformEnd={() => {
        const node = shapeRef.current;
        if (!node) return;
        const scaleX = node.scaleX();
        const scaleY = node.scaleY();
        node.scaleX(1);
        node.scaleY(1);
        const nextW = Math.max(24, Math.round(node.width() * scaleX));
        const nextH = Math.max(24, Math.round(node.height() * scaleY));
        onChange({
          ...element,
          x: Math.round(node.x()),
          y: Math.round(node.y()),
          width: nextW,
          height: nextH,
          rotation: Math.round(node.rotation()),
        });
      }}
      stroke={isSelected ? '#D94826' : undefined}
      strokeWidth={isSelected ? 1 : 0}
    />
  );
}

function CustomTextNode({ element, onSelect, onChange }) {
  const shapeRef = useRef(null);

  return (
    <KonvaText
      id={element.id}
      ref={shapeRef}
      text={element.text}
      x={element.x}
      y={element.y}
      width={element.width || 220}
      fontSize={element.fontSize || 28}
      fontFamily={element.fontFamily || 'Space Grotesk'}
      fill={element.fill || '#111111'}
      align={element.align || 'center'}
      fontStyle={element.fontStyle || 'bold'}
      rotation={element.rotation || 0}
      offsetX={(element.width || 220) / 2}
      offsetY={(element.fontSize || 28) / 2}
      draggable
      dragBoundFunc={(pos) => ({
        x: Math.max(24, Math.min(STAGE_WIDTH - 24, pos.x)),
        y: Math.max(24, Math.min(STAGE_HEIGHT - 24, pos.y)),
      })}
      onClick={onSelect}
      onTap={onSelect}
      onDragEnd={(e) => {
        onChange({
          ...element,
          x: Math.round(e.target.x()),
          y: Math.round(e.target.y()),
        });
      }}
      onTransformEnd={() => {
        const node = shapeRef.current;
        if (!node) return;
        const scaleX = node.scaleX();
        const scaleY = node.scaleY();
        node.scaleX(1);
        node.scaleY(1);
        const nextWidth = Math.max(60, Math.round(node.width() * scaleX));
        const nextFontSize = Math.max(12, Math.min(120, Math.round((element.fontSize || 28) * scaleY)));
        onChange({
          ...element,
          x: Math.round(node.x()),
          y: Math.round(node.y()),
          width: nextWidth,
          fontSize: nextFontSize,
          rotation: Math.round(node.rotation()),
        });
      }}
    />
  );
}

export default function StudioCanvas({
  stageRef,
  garmentSrc,
  tintHex,
  patchHex,
  cleanPrintZone,
  printZone,
  showGuide,
  elements,
  selectedId,
  onSelectElement,
  onUpdateElement,
  zoom,
}) {
  const containerRef = useRef(null);
  const transformerRef = useRef(null);
  const layerRef = useRef(null);
  const [fitScale, setFitScale] = useState(1);

  const { imageObj, isLoading } = useGarmentImage(garmentSrc, tintHex);

  // Measure container width so canvas scales cleanly on 360px mobile to 1440px desktop
  useEffect(() => {
    const updateScale = () => {
      if (!containerRef.current) return;
      const maxViewportW = Math.max(260, window.innerWidth - 40);
      const containerW = containerRef.current.clientWidth - 16;
      const availableW = Math.min(maxViewportW, containerW);
      const nextFit = Math.min(1, Math.max(0.4, availableW / STAGE_WIDTH));
      setFitScale(nextFit);
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  // Attach Transformer to currently selected node
  useEffect(() => {
    const tr = transformerRef.current;
    const layer = layerRef.current;
    if (!tr || !layer) return;

    if (!selectedId) {
      tr.nodes([]);
      tr.getLayer()?.batchDraw();
      return;
    }

    const selectedNode = layer.findOne(`#${selectedId}`);
    if (selectedNode) {
      tr.nodes([selectedNode]);
      tr.getLayer()?.batchDraw();
    } else {
      tr.nodes([]);
    }
  }, [selectedId, elements]);

  const effectiveScale = fitScale * zoom;
  const displayWidth = Math.round(STAGE_WIDTH * effectiveScale);
  const displayHeight = Math.round(STAGE_HEIGHT * effectiveScale);

  // Compute proportional cover/contain fit for the background garment image
  let garmentRender = { x: 0, y: 0, width: STAGE_WIDTH, height: STAGE_HEIGHT };
  if (imageObj) {
    const imgW = imageObj.width || STAGE_WIDTH;
    const imgH = imageObj.height || STAGE_HEIGHT;
    const scale = Math.min(STAGE_WIDTH / imgW, STAGE_HEIGHT / imgH);
    const w = imgW * scale;
    const h = imgH * scale;
    garmentRender = {
      x: (STAGE_WIDTH - w) / 2,
      y: (STAGE_HEIGHT - h) / 2,
      width: w,
      height: h,
    };
  }

  const handleStageDeselect = (e) => {
    const clickedOnEmpty = e.target === e.target.getStage() || e.target.name() === 'garment-bg';
    if (clickedOnEmpty) {
      onSelectElement(null);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative flex w-full items-center justify-center overflow-auto rounded-card border-[1.5px] border-borderStrong bg-[#F0EEE8] p-2 sm:p-4"
      style={{ minHeight: '420px' }}
    >
      {isLoading && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-bgPrimary/70">
          <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-borderSubtle border-t-accent" />
        </div>
      )}

      <div
        className="overflow-hidden rounded-xl border border-borderSubtle bg-white shadow-sm"
        style={{
          width: `${displayWidth}px`,
          height: `${displayHeight}px`,
          touchAction: selectedId ? 'none' : 'pan-y',
        }}
      >
        <Stage
          ref={stageRef}
          width={displayWidth}
          height={displayHeight}
          scaleX={effectiveScale}
          scaleY={effectiveScale}
          onMouseDown={handleStageDeselect}
          onTouchStart={handleStageDeselect}
        >
          {/* Non-editable garment base layer */}
          <Layer>
            <Rect
              x={0}
              y={0}
              width={STAGE_WIDTH}
              height={STAGE_HEIGHT}
              fill="#F7F6F2"
              name="garment-bg"
            />
            {imageObj && (
              <KonvaImage
                name="garment-bg"
                image={imageObj}
                x={garmentRender.x}
                y={garmentRender.y}
                width={garmentRender.width}
                height={garmentRender.height}
                listening
              />
            )}

            {/* Optional clean print-area patch so custom art stands out cleanly */}
            {cleanPrintZone && printZone && (
              <Rect
                name="garment-bg"
                x={printZone.x + 8}
                y={printZone.y + 8}
                width={printZone.width - 16}
                height={printZone.height - 16}
                fill={patchHex || '#EAE9E4'}
                opacity={0.92}
                cornerRadius={18}
                shadowColor={patchHex || '#EAE9E4'}
                shadowBlur={24}
                shadowOpacity={0.9}
              />
            )}

            {/* Dashed Print Guide (hidden during export via showGuide=false) */}
            {showGuide && printZone && (
              <Rect
                x={printZone.x}
                y={printZone.y}
                width={printZone.width}
                height={printZone.height}
                stroke="#D94826"
                strokeWidth={1.5}
                dash={[6, 4]}
                cornerRadius={8}
                listening={false}
              />
            )}
          </Layer>

          {/* Interactive custom design elements layer */}
          <Layer ref={layerRef}>
            {elements.map((el) =>
              el.type === 'image' ? (
                <UploadedImageNode
                  key={el.id}
                  element={el}
                  isSelected={el.id === selectedId}
                  onSelect={() => onSelectElement(el.id)}
                  onChange={onUpdateElement}
                />
              ) : (
                <CustomTextNode
                  key={el.id}
                  element={el}
                  onSelect={() => onSelectElement(el.id)}
                  onChange={onUpdateElement}
                />
              )
            )}

            <Transformer
              ref={transformerRef}
              rotateEnabled
              borderStroke="#D94826"
              borderStrokeWidth={1.5}
              anchorStroke="#111111"
              anchorFill="#FFFFFF"
              anchorSize={10}
              anchorCornerRadius={3}
              keepRatio={false}
              boundBoxFunc={(oldBox, newBox) => {
                if (newBox.width < 20 || newBox.height < 20) return oldBox;
                return newBox;
              }}
            />
          </Layer>
        </Stage>
      </div>
    </div>
  );
}
