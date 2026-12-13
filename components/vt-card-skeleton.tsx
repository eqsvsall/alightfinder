'use client';

import React from 'react';

interface VtCardSkeletonGridProps {
  count?: number;
  label?: string;
}

export function VtCardSkeletonGrid({
  count = 4,
  label = 'Memuat repositori preset VT & menyaring tautan...',
}: VtCardSkeletonGridProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="space-y-4"
    >
      <span className="sr-only">{label}</span>

      {Array.from({length: count}).map((_, index) => (
        <div
          key={`vt-skeleton-${index}`}
          className="bg-[#fffaf0] border-[3px] border-[#141210] shadow-[5px_5px_0px_#141210] p-4 sm:p-5 space-y-4 animate-pulse"
        >
          {/* Neobrutalist Card Header Shimmer */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex items-start gap-3.5 flex-1 min-w-0">
              <div className="w-14 h-14 bg-[#eadfcb]/40 border-[3px] border-[#141210] shrink-0" />
              <div className="space-y-2 flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <div className="h-4 w-40 sm:w-56 bg-[#141210]/15" />
                  <div className="h-4 w-16 bg-[#eadfcb]/40 border border-[#141210]" />
                </div>
                <div className="h-5 w-11/12 sm:w-4/5 bg-[#141210]/20" />
                <div className="h-3.5 w-2/3 sm:w-1/2 bg-[#141210]/10" />
              </div>
            </div>

            {/* Right Action Buttons Shimmer */}
            <div className="grid grid-cols-2 sm:flex items-center gap-2 shrink-0">
              <div className="col-span-2 sm:col-span-1 h-9 w-full sm:w-40 bg-[#eadfcb]/60 border-[3px] border-[#141210]" />
              <div className="h-9 w-full sm:w-24 bg-[#f3ebdd] border-[3px] border-[#141210]" />
              <div className="h-9 w-full sm:w-20 bg-[#f3ebdd] border-[3px] border-[#141210]" />
            </div>
          </div>

          {/* Filtered Preset Links Box Shimmer */}
          <div className="bg-[#f3ebdd] border-[3px] border-[#141210] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between border-b-[3px] border-dashed border-[#141210]/30 pb-2">
              <div className="h-3.5 w-48 bg-[#141210]/15" />
              <div className="h-3.5 w-28 bg-[#141210]/15" />
            </div>

            <div className="space-y-2">
              {[0, 1, 2].map((rowIdx) => (
                <div
                  key={`skeleton-link-${index}-${rowIdx}`}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-2 px-3 bg-[#fffaf0] border-[3px] border-[#141210]"
                >
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <div className="h-3.5 w-3.5 bg-[#c2500a] border border-[#141210] shrink-0" />
                    <div className="h-3.5 w-28 bg-[#141210]/20 shrink-0" />
                    <div className="h-3.5 w-full max-w-md bg-[#141210]/10" />
                  </div>
                  <div className="flex items-center justify-end gap-1.5 shrink-0">
                    <div className="h-7 w-16 bg-[#f3ebdd] border border-[#141210]" />
                    <div className="h-7 w-16 bg-[#eadfcb]/50 border border-[#141210]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
