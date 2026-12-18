import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Printer,
  Copy,
  Check,
  UserPlus,
  FileText,
  RotateCcw,
} from 'lucide-react';
import {
  DEPARTMENTS,
  FOUNDATION_INFO,
  SIX_TIER_BRANCHES,
} from '../data/foundationData';
import { MemberRegistration } from '../types/foundation';
import { generateReceiptId } from '../utils/storageAndCsv';
import { EmblemSvg } from './EmblemSvg';

interface MembershipViewProps {
  registrations: MemberRegistration[];
  onRegisterMember: (member: MemberRegistration) => void;
  preselectedDepartment?: string;
  preselectedTier?: string;
}

export const MembershipView: React.FC<MembershipViewProps> = ({
  registrations,
  onRegisterMember,
  preselectedDepartment,
  preselectedTier,
}) => {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [country, setCountry] = useState('भारत');
  const [state, setState] = useState('उत्तर प्रदेश');
  const [district, setDistrict] = useState('');
  const [tehsil, setTehsil] = useState('');
  const [villageOrWard, setVillageOrWard] = useState('');
  const [department, setDepartment] = useState(
    preselectedDepartment || DEPARTMENTS[0].title
  );
  const [preferredTier, setPreferredTier] = useState(
    preselectedTier || SIX_TIER_BRANCHES[5].hindiTitle
  );

  const [formError, setFormError] = useState<string | null>(null);
  const [activeReceipt, setActiveReceipt] = useState<MemberRegistration | null>(
    registrations[0] ?? null
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedDepartment) {
      setDepartment(preselectedDepartment);
    }
  }, [preselectedDepartment]);

  useEffect(() => {
    if (preselectedTier) {
      setPreferredTier(preselectedTier);
    }
  }, [preselectedTier]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const cleanedMobile = mobile.replace(/\D/g, '');
    if (!name.trim()) {
      setFormError('कृपया आवेदक का पूरा नाम दर्ज करें।');
      return;
    }
    if (cleanedMobile.length < 10 || cleanedMobile.length > 13) {
      setFormError('कृपया कम से कम 10 अंकों का मान्य मोबाइल नंबर दर्ज करें।');
      return;
    }
    if (!country.trim() || !state.trim() || !district.trim() || !tehsil.trim() || !villageOrWard.trim()) {
      setFormError('कृपया देश, राज्य, जिला, तहसील और ग्राम/वार्ड का पूर्ण विवरण भरें।');
      return;
    }

    const now = new Date();
    const formattedDate = now.toLocaleString('hi-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const newRecord: MemberRegistration = {
      id: generateReceiptId(),
      name: name.trim(),
      mobile: cleanedMobile,
      country: country.trim(),
      state: state.trim(),
      district: district.trim(),
      tehsil: tehsil.trim(),
      villageOrWard: villageOrWard.trim(),
      department,
      preferredTier,
      createdAtIso: now.toISOString(),
      createdAtFormatted: formattedDate,
    };

    onRegisterMember(newRecord);
    setActiveReceipt(newRecord);

    // Clear personal inputs for clean next entry
    setName('');
    setMobile('');
    setDistrict('');
    setTehsil('');
    setVillageOrWard('');
  };

  const handleCopyReceipt = async () => {
    if (!activeReceipt) return;
    const text = [
      FOUNDATION_INFO.fullName,
      `डिजिटल सदस्यता रसीद संख्या: ${activeReceipt.id}`,
      `नाम: ${activeReceipt.name}`,
      `मोबाइल: ${activeReceipt.mobile}`,
      `पता: ${activeReceipt.villageOrWard}, तहसील ${activeReceipt.tehsil}, जिला ${activeReceipt.district}, ${activeReceipt.state}, ${activeReceipt.country}`,
      `पसंदीदा प्रभाग: ${activeReceipt.department}`,
      `शाखा स्तर: ${activeReceipt.preferredTier}`,
      `पंजीकरण तिथि: ${activeReceipt.createdAtFormatted}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-[#E6E0D6] pb-5">
        <p className="text-xs font-medium text-[#D96B08]">
          सदस्यता व ऑनबोर्डिंग डेस्क · डिजिटल पंजीकरण प्रणाली
        </p>
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#0F2347] mt-1">
          सदस्यता पंजीकरण फ़ॉर्म एवं डिजिटल रसीद
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Registration Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-6 bg-white border border-[#E6E0D6] rounded-2xl p-6 sm:p-8 space-y-5 no-print"
        >
          <div className="space-y-1">
            <h2 className="text-xl font-semibold text-[#0F2347]">नया सदस्य पंजीकरण</h2>
            <p className="text-xs text-[#526075]">
              सबमिट करने पर विवरण आपके डिवाइस के लोकल स्टोरेज में सुरक्षित होगा और तुरंत डिजिटल रसीद जारी होगी।
            </p>
          </div>

          {formError && (
            <div
              role="alert"
              className="bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm rounded-xl p-3.5"
            >
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="member-name" className="block text-xs font-semibold text-[#0F2347] mb-1.5">
                पूरा नाम *
              </label>
              <input
                id="member-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="उदा. राम प्रकाश मिश्र"
                className="w-full min-h-[44px] px-3.5 py-2 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl text-sm text-[#172030] focus:outline-none focus:border-[#D96B08]"
              />
            </div>

            <div>
              <label htmlFor="member-mobile" className="block text-xs font-semibold text-[#0F2347] mb-1.5">
                मोबाइल नंबर *
              </label>
              <input
                id="member-mobile"
                type="tel"
                inputMode="numeric"
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="10 अंकों का नंबर"
                className="w-full min-h-[44px] px-3.5 py-2 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl text-sm font-mono-num text-[#172030] focus:outline-none focus:border-[#D96B08]"
              />
            </div>

            <div>
              <label htmlFor="member-country" className="block text-xs font-semibold text-[#0F2347] mb-1.5">
                देश *
              </label>
              <input
                id="member-country"
                type="text"
                required
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="भारत"
                className="w-full min-h-[44px] px-3.5 py-2 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl text-sm text-[#172030] focus:outline-none focus:border-[#D96B08]"
              />
            </div>

            <div>
              <label htmlFor="member-state" className="block text-xs font-semibold text-[#0F2347] mb-1.5">
                राज्य *
              </label>
              <input
                id="member-state"
                type="text"
                required
                value={state}
                onChange={(e) => setState(e.target.value)}
                placeholder="उदा. उत्तर प्रदेश"
                className="w-full min-h-[44px] px-3.5 py-2 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl text-sm text-[#172030] focus:outline-none focus:border-[#D96B08]"
              />
            </div>

            <div>
              <label htmlFor="member-district" className="block text-xs font-semibold text-[#0F2347] mb-1.5">
                जिला *
              </label>
              <input
                id="member-district"
                type="text"
                required
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="उदा. सीतापुर / गोंडा"
                className="w-full min-h-[44px] px-3.5 py-2 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl text-sm text-[#172030] focus:outline-none focus:border-[#D96B08]"
              />
            </div>

            <div>
              <label htmlFor="member-tehsil" className="block text-xs font-semibold text-[#0F2347] mb-1.5">
                तहसील *
              </label>
              <input
                id="member-tehsil"
                type="text"
                required
                value={tehsil}
                onChange={(e) => setTehsil(e.target.value)}
                placeholder="उदा. महमूदाबाद / करनैलगंज"
                className="w-full min-h-[44px] px-3.5 py-2 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl text-sm text-[#172030] focus:outline-none focus:border-[#D96B08]"
              />
            </div>

            <div>
              <label htmlFor="member-village" className="block text-xs font-semibold text-[#0F2347] mb-1.5">
                ग्राम / वार्ड *
              </label>
              <input
                id="member-village"
                type="text"
                required
                value={villageOrWard}
                onChange={(e) => setVillageOrWard(e.target.value)}
                placeholder="ग्राम या नगर वार्ड का नाम"
                className="w-full min-h-[44px] px-3.5 py-2 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl text-sm text-[#172030] focus:outline-none focus:border-[#D96B08]"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="member-dept" className="block text-xs font-semibold text-[#0F2347] mb-1.5">
                पसंदीदा प्रभाग *
              </label>
              <select
                id="member-dept"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl text-sm text-[#172030] focus:outline-none focus:border-[#D96B08]"
              >
                {DEPARTMENTS.map((dept) => (
                  <option key={dept.id} value={dept.title}>
                    {dept.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="member-tier" className="block text-xs font-semibold text-[#0F2347] mb-1.5">
                इच्छित शाखा स्तर
              </label>
              <select
                id="member-tier"
                value={preferredTier}
                onChange={(e) => setPreferredTier(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl text-sm text-[#172030] focus:outline-none focus:border-[#D96B08]"
              >
                {SIX_TIER_BRANCHES.map((tier) => (
                  <option key={tier.id} value={tier.hindiTitle}>
                    स्तर 0{tier.level}: {tier.hindiTitle}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] px-5 py-3 bg-[#D96B08] hover:bg-[#B85604] text-white text-sm font-semibold rounded-xl transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>पंजीकरण सबमिट करें व डिजिटल रसीद प्राप्त करें</span>
          </button>
        </form>

        {/* Digital Membership Receipt Column */}
        <div className="lg:col-span-6 space-y-6">
          {activeReceipt ? (
            <section className="print-receipt-area bg-white border-2 border-[#0F2347] rounded-2xl overflow-hidden shadow-sm">
              {/* Receipt Header */}
              <div className="bg-[#0F2347] text-white p-5 sm:p-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <EmblemSvg className="w-11 h-11 shrink-0" />
                  <div>
                    <p className="text-[11px] text-[#F59E0B] font-semibold">
                      आधिकारिक डिजिटल सदस्यता रसीद
                    </p>
                    <h3 className="text-base sm:text-lg font-semibold leading-snug mt-0.5">
                      {FOUNDATION_INFO.fullName}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Receipt Body */}
              <div className="p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E6E0D6]">
                  <div className="inline-flex items-center gap-2 text-emerald-800 text-xs font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    <span>लोकल रिकॉर्ड में सफलतापूर्वक पंजीकृत</span>
                  </div>
                  <span className="text-xs font-mono-num font-semibold text-[#0F2347]">
                    रसीद क्रमांक: {activeReceipt.id}
                  </span>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 text-sm">
                  <div>
                    <dt className="text-xs text-[#526075]">सदस्य का नाम</dt>
                    <dd className="font-semibold text-[#0F2347] mt-0.5">{activeReceipt.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#526075]">मोबाइल नंबर</dt>
                    <dd className="font-mono-num font-semibold text-[#0F2347] mt-0.5">
                      {activeReceipt.mobile}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#526075]">पसंदीदा प्रभाग</dt>
                    <dd className="font-medium text-[#D96B08] mt-0.5">
                      {activeReceipt.department}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#526075]">इच्छित शाखा स्तर</dt>
                    <dd className="font-medium text-[#0F2347] mt-0.5">
                      {activeReceipt.preferredTier}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#526075]">संपूर्ण पता</dt>
                    <dd className="font-medium text-[#172030] mt-0.5">
                      ग्राम/वार्ड: {activeReceipt.villageOrWard}, तहसील: {activeReceipt.tehsil},
                      जिला: {activeReceipt.district}, राज्य: {activeReceipt.state}, देश:{' '}
                      {activeReceipt.country}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#526075]">पंजीकरण दिनांक व समय</dt>
                    <dd className="font-mono-num text-xs text-[#526075] mt-0.5">
                      {activeReceipt.createdAtFormatted}
                    </dd>
                  </div>
                </dl>

                <div className="bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl p-3.5 text-xs text-[#526075] leading-relaxed">
                  नोट: यह डिजिटल रसीद प्रारंभिक सदस्यता पंजीकरण का प्रमाण है। किसी भी पद,
                  दायित्व या शाखा गतिविधि का अंतिम अनुमोदन आजीवन संस्थापक विपिन परमहंस महाराज की
                  मंज़ूरी के उपरांत ही मान्य होगा।
                </div>

                {/* Receipt Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-1 no-print">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="min-h-[44px] px-4 py-2 bg-[#0F2347] hover:bg-[#1B3668] text-white text-xs font-semibold rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>रसीद प्रिंट / PDF सेव</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyReceipt}
                    className="min-h-[44px] px-4 py-2 bg-[#FAF8F5] hover:bg-[#EDE8DF] border border-[#E6E0D6] text-[#0F2347] text-xs font-semibold rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'कॉपी हो गया' : 'विवरण कॉपी करें'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveReceipt(null)}
                    className="min-h-[44px] px-3 py-2 text-xs font-medium text-[#526075] hover:text-[#0F2347] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>रसीद बंद करें</span>
                  </button>
                </div>
              </div>
            </section>
          ) : (
            <div className="bg-white border border-dashed border-[#D6CEBE] rounded-2xl p-8 text-center space-y-3 no-print">
              <FileText className="w-10 h-10 text-[#D96B08] mx-auto" />
              <h3 className="text-lg font-semibold text-[#0F2347]">
                डिजिटल सदस्यता रसीद पूर्वावलोकन
              </h3>
              <p className="text-sm text-[#526075] max-w-md mx-auto">
                बाईं ओर दिया गया सदस्यता फ़ॉर्म भरकर सबमिट करें। आपकी रसीद तुरंत यहाँ प्रदर्शित होगी और
                सुरक्षित रहेगी।
              </p>
            </div>
          )}

          {/* Saved LocalStorage Registrations List */}
          {registrations.length > 0 && (
            <section className="bg-white border border-[#E6E0D6] rounded-2xl p-5 space-y-4 no-print">
              <div className="flex items-center justify-between border-b border-[#E6E0D6] pb-3">
                <h3 className="text-sm font-semibold text-[#0F2347]">
                  इस डिवाइस पर सहेजी गई रसीदें
                </h3>
                <span className="text-xs font-mono-num text-[#526075]">
                  कुल {registrations.length}
                </span>
              </div>

              <div className="divide-y divide-[#E6E0D6] max-h-[280px] overflow-y-auto">
                {registrations.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveReceipt(item)}
                    className={`w-full text-left py-3 px-2 rounded-lg transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                      activeReceipt?.id === item.id ? 'bg-[#FAF8F5]' : 'hover:bg-[#FAF8F5]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0F2347] truncate">{item.name}</p>
                      <p className="text-xs text-[#526075] truncate">
                        {item.district}, {item.state} · {item.department}
                      </p>
                    </div>
                    <span className="text-xs font-mono-num text-[#D96B08] shrink-0">
                      {item.id}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
