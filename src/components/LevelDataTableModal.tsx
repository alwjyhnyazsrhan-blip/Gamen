import React, { useState } from 'react';
import { GAME_LEVELS_DATA, LevelDataSpec, getLevelData, getFishHouseImageUrl, getHarborImageUrl } from '../data';

interface LevelDataTableModalProps {
  currentLevel?: number;
  onClose: () => void;
}

const LevelDataTableModal: React.FC<LevelDataTableModalProps> = ({
  currentLevel = 1,
  onClose,
}) => {
  const [selectedLevel, setSelectedLevel] = useState<number>(currentLevel);
  const [viewMode, setViewMode] = useState<'card' | 'table'>('card');
  const [searchFilter, setSearchFilter] = useState<string>('');

  const currentSpec: LevelDataSpec = getLevelData(selectedLevel);

  const filteredLevels = GAME_LEVELS_DATA.filter((lvl) => {
    if (!searchFilter.trim()) return true;
    const q = searchFilter.trim();
    return (
      lvl.level.toString().includes(q) ||
      lvl.fishStorageCapacityLabel.includes(q) ||
      lvl.shipCapacityLabel.includes(q)
    );
  });

  return (
    <div className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200">
      <div 
        className="bg-slate-950 border-2 border-amber-500/80 rounded-3xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden font-['Cairo',_sans-serif] text-slate-100"
        dir="rtl"
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-amber-950 px-5 py-4 border-b border-amber-500/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📊</span>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-amber-400 flex items-center gap-2">
                جدول بيانات وخصائص المستويات الشامل
                <span className="text-xs font-semibold px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-full">
                  المستويات 1 - 31
                </span>
              </h2>
              <p className="text-xs text-slate-300 mt-0.5">
                سعة المخزن، حمولة السفن، ومعدلات وأوقات الصيد التكتيكية بدقة تامة
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-800 hover:bg-rose-900 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-slate-700 text-lg font-bold"
            title="إغلاق"
          >
            ✕
          </button>
        </div>

        {/* View Controls & Level Selector Bar */}
        <div className="bg-slate-900/90 border-b border-slate-800 p-3 sm:px-5 flex flex-wrap items-center justify-between gap-3">
          {/* Tabs switch */}
          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setViewMode('card')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                viewMode === 'card'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>🔍</span>
              <span>مستكشف المستوى</span>
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                viewMode === 'table'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>📑</span>
              <span>جدول المقارنة الكامل (1-31)</span>
            </button>
          </div>

          {/* Quick Search */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">بحث:</span>
            <input
              type="text"
              placeholder="رقم المستوى أو السعة..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-xs text-amber-300 rounded-lg px-3 py-1.5 focus:outline-none focus:border-amber-500 w-36 sm:w-48"
            />
          </div>
        </div>

        {/* Level Quick Slider / Selector Pills */}
        <div className="bg-slate-950/70 border-b border-slate-800 px-3 py-2 overflow-x-auto scrollbar-thin">
          <div className="flex items-center gap-1.5 min-w-max pb-1">
            <span className="text-xs text-amber-400 font-bold ml-2">المستوى:</span>
            {GAME_LEVELS_DATA.map((lvl) => (
              <button
                key={lvl.level}
                onClick={() => setSelectedLevel(lvl.level)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  selectedLevel === lvl.level
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-lg scale-105 border border-amber-300'
                    : lvl.level === currentLevel
                    ? 'bg-sky-950 text-sky-300 border border-sky-500/50 hover:bg-sky-900'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {lvl.level}
                {lvl.level === currentLevel && <span className="mr-1 text-[10px]">⭐</span>}
              </button>
            ))}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {viewMode === 'card' ? (
            /* ----------------- SINGLE LEVEL CARD VIEW ----------------- */
            <div className="space-y-4">
              {/* Level Hero Header */}
              <div className="bg-gradient-to-r from-amber-950/70 via-slate-900 to-sky-950/70 border border-amber-500/40 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4 text-right">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-3xl font-black text-slate-950 shadow-xl border-2 border-amber-300 shrink-0">
                    {currentSpec.level}
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-amber-400 flex items-center gap-2">
                      <span>المستوى {currentSpec.level}</span>
                      {currentSpec.level === currentLevel && (
                        <span className="text-xs bg-emerald-950 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full font-bold">
                          مستواك الحالي
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1">
                      بيانات السعة التخزينية وحمولة السفينة وجميع أنماط وأوقات الصيد
                    </p>
                  </div>
                </div>

                {/* Level Navigation Controls */}
                <div className="flex items-center gap-2">
                  <button
                    disabled={selectedLevel <= 1}
                    onClick={() => setSelectedLevel((prev) => Math.max(1, prev - 1))}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-40 disabled:hover:bg-slate-900 border border-slate-700 rounded-xl text-xs font-bold transition-all"
                  >
                    ◀ المستوى السابق
                  </button>
                  <button
                    disabled={selectedLevel >= 31}
                    onClick={() => setSelectedLevel((prev) => Math.min(31, prev + 1))}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-40 disabled:hover:bg-slate-900 border border-slate-700 rounded-xl text-xs font-bold transition-all"
                  >
                    المستوى التالي ▶
                  </button>
                </div>
              </div>

              {/* Core Capacities: 2 Major Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Fish House Storage */}
                <div className="bg-slate-900/90 border-2 border-sky-500/50 rounded-2xl p-4 shadow-lg relative overflow-hidden">
                  <div className="absolute top-2 left-2 text-4xl opacity-20">🐟</div>
                  <div className="flex items-center gap-2 text-sky-400 font-bold text-sm mb-1">
                    <span>📦</span>
                    <h4>سعة مخزن السمك (بيت السمك)</h4>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-sky-300 mt-2">
                    {currentSpec.fishStorageCapacityLabel}
                  </div>
                  <div className="text-xs text-slate-400 mt-1 font-mono">
                    الحد الأقصى للتخزين: {currentSpec.fishStorageCapacity.toLocaleString()} سمكة
                  </div>
                </div>

                {/* Ship Cargo Capacity */}
                <div className="bg-slate-900/90 border-2 border-amber-500/50 rounded-2xl p-4 shadow-lg relative overflow-hidden">
                  <div className="absolute top-2 left-2 text-4xl opacity-20">⛵</div>
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-sm mb-1">
                    <span>⛵</span>
                    <h4>سعة السفينة (حمولة الصيد)</h4>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-amber-300 mt-2">
                    {currentSpec.shipCapacity.toLocaleString()}
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    حمولة الأسماك التي تستطيع السفينة جلبها في رحلة الصيد
                  </div>
                </div>
              </div>

              {/* 7 Fishing Times & Tactical Characteristics */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5">
                <h4 className="text-sm font-bold text-amber-400 flex items-center gap-2 mb-3 pb-2 border-b border-slate-800">
                  <span>⏱️</span>
                  <span>الأوقات والخصائص التشغيلية للمستوى {currentSpec.level}</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {/* 1. مع الحظ السعيد */}
                  <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🍀</span>
                      <div>
                        <div className="text-xs font-bold text-emerald-300">مع الحظ السعيد</div>
                        <div className="text-[10px] text-slate-400">مدة الصيد السريع</div>
                      </div>
                    </div>
                    <div className="text-sm font-extrabold text-emerald-400 font-mono">
                      {currentSpec.luckyFishingDuration}
                    </div>
                  </div>

                  {/* 2. صيد عادي */}
                  <div className="bg-slate-950 border border-sky-500/30 rounded-xl p-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🎣</span>
                      <div>
                        <div className="text-xs font-bold text-sky-300">صيد عادي</div>
                        <div className="text-[10px] text-slate-400">معدل الصيد</div>
                      </div>
                    </div>
                    <div className="text-sm font-extrabold text-sky-400 font-mono">
                      {currentSpec.normalFishingRate}
                    </div>
                  </div>

                  {/* 3. تعبئة عادي */}
                  <div className="bg-slate-950 border border-amber-500/30 rounded-xl p-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">⏱️</span>
                      <div>
                        <div className="text-xs font-bold text-amber-300">تعبئة عادي</div>
                        <div className="text-[10px] text-slate-400">وقت التعبئة القياسي</div>
                      </div>
                    </div>
                    <div className="text-sm font-extrabold text-amber-400 font-mono">
                      {currentSpec.normalFillDuration}
                    </div>
                  </div>

                  {/* 4. صيد البحار */}
                  <div className="bg-slate-950 border border-indigo-500/30 rounded-xl p-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🧭</span>
                      <div>
                        <div className="text-xs font-bold text-indigo-300">صيد البحار</div>
                        <div className="text-[10px] text-slate-400">صيد البحار المتقدم</div>
                      </div>
                    </div>
                    <div className="text-sm font-extrabold text-indigo-400 font-mono">
                      {currentSpec.sailorFishingDuration}
                    </div>
                  </div>

                  {/* 5. عادي + الحظ السعيد */}
                  <div className="bg-slate-950 border border-teal-500/30 rounded-xl p-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">⚡</span>
                      <div>
                        <div className="text-xs font-bold text-teal-300">عادي + الحظ السعيد</div>
                        <div className="text-[10px] text-slate-400">الصيد العادي مع الحظ</div>
                      </div>
                    </div>
                    <div className="text-sm font-extrabold text-teal-400 font-mono">
                      {currentSpec.normalWithLuckyDuration}
                    </div>
                  </div>

                  {/* 6. البحار */}
                  <div className="bg-slate-950 border border-purple-500/30 rounded-xl p-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">⚓</span>
                      <div>
                        <div className="text-xs font-bold text-purple-300">البحار</div>
                        <div className="text-[10px] text-slate-400">مساعدة البحار</div>
                      </div>
                    </div>
                    <div className="text-sm font-extrabold text-purple-400 font-mono">
                      {currentSpec.sailorDuration}
                    </div>
                  </div>

                  {/* 7. البحار + الحظ السعيد */}
                  <div className="bg-slate-950 border border-fuchsia-500/30 rounded-xl p-3 flex items-center justify-between sm:col-span-2 lg:col-span-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🌟</span>
                      <div>
                        <div className="text-xs font-bold text-fuchsia-300">البحار + الحظ السعيد</div>
                        <div className="text-[10px] text-slate-400">أقصى تسريع وتكثيف للصيد المشترك</div>
                      </div>
                    </div>
                    <div className="text-base font-black text-fuchsia-400 font-mono bg-fuchsia-950/50 px-3 py-1 rounded-lg border border-fuchsia-500/40">
                      {currentSpec.sailorWithLuckyDuration}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* ----------------- COMPREHENSIVE 31 LEVELS COMPARISON TABLE ----------------- */
            <div className="overflow-x-auto border border-slate-800 rounded-2xl bg-slate-900/60 shadow-xl">
              <table className="w-full text-right text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-900 border-b border-amber-500/40 text-amber-400 font-bold sticky top-0">
                    <th className="p-3 border-l border-slate-800">المستوى</th>
                    <th className="p-3 border-l border-slate-800">مخزن السمك</th>
                    <th className="p-3 border-l border-slate-800">سعة السفينة</th>
                    <th className="p-3 border-l border-slate-800">مع الحظ السعيد</th>
                    <th className="p-3 border-l border-slate-800">صيد عادي</th>
                    <th className="p-3 border-l border-slate-800">تعبئة عادي</th>
                    <th className="p-3 border-l border-slate-800">صيد البحار</th>
                    <th className="p-3 border-l border-slate-800">عادي + الحظ السعيد</th>
                    <th className="p-3 border-l border-slate-800">البحار</th>
                    <th className="p-3">البحار + الحظ السعيد</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filteredLevels.map((lvl) => {
                    const isSelected = lvl.level === selectedLevel;
                    const isCurrent = lvl.level === currentLevel;

                    return (
                      <tr
                        key={lvl.level}
                        onClick={() => setSelectedLevel(lvl.level)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-amber-500/20 font-bold text-amber-200'
                            : isCurrent
                            ? 'bg-sky-950/40 text-sky-200'
                            : 'hover:bg-slate-800/60 text-slate-300'
                        }`}
                      >
                        <td className="p-3 border-l border-slate-800 font-extrabold flex items-center gap-1.5">
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] ${
                            isCurrent ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-200'
                          }`}>
                            {lvl.level}
                          </span>
                          {isCurrent && <span className="text-[10px] text-sky-400">★</span>}
                        </td>
                        <td className="p-3 border-l border-slate-800 text-sky-300 font-bold">
                          {lvl.fishStorageCapacityLabel}
                        </td>
                        <td className="p-3 border-l border-slate-800 text-amber-300 font-bold">
                          {lvl.shipCapacity.toLocaleString()}
                        </td>
                        <td className="p-3 border-l border-slate-800 text-emerald-300 font-mono">
                          {lvl.luckyFishingDuration}
                        </td>
                        <td className="p-3 border-l border-slate-800 text-sky-400 font-mono">
                          {lvl.normalFishingRate}
                        </td>
                        <td className="p-3 border-l border-slate-800 text-amber-400 font-mono">
                          {lvl.normalFillDuration}
                        </td>
                        <td className="p-3 border-l border-slate-800 text-indigo-400 font-mono">
                          {lvl.sailorFishingDuration}
                        </td>
                        <td className="p-3 border-l border-slate-800 text-teal-400 font-mono">
                          {lvl.normalWithLuckyDuration}
                        </td>
                        <td className="p-3 border-l border-slate-800 text-purple-400 font-mono">
                          {lvl.sailorDuration}
                        </td>
                        <td className="p-3 text-fuchsia-400 font-bold font-mono">
                          {lvl.sailorWithLuckyDuration}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-900 border-t border-slate-800 px-5 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-400 flex items-center gap-2">
            <span>💡</span>
            <span>انقر على أي مستوى من الشريط أو الجدول لعرض كافة تفاصيله الفنية بدقة.</span>
          </div>

          <button
            onClick={onClose}
            className="px-6 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black rounded-xl shadow-md transition-all active:scale-95 text-xs"
          >
            إغلاق الجدول
          </button>
        </div>
      </div>
    </div>
  );
};

export default LevelDataTableModal;
