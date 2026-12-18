import React, { useState } from 'react';
import {
  ShieldCheck,
  Crown,
  Landmark,
  FileCode2,
  Download,
  Phone,
  MapPin,
  Copy,
  Check,
} from 'lucide-react';
import {
  FOUNDATION_INFO,
  GOVERNANCE_RULES,
  LEADERSHIP_PROFILES,
} from '../data/foundationData';
import { buildStandaloneHtml } from '../utils/standaloneHtmlGenerator';

interface LeadershipGovernanceViewProps {
  focusSection: 'leadership' | 'governance';
  onDownloadStandaloneHtml: () => void;
}

export const LeadershipGovernanceView: React.FC<LeadershipGovernanceViewProps> = ({
  focusSection,
  onDownloadStandaloneHtml,
}) => {
  const [copiedScript, setCopiedScript] = useState(false);

  const handleCopyHtmlScript = async () => {
    try {
      await navigator.clipboard.writeText(buildStandaloneHtml());
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2500);
    } catch {
      setCopiedScript(false);
    }
  };

  return (
    <div className="space-y-10">
      {/* Leadership Section */}
      <section className={focusSection === 'leadership' ? 'space-y-6' : 'space-y-6 pt-2'}>
        <div className="border-b border-[#E6E0D6] pb-5">
          <p className="text-xs font-medium text-[#D96B08]">
            फाउंडेशन के संस्थापक एवं केंद्रीय संरक्षक मंडल
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#0F2347] mt-1">
            शीर्ष नेतृत्व (Top Leadership)
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {LEADERSHIP_PROFILES.map((leader, idx) => (
            <article
              key={leader.id}
              className={`rounded-2xl p-6 sm:p-8 border flex flex-col justify-between gap-6 ${
                idx === 0
                  ? 'bg-[#0F2347] text-white border-[#0F2347]'
                  : 'bg-white text-[#0F2347] border-[#E6E0D6]'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p
                      className={`text-xs font-semibold ${
                        idx === 0 ? 'text-[#F59E0B]' : 'text-[#D96B08]'
                      }`}
                    >
                      {leader.designation}
                    </p>
                    <h2 className="text-2xl font-semibold mt-1">{leader.name}</h2>
                  </div>
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                      idx === 0
                        ? 'bg-white/10 text-[#F59E0B]'
                        : 'bg-[#FAF8F5] border border-[#E6E0D6] text-[#0F2347]'
                    }`}
                  >
                    {idx === 0 ? <Crown className="w-5 h-5" /> : <Landmark className="w-5 h-5" />}
                  </div>
                </div>

                <p
                  className={`text-sm leading-relaxed ${
                    idx === 0 ? 'text-slate-200' : 'text-[#526075]'
                  }`}
                >
                  {leader.authoritySummary}
                </p>

                <div
                  className={`pt-4 border-t space-y-2.5 ${
                    idx === 0 ? 'border-white/15' : 'border-[#E6E0D6]'
                  }`}
                >
                  <p
                    className={`text-xs font-semibold ${
                      idx === 0 ? 'text-[#F59E0B]' : 'text-[#526075]'
                    }`}
                  >
                    संवैधानिक अधिकार एवं दायित्व
                  </p>
                  <ul className="space-y-2.5 text-sm">
                    {leader.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2.5">
                        <span
                          className={`font-mono-num text-xs font-semibold mt-1 ${
                            idx === 0 ? 'text-[#F59E0B]' : 'text-[#D96B08]'
                          }`}
                        >
                          0{rIdx + 1}.
                        </span>
                        <span className="leading-relaxed">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Governance & Discipline Rules */}
      <section className="space-y-6">
        <div className="border-b border-[#E6E0D6] pb-5">
          <p className="text-xs font-medium text-[#D96B08]">
            केंद्रीय संविधान एवं शाखा आचार संहिता
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#0F2347] mt-1">
            अधिकार एवं अनुशासन नियम (Governance Rules)
          </h2>
        </div>

        <div className="bg-white border border-[#E6E0D6] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-3.5 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl p-4 sm:p-5">
            <ShieldCheck className="w-6 h-6 text-[#D96B08] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-[#0F2347]">
                अनिवार्य केंद्रीय स्वीकृति सूचना
              </h3>
              <p className="text-sm text-[#526075] leading-relaxed">
                किसी भी स्तर की शाखा के प्रस्ताव, बाहरी संवाद या कंटेंट को लागू करने से पहले संस्थापक की
                स्पष्ट मंज़ूरी अनिवार्य है, और सभी वित्तीय व नियुक्ति अधिकार मुख्यालय (संस्थापक) के पास
                सुरक्षित हैं।
              </p>
            </div>
          </div>

          <ol className="space-y-4">
            {GOVERNANCE_RULES.map((rule, idx) => (
              <li
                key={idx}
                className="flex items-start gap-4 pb-4 border-b border-[#E6E0D6] last:border-b-0 last:pb-0"
              >
                <span className="w-8 h-8 rounded-lg bg-[#0F2347] text-white font-mono-num text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">
                  0{idx + 1}
                </span>
                <p className="text-sm sm:text-base text-[#172030] leading-relaxed">{rule}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Headquarters Address + Single-file HTML Export Card */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white border border-[#E6E0D6] rounded-2xl p-6 space-y-4">
          <h3 className="text-lg font-semibold text-[#0F2347]">मुख्यालय एवं संपर्क विवरण</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#D96B08] shrink-0 mt-1" />
              <div>
                <p className="text-xs text-[#526075]">{FOUNDATION_INFO.operationalCenter.label}</p>
                <p className="font-medium text-[#0F2347]">
                  {FOUNDATION_INFO.operationalCenter.address}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#D96B08] shrink-0 mt-1" />
              <div>
                <p className="text-xs text-[#526075]">आधिकारिक फोन</p>
                <div className="flex items-center gap-2 font-mono-num font-semibold text-[#0F2347]">
                  <a
                    href={`tel:+91${FOUNDATION_INFO.contactPhone}`}
                    className="hover:text-[#D96B08]"
                  >
                    {FOUNDATION_INFO.contactPhone}
                  </a>
                  <span className="text-[#526075]">/</span>
                  <a
                    href={`tel:+91${FOUNDATION_INFO.secondaryPhone}`}
                    className="hover:text-[#D96B08]"
                  >
                    {FOUNDATION_INFO.secondaryPhone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-[#0F2347] text-white rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[#F59E0B] text-xs font-semibold">
              <FileCode2 className="w-4 h-4" />
              <span>GitHub Pages · Netlify · Android WebView रेडी</span>
            </div>
            <h3 className="text-lg font-semibold">सिंगल-फ़ाइल index.html पैकेज डाउनलोड करें</h3>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              सभी 6 शाखा स्तरों, प्रभागों, सदस्यता रसीद एवं पासवर्ड-सुरक्षित एडमिन डैशबोर्ड सहित संपूर्ण
              सिंगल-फ़ाइल HTML कोड सीधे Android WebView या होस्टिंग के लिए डाउनलोड करें।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onDownloadStandaloneHtml}
              className="min-h-[44px] px-5 py-2.5 bg-[#D96B08] hover:bg-[#B85604] text-white text-sm font-semibold rounded-xl transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>सिंगल-फ़ाइल index.html डाउनलोड करें</span>
            </button>

            <button
              type="button"
              onClick={handleCopyHtmlScript}
              className="min-h-[44px] px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white text-sm font-medium rounded-xl transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {copiedScript ? <Check className="w-4 h-4 text-[#F59E0B]" /> : <Copy className="w-4 h-4" />}
              <span>{copiedScript ? 'HTML स्क्रिप्ट कॉपी हो गई' : 'HTML स्क्रिप्ट कॉपी करें'}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
