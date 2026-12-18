import React, { useState } from 'react';
import {
  Home,
  GitBranch,
  Layers,
  UserPlus,
  ShieldCheck,
  Phone,
  Lock,
  Download,
  ClipboardList,
  Smartphone,
} from 'lucide-react';
import { FOUNDATION_INFO } from './data/foundationData';
import { MemberRegistration, TabId } from './types/foundation';
import { loadMemberships, saveMemberships } from './utils/storageAndCsv';
import { buildStandaloneHtml } from './utils/standaloneHtmlGenerator';
import { EmblemSvg } from './components/EmblemSvg';
import { HomeView } from './components/HomeView';
import { BranchesView } from './components/BranchesView';
import { DepartmentsView } from './components/DepartmentsView';
import { SchemesView } from './components/SchemesView';
import { MembershipView } from './components/MembershipView';
import { LeadershipGovernanceView } from './components/LeadershipGovernanceView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { PlayStoreKitView } from './components/PlayStoreKitView';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [registrations, setRegistrations] = useState<MemberRegistration[]>(() =>
    loadMemberships()
  );
  const [preselectedDepartment, setPreselectedDepartment] = useState<string | undefined>(
    undefined
  );
  const [preselectedTier, setPreselectedTier] = useState<string | undefined>(undefined);

  const navigateTo = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRegisterMember = (newMember: MemberRegistration) => {
    const updated = [newMember, ...registrations];
    setRegistrations(updated);
    saveMemberships(updated);
  };

  const handleDeleteRegistration = (id: string) => {
    const updated = registrations.filter((m) => m.id !== id);
    setRegistrations(updated);
    saveMemberships(updated);
  };

  const handleApplyForTier = (tierTitle: string) => {
    setPreselectedTier(tierTitle);
    navigateTo('membership');
  };

  const handleSelectDeptForMembership = (deptTitle: string) => {
    setPreselectedDepartment(deptTitle);
    navigateTo('membership');
  };

  const handleDownloadStandaloneHtml = () => {
    const html = buildStandaloneHtml();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'index.html');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const desktopNavLinks: { id: TabId; label: string }[] = [
    { id: 'home', label: 'होम' },
    { id: 'branches', label: '6-स्तरीय ढांचा' },
    { id: 'schemes', label: '210 योजनाएँ' },
    { id: 'departments', label: 'प्रभाग' },
    { id: 'leadership', label: 'नेतृत्व व नियम' },
  ];

  const mobileBottomTabs: {
    id: TabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'home', label: 'होम', icon: Home },
    { id: 'branches', label: 'शाखाएं', icon: GitBranch },
    { id: 'schemes', label: '210 योजनाएँ', icon: ClipboardList },
    { id: 'membership', label: 'सदस्यता', icon: UserPlus },
    { id: 'leadership', label: 'नेतृत्व/नियम', icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#172030]">
      {/* Desktop 3-Zone Top Bar (Brand — 5 Nav Links — 1 Primary CTA) */}
      <header className="hidden md:block sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E6E0D6]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="font-display text-lg font-bold tracking-tight text-[#0F2347] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {FOUNDATION_INFO.shortName}
          </button>

          <nav className="flex items-center gap-6 text-sm font-medium" aria-label="मुख्य नेविगेशन">
            {desktopNavLinks.map((link) => {
              const isActive =
                activeTab === link.id ||
                (link.id === 'leadership' && activeTab === 'governance');
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => navigateTo(link.id)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#D96B08] border-[#D96B08] font-semibold'
                      : 'text-[#526075] border-transparent hover:text-[#0F2347]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => navigateTo('membership')}
            className="min-h-[40px] px-4 py-2 bg-[#D96B08] hover:bg-[#B85604] text-white text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            सदस्यता लें
          </button>
        </div>
      </header>

      {/* Compact Mobile Top App Bar (52px) */}
      <header className="md:hidden sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E6E0D6]">
        <div className="px-4 h-[52px] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2.5 min-w-0 cursor-pointer"
          >
            <EmblemSvg className="w-8 h-8 shrink-0" />
            <span className="font-display text-sm font-bold text-[#0F2347] truncate">
              {FOUNDATION_INFO.shortName}
            </span>
          </button>

          <a
            href={`tel:+91${FOUNDATION_INFO.contactPhone}`}
            className="min-h-[40px] px-3 py-1.5 bg-[#FAF8F5] border border-[#E6E0D6] rounded-lg text-xs font-semibold text-[#0F2347] inline-flex items-center gap-1.5 shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-[#D96B08]" />
            <span className="font-mono-num">{FOUNDATION_INFO.contactPhone}</span>
          </a>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 pb-24 md:pb-12">
        {activeTab === 'home' && (
          <HomeView
            onNavigate={navigateTo}
            totalRegistrations={registrations.length}
          />
        )}

        {activeTab === 'branches' && (
          <BranchesView onApplyForTier={handleApplyForTier} />
        )}

        {activeTab === 'schemes' && <SchemesView />}

        {activeTab === 'departments' && (
          <DepartmentsView
            onSelectDepartmentForMembership={handleSelectDeptForMembership}
          />
        )}

        {activeTab === 'membership' && (
          <MembershipView
            registrations={registrations}
            onRegisterMember={handleRegisterMember}
            preselectedDepartment={preselectedDepartment}
            preselectedTier={preselectedTier}
          />
        )}

        {(activeTab === 'leadership' || activeTab === 'governance') && (
          <LeadershipGovernanceView
            focusSection={activeTab}
            onDownloadStandaloneHtml={handleDownloadStandaloneHtml}
          />
        )}

        {activeTab === 'admin' && (
          <AdminDashboardView
            registrations={registrations}
            onDeleteRegistration={handleDeleteRegistration}
          />
        )}

        {activeTab === 'playstore' && (
          <PlayStoreKitView
            onDownloadStandaloneHtml={handleDownloadStandaloneHtml}
          />
        )}
      </main>

      {/* Institutional Footer */}
      <footer className="bg-white border-t border-[#E6E0D6] pb-20 md:pb-6 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#526075]">
          <div className="space-y-1">
            <p className="font-semibold text-[#0F2347]">{FOUNDATION_INFO.fullName}</p>
            <p>
              {FOUNDATION_INFO.operationalCenter.label}: {FOUNDATION_INFO.operationalCenter.address} ·{' '}
              संपर्क:{' '}
              <span className="font-mono-num">
                {FOUNDATION_INFO.contactPhone} / {FOUNDATION_INFO.secondaryPhone}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <PWAInstallButton variant="compact" />

            <button
              type="button"
              onClick={() => navigateTo('playstore')}
              className="min-h-[40px] inline-flex items-center gap-1.5 font-semibold text-[#D96B08] hover:text-[#B85604] cursor-pointer"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Play Store ऐप किट</span>
            </button>

            <a
              href="/privacy-policy.html"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center font-medium text-[#526075] hover:text-[#0F2347]"
            >
              गोपनीयता नीति
            </a>

            <button
              type="button"
              onClick={() => navigateTo('departments')}
              className="min-h-[40px] inline-flex items-center gap-1.5 font-medium text-[#0F2347] hover:text-[#D96B08] cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>मुख्य प्रभाग</span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('admin')}
              className="min-h-[40px] inline-flex items-center gap-1.5 font-semibold text-[#0F2347] hover:text-[#D96B08] cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>प्रशासन डैशबोर्ड (Admin)</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadStandaloneHtml}
              className="min-h-[40px] inline-flex items-center gap-1.5 font-medium text-[#526075] hover:text-[#0F2347] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>सिंगल-फ़ाइल index.html डाउनलोड</span>
            </button>
          </div>
        </div>
      </footer>

      <OfflineIndicator />

      {/* Mobile Fixed Bottom Tab Bar */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E6E0D6] grid grid-cols-5 h-14 no-print"
        aria-label="मोबाइल टैब नेविगेशन"
      >
        {mobileBottomTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive =
            activeTab === tab.id ||
            (tab.id === 'leadership' && activeTab === 'governance');
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => navigateTo(tab.id)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                isActive ? 'text-[#D96B08] font-semibold' : 'text-[#526075]'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] leading-tight whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
