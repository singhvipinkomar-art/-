import React, { useState } from 'react';
import {
  Smartphone,
  CheckCircle2,
  Copy,
  Check,
  Download,
  ExternalLink,
  ShieldCheck,
  FileCode2,
} from 'lucide-react';
import { FOUNDATION_INFO } from '../data/foundationData';
import { PWAInstallButton } from './PWAInstallButton';

interface PlayStoreKitViewProps {
  onDownloadStandaloneHtml: () => void;
}

const PACKAGE_NAME = 'org.katyayani.darbar';

const ASSETLINKS_SNIPPET = `[
  {
    "relation": ["delegate_permission/common.handle_all_urls"],
    "target": {
      "namespace": "android_app",
      "package_name": "${PACKAGE_NAME}",
      "sha256_cert_fingerprints": [
        "YOUR_GOOGLE_PLAY_APP_SIGNING_SHA256_FINGERPRINT"
      ]
    }
  }
]`;

const MAIN_ACTIVITY_KT = `package ${PACKAGE_NAME}

import android.annotation.SuppressLint
import android.os.Bundle
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.OnBackPressedCallback
import androidx.appcompat.app.AppCompatActivity
import android.content.Intent
import android.net.Uri

class MainActivity : AppCompatActivity() {
    private lateinit var webView: WebView

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        webView = WebView(this)
        setContentView(webView)

        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            allowFileAccess = true
            useWideViewPort = true
            loadWithOverviewMode = true
        }

        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(
                view: WebView?,
                request: WebResourceRequest?
            ): Boolean {
                val url = request?.url?.toString() ?: return false
                if (url.startsWith("tel:") || url.startsWith("mailto:") || url.startsWith("https://")) {
                    startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
                    return true
                }
                return false
            }
        }

        webView.loadUrl("file:///android_asset/index.html")

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (webView.canGoBack()) webView.goBack() else finish()
            }
        })
    }
}`;

const BUBBLEWRAP_COMMANDS = `npm install -g @bubblewrap/cli
bubblewrap init --manifest=https://YOUR_DOMAIN/manifest.webmanifest
bubblewrap build`;

