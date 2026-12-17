'use client';

import React from 'react';
import type {
  LandingPageDoc,
  LandingThemeColor,
  LandingLayoutMode,
} from '@/lib/landingPageTypes';
import { CITY_COORDINATES } from '@/lib/geo';
import {
  Upload,
  Wand2,
  Layout,
  Image as ImageIcon,
  Check,
  X,
  EyeOff,
  MessageCircle,
} from 'lucide-react';

const PRESET_HERO_IMAGES = [
  {
    url: '/images/landing-hero-mamah.svg',
    label: 'עיצוב גרפי ממ״ח',
  },
  {
    url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200&auto=format&fit=crop&q=80',
    label: 'כיתת לימוד',
  },
  {
    url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&auto=format&fit=crop&q=80',
    label: 'בית ספר וקהילה',
  },
  {
    url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&auto=format&fit=crop&q=80',
    label: 'למידה וחינוך',
  },
  {
    url: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=1200&auto=format&fit=crop&q=80',
    label: 'שיעור והדרכה',
  },
];

interface HeaderEditorProps {
  page: LandingPageDoc;
  uploadingImageFor: string | null;
  onChange: (updated: LandingPageDoc) => void;
  onUploadHero: (file: File) => void;
  onGenerateShortSlug: () => void;
}

