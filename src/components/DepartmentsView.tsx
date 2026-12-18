import React, { useState } from 'react';
import {
  Users,
  HeartHandshake,
  Megaphone,
  FileSpreadsheet,
  UserPlus,
  Check,
} from 'lucide-react';
import { DEPARTMENTS, FOUNDATION_INFO } from '../data/foundationData';

interface DepartmentsViewProps {
  onSelectDepartmentForMembership: (departmentTitle: string) => void;
}

const getDeptIcon = (id: string) => {
  switch (id) {
    case 'membership-desk':
      return Users;
    case 'seva-kalyan':
      return HeartHandshake;
    case 'media-communication':
      return Megaphone;
    default:
      return FileSpreadsheet;
  }
};

export const DepartmentsView: React.FC<DepartmentsViewProps> = ({
  onSelectDepartmentForMembership,
}) => {
  const [imgError, setImgError] = useState(false);

  const sanatanDept = DEPARTMENTS.find((d) => d.id === 'sanatan-sadhana')!;
  const sevaDept = DEPARTMENTS.find((d) => d.id === 'seva-kalyan')!;
  const otherDepts = DEPARTMENTS.filter(
    (d) => d.id !== 'seva-kalyan' && d.id !== 'sanatan-sadhana'
  );

  return (
    <div className="space-y-8">
      <div className="border-b border-[#E6E0D6] pb-5">
        <p className="text-xs font-medium text-[#D96B08]">
          आध्यात्मिक साधना, सनातन धर्म प्रचार एवं मानवीय सेवा के कार्यक्षेत्र
        </p>
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#0F2347] mt-1">
          फाउंडेशन के मुख्य प्रभाग (Departments)
        </h1>
      </div>

      {/* Primary Sanatan Sadhana, Jyotish & Vastu Department */}
      <section className="bg-[#0F2347] text-white rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-semibold text-[#F59E0B]">{sanatanDept.subtitle}</p>
            <h2 className="text-2xl font-semibold">{sanatanDept.title}</h2>
            <p className="text-sm text-slate-200 leading-relaxed">{sanatanDept.description}</p>
          </div>
          <button
            type="button"
            onClick={() => onSelectDepartmentForMembership(sanatanDept.title)}
            className="min-h-[44px] px-5 py-2.5 bg-[#D96B08] hover:bg-[#B85604] text-white text-sm font-semibold rounded-xl transition-colors inline-flex items-center gap-2 shrink-0 self-start lg:self-center cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>साधना व धर्म प्रभाग में जुड़ें</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2 border-t border-white/15">
          {sanatanDept.highlights.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2.5 bg-white/10 rounded-xl p-3.5"
            >
              <Check className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm font-medium text-white leading-snug">
                {item}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Seva & Kalyan Department Split */}
      <section className="bg-white border border-[#E6E0D6] rounded-2xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative min-h-[240px] bg-[#FAF8F5]">
            {!imgError ? (
              <img
                src={FOUNDATION_INFO.sevaImage}
                alt="सेवा व कल्याण प्रभाग - योग, स्वास्थ्य व जनकल्याण शिविर"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
            ) : (
              <div className="w-full h-full min-h-[240px] flex flex-col items-center justify-center p-8 text-center bg-[#0F2347] text-white">
                <HeartHandshake className="w-12 h-12 text-[#F59E0B] mb-2" />
                <p className="font-display text-lg">{sevaDept.title}</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#D96B08]">{sevaDept.subtitle}</p>
              <h2 className="text-2xl font-semibold text-[#0F2347]">{sevaDept.title}</h2>
              <p className="text-sm text-[#526075] leading-relaxed">{sevaDept.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                {sevaDept.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl p-3"
                  >
                    <Check className="w-4 h-4 text-[#D96B08] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-medium text-[#0F2347] leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onSelectDepartmentForMembership(sevaDept.title)}
                className="min-h-[44px] px-5 py-2.5 bg-[#D96B08] hover:bg-[#B85604] text-white text-sm font-semibold rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>सेवा व कल्याण प्रभाग में सदस्यता लें</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Remaining 3 Core Departments */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {otherDepts.map((dept) => {
          const Icon = getDeptIcon(dept.id);
          return (
            <article
              key={dept.id}
              className="bg-white border border-[#E6E0D6] rounded-2xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#FAF8F5] border border-[#E6E0D6] flex items-center justify-center text-[#0F2347] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#D96B08]">{dept.subtitle}</p>
                    <h3 className="text-lg font-semibold text-[#0F2347] leading-snug">
                      {dept.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-[#526075] leading-relaxed">{dept.description}</p>

                <ul className="space-y-2 pt-3 border-t border-[#E6E0D6]">
                  {dept.highlights.map((h, i) => (
                    <li key={i} className="text-xs text-[#172030] flex items-start gap-2">
                      <span className="text-[#D96B08] font-bold">·</span>
                      <span className="leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectDepartmentForMembership(dept.title)}
                className="w-full min-h-[44px] px-4 py-2 bg-[#0F2347] hover:bg-[#1B3668] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
              >
                इस प्रभाग हेतु आवेदन करें
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
};
