export type TabId =
  | 'home'
  | 'leadership'
  | 'branches'
  | 'departments'
  | 'schemes'
  | 'membership'
  | 'governance'
  | 'admin'
  | 'playstore';

export interface BranchTier {
  level: number;
  id: string;
  hindiTitle: string;
  englishTitle: string;
  scopeSummary: string;
  keyResponsibilities: string[];
  reportingTo: string;
  governanceNote: string;
}

export interface DepartmentItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

export interface LeadershipProfile {
  id: string;
  name: string;
  designation: string;
  authoritySummary: string;
  responsibilities: string[];
}

export interface MemberRegistration {
  id: string;
  name: string;
  mobile: string;
  country: string;
  state: string;
  district: string;
  tehsil: string;
  villageOrWard: string;
  department: string;
  preferredTier: string;
  createdAtIso: string;
  createdAtFormatted: string;
}

export interface WelfareCategory {
  id: number;
  rangeLabel: string;
  title: string;
  schemes: string[];
}

export interface WelfareSchemeMeta {
  budget: string;
  csrSponsor: string;
  status: 'प्रस्तावित' | 'सक्रिय' | 'पूर्ण';
  inCharge: string;
}
