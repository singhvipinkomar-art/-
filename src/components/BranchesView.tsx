import React, { useState } from 'react';
import {
  Globe,
  Flag,
  Map,
  Building,
  Landmark,
  Home,
  ChevronDown,
  ChevronUp,
  UserPlus,
  GitBranch,
  LayoutGrid,
  ShieldAlert,
} from 'lucide-react';
import { SIX_TIER_BRANCHES } from '../data/foundationData';
import { BranchTier } from '../types/foundation';

interface BranchesViewProps {
  onApplyForTier: (tierTitle: string) => void;
}

const getTierIcon = (level: number) => {
  switch (level) {
    case 1:
      return Globe;
    case 2:
      return Flag;
    case 3:
      return Map;
    case 4:
      return Building;
    case 5:
      return Landmark;
    default:
      return Home;
  }
};

export const BranchesView: React.FC<BranchesViewProps> = ({ onApplyForTier }) => {
  const [viewMode, setViewMode] = useState<'tree' | 'cards'>('tree');
  const [selectedLevel, setSelectedLevel] = useState<number>(1);

  const activeTier: BranchTier =
    SIX_TIER_BRANCHES.find((t) => t.level === selectedLevel) ?? SIX_TIER_BRANCHES[0];

  return (
    <div className="space-y-8">
      {/* Header + View Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E6E0D6] pb-5">
        <div>
          <p className="text-xs font-medium text-[#D96B08]">
            अंतरराष्ट्रीय से ग्राम/नगर इकाई तक संगठनात्मक पदानुक्रम
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#0F2347] mt-1">
            6-स्तरीय ब्रांच (शाखा) स्ट्रक्चर
          </h1>
        </div>

        {/* Interactive Segmented Control */}
        <div
          className="inline-flex items-center p-1 bg-[#EDE8DF] rounded-xl self-start sm:self-auto"
          role="tablist"
          aria-label="शाखा दृश्य चुनें"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'tree'}
            onClick={() => setViewMode('tree')}
            className={`min-h-[40px] px-4 py-1.5 text-sm font-medium rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              viewMode === 'tree'
                ? 'bg-white text-[#0F2347] shadow-sm'
                : 'text-[#526075] hover:text-[#0F2347]'
            }`}
          >
            <GitBranch className="w-4 h-4" />
            <span>ट्री व्यू</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'cards'}
            onClick={() => setViewMode('cards')}
            className={`min-h-[40px] px-4 py-1.5 text-sm font-medium rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              viewMode === 'cards'
                ? 'bg-white text-[#0F2347] shadow-sm'
                : 'text-[#526075] hover:text-[#0F2347]'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            <span>कार्ड व्यू</span>
          </button>
        </div>
      </div>

      {viewMode === 'tree' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Hierarchy Tree */}
          <div className="lg:col-span-7 bg-white border border-[#E6E0D6] rounded-2xl p-5 sm:p-7">
            <div className="mb-5 pb-3 border-b border-[#E6E0D6] flex items-center justify-between">
              <span className="text-sm font-semibold text-[#0F2347]">
                शीर्ष से आधार स्तर पदानुक्रम (किसी स्तर को चुनें)
              </span>
              <span className="text-xs text-[#526075] font-mono-num">स्तर 01 – 06</span>
            </div>

            <div className="space-y-0">
              {SIX_TIER_BRANCHES.map((tier, idx) => {
                const Icon = getTierIcon(tier.level);
                const isSelected = tier.level === selectedLevel;
                const indentRem = idx * 14;

                return (
                  <div key={tier.id} className="relative">
                    {/* Vertical connector line between tiers */}
                    {idx > 0 && (
                      <div
                        className="h-4 border-l border-dashed border-[#D96B08]/60"
                        style={{ marginLeft: `${Math.min(indentRem, 56) + 20}px` }}
                        aria-hidden="true"
                      />
                    )}

                    <div style={{ paddingLeft: `${Math.min(idx * 12, 48)}px` }}>
                      <button
                        type="button"
                        onClick={() => setSelectedLevel(tier.level)}
                        className={`w-full text-left rounded-xl p-3.5 sm:p-4 border transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                          isSelected
                            ? 'bg-[#0F2347] text-white border-[#0F2347]'
                            : 'bg-[#FAF8F5] hover:bg-white text-[#0F2347] border-[#E6E0D6]'
                        }`}
                      >
                      <div className="flex items-start gap-3 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                            isSelected
                              ? 'bg-[#D96B08] text-white'
                              : 'bg-white border border-[#E6E0D6] text-[#0F2347]'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 text-xs opacity-80">
                            <span className="font-mono-num">स्तर 0{tier.level}</span>
                            <span aria-hidden="true">·</span>
                            <span>{tier.englishTitle}</span>
                          </div>
                          <h3 className="text-base font-semibold mt-0.5 leading-snug">
                            {tier.hindiTitle}
                          </h3>
                          <p
                            className={`text-xs mt-1 leading-relaxed ${
                              isSelected ? 'text-slate-200' : 'text-[#526075]'
                            }`}
                          >
                            {tier.scopeSummary}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 pt-1">
                        {isSelected ? (
                          <ChevronUp className="w-4 h-4 text-[#F59E0B]" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#526075]" />
                        )}
                        </div>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected Tier Inspection Panel */}
          <div className="lg:col-span-5 bg-white border border-[#E6E0D6] rounded-2xl p-6 sm:p-7 space-y-6 lg:sticky lg:top-24">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-[#D96B08] font-semibold">
                <span className="font-mono-num">स्तर 0{activeTier.level}</span>
                <span aria-hidden="true">·</span>
                <span>{activeTier.englishTitle}</span>
              </div>
              <h2 className="text-2xl font-semibold text-[#0F2347]">{activeTier.hindiTitle}</h2>
              <p className="text-sm text-[#526075] leading-relaxed">{activeTier.scopeSummary}</p>
            </div>

            <div className="pt-4 border-t border-[#E6E0D6] space-y-2">
              <p className="text-xs font-semibold text-[#526075]">प्रशासनिक रिपोर्टिंग</p>
              <p className="text-sm font-medium text-[#0F2347]">{activeTier.reportingTo}</p>
            </div>

            <div className="pt-4 border-t border-[#E6E0D6] space-y-3">
              <p className="text-xs font-semibold text-[#526075]">प्रमुख कार्य एवं उत्तरदायित्व</p>
              <ul className="space-y-2.5 text-sm text-[#172030]">
                {activeTier.keyResponsibilities.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="font-mono-num text-xs font-semibold text-[#D96B08] mt-1">
                      0{i + 1}.
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl p-4 flex items-start gap-3">
              <ShieldAlert className="w-4 h-4 text-[#D96B08] shrink-0 mt-0.5" />
              <p className="text-xs text-[#526075] leading-relaxed">{activeTier.governanceNote}</p>
            </div>

            <button
              type="button"
              onClick={() => onApplyForTier(activeTier.hindiTitle)}
              className="w-full min-h-[44px] px-5 py-2.5 bg-[#D96B08] hover:bg-[#B85604] text-white text-sm font-semibold rounded-xl transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>इस स्तर से जुड़ने हेतु पंजीकरण करें</span>
            </button>
          </div>
        </div>
      ) : (
        /* Detailed Card View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SIX_TIER_BRANCHES.map((tier) => {
            const Icon = getTierIcon(tier.level);
            return (
              <article
                key={tier.id}
                className="bg-white border border-[#E6E0D6] rounded-2xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#E6E0D6] flex items-center justify-center text-[#D96B08]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono-num text-[#526075]">
                      स्तर 0{tier.level} · {tier.englishTitle}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-[#0F2347]">{tier.hindiTitle}</h3>
                    <p className="text-sm text-[#526075] mt-1">{tier.scopeSummary}</p>
                  </div>

                  <div className="pt-3 border-t border-[#E6E0D6] space-y-2">
                    {tier.keyResponsibilities.map((resp, rIdx) => (
                      <p key={rIdx} className="text-xs text-[#172030] leading-relaxed">
                        <span className="text-[#D96B08] font-semibold mr-1.5">•</span>
                        {resp}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E6E0D6] space-y-3">
                  <p className="text-xs text-[#526075]">{tier.governanceNote}</p>
                  <button
                    type="button"
                    onClick={() => onApplyForTier(tier.hindiTitle)}
                    className="w-full min-h-[44px] px-4 py-2 bg-[#0F2347] hover:bg-[#1B3668] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    सदस्यता आवेदन चुनें
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
