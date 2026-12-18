import React, { useState, useMemo } from 'react';
import {
  Lock,
  Unlock,
  Download,
  Search,
  Trash2,
  KeyRound,
  Eye,
  X,
  Users,
  MapPin,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { DEPARTMENTS } from '../data/foundationData';
import { MemberRegistration } from '../types/foundation';
import {
  exportMembershipsToCsv,
  getAdminPinHash,
  hashPasscodeSync,
  saveAdminPinHash,
} from '../utils/storageAndCsv';

interface AdminDashboardViewProps {
  registrations: MemberRegistration[];
  onDeleteRegistration: (id: string) => void;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  registrations,
  onDeleteRegistration,
}) => {
  const [storedHash, setStoredHash] = useState<string | null>(() => getAdminPinHash());
  const [isUnlocked, setIsUnlocked] = useState(false);

  // Setup / Login state
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  // Change password state
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [pwChangeMessage, setPwChangeMessage] = useState<string | null>(null);

  // Filter / Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('ALL');
  const [inspectedMember, setInspectedMember] = useState<MemberRegistration | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const handleFirstTimeSetup = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passwordInput.trim().length < 6) {
      setAuthError('सुरक्षा हेतु पासवर्ड कम से कम 6 अक्षरों या अंकों का रखें।');
      return;
    }
    if (passwordInput !== confirmPasswordInput) {
      setAuthError('दोनों पासवर्ड मेल नहीं खा रहे हैं। कृपया पुनः जांचें।');
      return;
    }
    const newHash = hashPasscodeSync(passwordInput);
    saveAdminPinHash(newHash);
    setStoredHash(newHash);
    setPasswordInput('');
    setConfirmPasswordInput('');
    setIsUnlocked(true);
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!storedHash) return;
    const candidateHash = hashPasscodeSync(passwordInput);
    if (candidateHash !== storedHash) {
      setAuthError('अमान्य पासवर्ड। केवल अधिकृत शीर्ष नेतृत्व ही प्रवेश कर सकता है।');
      return;
    }
    setPasswordInput('');
    setIsUnlocked(true);
  };

  const handleLockDashboard = () => {
    setIsUnlocked(false);
    setPasswordInput('');
    setAuthError(null);
    setShowChangePassword(false);
    setInspectedMember(null);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPwChangeMessage(null);
    if (!storedHash || hashPasscodeSync(currentPw) !== storedHash) {
      setPwChangeMessage('वर्तमान पासवर्ड गलत है।');
      return;
    }
    if (newPw.trim().length < 6) {
      setPwChangeMessage('नया पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।');
      return;
    }
    const nextHash = hashPasscodeSync(newPw);
    saveAdminPinHash(nextHash);
    setStoredHash(nextHash);
    setCurrentPw('');
    setNewPw('');
    setPwChangeMessage('प्रशासन पासवर्ड सफलतापूर्वक अपडेट हो गया।');
  };

  const filteredRegistrations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return registrations.filter((m) => {
      const matchesDept = deptFilter === 'ALL' || m.department === deptFilter;
      if (!matchesDept) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.mobile.toLowerCase().includes(q) ||
        m.id.toLowerCase().includes(q) ||
        m.district.toLowerCase().includes(q) ||
        m.tehsil.toLowerCase().includes(q) ||
        m.villageOrWard.toLowerCase().includes(q) ||
        m.state.toLowerCase().includes(q)
      );
    });
  }, [registrations, searchQuery, deptFilter]);

  const stats = useMemo(() => {
    const districts = new Set(registrations.map((r) => r.district.trim()).filter(Boolean));
    const deptCounts: Record<string, number> = {};
    registrations.forEach((r) => {
      deptCounts[r.department] = (deptCounts[r.department] || 0) + 1;
    });
    const topDept =
      Object.entries(deptCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'कोई डेटा नहीं';

    return {
      total: registrations.length,
      uniqueDistricts: districts.size,
      topDepartment: topDept,
    };
  }, [registrations]);

  // Locked Screen
  if (!isUnlocked) {
    return (
      <div className="max-w-lg mx-auto py-6">
        <div className="bg-white border border-[#E6E0D6] rounded-2xl overflow-hidden shadow-sm">
          <div className="bg-[#0F2347] text-white p-6 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-white/10 text-[#F59E0B] flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#F59E0B] font-semibold">शीर्ष नेतृत्व सुरक्षा द्वार</p>
              <h1 className="text-xl font-semibold mt-0.5">प्रशासन डैशबोर्ड (Admin)</h1>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-5">
            {!storedHash ? (
              <form onSubmit={handleFirstTimeSetup} className="space-y-4">
                <div className="bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl p-4 text-xs sm:text-sm text-[#526075] leading-relaxed">
                  प्रथम बार उपयोग: कृपया इस डिवाइस पर प्रशासन डैशबोर्ड को सुरक्षित रखने के लिए अपना
                  निजी एडमिन पासवर्ड सेट करें। यह पासवर्ड एन्क्रिप्टेड रूप में सेव होगा।
                </div>

                {authError && (
                  <div role="alert" className="bg-red-50 border border-red-200 text-red-800 text-xs rounded-xl p-3">
                    {authError}
                  </div>
                )}

                <div>
                  <label htmlFor="setup-pw" className="block text-xs font-semibold text-[#0F2347] mb-1.5">
                    नया प्रशासन पासवर्ड (कम से कम 6 अक्षर)
                  </label>
                  <input
                    id="setup-pw"
                    type="password"
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="नया पासवर्ड दर्ज करें"
                    className="w-full min-h-[44px] px-3.5 py-2 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl text-sm focus:outline-none focus:border-[#D96B08]"
                  />
                </div>

                <div>
                  <label htmlFor="setup-pw-confirm" className="block text-xs font-semibold text-[#0F2347] mb-1.5">
                    पासवर्ड की पुष्टि करें
                  </label>
                  <input
                    id="setup-pw-confirm"
                    type="password"
                    required
                    value={confirmPasswordInput}
                    onChange={(e) => setConfirmPasswordInput(e.target.value)}
                    placeholder="पासवर्ड दोबारा दर्ज करें"
                    className="w-full min-h-[44px] px-3.5 py-2 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl text-sm focus:outline-none focus:border-[#D96B08]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[46px] px-5 py-2.5 bg-[#D96B08] hover:bg-[#B85604] text-white text-sm font-semibold rounded-xl transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>पासवर्ड सेट करें व डैशबोर्ड खोलें</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleUnlock} className="space-y-4">
                <p className="text-sm text-[#526075] leading-relaxed">
                  LocalStorage में सहेजे गए सभी सदस्यता आवेदन देखने और CSV फ़ाइल एक्सपोर्ट करने के लिए
                  प्रशासन पासवर्ड दर्ज करें।
                </p>

                {authError && (
                  <div role="alert" className="bg-red-50 border border-red-200 text-red-800 text-xs rounded-xl p-3">
                    {authError}
                  </div>
                )}

                <div>
                  <label htmlFor="admin-pw" className="block text-xs font-semibold text-[#0F2347] mb-1.5">
                    प्रशासन पासवर्ड
                  </label>
                  <input
                    id="admin-pw"
                    type="password"
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="पासवर्ड दर्ज करें"
                    className="w-full min-h-[44px] px-3.5 py-2 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl text-sm focus:outline-none focus:border-[#D96B08]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[46px] px-5 py-2.5 bg-[#0F2347] hover:bg-[#1B3668] text-white text-sm font-semibold rounded-xl transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Unlock className="w-4 h-4" />
                  <span>डैशबोर्ड अनलॉक करें</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Admin Top Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E6E0D6] pb-5">
        <div>
          <p className="text-xs font-medium text-[#D96B08]">
            अधिकृत नेतृत्व पैनल · LocalStorage सदस्यता अभिलेख
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#0F2347] mt-1">
            प्रशासन डैशबोर्ड (Admin Dashboard)
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={filteredRegistrations.length === 0}
            onClick={() => exportMembershipsToCsv(filteredRegistrations)}
            className="min-h-[44px] px-4 py-2 bg-[#D96B08] hover:bg-[#B85604] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>CSV एक्सपोर्ट करें ({filteredRegistrations.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setShowChangePassword((prev) => !prev)}
            className="min-h-[44px] px-3.5 py-2 bg-white hover:bg-[#FAF8F5] border border-[#E6E0D6] text-[#0F2347] text-xs font-semibold rounded-xl transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <KeyRound className="w-4 h-4" />
            <span>पासवर्ड बदलें</span>
          </button>

          <button
            type="button"
            onClick={handleLockDashboard}
            className="min-h-[44px] px-3.5 py-2 bg-[#0F2347] hover:bg-[#1B3668] text-white text-xs font-semibold rounded-xl transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Lock className="w-4 h-4" />
            <span>लॉक करें</span>
          </button>
        </div>
      </div>

      {/* Inline Change Password Drawer */}
      {showChangePassword && (
        <form
          onSubmit={handleChangePassword}
          className="bg-white border border-[#E6E0D6] rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
        >
          <div>
            <label htmlFor="cur-pw" className="block text-xs font-semibold text-[#0F2347] mb-1">
              वर्तमान पासवर्ड
            </label>
            <input
              id="cur-pw"
              type="password"
              required
              value={currentPw}
              onChange={(e) => setCurrentPw(e.target.value)}
              className="w-full min-h-[42px] px-3 py-1.5 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl text-sm"
            />
          </div>
          <div>
            <label htmlFor="new-pw" className="block text-xs font-semibold text-[#0F2347] mb-1">
              नया पासवर्ड
            </label>
            <input
              id="new-pw"
              type="password"
              required
              value={newPw}
              onChange={(e) => setNewPw(e.target.value)}
              className="w-full min-h-[42px] px-3 py-1.5 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl text-sm"
            />
          </div>
          <button
            type="submit"
            className="min-h-[42px] px-4 py-2 bg-[#0F2347] text-white text-xs font-semibold rounded-xl cursor-pointer"
          >
            पासवर्ड अपडेट करें
          </button>
          {pwChangeMessage && (
            <p className="text-xs font-medium text-[#D96B08] sm:col-span-4">{pwChangeMessage}</p>
          )}
        </form>
      )}

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-[#E6E0D6] rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#526075]">कुल पंजीकृत सदस्य</p>
            <p className="text-2xl font-bold text-[#0F2347] font-mono-num mt-1">{stats.total}</p>
          </div>
          <Users className="w-6 h-6 text-[#D96B08]" />
        </div>

        <div className="bg-white border border-[#E6E0D6] rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#526075]">पंजीकृत जिलों की संख्या</p>
            <p className="text-2xl font-bold text-[#0F2347] font-mono-num mt-1">
              {stats.uniqueDistricts}
            </p>
          </div>
          <MapPin className="w-6 h-6 text-[#0F2347]" />
        </div>

        <div className="bg-white border border-[#E6E0D6] rounded-2xl p-5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-[#526075]">प्रमुख चयनित प्रभाग</p>
            <p className="text-sm font-semibold text-[#0F2347] mt-1.5 truncate">
              {stats.topDepartment}
            </p>
          </div>
          <Layers className="w-6 h-6 text-[#D96B08] shrink-0" />
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white border border-[#E6E0D6] rounded-2xl p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#526075] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="नाम, मोबाइल, रसीद क्रमांक, जिला या ग्राम से खोजें..."
            className="w-full min-h-[44px] pl-10 pr-4 py-2 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl text-sm text-[#172030] focus:outline-none focus:border-[#D96B08]"
          />
        </div>

        <select
          value={deptFilter}
          onChange={(e) => setDeptFilter(e.target.value)}
          aria-label="प्रभाग द्वारा फ़िल्टर करें"
          className="min-h-[44px] px-3.5 py-2 bg-[#FAF8F5] border border-[#E6E0D6] rounded-xl text-sm text-[#172030] focus:outline-none focus:border-[#D96B08]"
        >
          <option value="ALL">सभी प्रभाग</option>
          {DEPARTMENTS.map((dept) => (
            <option key={dept.id} value={dept.title}>
              {dept.title}
            </option>
          ))}
        </select>
      </div>

      {/* Registrations List / Table */}
      {filteredRegistrations.length === 0 ? (
        <div className="bg-white border border-[#E6E0D6] rounded-2xl p-10 text-center space-y-2">
          <p className="text-base font-semibold text-[#0F2347]">कोई पंजीकरण रिकॉर्ड उपलब्ध नहीं है</p>
          <p className="text-xs text-[#526075]">
            सदस्यता फ़ॉर्म से सबमिट किए गए सभी आवेदन स्वतः यहाँ दिखाई देंगे और CSV के रूप में डाउनलोड किए जा सकेंगे।
          </p>
        </div>
      ) : (
        <div className="bg-white border border-[#E6E0D6] rounded-2xl overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAF8F5] border-b border-[#E6E0D6] text-xs font-semibold text-[#526075]">
                  <th className="py-3.5 px-4">रसीद क्रमांक</th>
                  <th className="py-3.5 px-4">नाम व मोबाइल</th>
                  <th className="py-3.5 px-4">क्षेत्रीय पता</th>
                  <th className="py-3.5 px-4">प्रभाग व स्तर</th>
                  <th className="py-3.5 px-4">पंजीकरण दिनांक</th>
                  <th className="py-3.5 px-4 text-right">क्रियाएं</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E0D6] text-sm">
                {filteredRegistrations.map((member) => (
                  <tr key={member.id} className="hover:bg-[#FAF8F5]/70">
                    <td className="py-3.5 px-4 font-mono-num text-xs font-semibold text-[#D96B08] whitespace-nowrap">
                      {member.id}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-[#0F2347]">{member.name}</p>
                      <p className="text-xs font-mono-num text-[#526075]">{member.mobile}</p>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#172030]">
                      <p>
                        {member.villageOrWard}, {member.tehsil}
                      </p>
                      <p className="text-[#526075]">
                        {member.district}, {member.state}, {member.country}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-xs">
                      <p className="font-medium text-[#0F2347]">{member.department}</p>
                      <p className="text-[#526075]">{member.preferredTier}</p>
                    </td>
                    <td className="py-3.5 px-4 text-xs font-mono-num text-[#526075]">
                      {member.createdAtFormatted}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setInspectedMember(member)}
                          className="min-h-[38px] px-2.5 py-1.5 bg-[#FAF8F5] hover:bg-[#EDE8DF] border border-[#E6E0D6] rounded-lg text-xs font-medium text-[#0F2347] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>देखें</span>
                        </button>
                        {pendingDeleteId === member.id ? (
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteRegistration(member.id);
                              setPendingDeleteId(null);
                            }}
                            className="min-h-[38px] px-2.5 py-1.5 bg-red-600 text-white rounded-lg text-xs font-semibold cursor-pointer"
                          >
                            पुष्टि करें
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPendingDeleteId(member.id)}
                            aria-label={`${member.name} का रिकॉर्ड हटाएं`}
                            className="min-h-[38px] min-w-[38px] flex items-center justify-center text-[#526075] hover:text-red-700 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards */}
          <div className="lg:hidden divide-y divide-[#E6E0D6]">
            {filteredRegistrations.map((member) => (
              <div key={member.id} className="p-4 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#0F2347]">{member.name}</p>
                    <p className="text-xs font-mono-num text-[#526075]">
                      {member.mobile} · {member.id}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setInspectedMember(member)}
                    className="min-h-[40px] px-3 py-1.5 bg-[#FAF8F5] border border-[#E6E0D6] rounded-lg text-xs font-medium text-[#0F2347] shrink-0"
                  >
                    विवरण
                  </button>
                </div>

                <p className="text-xs text-[#526075]">
                  {member.villageOrWard}, {member.tehsil}, {member.district}, {member.state}
                </p>
                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="font-medium text-[#D96B08]">{member.department}</span>
                  {pendingDeleteId === member.id ? (
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteRegistration(member.id);
                        setPendingDeleteId(null);
                      }}
                      className="text-red-700 font-semibold"
                    >
                      हटाने की पुष्टि करें
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPendingDeleteId(member.id)}
                      className="text-[#526075] hover:text-red-700"
                    >
                      हटाएं
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Inspected Member Detail Modal */}
      {inspectedMember && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-[#E6E0D6] rounded-2xl max-w-lg w-full overflow-hidden shadow-xl">
            <div className="bg-[#0F2347] text-white px-5 py-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-[#F59E0B] font-mono-num">{inspectedMember.id}</p>
                <h3 className="text-lg font-semibold">{inspectedMember.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectedMember(null)}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center text-white hover:text-[#F59E0B] cursor-pointer"
                aria-label="बंद करें"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-3 text-sm">
              <p>
                <span className="text-[#526075]">मोबाइल:</span>{' '}
                <strong className="font-mono-num">{inspectedMember.mobile}</strong>
              </p>
              <p>
                <span className="text-[#526075]">प्रभाग:</span>{' '}
                <strong className="text-[#D96B08]">{inspectedMember.department}</strong>
              </p>
              <p>
                <span className="text-[#526075]">शाखा स्तर:</span>{' '}
                <strong>{inspectedMember.preferredTier}</strong>
              </p>
              <p>
                <span className="text-[#526075]">पता:</span>{' '}
                {inspectedMember.villageOrWard}, तहसील {inspectedMember.tehsil}, जिला{' '}
                {inspectedMember.district}, {inspectedMember.state}, {inspectedMember.country}
              </p>
              <p>
                <span className="text-[#526075]">पंजीकरण तिथि:</span>{' '}
                <span className="font-mono-num">{inspectedMember.createdAtFormatted}</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
