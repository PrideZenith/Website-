import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import { buildLocationWhatsAppUrl, PortfolioItem } from '../data/pzeData';

interface PortfolioLightboxProps {
  items: PortfolioItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export const PortfolioLightbox: React.FC<PortfolioLightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onNavigate,
}) => {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !activeItem || activeIndex === null) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#050C18]/95 backdrop-blur-sm flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 px-4 sm:px-8 py-4 border-b border-white/10">
        <div className="min-w-0">
          <p className="text-xs font-medium text-blue-200 truncate">
            {activeItem.category} · {activeItem.location}
          </p>
          <h3 className="font-display text-lg sm:text-xl font-semibold text-white truncate">
            {activeItem.title}
          </h3>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden sm:inline text-xs text-slate-400 tabular-nums">
            {activeIndex + 1} / {items.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Main Media Frame */}
      <div className="relative flex-1 flex items-center justify-center p-4 sm:p-8 min-h-0">
        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous photograph"
            className="absolute left-3 sm:left-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/60 hover:bg-black/80 border border-white/15 text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        )}

        <img
          src={activeItem.imageUrl}
          alt={activeItem.title}
          referrerPolicy="no-referrer"
          className="max-h-full max-w-full object-contain rounded-lg shadow-2xl"
        />

        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Next photograph"
            className="absolute right-3 sm:right-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/60 hover:bg-black/80 border border-white/15 text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        )}
      </div>

      {/* Bottom Metadata & Action Bar */}
      <div className="px-4 sm:px-8 py-4 border-t border-white/10 bg-[#081326] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-slate-300 max-w-3xl">
          {activeItem.description}
          {!activeItem.isActualSitePhoto && (
            <span className="text-slate-400">
              {' '}
              — Format showcase preview; upload actual PZE site photos via the portfolio uploader.
            </span>
          )}
        </p>

        <a
          href={buildLocationWhatsAppUrl(activeItem.title, activeItem.category)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <MessageCircle className="h-4 w-4" />
          Inquire About This Format
        </a>
      </div>
    </div>
  );
};
