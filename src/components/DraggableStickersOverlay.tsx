import React, { useState } from 'react';
import { FloatingDraggableMedia } from '../types';
import { Move, X, Maximize2, Minimize2 } from 'lucide-react';

interface DraggableStickersOverlayProps {
  stickers: FloatingDraggableMedia[];
  onUpdateSticker?: (updated: FloatingDraggableMedia) => void;
  onUpdateStickers?: (updated: FloatingDraggableMedia[]) => void;
  isAdminMode?: boolean;
}

export const DraggableStickersOverlay: React.FC<DraggableStickersOverlayProps> = ({
  stickers,
  onUpdateSticker,
  onUpdateStickers,
  isAdminMode = false
}) => {
  const [activeDragId, setActiveDragId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const notifyUpdate = (updated: FloatingDraggableMedia) => {
    if (onUpdateSticker) onUpdateSticker(updated);
    if (onUpdateStickers) {
      onUpdateStickers(stickers.map((s) => (s.id === updated.id ? updated : s)));
    }
  };

  const handleMouseDown = (e: React.MouseEvent, sticker: FloatingDraggableMedia) => {
    setActiveDragId(sticker.id);
    setDragOffset({
      x: e.clientX - sticker.x,
      y: e.clientY - sticker.y
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!activeDragId) return;
    const sticker = stickers.find((s) => s.id === activeDragId);
    if (!sticker) return;

    const newX = Math.max(10, Math.min(window.innerWidth - sticker.width - 10, e.clientX - dragOffset.x));
    const newY = Math.max(10, Math.min(window.innerHeight - sticker.height - 10, e.clientY - dragOffset.y));

    notifyUpdate({
      ...sticker,
      x: newX,
      y: newY
    });
  };

  const handleMouseUp = () => {
    setActiveDragId(null);
  };

  const visibleStickers = stickers.filter((s) => s.isVisible);

  if (visibleStickers.length === 0) return null;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-30 ${activeDragId ? 'select-none' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      {visibleStickers.map((sticker) => (
        <div
          key={sticker.id}
          style={{
            position: 'absolute',
            left: `${sticker.x}px`,
            top: `${sticker.y}px`,
            width: `${sticker.width}px`,
            height: `${sticker.height}px`
          }}
          className="pointer-events-auto group cursor-move select-none animate-in fade-in zoom-in-95"
          onMouseDown={(e) => handleMouseDown(e, sticker)}
        >
          {/* Sticker Card Container */}
          <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-white shadow-xl ring-2 ring-[#4D76B4]/30 bg-white group-hover:ring-[#FFE571] group-hover:scale-102 transition-all">
            <img
              src={sticker.url}
              alt={sticker.title}
              className="w-full h-full object-cover pointer-events-none"
              draggable={false}
            />

            {/* Admin control bar overlay on hover */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2 text-white">
              <div className="flex items-center justify-between text-[10px] font-bold">
                <span className="truncate">{sticker.title}</span>
                <Move className="w-3.5 h-3.5 text-[#FFE571]" />
              </div>

              {isAdminMode && (
                <div className="flex items-center justify-center gap-1.5 py-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      notifyUpdate({
                        ...sticker,
                        width: Math.max(80, sticker.width - 20),
                        height: Math.max(80, sticker.height - 20)
                      });
                    }}
                    className="p-1 rounded-md bg-white/20 hover:bg-white/40 text-white"
                    title="Reducir tamaño"
                  >
                    <Minimize2 className="w-3 h-3" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      notifyUpdate({
                        ...sticker,
                        width: Math.min(400, sticker.width + 20),
                        height: Math.min(400, sticker.height + 20)
                      });
                    }}
                    className="p-1 rounded-md bg-white/20 hover:bg-white/40 text-white"
                    title="Aumentar tamaño"
                  >
                    <Maximize2 className="w-3 h-3" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      notifyUpdate({
                        ...sticker,
                        isVisible: false
                      });
                    }}
                    className="p-1 rounded-md bg-rose-600/80 hover:bg-rose-700 text-white"
                    title="Ocultar imagen"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
