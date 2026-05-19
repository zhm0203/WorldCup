import { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import MatchCard from '@/components/MatchCard';
import { matches } from '@/data/mockData';

const Schedule = () => {
  const allDates = Array.from(new Set(matches.map((match) => match.date))).sort();

  const [selectedDate, setSelectedDate] = useState(allDates[0]);
  const [currentDateIndex, setCurrentDateIndex] = useState(0);
  const visibleDates = allDates.slice(currentDateIndex, currentDateIndex + 7);

  const filteredMatches = matches.filter(match => match.date === selectedDate);

  const handlePrev = () => {
    if (currentDateIndex > 0) {
      setCurrentDateIndex(currentDateIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentDateIndex < allDates.length - 7) {
      setCurrentDateIndex(currentDateIndex + 1);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const weekDay = weekDays[date.getDay()];
    return { month, day, weekDay, full: `${month}月${day}日` };
  };

  const isKnockoutDate = selectedDate >= '2026-06-28';

  return (
    <div className="min-h-screen bg-[#06140c] text-white">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(74,222,128,0.16),transparent_34%),linear-gradient(180deg,#0b2515_0%,#07130d_55%,#050b08_100%)]" />
      <div className="fixed inset-0 bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.03)_0px,rgba(255,255,255,0.03)_2px,transparent_2px,transparent_92px)] opacity-70" />

      <div className="relative z-10 pt-24 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Calendar className="h-10 w-10 text-lime-200" />
              <h1 className="text-4xl font-black bg-[linear-gradient(90deg,#f3ffd1,#bef264,#6ee7b7)] bg-clip-text text-transparent">
                完整赛程
              </h1>
            </div>
            <p className="text-emerald-50/75 text-lg">按北京时间查看从揭幕战到决赛的全部比赛安排</p>
          </div>

          <div className="mb-8 rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,34,20,0.94),rgba(7,17,12,0.98))] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.24)]">
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={handlePrev}
                disabled={currentDateIndex === 0}
                className="rounded-2xl border border-white/10 bg-white/5 p-3 text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {visibleDates.map((date) => {
                  const { month, day, weekDay } = formatDate(date);
                  const isSelected = date === selectedDate;
                  return (
                    <button
                      key={date}
                      onClick={() => setSelectedDate(date)}
                      className={`min-w-[90px] rounded-2xl p-4 transition ${
                        isSelected
                          ? 'border border-lime-200/30 bg-lime-300/15 shadow-[0_0_28px_rgba(163,230,53,0.15)]'
                          : 'border border-white/5 bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      <div className={`text-sm ${isSelected ? 'text-lime-100' : 'text-emerald-50/55'}`}>{month}月</div>
                      <div className={`text-2xl font-black ${isSelected ? 'text-white' : 'text-emerald-50/88'}`}>{day}</div>
                      <div className={`text-xs ${isSelected ? 'text-lime-100' : 'text-emerald-50/45'}`}>{weekDay}</div>
                    </button>
                  );
                })}
              </div>
              <button
                onClick={handleNext}
                disabled={currentDateIndex >= allDates.length - 7}
                className="rounded-2xl border border-white/10 bg-white/5 p-3 text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </div>

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black text-white">{formatDate(selectedDate).full} 比赛</h2>
              <p className="mt-1 text-sm text-emerald-50/60">共 {filteredMatches.length} 场比赛安排 · 北京时间</p>
            </div>
            {isKnockoutDate ? (
              <div className="rounded-full border border-amber-200/15 bg-amber-300/10 px-4 py-2 text-sm text-amber-100">
                6 月 28 日后仅展示官方签位与时间，球队待定
              </div>
            ) : (
              <div className="rounded-full border border-emerald-200/15 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-100">
                当前为小组赛阶段，按官方分组展示
              </div>
            )}
          </div>

          {filteredMatches.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMatches.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          ) : (
            <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,34,20,0.92),rgba(7,17,12,0.98))] p-12 text-center">
              <Calendar className="mx-auto mb-4 h-16 w-16 text-emerald-50/40" />
              <p className="text-lg text-emerald-50/68">{formatDate(selectedDate).full} 暂无比赛安排</p>
            </div>
          )}

          {isKnockoutDate ? (
            <div className="mt-8 rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(55,38,8,0.22),rgba(8,18,12,0.96))] p-6 text-sm leading-7 text-amber-50/85">
              当前淘汰赛区间依据官方签位展示，例如“胜者 74”“A组第2”等。
              在小组赛全部结束并形成最终晋级名单前，这里不会提前填入国家队名称或国旗。
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default Schedule;
