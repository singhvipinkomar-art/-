import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'primary' | 'compact';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'primary' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={
          variant === 'compact'
            ? 'min-h-[40px] px-3.5 py-2 bg-[#0F2347] hover:bg-[#1B3668] text-white text-xs font-semibold rounded-xl transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer'
            : 'min-h-[44px] px-5 py-2.5 bg-[#0F2347] hover:bg-[#1B3668] text-white text-sm font-semibold rounded-xl transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer'
        }
      >
        <Download className="w-4 h-4 text-[#F59E0B]" />
        <span>ऐप इंस्टॉल करें</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={
            variant === 'compact'
              ? 'min-h-[40px] px-3 py-1.5 bg-white border border-[#E6E0D6] text-[#0F2347] text-xs font-semibold rounded-xl inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer'
              : 'min-h-[44px] px-4 py-2.5 bg-white border border-[#E6E0D6] text-[#0F2347] text-sm font-semibold rounded-xl inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer'
          }
        >
          <Smartphone className="w-4 h-4 text-[#D96B08]" />
          <span>iPhone में जोड़ें</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            role="dialog"
            aria-modal="true"
          >
            <div className="w-full max-w-sm rounded-2xl bg-white border border-[#E6E0D6] p-6 shadow-xl space-y-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold text-[#0F2347]">
                  iPhone / iPad में इंस्टॉल करें
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="बंद करें"
                  className="min-h-[36px] min-w-[36px] flex items-center justify-center text-[#526075] hover:text-[#0F2347] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-[#526075] leading-relaxed">
                1. Safari ब्राउज़र में नीचे <strong>Share</strong> बटन दबाएँ।<br />
                2. नीचे स्क्रॉल करें और <strong>Add to Home Screen</strong> चुनें।
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full min-h-[44px] rounded-xl bg-[#0F2347] text-white text-sm font-semibold cursor-pointer"
              >
                ठीक है
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
