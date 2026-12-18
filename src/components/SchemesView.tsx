import React, { useState, useMemo } from 'react';
import {
  Search,
  Download,
  Copy,
  Check,
  FileSpreadsheet,
  SlidersHorizontal,
  Edit3,
  X,
} from 'lucide-react';
import { FOUNDATION_INFO } from '../data/foundationData';
import {
  ALL_210_SCHEMES,
  FlattenedScheme,
  WELFARE_CATEGORIES,
} from '../data/welfareSchemesData';
import { WelfareSchemeMeta } from '../types/foundation';
import {
  exportSchemesGoogleSheetCsv,
  loadSchemeMeta,
  saveSchemeMeta,
} from '../utils/storageAndCsv';

export const SchemesView: React.FC = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<number>(0); // 0 = All 210
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCsrCodes, setSelectedCsrCodes] = useState<string[]>([]);
  const [csrCompanyName, setCsrCompanyName] = useState('');
  const [copiedCsr, setCopiedCsr] = useState(false);
  const [copiedSheet, setCopiedSheet] = useState(false);

  const [schemeMeta, setSchemeMeta] = useState<Record<string, WelfareSchemeMeta>>(() =>
    loadSchemeMeta()
  );
  const [editingScheme, setEditingScheme] = useState<FlattenedScheme | null>(null);
  const [editForm, setEditForm] = useState<WelfareSchemeMeta>({
    budget: '',
    csrSponsor: '',
    status: 'प्रस्तावित',
    inCharge: '',
  });
  const [limitNotice, setLimitNotice] = useState<string | null>(null);

  const filteredSchemes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_210_SCHEMES.filter((s) => {
      if (selectedCategoryId !== 0 && s.categoryId !== selectedCategoryId) {
        return false;
      }
      if (!q) return true;
      return (
        s.code.includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.categoryTitle.toLowerCase().includes(q)
      );
    });
  }, [selectedCategoryId, searchQuery]);

  const selectedCsrSchemes = useMemo(() => {
    return ALL_210_SCHEMES.filter((s) => selectedCsrCodes.includes(s.code));
  }, [selectedCsrCodes]);

  const toggleCsrScheme = (code: string) => {
    setLimitNotice(null);
    setSelectedCsrCodes((prev) => {
      if (prev.includes(code)) {
        return prev.filter((c) => c !== code);
      }
      if (prev.length >= 5) {
        setLimitNotice(
          'CSR प्रस्ताव के लिए एक बार में अधिकतम 5 उपयुक्त योजनाएँ चुनने का सुझाव दिया गया है।'
        );
        return prev;
      }
      return [...prev, code];
    });
  };

  const openEditModal = (scheme: FlattenedScheme) => {
    const existing = schemeMeta[scheme.code];
    setEditForm({
      budget: existing?.budget || '',
      csrSponsor: existing?.csrSponsor || '',
      status: existing?.status || 'प्रस्तावित',
      inCharge: existing?.inCharge || '',
    });
    setEditingScheme(scheme);
  };

  const handleSaveMeta = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingScheme) return;
    const next = {
      ...schemeMeta,
      [editingScheme.code]: { ...editForm },
    };
    setSchemeMeta(next);
    saveSchemeMeta(next);
    setEditingScheme(null);
  };

  const handleCopyCsrProposal = async () => {
    if (selectedCsrSchemes.length === 0) return;
    const lines = [
      `CSR जनकल्याण सहयोग प्रस्ताव — ${FOUNDATION_INFO.fullName}`,
      csrCompanyName.trim() ? `प्रस्तावित कंपनी / प्रायोजक: ${csrCompanyName.trim()}` : '',
      `संस्थापक: विपिन परमहंस महाराज / विपिन कुमार सिंह · सह-संस्थापक/कोषाध्यक्ष: डाली सिंह`,
      `संपर्क: ${FOUNDATION_INFO.contactPhone} / ${FOUNDATION_INFO.secondaryPhone}`,
      `कार्यक्षेत्र: ${FOUNDATION_INFO.operationalCenter.address}`,
      '',
      'चयनित जनकल्याणकारी योजनाएँ:',
      ...selectedCsrSchemes.map((s, idx) => {
        const meta = schemeMeta[s.code];
        const extra = meta?.budget ? ` (अनुमानित बजट: ${meta.budget})` : '';
        return `${idx + 1}. [${s.code}] ${s.name} — ${s.categoryTitle}${extra}`;
      }),
      '',
      'नोट: अंतिम क्रियान्वयन एवं वित्तीय समन्वय मुख्यालय (संस्थापक) के अनुमोदन के अधीन है।',
    ].filter((l) => l !== '');

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedCsr(true);
      setTimeout(() => setCopiedCsr(false), 2500);
    } catch {
      setCopiedCsr(false);
    }
  };

  const handleCopyGoogleSheetTsv = async () => {
    const header = [
      'क्रम संख्या',
      'श्रेणी',
      'योजना का नाम',
      'बजट (अनुमानित)',
      'प्रायोजक / CSR कंपनी',
      'स्थिति (प्रस्तावित / सक्रिय / पूर्ण)',
      'प्रभारी',
    ].join('\t');

    const rows = ALL_210_SCHEMES.map((s) => {
      const meta = schemeMeta[s.code];
      return [
        s.code,
        s.categoryTitle,
        s.name,
        meta?.budget || '',
        meta?.csrSponsor || '',
        meta?.status || 'प्रस्तावित',
        meta?.inCharge || '',
      ]
        .map((val) => String(val).replace(/\t|\r?\n/g, ' '))
        .join('\t');
    });

    try {
      await navigator.clipboard.writeText([header, ...rows].join('\n'));
      setCopiedSheet(true);
      setTimeout(() => setCopiedSheet(false), 2500);
    } catch {
      setCopiedSheet(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header & Google Sheet CSV Export */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E6E0D6] pb-5">
        <div>
          <p className="text-xs font-medium text-[#D96B08]">
            10 श्रेणियाँ · प्रत्येक श्रेणी में 21 योजनाएँ · संपूर्ण भारतवर्ष कार्यक्षेत्र
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#0F2347] mt-1">
            210 जनकल्याणकारी योजनाएँ एवं CSR प्रस्ताव
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopyGoogleSheetTsv}
            className="min-h-[44px] px-4 py-2.5 bg-white hover:bg-[#FAF8F5] border border-[#E6E0D6] text-[#0F2347] text-xs sm:text-sm font-semibold rounded-xl transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            {copiedSheet ? (
              <Check className="w-4 h-4 text-emerald-700" />
            ) : (
              <Copy className="w-4 h-4 text-[#D96B08]" />
            )}
            <span>
              {copiedSheet ? '210 योजनाएँ कॉपी हो गईं' : 'Google Sheet में पेस्ट हेतु कॉपी'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => exportSchemesGoogleSheetCsv(ALL_210_SCHEMES, schemeMeta)}
            className="min-h-[44px] px-5 py-2.5 bg-[#0F2347] hover:bg-[#1B3668] text-white text-xs sm:text-sm font-semibold rounded-xl transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-[#F59E0B]" />
            <span>Google Sheet CSV डाउनलोड (210)</span>
          </button>
        </div>
      </div>

      {/* CSR Proposal Builder Panel */}
      <section className="bg-white border border-[#E6E0D6] rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-[#0F2347]">
              CSR प्रस्ताव निर्माता (3 से 5 योजनाएँ चुनें)
            </h2>
            <p className="text-xs text-[#526075] mt-0.5">
              कंपनी के क्षेत्र के अनुसार 3 से 5 सबसे उपयुक्त योजनाएँ चुनें — इससे CSR स्वीकृति मिलने की संभावना बेहतर रहती है।
            </p>
          </div>
          <span className="text-xs font-mono-num font-semibold text-[#D96B08] shrink-0">
            चयनित योजनाएँ: {selectedCsrSchemes.length} / 5
          </span>
        </div>

        {limitNotice && (
          <div className="bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-xl px-3.5 py-2.5">
            {limitNotice}
          </div>
        )}

        {selectedCsrSchemes.length > 0 && (
          <div className="bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl p-4 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-5">
                <label htmlFor="csr-company" className="block text-xs font-semibold text-[#0F2347] mb-1">
                  प्रस्तावित CSR कंपनी / प्रायोजक का नाम (वैकल्पिक)
                </label>
                <input
                  id="csr-company"
                  type="text"
                  value={csrCompanyName}
                  onChange={(e) => setCsrCompanyName(e.target.value)}
                  placeholder="उदा. ABC Foundation CSR"
                  className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-[#E6E0D6] rounded-lg text-sm"
                />
              </div>
              <div className="sm:col-span-7 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyCsrProposal}
                  className="min-h-[40px] px-4 py-2 bg-[#D96B08] hover:bg-[#B85604] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedCsr ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCsr ? 'CSR प्रस्ताव कॉपी हो गया' : 'CSR प्रस्ताव टेक्स्ट कॉपी करें'}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    exportSchemesGoogleSheetCsv(
                      selectedCsrSchemes,
                      schemeMeta,
                      'katyayani_csr_selected_proposal'
                    )
                  }
                  className="min-h-[40px] px-4 py-2 bg-[#0F2347] hover:bg-[#1B3668] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>चयनित CSV डाउनलोड</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedCsrCodes([]);
                    setLimitNotice(null);
                  }}
                  className="min-h-[40px] px-3 py-2 text-xs text-[#526075] hover:text-[#0F2347] cursor-pointer"
                >
                  चयन साफ़ करें
                </button>
              </div>
            </div>

            <div className="divide-y divide-[#E6E0D6] border-t border-[#E6E0D6] pt-2">
              {selectedCsrSchemes.map((item) => (
                <div
                  key={item.code}
                  className="py-2 flex items-center justify-between gap-3 text-xs sm:text-sm"
                >
                  <span className="text-[#0F2347] font-medium">
                    <span className="font-mono-num text-[#D96B08] mr-2">#{item.code}</span>
                    {item.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleCsrScheme(item.code)}
                    className="text-xs text-red-700 hover:underline shrink-0 cursor-pointer"
                  >
                    हटाएं
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Search & 10-Category Filter Bar */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#526075] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="क्रमांक (001–210) या योजना के नाम से खोजें..."
              className="w-full min-h-[44px] pl-10 pr-4 py-2 bg-white border border-[#E6E0D6] rounded-xl text-sm text-[#172030] focus:outline-none focus:border-[#D96B08]"
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-[#526075] px-1">
            <SlidersHorizontal className="w-4 h-4 text-[#D96B08]" />
            <span className="font-mono-num whitespace-nowrap">
              प्रदर्शित: {filteredSchemes.length} / 210
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2" role="tablist" aria-label="योजना श्रेणियाँ">
          <button
            type="button"
            onClick={() => setSelectedCategoryId(0)}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              selectedCategoryId === 0
                ? 'bg-[#0F2347] text-white'
                : 'bg-white border border-[#E6E0D6] text-[#526075] hover:text-[#0F2347]'
            }`}
          >
            सभी 210 योजनाएँ
          </button>

          {WELFARE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategoryId(cat.id)}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedCategoryId === cat.id
                  ? 'bg-[#D96B08] text-white'
                  : 'bg-white border border-[#E6E0D6] text-[#526075] hover:text-[#0F2347]'
              }`}
            >
              {cat.id}. {cat.title} ({cat.rangeLabel})
            </button>
          ))}
        </div>
      </div>

      {/* 210 Schemes Grid */}
      {filteredSchemes.length === 0 ? (
        <div className="bg-white border border-[#E6E0D6] rounded-2xl p-10 text-center space-y-2">
          <p className="text-base font-semibold text-[#0F2347]">खोज से मेल खाती कोई योजना नहीं मिली</p>
          <p className="text-xs text-[#526075]">कृपया खोज शब्द बदलें या "सभी 210 योजनाएँ" चुनें।</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSchemes.map((scheme) => {
            const isSelected = selectedCsrCodes.includes(scheme.code);
            const meta = schemeMeta[scheme.code];
            const statusText = meta?.status || 'प्रस्तावित';

            return (
              <article
                key={scheme.code}
                className={`bg-white border rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors ${
                  isSelected ? 'border-[#D96B08]' : 'border-[#E6E0D6]'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono-num font-semibold text-[#D96B08]">
                      #{scheme.code}
                    </span>
                    <span className="text-[#526075] truncate">{scheme.categoryTitle}</span>
                  </div>

                  <h3 className="text-base font-semibold text-[#0F2347] leading-snug">
                    {scheme.name}
                  </h3>

                  <div className="text-xs text-[#526075] space-y-0.5 pt-1">
                    <p>
                      स्थिति:{' '}
                      <span
                        className={`font-semibold ${
                          statusText === 'सक्रिय'
                            ? 'text-emerald-700'
                            : statusText === 'पूर्ण'
                              ? 'text-[#0F2347]'
                              : 'text-[#D96B08]'
                        }`}
                      >
                        {statusText}
                      </span>
                      {meta?.budget ? ` · बजट: ${meta.budget}` : ''}
                    </p>
                    {(meta?.csrSponsor || meta?.inCharge) && (
                      <p className="truncate">
                        {meta?.csrSponsor ? `प्रायोजक: ${meta.csrSponsor}` : ''}
                        {meta?.csrSponsor && meta?.inCharge ? ' · ' : ''}
                        {meta?.inCharge ? `प्रभारी: ${meta.inCharge}` : ''}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E6E0D6] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => toggleCsrScheme(scheme.code)}
                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#D96B08] text-white'
                        : 'bg-[#FAF8F5] hover:bg-[#EDE8DF] border border-[#E6E0D6] text-[#0F2347]'
                    }`}
                  >
                    {isSelected ? 'CSR में चयनित ✓' : 'CSR में चुनें'}
                  </button>

                  <button
                    type="button"
                    onClick={() => openEditModal(scheme)}
                    className="min-h-[38px] px-2.5 py-1.5 text-xs font-medium text-[#526075] hover:text-[#0F2347] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>शीट विवरण</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Edit Google Sheet Columns Modal */}
      {editingScheme && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSaveMeta}
            className="bg-white border border-[#E6E0D6] rounded-2xl max-w-md w-full overflow-hidden shadow-xl"
          >
            <div className="bg-[#0F2347] text-white px-5 py-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs text-[#F59E0B] font-mono-num">
                  योजना #{editingScheme.code} · {editingScheme.categoryTitle}
                </p>
                <h3 className="text-base font-semibold truncate mt-0.5">
                  {editingScheme.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingScheme(null)}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center text-white hover:text-[#F59E0B] cursor-pointer"
                aria-label="बंद करें"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <label htmlFor="meta-budget" className="block text-xs font-semibold text-[#0F2347] mb-1">
                  बजट (अनुमानित)
                </label>
                <input
                  id="meta-budget"
                  type="text"
                  value={editForm.budget}
                  onChange={(e) => setEditForm({ ...editForm, budget: e.target.value })}
                  placeholder="उदा. ₹2,50,000 प्रति शिविर"
                  className="w-full min-h-[42px] px-3 py-1.5 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl text-sm"
                />
              </div>

              <div>
                <label htmlFor="meta-sponsor" className="block text-xs font-semibold text-[#0F2347] mb-1">
                  प्रायोजक / CSR कंपनी
                </label>
                <input
                  id="meta-sponsor"
                  type="text"
                  value={editForm.csrSponsor}
                  onChange={(e) => setEditForm({ ...editForm, csrSponsor: e.target.value })}
                  placeholder="कंपनी या दाता का नाम"
                  className="w-full min-h-[42px] px-3 py-1.5 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl text-sm"
                />
              </div>

              <div>
                <label htmlFor="meta-status" className="block text-xs font-semibold text-[#0F2347] mb-1">
                  स्थिति
                </label>
                <select
                  id="meta-status"
                  value={editForm.status}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      status: e.target.value as WelfareSchemeMeta['status'],
                    })
                  }
                  className="w-full min-h-[42px] px-3 py-1.5 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl text-sm"
                >
                  <option value="प्रस्तावित">प्रस्तावित</option>
                  <option value="सक्रिय">सक्रिय</option>
                  <option value="पूर्ण">पूर्ण</option>
                </select>
              </div>

              <div>
                <label htmlFor="meta-incharge" className="block text-xs font-semibold text-[#0F2347] mb-1">
                  प्रभारी
                </label>
                <input
                  id="meta-incharge"
                  type="text"
                  value={editForm.inCharge}
                  onChange={(e) => setEditForm({ ...editForm, inCharge: e.target.value })}
                  placeholder="प्रभारी पदाधिकारी का नाम"
                  className="w-full min-h-[42px] px-3 py-1.5 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingScheme(null)}
                  className="min-h-[42px] px-4 py-2 text-xs font-medium text-[#526075] cursor-pointer"
                >
                  रद्द करें
                </button>
                <button
                  type="submit"
                  className="min-h-[42px] px-5 py-2 bg-[#D96B08] hover:bg-[#B85604] text-white text-xs font-semibold rounded-xl cursor-pointer"
                >
                  सुरक्षित करें
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
