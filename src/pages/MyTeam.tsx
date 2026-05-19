import { Heart, Trophy, Calendar, X } from 'lucide-react';
import { teams, matches } from '@/data/mockData';
import { useAppStore } from '@/store';
import MatchCard from '@/components/MatchCard';

const MyTeam = () => {
  const { favoriteTeams, toggleFavoriteTeam, removeFavoriteTeam } = useAppStore();

  // 按小组分组球队
  const groupedTeams = teams.reduce((acc, team) => {
    if (!acc[team.group]) {
      acc[team.group] = [];
    }
    acc[team.group].push(team);
    return acc;
  }, {} as Record<string, typeof teams>);

  // 筛选所有主队的比赛
  const teamMatches = matches.filter(match =>
    favoriteTeams.some(team =>
      match.team1?.id === team.id || match.team2?.id === team.id
    )
  );

  return (
    <div className="min-h-screen bg-[#06140c] text-white">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(74,222,128,0.16),transparent_34%),linear-gradient(180deg,#0b2515_0%,#07130d_55%,#050b08_100%)]" />
      <div className="fixed inset-0 bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.03)_0px,rgba(255,255,255,0.03)_2px,transparent_2px,transparent_92px)] opacity-70" />

      <div className="relative z-10 pt-24 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Heart className="h-10 w-10 text-lime-200" />
              <h1 className="text-4xl font-black bg-[linear-gradient(90deg,#f3ffd1,#bef264,#6ee7b7)] bg-clip-text text-transparent">
                我的主队
              </h1>
            </div>
            <p className="text-emerald-50/75 text-lg">按小组选择支持的球队，并汇总所有主队赛程</p>
          </div>

          {/* 球队选择 */}
          <div className="mb-10 rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,34,20,0.94),rgba(7,17,12,0.98))] p-8">
            <h2 className="text-2xl font-bold text-white mb-6">选择你的主队</h2>
            <div className="space-y-6">
              {Object.entries(groupedTeams).map(([group, groupTeams]) => (
                <div key={group}>
                  <h3 className="mb-4 text-lg font-semibold text-lime-200">{group}组</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {groupTeams.map((team) => {
                      const isFavorite = favoriteTeams.some(t => t.id === team.id);
                      return (
                        <button
                          key={team.id}
                          onClick={() => toggleFavoriteTeam(team)}
                          className={`relative rounded-2xl border p-4 transition ${
                            isFavorite
                              ? 'border-lime-300/30 bg-lime-300/10 shadow-[0_0_24px_rgba(163,230,53,0.12)]'
                              : 'border-white/10 bg-white/5 hover:border-emerald-200/20'
                          }`}
                        >
                          <div className="text-5xl mb-2">{team.flag}</div>
                          <div className="font-semibold text-white text-sm mb-2">{team.name}</div>
                          {isFavorite && (
                            <div className="flex items-center justify-center">
                              <span className="inline-flex items-center rounded-full bg-lime-300 px-2 py-1 text-xs text-[#0b1b10]">
                                <Heart className="h-3 w-3 mr-1 fill-current" />
                                已选
                              </span>
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {favoriteTeams.length > 0 ? (
            <>
              {/* 已选球队展示 */}
              <div className="mb-10 rounded-[2rem] border border-lime-300/20 bg-[linear-gradient(180deg,rgba(81,113,21,0.18),rgba(8,18,12,0.96))] p-8">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Heart className="h-6 w-6 text-lime-200 fill-current" />
                  已选择的球队 ({favoriteTeams.length})
                </h2>
                <div className="flex flex-wrap gap-4">
                  {favoriteTeams.map((team) => (
                    <div
                      key={team.id}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3"
                    >
                      <span className="text-3xl">{team.flag}</span>
                      <span className="text-white font-semibold">{team.name}</span>
                      <button
                        onClick={() => removeFavoriteTeam(team.id)}
                        className="rounded-full p-1 text-emerald-50/50 transition hover:bg-red-500/20 hover:text-red-300"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* 球队比赛 */}
              <section>
                <div className="flex items-center gap-3 mb-8">
                  <Calendar className="h-8 w-8 text-lime-200" />
                  <h2 className="text-3xl font-bold text-white">主队赛程</h2>
                </div>

                {teamMatches.length > 0 ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {teamMatches.map((match) => {
                      const isTeam1Favorite = favoriteTeams.some(t => t.id === match.team1?.id);
                      const isTeam2Favorite = favoriteTeams.some(t => t.id === match.team2?.id);
                      return (
                        <div key={match.id} className="relative">
                          {(isTeam1Favorite || isTeam2Favorite) && (
                            <div className="absolute -top-3 -right-3 z-10">
                              <Heart className="h-6 w-6 text-lime-300 fill-current" />
                            </div>
                          )}
                          <MatchCard match={match} />
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,34,20,0.94),rgba(7,17,12,0.98))] p-12 text-center">
                    <Trophy className="mx-auto mb-4 h-16 w-16 text-emerald-50/35" />
                    <p className="text-lg text-emerald-50/65">暂无主队的比赛</p>
                  </div>
                )}
              </section>
            </>
          ) : (
            <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,34,20,0.94),rgba(7,17,12,0.98))] p-12 text-center">
              <Heart className="mx-auto mb-6 h-20 w-20 text-emerald-50/30" />
              <h3 className="text-2xl font-bold text-white mb-3">还没有选择主队</h3>
              <p className="text-emerald-50/60">从上方按小组选择你支持的球队。</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyTeam;
