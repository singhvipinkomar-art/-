import React, { useState } from 'react';
import {
  Phone,
  GitBranch,
  Layers,
  UserPlus,
  ShieldCheck,
  ArrowRight,
  Lock,
  Building2,
  Smartphone,
} from 'lucide-react';
import {
  CORE_SPIRITUAL_PILLARS,
  FOUNDATION_INFO,
  LEADERSHIP_PROFILES,
} from '../data/foundationData';
import { TabId } from '../types/foundation';
import { EmblemSvg } from './EmblemSvg';
import { PWAInstallButton } from './PWAInstallButton';

interface HomeViewProps {
  onNavigate: (tab: TabId) => void;
  totalRegistrations: number;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, totalRegistrations }) => {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <div className="space-y-10">
      {/* Hero Split Banner */}
      <section className="bg-white border border-[#E6E0D6] rounded-2xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <EmblemSvg className="w-11 h-11 shrink-0" />
                <p className="text-xs font-medium text-[#526075]">
                  आध्यात्मिक एवं सामाजिक सेवा संस्थान · 6-स्तरीय संगठन
                </p>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0F2347] leading-snug">
                {FOUNDATION_INFO.fullName}
              </h1>

              <p className="text-base text-[#526075] max-w-2xl leading-relaxed">
                <strong>मुख्य कार्यक्षेत्र:</strong> तंत्र-मंत्र-यंत्र साधना शिविर, सत्संग, पूजन सामग्री, हवन-आरती,
                ऊर्जा उपचार, ज्योतिष व अंक ज्योतिष सेवा, वास्तु मार्गदर्शन, योगाभ्यास एवं सनातन धर्म का
                प्रचार-प्रसार — साथ ही 6-स्तरीय संगठन व 210 जनकल्याणकारी सेवाएँ।
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('membership')}
                className="min-h-[44px] px-5 py-2.5 bg-[#D96B08] hover:bg-[#B85604] text-white text-sm font-semibold rounded-xl transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>सदस्यता पंजीकरण करें</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('branches')}
                className="min-h-[44px] px-5 py-2.5 bg-[#0F2347] hover:bg-[#1B3668] text-white text-sm font-medium rounded-xl transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <GitBranch className="w-4 h-4" />
                <span>6-स्तरीय शाखा ढांचा</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('schemes')}
                className="min-h-[44px] px-5 py-2.5 bg-[#FAF8F5] hover:bg-[#EDE8DF] border border-[#E6E0D6] text-[#0F2347] text-sm font-semibold rounded-xl transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <Layers className="w-4 h-4 text-[#D96B08]" />
                <span>210 योजनाएँ व CSR</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-full bg-[#0F2347]">
            {!heroImgError ? (
              <img
                src={FOUNDATION_INFO.heroImage}
                alt="सत्य पुरुष आदिपुरुष आदिशक्ति मां कात्यायनी फाउंडेशन आश्रम परिसर"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
            ) : (
              <div className="w-full h-full min-h-[240px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0F2347] to-[#1B3668] text-white">
                <EmblemSvg className="w-16 h-16 mb-3" />
                <p className="font-display text-lg">{FOUNDATION_INFO.shortName}</p>
              </div>
            )}
          </div>
        </div>

        {/* Operational Utility Strip */}
        <div className="border-t border-[#E6E0D6] bg-[#FAF8F5] px-6 py-5 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-white border border-[#E6E0D6] flex items-center justify-center text-[#D96B08] shrink-0 mt-0.5">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#526075]">
                {FOUNDATION_INFO.operationalCenter.label}
              </p>
              <p className="text-sm font-semibold text-[#0F2347] mt-0.5">
                {FOUNDATION_INFO.operationalCenter.address}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-white border border-[#E6E0D6] flex items-center justify-center text-[#D96B08] shrink-0 mt-0.5">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#526075]">आधिकारिक संपर्क नंबर</p>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5 font-mono-num text-sm sm:text-base font-semibold text-[#0F2347]">
                <a
                  href={`tel:+91${FOUNDATION_INFO.contactPhone}`}
                  className="hover:text-[#D96B08] transition-colors"
                >
                  {FOUNDATION_INFO.contactPhone}
                </a>
                <span className="text-[#526075]" aria-hidden="true">/</span>
                <a
                  href={`tel:+91${FOUNDATION_INFO.secondaryPhone}`}
                  className="hover:text-[#D96B08] transition-colors"
                >
                  {FOUNDATION_INFO.secondaryPhone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Spiritual & Sanatan Dharma Core Focus */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#D96B08]">
              प्रमुख आध्यात्मिक एवं सांस्कृतिक संकल्प
            </p>
            <h2 className="text-xl sm:text-2xl font-semibold text-[#0F2347] mt-0.5">
              मुख्य सनातन सेवा एवं साधना कार्य
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('departments')}
            className="min-h-[44px] px-4 py-2 text-sm font-medium text-[#0F2347] hover:text-[#D96B08] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <span>सभी प्रभाग देखें</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CORE_SPIRITUAL_PILLARS.map((pillar) => (
            <article
              key={pillar.code}
              className="bg-white border border-[#E6E0D6] rounded-2xl p-5 flex flex-col gap-2"
            >
              <span className="text-xs font-mono-num font-semibold text-[#D96B08]">
                {pillar.code}
              </span>
              <h3 className="text-base font-semibold text-[#0F2347] leading-snug">
                {pillar.title}
              </h3>
              <p className="text-xs text-[#526075] leading-relaxed">{pillar.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Top Leadership Highlights */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-[#0F2347]">
              शीर्ष नेतृत्व एवं संवैधानिक मार्गदर्शन
            </h2>
            <p className="text-sm text-[#526075] mt-1">
              केंद्रीय अनुशासन, नियुक्ति एवं वित्तीय अधिकारों के सर्वोच्च संरक्षक
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('leadership')}
            className="min-h-[44px] px-4 py-2 text-sm font-medium text-[#0F2347] hover:text-[#D96B08] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <span>पूर्ण विवरण देखें</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LEADERSHIP_PROFILES.map((leader) => (
            <div
              key={leader.id}
              className="bg-white border border-[#E6E0D6] rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <p className="text-xs font-semibold text-[#D96B08]">{leader.designation}</p>
                <h3 className="text-xl font-semibold text-[#0F2347] mt-1">{leader.name}</h3>
                <p className="text-sm text-[#526075] mt-2 leading-relaxed">
                  {leader.authoritySummary}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E6E0D6] text-xs text-[#526075] flex items-center justify-between">
                <span>मुख्यालय · उत्तर प्रदेश</span>
                <button
                  type="button"
                  onClick={() => onNavigate('governance')}
                  className="text-[#0F2347] font-medium hover:text-[#D96B08] cursor-pointer"
                >
                  अधिकार नियम पढ़ें
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Navigation Matrix */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-semibold text-[#0F2347]">
          फाउंडेशन पोर्टल सेवाएं
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <button
            type="button"
            onClick={() => onNavigate('schemes')}
            className="text-left bg-white border border-[#E6E0D6] hover:border-[#D96B08] rounded-2xl p-5 transition-colors flex flex-col justify-between gap-4 cursor-pointer min-h-[140px]"
          >
            <div className="flex items-center justify-between">
              <Layers className="w-5 h-5 text-[#D96B08]" />
              <span className="text-xs text-[#526075] font-mono-num">210 योजनाएँ</span>
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#0F2347]">210 जनकल्याण योजनाएँ</h3>
              <p className="text-xs text-[#526075] mt-1">
                10 श्रेणियाँ, Google Sheet CSV एवं 3–5 योजना CSR प्रस्ताव
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('departments')}
            className="text-left bg-white border border-[#E6E0D6] hover:border-[#D96B08] rounded-2xl p-5 transition-colors flex flex-col justify-between gap-4 cursor-pointer min-h-[140px]"
          >
            <div className="flex items-center justify-between">
              <Layers className="w-5 h-5 text-[#0F2347]" />
              <span className="text-xs text-[#526075] font-mono-num">05 प्रभाग</span>
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#0F2347]">मुख्य सेवा प्रभाग</h3>
              <p className="text-xs text-[#526075] mt-1">
                सनातन साधना, ज्योतिष, वास्तु, योग, वृद्धाश्रम व जनकल्याण
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('membership')}
            className="text-left bg-white border border-[#E6E0D6] hover:border-[#D96B08] rounded-2xl p-5 transition-colors flex flex-col justify-between gap-4 cursor-pointer min-h-[140px]"
          >
            <div className="flex items-center justify-between">
              <UserPlus className="w-5 h-5 text-[#D96B08]" />
              <span className="text-xs text-[#526075] font-mono-num">
                {totalRegistrations} सहेजी रसीदें
              </span>
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#0F2347]">सदस्यता पंजीकरण</h3>
              <p className="text-xs text-[#526075] mt-1">
                आवेदन करें व तुरंत डिजिटल सदस्यता रसीद प्राप्त करें
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('admin')}
            className="text-left bg-[#0F2347] hover:bg-[#1B3668] text-white rounded-2xl p-5 transition-colors flex flex-col justify-between gap-4 cursor-pointer min-h-[140px]"
          >
            <div className="flex items-center justify-between">
              <Lock className="w-5 h-5 text-[#F59E0B]" />
              <span className="text-xs text-slate-300">पासवर्ड सुरक्षित</span>
            </div>
            <div>
              <h3 className="text-base font-semibold text-white">प्रशासन डैशबोर्ड</h3>
              <p className="text-xs text-slate-300 mt-1">
                सभी पंजीकृत सदस्य देखें और CSV फ़ाइल एक्सपोर्ट करें
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Governance Constitutional Summary Banner */}
      <section className="bg-[#0F2347] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-4 max-w-3xl">
          <ShieldCheck className="w-7 h-7 text-[#F59E0B] shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <h2 className="text-lg sm:text-xl font-semibold">
              अधिकार एवं अनुशासन का केंद्रीय नियम
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed">
              किसी भी स्तर की शाखा के प्रस्ताव, बाहरी संवाद या कंटेंट को लागू करने से पहले आजीवन संस्थापक
              की स्पष्ट मंज़ूरी अनिवार्य है। सभी वित्तीय एवं नियुक्ति अधिकार मुख्यालय (संस्थापक) के पास सुरक्षित हैं।
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('governance')}
          className="min-h-[44px] px-5 py-2.5 bg-[#D96B08] hover:bg-[#B85604] text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          पूर्ण नियमावली पढ़ें
        </button>
      </section>

      {/* Android App & Google Play Store Readiness Strip */}
      <section className="bg-white border border-[#E6E0D6] rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="flex items-start gap-4 max-w-2xl">
          <img
            src="/pwa-192x192.png"
            alt="मां कात्यायनी दरबार Android ऐप आइकन"
            className="w-12 h-12 rounded-xl border border-[#E6E0D6] shrink-0 object-cover"
          />
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-[#0F2347]">
              दरबार Android ऐप (Google Play Store रेडी)
            </h2>
            <p className="text-xs sm:text-sm text-[#526075] mt-1">
              512×512 Play Store आइकन, गोपनीयता नीति, ऑफ़लाइन सपोर्ट और `.aab` पैकेजिंग गाइड एक ही स्थान पर।
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <PWAInstallButton variant="primary" />
          <button
            type="button"
            onClick={() => onNavigate('playstore')}
            className="min-h-[44px] px-4 py-2.5 bg-[#FAF8F5] hover:bg-[#EDE8DF] border border-[#E6E0D6] text-[#0F2347] text-sm font-semibold rounded-xl transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Smartphone className="w-4 h-4 text-[#D96B08]" />
            <span>Play Store किट खोलें</span>
          </button>
        </div>
      </section>
    </div>
  );
};
