import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock3, Newspaper, Trophy } from 'lucide-react';
import MatchCard from '@/components/MatchCard';
import { matches, news } from '@/data/mockData';

const featureCards = [
  {
    title: '完整赛程',
    description: '按日期查看从揭幕战到决赛的全部比赛安排。',
    to: '/schedule',
    icon: Calendar,
    accent: 'text-lime-200',
  },
  {
    title: '对阵图',
    description: '从12个小组开始，顺着官方赛制进入32强到决赛。',
    to: '/knockout',
    icon: Trophy,
    accent: 'text-yellow-200',
  },
  {
    title: '官媒新闻',
    description: '聚合央视网、央视体育、新华社等权威报道与原文入口。',
    to: '/news',
    icon: Newspaper,
    accent: 'text-emerald-100',
  },
];

const Home = () => {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const worldCupStart = new Date('2026-06-12T03:00:00+08:00').getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = Math.max(worldCupStart - now, 0);

      setCountdown({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };

    updateCountdown();
    const interval = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#06140c] text-white">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(77,182,96,0.18),transparent_34%),linear-gradient(180deg,#0b2515_0%,#07130d_50%,#050b08_100%)]" />
      <div className="fixed inset-0 bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.035)_0px,rgba(255,255,255,0.035)_2px,transparent_2px,transparent_92px)] opacity-70" />
      <div className="fixed inset-0 bg-[linear-gradient(110deg,transparent_0%,transparent_46%,rgba(255,255,255,0.05)_50%,transparent_54%,transparent_100%)] opacity-40" />

      <div className="relative z-10">
        <section className="overflow-hidden pt-24 pb-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
              <div className="relative overflow-hidden rounded-[2rem] border border-emerald-400/20 bg-[linear-gradient(135deg,rgba(12,54,30,0.92),rgba(8,24,16,0.94))] p-8 shadow-[0_22px_80px_rgba(0,0,0,0.34)] md:p-12">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_left_top,rgba(236,253,245,0.16),transparent_26%),radial-gradient(circle_at_right_center,rgba(163,230,53,0.12),transparent_32%)]" />
                <div className="absolute -right-10 top-8 h-40 w-40 rounded-full border border-white/10 bg-white/5 blur-2xl" />
                <div className="absolute bottom-0 left-0 h-32 w-full bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.08)_50%,transparent_100%)] opacity-30" />

                <div className="relative">
                  <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-100">
                    <Clock3 className="h-4 w-4" />
                    距离揭幕战（北京时间）还有
                  </div>

                  <h1 className="max-w-3xl text-4xl font-black leading-tight md:text-6xl">
                    2026 世界杯
                    <span className="block bg-[linear-gradient(90deg,#e5ffb0,#b7f573,#5ee28c)] bg-clip-text text-transparent">
                      绿茵战线全景站点
                    </span>
                  </h1>

                  <p className="mt-5 max-w-2xl text-base leading-7 text-emerald-50/80 md:text-lg">
                    以官方赛程为主线，覆盖 12 个小组、32 强淘汰赛、主队关注与官媒新闻。
                    当前站内比赛时间统一换算为北京时间；6 月 28 日之后的赛程仅展示官方时间、场地和签位，未确定球队统一标注为待定。
                  </p>

                  <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {Object.entries(countdown).map(([key, value]) => (
                      <div
                        key={key}
                        className="rounded-2xl border border-white/10 bg-black/20 px-4 py-5 text-center backdrop-blur"
                      >
                        <div className="text-3xl font-black text-lime-200 md:text-4xl">
                          {String(value).padStart(2, '0')}
                        </div>
                        <div className="mt-2 text-xs tracking-[0.24em] text-emerald-100/70">
                          {key === 'days' ? '天' : key === 'hours' ? '时' : key === 'minutes' ? '分' : '秒'}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-4">
                    <Link
                      to="/schedule"
                      className="inline-flex items-center gap-2 rounded-full bg-lime-300 px-6 py-3 font-semibold text-[#0b1b10] transition hover:bg-lime-200"
                    >
                      进入完整赛程
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/knockout"
                      className="inline-flex items-center gap-2 rounded-full border border-emerald-200/20 bg-white/5 px-6 py-3 font-semibold text-emerald-50 transition hover:bg-white/10"
                    >
                      查看对阵图
                    </Link>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(9,29,18,0.94),rgba(7,18,12,0.98))] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.24)]">
                  <div className="mb-3 text-sm tracking-[0.24em] text-emerald-100/60">赛事结构</div>
                  <div className="grid grid-cols-2 gap-3 text-sm text-emerald-50/85">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="text-2xl font-black text-lime-200">48</div>
                      <div className="mt-1">参赛球队</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="text-2xl font-black text-lime-200">12</div>
                      <div className="mt-1">小组</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="text-2xl font-black text-lime-200">72</div>
                      <div className="mt-1">小组赛场次</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="text-2xl font-black text-lime-200">104</div>
                      <div className="mt-1">总场次</div>
                    </div>
                  </div>
                </div>

                <div className="rounded-[2rem] border border-amber-300/20 bg-[linear-gradient(180deg,rgba(58,39,9,0.28),rgba(10,17,11,0.92))] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.24)]">
                  <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-amber-200/15 bg-amber-300/10 px-3 py-1 text-xs font-medium text-amber-100">
                    官方信息提示
                  </div>
                  <p className="text-sm leading-7 text-amber-50/85">
                    小组赛结束日为 `2026-06-28`。从这一天开始进入淘汰赛区间，当前页面只显示官方已确认的时间、场地和签位，不提前展示未确定球队国旗。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-6">
          <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
            {featureCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.title}
                  to={card.to}
                  className="group rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,34,20,0.92),rgba(8,19,13,0.96))] p-6 transition hover:-translate-y-1 hover:border-lime-300/30 hover:bg-[linear-gradient(180deg,rgba(12,43,26,0.96),rgba(8,19,13,0.98))]"
                >
                  <Icon className={`h-10 w-10 ${card.accent}`} />
                  <h2 className="mt-5 text-2xl font-bold">{card.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-emerald-50/72">{card.description}</p>
                  <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-lime-200">
                    立即进入
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <div className="text-sm tracking-[0.22em] text-emerald-100/60">赛程预览</div>
                <h2 className="mt-2 text-3xl font-black">揭幕阶段焦点比赛</h2>
              </div>
              <Link to="/schedule" className="inline-flex items-center gap-2 text-sm font-semibold text-lime-200">
                查看全部
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {matches.slice(0, 6).map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-10 pb-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <div className="text-sm tracking-[0.22em] text-emerald-100/60">官媒动态</div>
                <h2 className="mt-2 text-3xl font-black">真实来源新闻</h2>
              </div>
              <Link to="/news" className="inline-flex items-center gap-2 text-sm font-semibold text-lime-200">
                进入新闻页
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {news.slice(0, 4).map((item) => (
                <Link
                  key={item.id}
                  to={`/news/${item.id}`}
                  className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,34,20,0.94),rgba(7,17,12,0.98))] transition hover:-translate-y-1 hover:border-emerald-300/30"
                >
                  {item.image ? (
                    <img src={item.image} alt={item.title} className="h-56 w-full object-cover opacity-90 transition group-hover:scale-[1.02]" />
                  ) : null}
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-3 text-sm text-emerald-100/70">
                      <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1 text-emerald-50">
                        {item.category}
                      </span>
                      <span>{item.date}</span>
                      <span>{item.sourceName}</span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold leading-8">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-emerald-50/76">{item.content}</p>
                    <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-lime-200">
                      阅读详情与原文来源
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
