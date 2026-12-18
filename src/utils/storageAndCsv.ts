import { MemberRegistration, WelfareSchemeMeta } from '../types/foundation';
import { FlattenedScheme } from '../data/welfareSchemesData';

export const MEMBERSHIPS_STORAGE_KEY = 'mkf_memberships_v1';
export const ADMIN_PIN_HASH_STORAGE_KEY = 'mkf_admin_pin_hash_v1';
export const SCHEME_META_STORAGE_KEY = 'mkf_scheme_meta_v1';

// Pure JS SHA-256 implementation so password hashing works reliably in every environment
// including file:// Android WebView where crypto.subtle may not be exposed.
export function hashPasscodeSync(input: string): string {
  const bytes = new TextEncoder().encode(`mkf_salt_2026:${input}`);
  const K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ]);
  let H0 = 0x6a09e667;
  let H1 = 0xbb67ae85;
  let H2 = 0x3c6ef372;
  let H3 = 0xa54ff53a;
  let H4 = 0x510e527f;
  let H5 = 0x9b05688c;
  let H6 = 0x1f83d9ab;
  let H7 = 0x5be0cd19;

  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000) >>> 0, false);

  const rotr = (n: number, x: number) => (x >>> n) | (x << (32 - n));
  const W = new Uint32Array(64);

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      W[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(7, W[i - 15]) ^ rotr(18, W[i - 15]) ^ (W[i - 15] >>> 3);
      const s1 = rotr(17, W[i - 2]) ^ rotr(19, W[i - 2]) ^ (W[i - 2] >>> 10);
      W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
    }

    let a = H0;
    let b = H1;
    let c = H2;
    let d = H3;
    let e = H4;
    let f = H5;
    let g = H6;
    let h = H7;

    for (let i = 0; i < 64; i++) {
      const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
      const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    H0 = (H0 + a) >>> 0;
    H1 = (H1 + b) >>> 0;
    H2 = (H2 + c) >>> 0;
    H3 = (H3 + d) >>> 0;
    H4 = (H4 + e) >>> 0;
    H5 = (H5 + f) >>> 0;
    H6 = (H6 + g) >>> 0;
    H7 = (H7 + h) >>> 0;
  }

  return [H0, H1, H2, H3, H4, H5, H6, H7]
    .map((x) => x.toString(16).padStart(8, '0'))
    .join('');
}

export function loadMemberships(): MemberRegistration[] {
  try {
    const raw = localStorage.getItem(MEMBERSHIPS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveMemberships(list: MemberRegistration[]): void {
  localStorage.setItem(MEMBERSHIPS_STORAGE_KEY, JSON.stringify(list));
}

export function getAdminPinHash(): string | null {
  try {
    return localStorage.getItem(ADMIN_PIN_HASH_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function saveAdminPinHash(hash: string): void {
  localStorage.setItem(ADMIN_PIN_HASH_STORAGE_KEY, hash);
}

export function generateReceiptId(): string {
  const year = new Date().getFullYear();
  const randomCode = Math.floor(100000 + Math.random() * 900000);
  return `MKF-${year}-${randomCode}`;
}

export function exportMembershipsToCsv(members: MemberRegistration[]): void {
  const headers = [
    'रसीद संख्या (Receipt ID)',
    'पूरा नाम (Name)',
    'मोबाइल नंबर (Mobile)',
    'देश (Country)',
    'राज्य (State)',
    'जिला (District)',
    'तहसील (Tehsil)',
    'ग्राम / वार्ड (Village/Ward)',
    'पसंदीदा प्रभाग (Department)',
    'शाखा स्तर (Branch Tier)',
    'पंजीकरण दिनांक (Date)',
  ];

  const escapeCsv = (val: string) => {
    const str = String(val ?? '').replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = members.map((m) => [
    escapeCsv(m.id),
    escapeCsv(m.name),
    escapeCsv(m.mobile),
    escapeCsv(m.country),
    escapeCsv(m.state),
    escapeCsv(m.district),
    escapeCsv(m.tehsil),
    escapeCsv(m.villageOrWard),
    escapeCsv(m.department),
    escapeCsv(m.preferredTier),
    escapeCsv(m.createdAtFormatted),
  ]);

  const csvContent =
    '\uFEFF' + [headers.map(escapeCsv).join(','), ...rows.map((r) => r.join(','))].join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const dateStamp = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.setAttribute('download', `katyayani_foundation_members_${dateStamp}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function loadSchemeMeta(): Record<string, WelfareSchemeMeta> {
  try {
    const raw = localStorage.getItem(SCHEME_META_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveSchemeMeta(meta: Record<string, WelfareSchemeMeta>): void {
  localStorage.setItem(SCHEME_META_STORAGE_KEY, JSON.stringify(meta));
}

export function exportSchemesGoogleSheetCsv(
  schemes: FlattenedScheme[],
  metaMap: Record<string, WelfareSchemeMeta>,
  filenamePrefix = 'katyayani_210_schemes_google_sheet'
): void {
  const headers = [
    'क्रम संख्या',
    'श्रेणी',
    'योजना का नाम',
    'बजट (अनुमानित)',
    'प्रायोजक / CSR कंपनी',
    'स्थिति (प्रस्तावित / सक्रिय / पूर्ण)',
    'प्रभारी',
  ];

  const escapeCsv = (val: string) => {
    const str = String(val ?? '').replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = schemes.map((s) => {
    const meta = metaMap[s.code];
    return [
      escapeCsv(s.code),
      escapeCsv(s.categoryTitle),
      escapeCsv(s.name),
      escapeCsv(meta?.budget || ''),
      escapeCsv(meta?.csrSponsor || ''),
      escapeCsv(meta?.status || 'प्रस्तावित'),
      escapeCsv(meta?.inCharge || ''),
    ].join(',');
  });

  const csvContent =
    '\uFEFF' + [headers.map(escapeCsv).join(','), ...rows].join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const dateStamp = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.setAttribute('download', `${filenamePrefix}_${dateStamp}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