export function LandingPageHeaderEditor({
  page,
  uploadingImageFor,
  onChange,
  onUploadHero,
  onGenerateShortSlug,
}: HeaderEditorProps) {
  const showWhatsapp = page.showWhatsapp !== false;

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <h2 className="text-lg font-black text-brand-navy flex items-center gap-2">
          <Layout className="w-5 h-5" />
          <span>1. הגדרות ראשיות וכותרות הדף (Hero)</span>
        </h2>
        <select
          value={page.status}
          onChange={(e) =>
            onChange({
              ...page,
              status: e.target.value as 'published' | 'draft',
            })
          }
          className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold bg-slate-50"
        >
          <option value="published">סטטוס: פעיל (מפורסם)</option>
          <option value="draft">סטטוס: טיוטה</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2 space-y-1.5">
          <label className="text-xs font-bold text-slate-700 block">
            כותרת ראשית של דף הנחיתה *
          </label>
          <input
            type="text"
            value={page.title}
            onChange={(e) => onChange({ ...page, title: e.target.value })}
            className="w-full p-3 rounded-xl border border-slate-200 text-sm font-bold focus:border-brand-navy outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
            <span>מזהה קישור (Slug) *</span>
            <button
              type="button"
              onClick={onGenerateShortSlug}
              className="text-[11px] text-brand-navy hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Wand2 className="w-3 h-3" />
              <span>צור קוד קצר (כמו Tofsy)</span>
            </button>
          </label>
          <div
            className="flex items-center rounded-xl border border-slate-200 overflow-hidden bg-slate-50"
            dir="ltr"
          >
            <span className="px-3 py-3 text-xs text-slate-400 bg-slate-100 border-r border-slate-200 font-mono">
              /lp/
            </span>
            <input
              type="text"
              value={page.slug}
              onChange={(e) => onChange({ ...page, slug: e.target.value })}
              className="w-full p-3 text-sm font-mono bg-white outline-none"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 block">
            תגית עליונה (Badge)
          </label>
          <input
            type="text"
            value={page.badge || ''}
            onChange={(e) => onChange({ ...page, badge: e.target.value })}
            placeholder="למשל: רישום פתוח לשנת תשפ״ז"
            className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:border-brand-navy outline-none"
          />
        </div>

        <div className="sm:col-span-2 space-y-1.5">
          <label className="text-xs font-bold text-slate-700 block">
            עיר / יישוב יעד (לסינון בדף הניהול - אופציונלי)
          </label>
          <input
            type="text"
            list="landing-page-cities-list"
            value={page.city || ''}
            onChange={(e) => onChange({ ...page, city: e.target.value })}
            placeholder="למשל: נתניה, בית שמש, ירושלים (השאירו ריק לדף ארצי)"
            className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:border-brand-navy outline-none"
          />
          <datalist id="landing-page-cities-list">
            {Object.keys(CITY_COORDINATES)
              .sort((a, b) => a.localeCompare(b, 'he'))
              .map((c) => (
                <option key={c} value={c} />
              ))}
          </datalist>
        </div>

        <div className="sm:col-span-2 space-y-1.5">
          <label className="text-xs font-bold text-slate-700 block">
            תת-כותרת / פסקת פתיחה
          </label>
          <textarea
            rows={2}
            value={page.subtitle || ''}
            onChange={(e) => onChange({ ...page, subtitle: e.target.value })}
            className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:border-brand-navy outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 block">
            טקסט כפתור קריאה לפעולה בראש הדף (Hero CTA)
          </label>
          <input
            type="text"
            value={page.heroCtaText || ''}
            onChange={(e) => onChange({ ...page, heroCtaText: e.target.value })}
            placeholder="להרשמה מהירה וליווי אישי"
            className="w-full p-3 rounded-xl border border-slate-200 text-sm font-bold focus:border-brand-navy outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 block">
            נקודות אמון מתחת לכפתור (מופרדות בפסיק)
          </label>
          <input
            type="text"
            value={(page.heroHighlights || []).join(', ')}
            onChange={(e) =>
              onChange({
                ...page,
                heroHighlights: e.target.value
                  .split(',')
                  .map((s) => s.trim())
                  .filter(Boolean),
              })
            }
            placeholder="ליווי אישי ללא עלות, מענה תוך 24 שעות, סודיות מלאה"
            className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:border-brand-navy outline-none"
          />
        </div>

        <div className="sm:col-span-2 space-y-1.5">
          <label className="text-xs font-bold text-slate-700 block">
            שורת מדדים והוכחה חברתית (כל מדד בשורה: מספר | תיאור)
          </label>
          <textarea
            rows={3}
            value={(page.statsBar || [])
              .map((s) => `${s.value} | ${s.label}`)
              .join('\n')}
            onChange={(e) =>
              onChange({
                ...page,
                statsBar: e.target.value
                  .split('\n')
                  .map((line) => line.trim())
                  .filter(Boolean)
                  .map((line) => {
                    const [value, ...rest] = line.split('|');
                    return {
                      value: (value || '').trim(),
                      label: rest.join('|').trim(),
                    };
                  }),
              })
            }
            placeholder={'88+ | מוסדות ממ״ח רשמיים\n18,500+ | תלמידים ותלמידות'}
            className="w-full p-3 rounded-xl border border-slate-200 text-xs font-mono bg-slate-50 focus:border-brand-navy outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 block">
            ערכת צבעים (Theme)
          </label>
          <select
            value={page.themeColor}
            onChange={(e) =>
              onChange({
                ...page,
                themeColor: e.target.value as LandingThemeColor,
              })
            }
            className="w-full p-3 rounded-xl border border-slate-200 text-sm bg-white"
          >
            <option value="navy">כחול ממ״ח רשמי (Navy & Gold)</option>
            <option value="purple">סגול מלכותי (Purple)</option>
            <option value="cyan">תכלת מודרני (Cyan)</option>
            <option value="green">ירוק צמיחה (Green)</option>
            <option value="orange">כתום אנרגטי (Orange)</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 block">
            סגנון מעטפת העמוד
          </label>
          <select
            value={page.layoutMode}
            onChange={(e) =>
              onChange({
                ...page,
                layoutMode: e.target.value as LandingLayoutMode,
              })
            }
            className="w-full p-3 rounded-xl border border-slate-200 text-sm bg-white"
          >
            <option value="standalone">
              דף נחיתה עצמאי ממוקד (בסגנון Tofsy - מומלץ לקמפיינים)
            </option>
            <option value="site_shell">
              משולב באתר המלא (כולל תפריט עליון ופוטר מלא)
            </option>
          </select>
        </div>

        {/* Hide Association Branding Toggle */}
        <div className="sm:col-span-2 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 space-y-2">
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={Boolean(page.hideBranding)}
              onChange={(e) =>
                onChange({ ...page, hideBranding: e.target.checked })
              }
              className="mt-1 w-4 h-4 rounded accent-[#111847]"
            />
            <div className="space-y-0.5">
              <div className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                <EyeOff className="w-4 h-4 text-slate-600" />
                <span>הצג ללא פרטי הזיהוי של אגודת ידידי הממ״ח</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                מסתיר את הלוגו, שם האגודה (&quot;אגודת ידידי הממ״ח&quot; / &quot;הפורטל הלאומי לחינוך ממלכתי-חרדי&quot;) וניסוחי ברירת המחדל המשויכים לאגודה.
              </p>
            </div>
          </label>
        </div>

        {/* Hero Image Picker */}
        <div className="sm:col-span-2 rounded-2xl border border-slate-200 bg-slate-50/50 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <label className="text-xs sm:text-sm font-black text-slate-800 flex items-center gap-1.5">
              <ImageIcon className="w-4 h-4 text-brand-navy" />
              <span>בחירת תמונה ראשית לדף הנחיתה (רקע Hero ותצוגה מקדימה)</span>
            </label>
            {page.heroImage && (
              <button
                type="button"
                onClick={() => onChange({ ...page, heroImage: '' })}
                className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>הסר תמונה</span>
              </button>
            )}
          </div>

          {/* Preset Thumbnail Gallery */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
            {PRESET_HERO_IMAGES.map((preset) => {
              const isSelected = page.heroImage === preset.url;
              return (
                <button
                  key={preset.url}
                  type="button"
                  onClick={() => onChange({ ...page, heroImage: preset.url })}
                  className={`group relative rounded-xl overflow-hidden border-2 transition-all text-right cursor-pointer ${
                    isSelected
                      ? 'border-brand-navy ring-2 ring-brand-navy/20 shadow-sm'
                      : 'border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <div className="h-16 w-full bg-slate-200 overflow-hidden">
                    <img
                      src={preset.url}
                      alt={preset.label}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="px-2 py-1 bg-white text-[11px] font-bold text-slate-700 truncate">
                    {preset.label}
                  </div>
                  {isSelected && (
                    <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-brand-navy text-white flex items-center justify-center shadow">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                  )}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => onChange({ ...page, heroImage: '' })}
              className={`relative rounded-xl overflow-hidden border-2 transition-all cursor-pointer flex flex-col ${
                !page.heroImage
                  ? 'border-brand-navy ring-2 ring-brand-navy/20 shadow-sm'
                  : 'border-slate-200 hover:border-slate-400'
              }`}
            >
              <div className="h-16 w-full bg-gradient-to-br from-[#0b102b] via-[#111847] to-[#1a2363] flex items-center justify-center text-white/80 text-[11px] font-bold">
                רקע צבע בלבד
              </div>
              <div className="px-2 py-1 bg-white text-[11px] font-bold text-slate-700 text-center w-full">
                ללא תמונה
              </div>
              {!page.heroImage && (
                <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-brand-navy text-white flex items-center justify-center shadow">
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
              )}
            </button>
          </div>

          {/* Current Preview + Upload + Custom URL */}
          <div className="flex flex-col sm:flex-row gap-2 pt-1">
            {page.heroImage && (
              <div className="w-full sm:w-20 h-12 rounded-lg overflow-hidden border border-slate-200 bg-white shrink-0">
                <img
                  src={page.heroImage}
                  alt="תצוגה מקדימה של תמונת הדף"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <input
              type="text"
              value={page.heroImage || ''}
              onChange={(e) => onChange({ ...page, heroImage: e.target.value })}
              placeholder="הדביקו קישור לתמונה (https://...) או בחרו מהגלריה / העלו קובץ"
              dir="ltr"
              className="flex-1 p-3 rounded-xl border border-slate-200 bg-white text-xs font-mono"
            />
            <label className="px-4 py-3 bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shrink-0">
              <Upload className="w-4 h-4" />
              <span>
                {uploadingImageFor === 'hero' ? 'מעלה...' : 'העלאת תמונה מהמחשב'}
              </span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) onUploadHero(file);
                }}
              />
            </label>
          </div>
        </div>

        {/* Logo URL (hidden/dimmed when hideBranding is enabled) */}
        {!page.hideBranding && (
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 block">
              לוגו בראש הדף (קישור לתמונה)
            </label>
            <input
              type="text"
              dir="ltr"
              value={page.logoUrl || '/logo.png'}
              onChange={(e) => onChange({ ...page, logoUrl: e.target.value })}
              placeholder="/logo.png"
              className="w-full p-3 rounded-xl border border-slate-200 text-xs font-mono"
            />
          </div>
        )}

        <div className={`space-y-1.5 ${page.hideBranding ? 'sm:col-span-2' : ''}`}>
          <label className="text-xs font-bold text-slate-700 block">
            טקסט ברירת מחדל לכפתור שליחה
          </label>
          <input
            type="text"
            value={page.submitButtonText || ''}
            onChange={(e) => onChange({ ...page, submitButtonText: e.target.value })}
            placeholder="שליחת הטופס"
            className="w-full p-3 rounded-xl border border-slate-200 text-sm"
          />
        </div>

        {/* WhatsApp Toggle & Number */}
        <div className="sm:col-span-2 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 space-y-3">
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showWhatsapp}
              onChange={(e) =>
                onChange({ ...page, showWhatsapp: e.target.checked })
              }
              className="mt-1 w-4 h-4 rounded accent-[#111847]"
            />
            <div className="space-y-0.5">
              <div className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                <MessageCircle className="w-4 h-4 text-emerald-700" />
                <span>הצג מוקד וואטסאפ בדף הנחיתה</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                מאפשר להציג או להסתיר את כפתור הוואטסאפ בכותרת העליונה, באנר העזרה בתחתית הדף והכפתור המהיר בנייד.
              </p>
            </div>
          </label>

          {showWhatsapp && (
            <div className="space-y-1.5 pr-7">
              <label className="text-xs font-bold text-slate-700 block">
                מספר וואטסאפ ליצירת קשר (כולל קידומת מדינה, לדוגמה: 972583950000)
              </label>
              <input
                type="text"
                dir="ltr"
                value={page.whatsappNumber || ''}
                onChange={(e) =>
                  onChange({ ...page, whatsappNumber: e.target.value })
                }
                placeholder="972583950000"
                className="w-full p-3 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>
          )}
        </div>

        <div className="sm:col-span-2 space-y-1.5">
          <label className="text-xs font-bold text-slate-700 block">
            כותרת הודעת תודה (לאחר שליחת הטופס)
          </label>
          <input
            type="text"
            value={page.successTitle || ''}
            onChange={(e) => onChange({ ...page, successTitle: e.target.value })}
            className="w-full p-3 rounded-xl border border-slate-200 text-sm"
          />
        </div>

        <div className="sm:col-span-2 space-y-1.5">
          <label className="text-xs font-bold text-slate-700 block">
            תוכן הודעת תודה לאחר שליחת הטופס
          </label>
          <textarea
            rows={2}
            value={page.successMessage || ''}
            onChange={(e) =>
              onChange({ ...page, successMessage: e.target.value })
            }
            className="w-full p-3 rounded-xl border border-slate-200 text-sm"
          />
        </div>
      </div>
    </div>
  );
}
