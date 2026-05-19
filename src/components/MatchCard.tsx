import { Match } from '@/types';

interface MatchCardProps {
  match: Match;
}

const MatchCard = ({ match }: MatchCardProps) => {
  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'live':
        return 'bg-gradient-to-r from-red-600 to-orange-500 animate-pulse';
      case 'finished':
        return 'bg-gradient-to-r from-emerald-600 to-lime-500';
      default:
        return 'bg-gradient-to-r from-emerald-700 to-green-600';
    }
  };

  const getStatusText = (status?: string) => {
    switch (status) {
      case 'live':
        return '进行中';
      case 'finished':
        return '已结束';
      default:
        return '即将开始';
    }
  };

  const leftLabel = match.team1?.name ?? match.team1Label ?? '待定';
  const rightLabel = match.team2?.name ?? match.team2Label ?? '待定';
  const leftFlag = match.team1?.flag;
  const rightFlag = match.team2?.flag;

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(180deg,rgba(10,56,28,0.96),rgba(8,39,22,0.96))] shadow-[0_18px_40px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300/40">
      <div className="bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.05)_0px,rgba(255,255,255,0.05)_2px,transparent_2px,transparent_34px)] p-6">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-emerald-100">
          北京时间 {match.date}
          {match.time ? ` · ${match.time}` : ''}
        </span>
        <span className={`text-xs px-4 py-1 rounded-full text-white font-semibold shadow-lg ${getStatusColor(match.status)}`}>
          {getStatusText(match.status)}
        </span>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex-1 text-center">
          <div className="mb-2 min-h-14 flex items-center justify-center">
            {leftFlag ? (
              <span className="text-5xl drop-shadow-[0_0_10px_rgba(255,255,255,0.25)]">{leftFlag}</span>
            ) : (
              <span className="rounded-full border border-emerald-300/20 px-3 py-2 text-xs text-emerald-100/80">
                {match.team1Label ?? '待定'}
              </span>
            )}
          </div>
          <div className="font-semibold text-white text-base md:text-lg">{leftLabel}</div>
        </div>
        <div className="px-4">
          {match.score1 !== undefined && match.score2 !== undefined ? (
            <div className="text-4xl font-bold bg-gradient-to-r from-lime-200 to-yellow-300 bg-clip-text text-transparent">
              {match.score1} - {match.score2}
            </div>
          ) : (
            <div className="rounded-full border border-emerald-200/20 px-4 py-2 text-2xl font-black text-lime-200">
              VS
            </div>
          )}
        </div>
        <div className="flex-1 text-center">
          <div className="mb-2 min-h-14 flex items-center justify-center">
            {rightFlag ? (
              <span className="text-5xl drop-shadow-[0_0_10px_rgba(255,255,255,0.25)]">{rightFlag}</span>
            ) : (
              <span className="rounded-full border border-emerald-300/20 px-3 py-2 text-xs text-emerald-100/80">
                {match.team2Label ?? '待定'}
              </span>
            )}
          </div>
          <div className="font-semibold text-white text-base md:text-lg">{rightLabel}</div>
        </div>
      </div>
      <div className="mt-4 text-center text-sm text-emerald-100/80">
        📍 {match.venue}
      </div>
      </div>
    </div>
  );
};

export default MatchCard;
