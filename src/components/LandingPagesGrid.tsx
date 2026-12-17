'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import type { LandingPageDoc, LandingSubmissionDoc } from '@/lib/landingPages';
import { resolveLandingPageCity } from '@/lib/landingPageTypes';
import {
  Plus,
  Edit3,
  ExternalLink,
  Copy,
  Check,
  MapPin,
  Search,
  X,
} from 'lucide-react';

interface GridProps {
  pages: LandingPageDoc[];
  submissions: LandingSubmissionDoc[];
  copiedSlug: string | null;
  confirmRemoveSlug: string | null;
  removingSlug?: string | null;
  onStartNewPage: () => void;
  onEditPage: (page: LandingPageDoc) => void;
  onDuplicatePage: (page: LandingPageDoc) => void;
  onCopyLink: (slug: string) => void;
  onConfirmRemove: (slug: string | null) => void;
  onRemovePage: (slug: string) => void;
  onViewSubmissions: (slug: string) => void;
}

export function LandingPagesGrid({
  pages,
  submissions,
  copiedSlug,
  confirmRemoveSlug,
  removingSlug,
  onStartNewPage,
  onEditPage,
  onDuplicatePage,
  onCopyLink,
  onConfirmRemove,
  onRemovePage,
  onViewSubmissions,
}: GridProps) {
  const [cityFilter, setCityFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const pageCityEntries = useMemo(() => {
    return pages.map((page) => ({
      page,
      resolvedCity: resolveLandingPageCity(page),
    }));
  }, [pages]);

  const cityCounts = useMemo(() => {
    const counts = new Map<string, number>();
    let noCityCount = 0;
    for (const { resolvedCity } of pageCityEntries) {
      if (resolvedCity) {
        counts.set(resolvedCity, (counts.get(resolvedCity) || 0) + 1);
      } else {
        noCityCount += 1;
      }
    }
    const sortedCities = Array.from(counts.entries()).sort((a, b) =>
      a[0].localeCompare(b[0], 'he')
    );
    return { sortedCities, noCityCount };
  }, [pageCityEntries]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return pageCityEntries.filter(({ page, resolvedCity }) => {
      if (cityFilter === '__none__' && resolvedCity !== '') {
        return false;
      }
      if (cityFilter !== 'all' && cityFilter !== '__none__' && resolvedCity !== cityFilter) {
        return false;
      }
      if (q) {
        const hay = `${page.title} ${page.subtitle || ''} ${page.slug} ${resolvedCity}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [pageCityEntries, cityFilter, searchQuery]);

  const hasActiveFilter = cityFilter !== 'all' || searchQuery.trim() !== '';

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="חיפוש דף לפי כותרת, עיר או קישור..."
              className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white text-xs sm:text-sm outline-none focus:border-brand-navy transition-colors"
            />
          </div>

          <div className="flex items-center gap-2 sm:min-w-[230px]">
            <MapPin className="w-4 h-4 text-brand-navy shrink-0" />
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              aria-label="סינון דפי נחיתה לפי עיר"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-bold bg-slate-50 focus:bg-white focus:border-brand-navy outline-none"
            >
              <option value="all">כל הערים ({pages.length})</option>
              {cityCounts.sortedCities.map(([city, count]) => (
                <option key={city} value={city}>
                  {city} ({count})
                </option>
              ))}
              {cityCounts.noCityCount > 0 && (
                <option value="__none__">
                  ארצי / ללא עיר מוגדרת ({cityCounts.noCityCount})
                </option>
              )}
            </select>
          </div>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={() => {
                setCityFilter('all');
                setSearchQuery('');
              }}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
              <span>נקה סינון</span>
            </button>
          )}
        </div>

        <div className="text-xs font-bold text-slate-500 shrink-0">
          מציג {filteredEntries.length} מתוך {pages.length} דפים
        </div>
      </div>

      {filteredEntries.length === 0 && hasActiveFilter ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center space-y-3">
          <MapPin className="w-8 h-8 mx-auto text-slate-400" />
          <div className="text-base font-black text-slate-800">
            לא נמצאו דפי נחיתה התואמים לסינון
          </div>
          <p className="text-xs sm:text-sm text-slate-500">
            נסו לבחור עיר אחרת או לנקות את הסינון כדי לראות את כל הדפים.
          </p>
          <button
            type="button"
            onClick={() => {
              setCityFilter('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-xl bg-brand-navy text-white text-xs font-bold cursor-pointer"
          >
            הצג את כל הדפים
          </button>
        </div>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEntries.map(({ page, resolvedCity }) => {
          const pageSubsCount = submissions.filter(
            (s) => s.landingPageSlug === page.slug
          ).length;
          const isRemoving = removingSlug === page.slug;

          return (
            <div
              key={page.id}
              className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-40 w-full bg-gradient-to-br from-[#0b102b] via-[#111847] to-[#1a2363] relative overflow-hidden">
                  {page.heroImage && (
                    <img
                      src={page.heroImage}
                      alt={page.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <span
                    className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold ${
                      page.status === 'published'
                        ? 'bg-emerald-500 text-white'
                        : 'bg-amber-400 text-slate-950'
                    }`}
                  >
                    {page.status === 'published' ? 'פעיל ומפורסם' : 'טיוטה'}
                  </span>
                  {resolvedCity && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-brand-navy text-xs font-bold shadow-xs flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      <span>{resolvedCity}</span>
                    </span>
                  )}
                  <span
                    className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-white/95 text-slate-900 font-mono text-xs font-bold shadow-xs"
                    dir="ltr"
                  >
                    /lp/{page.slug}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-black text-slate-900 leading-snug">
                    {page.title}
                  </h3>
                  {page.subtitle && (
                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                      {page.subtitle}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-2 pt-2 text-xs font-bold text-slate-600">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100">
                      {page.blocks?.filter((b) => b.type === 'text').length || 0} טקסטים
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100">
                      {page.blocks?.filter((b) => b.type === 'image').length || 0} תמונות
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100">
                      {page.blocks?.filter((b) => b.type === 'form').length || 0} טפסים
                    </span>
                    <button
                      type="button"
                      onClick={() => onViewSubmissions(page.slug)}
                      className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 hover:bg-emerald-100 cursor-pointer"
                    >
                      {pageSubsCount} פניות שהתקבלו
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0 space-y-2.5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onEditPage(page)}
                    className="flex-1 py-2.5 px-4 bg-brand-navy hover:bg-brand-navyLight text-white font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                    <span>עריכת דף ותוכן</span>
                  </button>

                  <Link
                    href={`/lp/${page.slug}`}
                    target="_blank"
                    className="py-2.5 px-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs sm:text-sm flex items-center gap-1.5 transition-colors"
                    title="צפייה בדף הנחיתה החי"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>צפייה</span>
                  </Link>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onCopyLink(page.slug)}
                    className="text-xs font-bold text-brand-navy hover:underline flex items-center gap-1 cursor-pointer py-1"
                  >
                    {copiedSlug === page.slug ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700">הקישור הועתק!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>העתק קישור להפצה</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onDuplicatePage(page)}
                      className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer py-1"
                    >
                      שכפול
                    </button>
                    <span className="text-slate-300">|</span>
                    {confirmRemoveSlug === page.slug ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={isRemoving}
                          onClick={() => onRemovePage(page.slug)}
                          className="text-xs font-black text-white bg-red-600 hover:bg-red-700 px-2.5 py-1 rounded cursor-pointer disabled:opacity-50"
                        >
                          {isRemoving ? 'מוחק...' : 'אישור מחיקה'}
                        </button>
                        <button
                          type="button"
                          disabled={isRemoving}
                          onClick={() => onConfirmRemove(null)}
                          className="text-xs font-bold text-slate-500 hover:text-slate-800 px-1.5 py-1 cursor-pointer"
                        >
                          ביטול
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onConfirmRemove(page.slug)}
                        className="text-xs font-bold text-red-600 hover:text-red-700 cursor-pointer py-1"
                      >
                        מחיקה
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <button
          type="button"
          onClick={onStartNewPage}
          className="min-h-[300px] rounded-3xl border-2 border-dashed border-slate-300 hover:border-brand-navy bg-slate-50/60 hover:bg-white transition-all flex flex-col items-center justify-center p-8 text-center space-y-3 group cursor-pointer"
        >
          <div className="w-16 h-16 rounded-2xl bg-brand-navy/10 group-hover:bg-brand-navy text-brand-navy group-hover:text-white flex items-center justify-center transition-colors">
            <Plus className="w-8 h-8" />
          </div>
          <div className="text-lg font-black text-slate-900">
            יצירת דף נחיתה חדש
          </div>
          <p className="text-xs sm:text-sm text-slate-500 max-w-xs">
            הוסיפו טקסטים, תמונות, באנרים וטפסים מותאמים אישית וקבלו קישור קצר להפצה מיידית
          </p>
        </button>
      </div>
    </div>
  );
}