export const PlayStoreKitView: React.FC<PlayStoreKitViewProps> = ({
  onDownloadStandaloneHtml,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      setCopiedKey(null);
    }
  };

  const readinessItems = [
    { label: 'Web App Manifest (manifest.webmanifest)', detail: 'नाम, हिंदी थीम, standalone मोड और ID कॉन्फ़िगर है।' },
    { label: 'Android Adaptive Icon (192 / 512 / Maskable)', detail: 'Google Play Store 512×512 PNG और सुरक्षित मार्जिन आइकन तैयार है।' },
    { label: 'ऑफ़लाइन Service Worker', detail: 'धीमे नेटवर्क पर भी ऐप व 210 योजनाएँ तुरंत खुलेंगी।' },
    { label: 'अनिवार्य गोपनीयता नीति (Privacy Policy)', detail: '/privacy-policy.html Play Console में सीधे पेस्ट करने के लिए तैयार है।' },
    { label: 'Digital Asset Links टेम्पलेट', detail: '/.well-known/assetlinks.json फ़ाइल शामिल है (फुल-स्क्रीन TWA के लिए)।' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E6E0D6] pb-5">
        <div>
          <p className="text-xs font-medium text-[#D96B08]">
            Google Play Store · Android App Bundle (.aab) तैयारी केंद्र
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#0F2347] mt-1">
            दरबार Android ऐप (Play Store किट)
          </h1>
        </div>
        <PWAInstallButton variant="primary" />
      </div>

      {/* App Identity & Store Assets */}
      <section className="bg-white border border-[#E6E0D6] rounded-2xl p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-3 flex flex-col items-center text-center gap-3">
          <img
            src="/pwa-512x512.png"
            alt="मां कात्यायनी फाउंडेशन Play Store ऐप आइकन"
            className="w-28 h-28 rounded-2xl border border-[#E6E0D6] shadow-sm object-cover"
          />
          <a
            href="/pwa-512x512.png"
            download="katyayani-playstore-icon-512.png"
            className="min-h-[40px] px-3.5 py-2 bg-[#FAF8F5] hover:bg-[#EDE8DF] border border-[#E6E0D6] text-[#0F2347] text-xs font-semibold rounded-xl inline-flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-[#D96B08]" />
            <span>512×512 आइकन डाउनलोड</span>
          </a>
        </div>

        <div className="lg:col-span-9 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-xs text-[#526075]">Play Store ऐप नाम</p>
              <p className="font-semibold text-[#0F2347] mt-0.5">{FOUNDATION_INFO.shortName}</p>
            </div>
            <div>
              <p className="text-xs text-[#526075]">सुझावित पैकेज ID</p>
              <p className="font-mono-num font-semibold text-[#D96B08] mt-0.5">{PACKAGE_NAME}</p>
            </div>
            <div>
              <p className="text-xs text-[#526075]">Privacy Policy पेज</p>
              <a
                href="/privacy-policy.html"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0F2347] hover:text-[#D96B08] inline-flex items-center gap-1 mt-0.5"
              >
                <span>/privacy-policy.html खोलें</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div>
              <p className="text-xs text-[#526075]">Asset Links फ़ाइल</p>
              <a
                href="/.well-known/assetlinks.json"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-num text-xs font-semibold text-[#0F2347] hover:text-[#D96B08] inline-flex items-center gap-1 mt-0.5"
              >
                <span>/.well-known/assetlinks.json</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="pt-3 border-t border-[#E6E0D6] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {readinessItems.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#0F2347]">{item.label}</p>
                  <p className="text-[#526075]">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step-by-Step Play Store Publishing Guide */}
      <section className="bg-[#0F2347] text-white rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2.5">
          <Smartphone className="w-5 h-5 text-[#F59E0B]" />
          <h2 className="text-xl font-semibold">Google Play Store पर डालने के 4 आसान चरण</h2>
        </div>

        <ol className="space-y-4 text-sm text-slate-200 leading-relaxed">
          <li className="flex items-start gap-3">
            <span className="w-7 h-7 rounded-lg bg-[#D96B08] text-white font-mono-num text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
              1
            </span>
            <div>
              <strong className="text-white">ऐप को लाइव HTTPS लिंक पर पब्लिश करें:</strong> इस ऐप को AI Studio के <em>Publish</em> बटन या अपने GitHub / Netlify से लाइव करें (उदा. <span className="font-mono-num text-xs text-[#F59E0B]">https://darbar.yourdomain.com</span>)।
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-7 h-7 rounded-lg bg-[#D96B08] text-white font-mono-num text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
              2
            </span>
            <div>
              <strong className="text-white">Play Store के लिए `.aab` फ़ाइल बनाएँ (सबसे आसान):</strong>{' '}
              <span className="font-semibold text-white">pwabuilder.com</span> खोलें → अपना लाइव HTTPS लिंक डालें → <em>Package for Stores</em> → <em>Android (Google Play)</em> चुनकर अपनी <strong>`.aab` (Android App Bundle)</strong> और <strong>signing key</strong> डाउनलोड करें।
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-7 h-7 rounded-lg bg-[#D96B08] text-white font-mono-num text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
              3
            </span>
            <div>
              <strong className="text-white">Google Play Console पर अपलोड करें:</strong>{' '}
              <span className="font-mono-num text-xs text-[#F59E0B]">play.google.com/console</span> पर डेवलपर अकाउंट ($25 एकमुश्त शुल्क) में नया ऐप बनाएँ, <strong>`.aab` फ़ाइल</strong>, <strong>512×512 आइकन</strong>, और Privacy Policy लिंक (<span className="font-mono-num text-xs">/privacy-policy.html</span>) जोड़ें।
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-7 h-7 rounded-lg bg-[#D96B08] text-white font-mono-num text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
              4
            </span>
            <div>
              <strong className="text-white">फुल-स्क्रीन वेरिफिकेशन (`assetlinks.json`):</strong> Play Console → <em>App integrity → App signing</em> से अपना <strong>SHA-256 fingerprint</strong> कॉपी करें और उसे <span className="font-mono-num text-xs">public/.well-known/assetlinks.json</span> में पेस्ट करके री-पब्लिश करें। इससे ऊपर का ब्राउज़र बार पूरी तरह हट जाएगा।
            </div>
          </li>
        </ol>

        <div className="pt-3 border-t border-white/15 flex flex-wrap items-center gap-3">
          <ShieldCheck className="w-4 h-4 text-[#F59E0B] shrink-0" />
          <p className="text-xs text-slate-200">
            <strong>Data Safety फ़ॉर्म उत्तर:</strong> कोई तृतीय-पक्ष डेटा संग्रह नहीं (No data shared with third parties), कोई विज्ञापन नहीं (Contains ads: No), समस्त सदस्यता डेटा डिवाइस के स्थानीय स्टोरेज में सुरक्षित रहता है।
          </p>
        </div>
      </section>

      {/* Code Snippets for Advanced Developers (TWA / Android Studio) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E6E0D6] rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#0F2347] inline-flex items-center gap-2">
              <FileCode2 className="w-4 h-4 text-[#D96B08]" />
              <span>assetlinks.json (Play Store TWA)</span>
            </h3>
            <button
              type="button"
              onClick={() => handleCopy('assetlinks', ASSETLINKS_SNIPPET)}
              className="min-h-[34px] px-3 py-1 bg-[#FAF8F5] border border-[#E6E0D6] rounded-lg text-xs font-semibold text-[#0F2347] inline-flex items-center gap-1 cursor-pointer"
            >
              {copiedKey === 'assetlinks' ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'assetlinks' ? 'कॉपी हुआ' : 'कॉपी करें'}</span>
            </button>
          </div>
          <pre className="bg-[#0F2347] text-slate-100 rounded-xl p-3.5 text-[11px] font-mono-num overflow-x-auto leading-relaxed">
            {ASSETLINKS_SNIPPET}
          </pre>

          <div className="pt-2 flex items-center justify-between gap-2">
            <h4 className="text-xs font-semibold text-[#0F2347]">Bubblewrap CLI (वैकल्पिक AAB बिल्ड)</h4>
            <button
              type="button"
              onClick={() => handleCopy('bubblewrap', BUBBLEWRAP_COMMANDS)}
              className="min-h-[32px] px-2.5 py-1 bg-[#FAF8F5] border border-[#E6E0D6] rounded-lg text-[11px] font-semibold text-[#0F2347] inline-flex items-center gap-1 cursor-pointer"
            >
              {copiedKey === 'bubblewrap' ? <Check className="w-3 h-3 text-emerald-700" /> : <Copy className="w-3 h-3" />}
              <span>{copiedKey === 'bubblewrap' ? 'कॉपी' : 'कॉपी'}</span>
            </button>
          </div>
          <pre className="bg-[#FAF8F5] border border-[#E6E0D6] text-[#0F2347] rounded-xl p-3 text-[11px] font-mono-num overflow-x-auto leading-relaxed">
            {BUBBLEWRAP_COMMANDS}
          </pre>
        </div>

        <div className="bg-white border border-[#E6E0D6] rounded-2xl p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#0F2347] inline-flex items-center gap-2">
              <FileCode2 className="w-4 h-4 text-[#D96B08]" />
              <span>Android Studio MainActivity.kt (ऑफ़लाइन APK)</span>
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onDownloadStandaloneHtml}
                className="min-h-[34px] px-2.5 py-1 bg-[#D96B08] text-white rounded-lg text-xs font-semibold cursor-pointer"
              >
                index.html डाउनलोड
              </button>
              <button
                type="button"
                onClick={() => handleCopy('kotlin', MAIN_ACTIVITY_KT)}
                className="min-h-[34px] px-3 py-1 bg-[#FAF8F5] border border-[#E6E0D6] rounded-lg text-xs font-semibold text-[#0F2347] inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === 'kotlin' ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'kotlin' ? 'कॉपी हुआ' : 'कॉपी करें'}</span>
              </button>
            </div>
          </div>
          <pre className="bg-[#0F2347] text-slate-100 rounded-xl p-3.5 text-[11px] font-mono-num overflow-x-auto max-h-[280px] leading-relaxed">
            {MAIN_ACTIVITY_KT}
          </pre>
        </div>
      </div>
    </div>
  );
};
