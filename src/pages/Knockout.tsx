import { Trophy } from 'lucide-react';
import { knockoutMatchesByStage, teams } from '@/data/mockData';
import type { Match, Team } from '@/types';

const groupOrder = 'ABCDEFGHIJKL'.split('');

const stageMeta: Array<{ key: keyof typeof knockoutMatchesByStage; label: string; accent: string }> = [
  { key: 'round32', label: '32强', accent: 'text-lime-200' },
  { key: 'round16', label: '16强', accent: 'text-emerald-100' },
  { key: 'quarter', label: '8强', accent: 'text-yellow-200' },
  { key: 'semi', label: '半决赛', accent: 'text-amber-200' },
  { key: 'third', label: '季军赛', accent: 'text-orange-200' },
  { key: 'final', label: '决赛', accent: 'text-rose-200' },
];

const groupedTeams = groupOrder.map((group) => ({
  group,
  teams: teams.filter((team) => team.group === group),
}));

const renderMatchLabel = (team?: Team, label?: string) => {
  if (team) {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
        <span className="text-2xl">{team.flag}</span>
        <span className="font-semibold text-white">{team.name}</span>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-emerald-200/15 bg-white/5 px-4 py-3 text-sm font-medium text-emerald-50/86">
      {label ?? '待定'}
    </div>
  );
};

const StageMatchCard = ({ match, highlight = false }: { match: Match; highlight?: boolean }) => (
  <article
    className={`rounded-[1.5rem] border p-4 ${
      highlight
        ? 'border-amber-200/20 bg-[linear-gradient(180deg,rgba(71,50,11,0.34),rgba(10,18,13,0.96))]'
        : 'border-white/10 bg-[linear-gradient(180deg,rgba(10,34,20,0.94),rgba(7,17,12,0.98))]'
    }`}
  >
    <div className="mb-3 flex items-center justify-between gap-3 text-xs tracking-[0.16em] text-emerald-50/50">
      <span>{match.id.toUpperCase()}</span>
      <span>{match.date}</span>
    </div>
    <div className="space-y-2">
      {renderMatchLabel(match.team1, match.team1Label)}
      <div className="text-center text-xs font-semibold tracking-[0.24em] text-lime-200/90">VS</div>
      {renderMatchLabel(match.team2, match.team2Label)}
    </div>
    <div className="mt-4 rounded-2xl bg-black/20 px-4 py-3 text-sm text-emerald-50/72">
      <div>{match.time === '待定' ? '北京时间待定' : `北京时间 ${match.time}`}</div>
      <div className="mt-1">{match.venue}</div>
    </div>
  </article>
);

const Knockout = () => {
  return (
    <div className="min-h-screen bg-[#06140c] text-white">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(74,222,128,0.16),transparent_34%),linear-gradient(180deg,#0b2515_0%,#07130d_55%,#050b08_100%)]" />
      <div className="fixed inset-0 bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.03)_0px,rgba(255,255,255,0.03)_2px,transparent_2px,transparent_92px)] opacity-70" />

      <div className="relative z-10 pt-24 pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <div className="mb-4 flex items-center justify-center gap-3">
              <Trophy className="h-10 w-10 text-lime-200" />
              <h1 className="text-4xl font-black bg-[linear-gradient(90deg,#f3ffd1,#bef264,#6ee7b7)] bg-clip-text text-transparent">
                官方对阵图
              </h1>
            </div>
            <p className="text-lg text-emerald-50/72">从 12 个小组起步，按官方赛制进入 32 强、16 强、8 强直到决赛</p>
          </div>

          <div className="mb-10 rounded-[2rem] border border-amber-200/15 bg-[linear-gradient(180deg,rgba(55,38,8,0.24),rgba(8,18,12,0.96))] p-6 text-sm leading-7 text-amber-50/88">
            小组赛于 6 月 28 日结束。当前淘汰赛区只保留 FIFA 官方时间、场地和签位信息，如 “A组第2”“胜者 74”。
            在小组排名尚未最终产生前，不提前展示具体球队国旗或名称。
            已明确开球时段的比赛均按北京时间展示；时间尚未公布的场次继续标注为待定。
          </div>

          <section className="mb-12">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-100">
                小组赛起点
              </div>
              <h2 className="text-2xl font-black">A 组至 L 组</h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {groupedTeams.map((group) => (
                <article
                  key={group.group}
                  className="rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,34,20,0.94),rgba(7,17,12,0.98))] p-5"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-xl font-black text-lime-200">{group.group}组</h3>
                    <span className="text-xs tracking-[0.22em] text-emerald-50/45">4 支球队</span>
                  </div>
                  <div className="space-y-3">
                    {group.teams.map((team) => (
                      <div
                        key={team.id}
                        className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                      >
                        <span className="text-2xl">{team.flag}</span>
                        <span className="font-semibold text-white">{team.name}</span>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section>
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-full border border-lime-300/20 bg-lime-300/10 px-4 py-2 text-sm text-lime-100">
                淘汰赛路径
              </div>
              <h2 className="text-2xl font-black">32 强到决赛</h2>
            </div>

            <div className="overflow-x-auto pb-4">
              <div className="flex min-w-[1280px] items-start gap-5">
                {stageMeta.map((stage) => (
                  <section key={stage.key} className="w-[205px] flex-shrink-0">
                    <div className="mb-4 rounded-[1.5rem] border border-white/10 bg-white/5 px-4 py-3 text-center">
                      <h3 className={`text-lg font-black ${stage.accent}`}>{stage.label}</h3>
                      <p className="mt-1 text-xs tracking-[0.18em] text-emerald-50/45">
                        {knockoutMatchesByStage[stage.key].length} 场
                      </p>
                    </div>
                    <div className="space-y-4">
                      {knockoutMatchesByStage[stage.key].map((match) => (
                        <StageMatchCard
                          key={match.id}
                          match={match}
                          highlight={stage.key === 'final' || stage.key === 'third'}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Knockout;
