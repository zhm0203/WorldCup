import { Match, News, Team } from '@/types';

export const teams: Team[] = [
  { id: 'mex', name: '墨西哥', flag: '🇲🇽', group: 'A' },
  { id: 'rsa', name: '南非', flag: '🇿🇦', group: 'A' },
  { id: 'kor', name: '韩国', flag: '🇰🇷', group: 'A' },
  { id: 'cze', name: '捷克', flag: '🇨🇿', group: 'A' },
  { id: 'can', name: '加拿大', flag: '🇨🇦', group: 'B' },
  { id: 'bih', name: '波黑', flag: '🇧🇦', group: 'B' },
  { id: 'qat', name: '卡塔尔', flag: '🇶🇦', group: 'B' },
  { id: 'sui', name: '瑞士', flag: '🇨🇭', group: 'B' },
  { id: 'bra', name: '巴西', flag: '🇧🇷', group: 'C' },
  { id: 'mar', name: '摩洛哥', flag: '🇲🇦', group: 'C' },
  { id: 'hai', name: '海地', flag: '🇭🇹', group: 'C' },
  { id: 'sco', name: '苏格兰', flag: '🏴', group: 'C' },
  { id: 'usa', name: '美国', flag: '🇺🇸', group: 'D' },
  { id: 'par', name: '巴拉圭', flag: '🇵🇾', group: 'D' },
  { id: 'aus', name: '澳大利亚', flag: '🇦🇺', group: 'D' },
  { id: 'tur', name: '土耳其', flag: '🇹🇷', group: 'D' },
  { id: 'ger', name: '德国', flag: '🇩🇪', group: 'E' },
  { id: 'cuw', name: '库拉索', flag: '🇨🇼', group: 'E' },
  { id: 'civ', name: '科特迪瓦', flag: '🇨🇮', group: 'E' },
  { id: 'ecu', name: '厄瓜多尔', flag: '🇪🇨', group: 'E' },
  { id: 'ned', name: '荷兰', flag: '🇳🇱', group: 'F' },
  { id: 'jpn', name: '日本', flag: '🇯🇵', group: 'F' },
  { id: 'swe', name: '瑞典', flag: '🇸🇪', group: 'F' },
  { id: 'tun', name: '突尼斯', flag: '🇹🇳', group: 'F' },
  { id: 'bel', name: '比利时', flag: '🇧🇪', group: 'G' },
  { id: 'egy', name: '埃及', flag: '🇪🇬', group: 'G' },
  { id: 'irn', name: '伊朗', flag: '🇮🇷', group: 'G' },
  { id: 'nzl', name: '新西兰', flag: '🇳🇿', group: 'G' },
  { id: 'esp', name: '西班牙', flag: '🇪🇸', group: 'H' },
  { id: 'cpv', name: '佛得角', flag: '🇨🇻', group: 'H' },
  { id: 'ksa', name: '沙特阿拉伯', flag: '🇸🇦', group: 'H' },
  { id: 'uru', name: '乌拉圭', flag: '🇺🇾', group: 'H' },
  { id: 'fra', name: '法国', flag: '🇫🇷', group: 'I' },
  { id: 'sen', name: '塞内加尔', flag: '🇸🇳', group: 'I' },
  { id: 'irq', name: '伊拉克', flag: '🇮🇶', group: 'I' },
  { id: 'nor', name: '挪威', flag: '🇳🇴', group: 'I' },
  { id: 'arg', name: '阿根廷', flag: '🇦🇷', group: 'J' },
  { id: 'alg', name: '阿尔及利亚', flag: '🇩🇿', group: 'J' },
  { id: 'aut', name: '奥地利', flag: '🇦🇹', group: 'J' },
  { id: 'jor', name: '约旦', flag: '🇯🇴', group: 'J' },
  { id: 'por', name: '葡萄牙', flag: '🇵🇹', group: 'K' },
  { id: 'cod', name: '刚果（金）', flag: '🇨🇩', group: 'K' },
  { id: 'uzb', name: '乌兹别克斯坦', flag: '🇺🇿', group: 'K' },
  { id: 'col', name: '哥伦比亚', flag: '🇨🇴', group: 'K' },
  { id: 'eng', name: '英格兰', flag: '🏴', group: 'L' },
  { id: 'cro', name: '克罗地亚', flag: '🇭🇷', group: 'L' },
  { id: 'gha', name: '加纳', flag: '🇬🇭', group: 'L' },
  { id: 'pan', name: '巴拿马', flag: '🇵🇦', group: 'L' },
];

const teamMap = Object.fromEntries(teams.map((team) => [team.id, team])) as Record<string, Team>;

const convertEasternToBeijing = (date: string, time: string) => {
  if (time === '待定') {
    return { date, time };
  }

  const [year, month, day] = date.split('-').map(Number);
  const [hours, minutes] = time.split(':').map(Number);
  const beijingDate = new Date(Date.UTC(year, month - 1, day, hours + 12, minutes));

  const convertedDate = `${beijingDate.getUTCFullYear()}-${String(beijingDate.getUTCMonth() + 1).padStart(2, '0')}-${String(beijingDate.getUTCDate()).padStart(2, '0')}`;
  const convertedTime = `${String(beijingDate.getUTCHours()).padStart(2, '0')}:${String(beijingDate.getUTCMinutes()).padStart(2, '0')}`;

  return { date: convertedDate, time: convertedTime };
};

const createMatch = (
  id: string,
  date: string,
  time: string,
  venue: string,
  stage: Match['stage'],
  options: {
    group?: string;
    team1?: string;
    team2?: string;
    team1Label?: string;
    team2Label?: string;
  }
): Match => {
  const beijingKickoff = convertEasternToBeijing(date, time);

  return {
    id,
    date: beijingKickoff.date,
    time: beijingKickoff.time,
    venue,
    stage,
    group: options.group,
    team1: options.team1 ? teamMap[options.team1] : undefined,
    team2: options.team2 ? teamMap[options.team2] : undefined,
    team1Label: options.team1Label,
    team2Label: options.team2Label,
    status: 'upcoming',
  };
};

const groupStageMatches: Match[] = [
  createMatch('m1', '2026-06-11', '15:00', '墨西哥城球场', 'group', { group: 'A', team1: 'mex', team2: 'rsa' }),
  createMatch('m2', '2026-06-11', '22:00', '瓜达拉哈拉球场', 'group', { group: 'A', team1: 'kor', team2: 'cze' }),
  createMatch('m3', '2026-06-12', '15:00', '多伦多球场', 'group', { group: 'B', team1: 'can', team2: 'bih' }),
  createMatch('m4', '2026-06-12', '21:00', '洛杉矶球场', 'group', { group: 'D', team1: 'usa', team2: 'par' }),
  createMatch('m5', '2026-06-13', '21:00', '波士顿球场', 'group', { group: 'C', team1: 'hai', team2: 'sco' }),
  createMatch('m6', '2026-06-13', '00:00', '温哥华 BC Place', 'group', { group: 'D', team1: 'aus', team2: 'tur' }),
  createMatch('m7', '2026-06-13', '18:00', '纽约/新泽西球场', 'group', { group: 'C', team1: 'bra', team2: 'mar' }),
  createMatch('m8', '2026-06-13', '15:00', '旧金山湾区球场', 'group', { group: 'B', team1: 'qat', team2: 'sui' }),
  createMatch('m9', '2026-06-14', '19:00', '费城球场', 'group', { group: 'E', team1: 'civ', team2: 'ecu' }),
  createMatch('m10', '2026-06-14', '13:00', '休斯敦球场', 'group', { group: 'E', team1: 'ger', team2: 'cuw' }),
  createMatch('m11', '2026-06-14', '16:00', '达拉斯球场', 'group', { group: 'F', team1: 'ned', team2: 'jpn' }),
  createMatch('m12', '2026-06-14', '22:00', '蒙特雷球场', 'group', { group: 'F', team1: 'swe', team2: 'tun' }),
  createMatch('m13', '2026-06-15', '18:00', '迈阿密球场', 'group', { group: 'H', team1: 'ksa', team2: 'uru' }),
  createMatch('m14', '2026-06-15', '12:00', '亚特兰大球场', 'group', { group: 'H', team1: 'esp', team2: 'cpv' }),
  createMatch('m15', '2026-06-15', '21:00', '洛杉矶球场', 'group', { group: 'G', team1: 'irn', team2: 'nzl' }),
  createMatch('m16', '2026-06-15', '15:00', '西雅图球场', 'group', { group: 'G', team1: 'bel', team2: 'egy' }),
  createMatch('m17', '2026-06-16', '15:00', '纽约/新泽西球场', 'group', { group: 'I', team1: 'fra', team2: 'sen' }),
  createMatch('m18', '2026-06-16', '18:00', '波士顿球场', 'group', { group: 'I', team1: 'irq', team2: 'nor' }),
  createMatch('m19', '2026-06-16', '21:00', '堪萨斯城球场', 'group', { group: 'J', team1: 'arg', team2: 'alg' }),
  createMatch('m20', '2026-06-16', '00:00', '旧金山湾区球场', 'group', { group: 'J', team1: 'aut', team2: 'jor' }),
  createMatch('m21', '2026-06-17', '19:00', '多伦多球场', 'group', { group: 'L', team1: 'gha', team2: 'pan' }),
  createMatch('m22', '2026-06-17', '16:00', '达拉斯球场', 'group', { group: 'L', team1: 'eng', team2: 'cro' }),
  createMatch('m23', '2026-06-17', '13:00', '休斯敦球场', 'group', { group: 'K', team1: 'por', team2: 'cod' }),
  createMatch('m24', '2026-06-17', '22:00', '墨西哥城球场', 'group', { group: 'K', team1: 'uzb', team2: 'col' }),
  createMatch('m25', '2026-06-18', '12:00', '亚特兰大球场', 'group', { group: 'A', team1: 'cze', team2: 'rsa' }),
  createMatch('m26', '2026-06-18', '15:00', '洛杉矶球场', 'group', { group: 'B', team1: 'sui', team2: 'bih' }),
  createMatch('m27', '2026-06-18', '18:00', '温哥华 BC Place', 'group', { group: 'B', team1: 'can', team2: 'qat' }),
  createMatch('m28', '2026-06-18', '21:00', '瓜达拉哈拉球场', 'group', { group: 'A', team1: 'mex', team2: 'kor' }),
  createMatch('m29', '2026-06-19', '21:00', '费城球场', 'group', { group: 'C', team1: 'bra', team2: 'hai' }),
  createMatch('m30', '2026-06-19', '18:00', '波士顿球场', 'group', { group: 'C', team1: 'sco', team2: 'mar' }),
  createMatch('m31', '2026-06-19', '00:00', '旧金山湾区球场', 'group', { group: 'D', team1: 'tur', team2: 'par' }),
  createMatch('m32', '2026-06-19', '15:00', '西雅图球场', 'group', { group: 'D', team1: 'usa', team2: 'aus' }),
  createMatch('m33', '2026-06-20', '16:00', '多伦多球场', 'group', { group: 'E', team1: 'ger', team2: 'civ' }),
  createMatch('m34', '2026-06-20', '20:00', '堪萨斯城球场', 'group', { group: 'E', team1: 'ecu', team2: 'cuw' }),
  createMatch('m35', '2026-06-20', '13:00', '休斯敦球场', 'group', { group: 'F', team1: 'ned', team2: 'swe' }),
  createMatch('m36', '2026-06-20', '00:00', '蒙特雷球场', 'group', { group: 'F', team1: 'tun', team2: 'jpn' }),
  createMatch('m37', '2026-06-21', '18:00', '迈阿密球场', 'group', { group: 'H', team1: 'uru', team2: 'cpv' }),
  createMatch('m38', '2026-06-21', '12:00', '亚特兰大球场', 'group', { group: 'H', team1: 'esp', team2: 'ksa' }),
  createMatch('m39', '2026-06-21', '15:00', '洛杉矶球场', 'group', { group: 'G', team1: 'bel', team2: 'irn' }),
  createMatch('m40', '2026-06-21', '21:00', '温哥华 BC Place', 'group', { group: 'G', team1: 'nzl', team2: 'egy' }),
  createMatch('m41', '2026-06-22', '20:00', '纽约/新泽西球场', 'group', { group: 'I', team1: 'nor', team2: 'sen' }),
  createMatch('m42', '2026-06-22', '17:00', '费城球场', 'group', { group: 'I', team1: 'fra', team2: 'irq' }),
  createMatch('m43', '2026-06-22', '13:00', '达拉斯球场', 'group', { group: 'J', team1: 'arg', team2: 'aut' }),
  createMatch('m44', '2026-06-22', '23:00', '旧金山湾区球场', 'group', { group: 'J', team1: 'jor', team2: 'alg' }),
  createMatch('m45', '2026-06-23', '16:00', '波士顿球场', 'group', { group: 'L', team1: 'eng', team2: 'gha' }),
  createMatch('m46', '2026-06-23', '19:00', '多伦多球场', 'group', { group: 'L', team1: 'pan', team2: 'cro' }),
  createMatch('m47', '2026-06-23', '13:00', '休斯敦球场', 'group', { group: 'K', team1: 'por', team2: 'uzb' }),
  createMatch('m48', '2026-06-23', '22:00', '瓜达拉哈拉球场', 'group', { group: 'K', team1: 'col', team2: 'cod' }),
  createMatch('m49', '2026-06-24', '18:00', '迈阿密球场', 'group', { group: 'C', team1: 'sco', team2: 'bra' }),
  createMatch('m50', '2026-06-24', '18:00', '亚特兰大球场', 'group', { group: 'C', team1: 'mar', team2: 'hai' }),
  createMatch('m51', '2026-06-24', '15:00', '温哥华 BC Place', 'group', { group: 'B', team1: 'sui', team2: 'can' }),
  createMatch('m52', '2026-06-24', '15:00', '西雅图球场', 'group', { group: 'B', team1: 'bih', team2: 'qat' }),
  createMatch('m53', '2026-06-24', '21:00', '墨西哥城球场', 'group', { group: 'A', team1: 'cze', team2: 'mex' }),
  createMatch('m54', '2026-06-24', '21:00', '蒙特雷球场', 'group', { group: 'A', team1: 'rsa', team2: 'kor' }),
  createMatch('m55', '2026-06-25', '16:00', '费城球场', 'group', { group: 'E', team1: 'cuw', team2: 'civ' }),
  createMatch('m56', '2026-06-25', '16:00', '纽约/新泽西球场', 'group', { group: 'E', team1: 'ecu', team2: 'ger' }),
  createMatch('m57', '2026-06-25', '19:00', '达拉斯球场', 'group', { group: 'F', team1: 'jpn', team2: 'swe' }),
  createMatch('m58', '2026-06-25', '19:00', '堪萨斯城球场', 'group', { group: 'F', team1: 'tun', team2: 'ned' }),
  createMatch('m59', '2026-06-25', '22:00', '洛杉矶球场', 'group', { group: 'D', team1: 'tur', team2: 'usa' }),
  createMatch('m60', '2026-06-25', '22:00', '旧金山湾区球场', 'group', { group: 'D', team1: 'par', team2: 'aus' }),
  createMatch('m61', '2026-06-26', '15:00', '波士顿球场', 'group', { group: 'I', team1: 'nor', team2: 'fra' }),
  createMatch('m62', '2026-06-26', '15:00', '多伦多球场', 'group', { group: 'I', team1: 'sen', team2: 'irq' }),
  createMatch('m63', '2026-06-26', '23:00', '西雅图球场', 'group', { group: 'G', team1: 'egy', team2: 'irn' }),
  createMatch('m64', '2026-06-26', '23:00', '温哥华 BC Place', 'group', { group: 'G', team1: 'nzl', team2: 'bel' }),
  createMatch('m65', '2026-06-26', '20:00', '休斯敦球场', 'group', { group: 'H', team1: 'cpv', team2: 'ksa' }),
  createMatch('m66', '2026-06-26', '20:00', '瓜达拉哈拉球场', 'group', { group: 'H', team1: 'uru', team2: 'esp' }),
  createMatch('m67', '2026-06-27', '17:00', '纽约/新泽西球场', 'group', { group: 'L', team1: 'pan', team2: 'eng' }),
  createMatch('m68', '2026-06-27', '17:00', '费城球场', 'group', { group: 'L', team1: 'cro', team2: 'gha' }),
  createMatch('m69', '2026-06-27', '22:00', '堪萨斯城球场', 'group', { group: 'J', team1: 'alg', team2: 'aut' }),
  createMatch('m70', '2026-06-27', '22:00', '达拉斯球场', 'group', { group: 'J', team1: 'jor', team2: 'arg' }),
  createMatch('m71', '2026-06-27', '19:30', '迈阿密球场', 'group', { group: 'K', team1: 'col', team2: 'por' }),
  createMatch('m72', '2026-06-27', '19:30', '亚特兰大球场', 'group', { group: 'K', team1: 'cod', team2: 'uzb' }),
];

const knockoutMatches: Match[] = [
  createMatch('m73', '2026-06-28', '待定', '洛杉矶球场', 'round32', { team1Label: 'A组第2', team2Label: 'B组第2' }),
  createMatch('m74', '2026-06-29', '待定', '波士顿球场', 'round32', { team1Label: 'E组第1', team2Label: 'A/B/C/D/F组最佳第三' }),
  createMatch('m75', '2026-06-29', '待定', '蒙特雷球场', 'round32', { team1Label: 'F组第1', team2Label: 'C组第2' }),
  createMatch('m76', '2026-06-29', '待定', '休斯敦球场', 'round32', { team1Label: 'C组第1', team2Label: 'F组第2' }),
  createMatch('m77', '2026-06-30', '待定', '纽约/新泽西球场', 'round32', { team1Label: 'I组第1', team2Label: 'C/D/F/G/H组最佳第三' }),
  createMatch('m78', '2026-06-30', '待定', '达拉斯球场', 'round32', { team1Label: 'E组第2', team2Label: 'I组第2' }),
  createMatch('m79', '2026-06-30', '待定', '墨西哥城球场', 'round32', { team1Label: 'A组第1', team2Label: 'C/E/F/H/I组最佳第三' }),
  createMatch('m80', '2026-07-01', '待定', '亚特兰大球场', 'round32', { team1Label: 'L组第1', team2Label: 'E/H/I/J/K组最佳第三' }),
  createMatch('m81', '2026-07-01', '待定', '旧金山湾区球场', 'round32', { team1Label: 'D组第1', team2Label: 'B/E/F/I/J组最佳第三' }),
  createMatch('m82', '2026-07-01', '待定', '西雅图球场', 'round32', { team1Label: 'G组第1', team2Label: 'A/E/H/I/J组最佳第三' }),
  createMatch('m83', '2026-07-02', '待定', '多伦多球场', 'round32', { team1Label: 'K组第2', team2Label: 'L组第2' }),
  createMatch('m84', '2026-07-02', '待定', '洛杉矶球场', 'round32', { team1Label: 'H组第1', team2Label: 'J组第2' }),
  createMatch('m85', '2026-07-02', '待定', '温哥华 BC Place', 'round32', { team1Label: 'B组第1', team2Label: 'E/F/G/I/J组最佳第三' }),
  createMatch('m86', '2026-07-03', '待定', '迈阿密球场', 'round32', { team1Label: 'J组第1', team2Label: 'H组第2' }),
  createMatch('m87', '2026-07-03', '待定', '堪萨斯城球场', 'round32', { team1Label: 'K组第1', team2Label: 'D/E/I/J/L组最佳第三' }),
  createMatch('m88', '2026-07-03', '待定', '达拉斯球场', 'round32', { team1Label: 'D组第2', team2Label: 'G组第2' }),
  createMatch('m89', '2026-07-04', '待定', '费城球场', 'round16', { team1Label: '胜者 74', team2Label: '胜者 77' }),
  createMatch('m90', '2026-07-04', '待定', '休斯敦球场', 'round16', { team1Label: '胜者 73', team2Label: '胜者 75' }),
  createMatch('m91', '2026-07-05', '待定', '纽约/新泽西球场', 'round16', { team1Label: '胜者 76', team2Label: '胜者 78' }),
  createMatch('m92', '2026-07-05', '待定', '墨西哥城球场', 'round16', { team1Label: '胜者 79', team2Label: '胜者 80' }),
  createMatch('m93', '2026-07-06', '待定', '达拉斯球场', 'round16', { team1Label: '胜者 83', team2Label: '胜者 84' }),
  createMatch('m94', '2026-07-06', '待定', '西雅图球场', 'round16', { team1Label: '胜者 81', team2Label: '胜者 82' }),
  createMatch('m95', '2026-07-07', '待定', '亚特兰大球场', 'round16', { team1Label: '胜者 86', team2Label: '胜者 88' }),
  createMatch('m96', '2026-07-07', '待定', '温哥华 BC Place', 'round16', { team1Label: '胜者 85', team2Label: '胜者 87' }),
  createMatch('m97', '2026-07-09', '待定', '波士顿球场', 'quarter', { team1Label: '胜者 89', team2Label: '胜者 90' }),
  createMatch('m98', '2026-07-10', '待定', '洛杉矶球场', 'quarter', { team1Label: '胜者 93', team2Label: '胜者 94' }),
  createMatch('m99', '2026-07-11', '待定', '迈阿密球场', 'quarter', { team1Label: '胜者 91', team2Label: '胜者 92' }),
  createMatch('m100', '2026-07-11', '待定', '堪萨斯城球场', 'quarter', { team1Label: '胜者 95', team2Label: '胜者 96' }),
  createMatch('m101', '2026-07-14', '待定', '达拉斯球场', 'semi', { team1Label: '胜者 97', team2Label: '胜者 98' }),
  createMatch('m102', '2026-07-15', '待定', '亚特兰大球场', 'semi', { team1Label: '胜者 99', team2Label: '胜者 100' }),
  createMatch('m103', '2026-07-18', '待定', '迈阿密球场', 'third', { team1Label: '101 负者', team2Label: '102 负者' }),
  createMatch('m104', '2026-07-19', '待定', '纽约/新泽西球场', 'final', { team1Label: '101 胜者', team2Label: '102 胜者' }),
];

export const matches: Match[] = [...groupStageMatches, ...knockoutMatches];

export const knockoutMatchesByStage = {
  round32: knockoutMatches.filter((match) => match.stage === 'round32'),
  round16: knockoutMatches.filter((match) => match.stage === 'round16'),
  quarter: knockoutMatches.filter((match) => match.stage === 'quarter'),
  semi: knockoutMatches.filter((match) => match.stage === 'semi'),
  third: knockoutMatches.filter((match) => match.stage === 'third'),
  final: knockoutMatches.filter((match) => match.stage === 'final'),
};

export const news: News[] = [
  {
    id: 'news-cctv-schedule',
    title: '美加墨世界杯赛程公布：6月11日打响揭幕战 7月19日进行决赛',
    category: '赛程',
    date: '2025-12-07',
    image: 'https://aka.doubaocdn.com/s/XKfO1wRrJ6',
    content: '央视体育发布完整赛程，明确揭幕战于当地时间 6 月 11 日在墨西哥城打响，决赛于 7 月 19 日在纽约/新泽西举行。',
    fullContent: '北京时间12月7日，2026年美加墨世界杯完整赛程公布。揭幕战将于当地时间6月11日在墨西哥城进行，由东道主墨西哥对阵南非；决赛将在当地时间7月19日举行，比赛场地为纽约/新泽西球场。\n\n报道按A组至L组逐组列出了小组赛时间、开球时段与比赛城市，并同步给出了从32强到决赛的淘汰赛时间表。\n\n央视体育在稿件中明确，本届世界杯为首次48队参赛、共104场比赛，小组赛共72场。当前页面中的日期线和淘汰赛时间占位，均以这份官媒赛程报道为主要依据。',
    sourceName: '央视体育 / 央视网',
    sourceUrl: 'https://news.cctv.com/2025/12/07/ARTIed0j3yTpjYf5334NSUYH251207.shtml',
  },
  {
    id: 'news-cctv-rights',
    title: '官宣！中央广播电视总台与国际足联达成新周期版权合作',
    category: '转播',
    date: '2026-05-15',
    image: 'https://aka.doubaocdn.com/s/vBgk1wRrJ6',
    content: '央视网官宣，总台与国际足联就世界杯新周期版权合作达成共识，确认获得 2026 世界杯中国大陆独家全媒体权利及媒体分授权利。',
    fullContent: '5月15日下午，中央广播电视总台与国际足球联合会共同宣布，就国际足联世界杯新周期版权合作达成共识。\n\n根据双方合作意向，中央广播电视总台确认获得本周期合作赛事中国大陆独家全媒体权利及媒体分授权利，包括开路电视、付费电视、互联网和移动设备等。\n\n央视网稿件同时强调，2026年世界杯将由美国、加拿大和墨西哥联合举办，48支球队参赛、共进行104场比赛，总台将依托全媒体传播矩阵和国际一流制播能力，为观众呈现这项顶级足球赛事。',
    sourceName: '央视网',
    sourceUrl:
      'https://sports.cctv.com/2026/05/15/ARTIGkKmBVm79EsT7Y4pExHt260515.shtml',
  },
  {
    id: 'news-cctv-media-plan',
    title: '中央广播电视总台：2026世界杯融媒体传播服务方案发布',
    category: '转播',
    date: '2026-05-18',
    image: 'https://aka.doubaocdn.com/s/kX1q1wRrJ6',
    content: '央视网披露，总台将在 2026 世界杯期间构建立体传播矩阵，CCTV5 全程直播 92 场，CCTV5+并机播出小组赛末轮 12 场关键赛事。',
    fullContent: '央视网消息：中央广播电视总台5月17日发布2026世界杯融媒体传播服务方案。\n\n根据报道，2026美加墨世界杯期间，总台央视体育频道将全程直播92场精彩对决，体育赛事频道同步并机播出小组赛末轮12场关键赛事。总台多个电视频道、新媒体平台和广播频率也将全天候联动跟进，构建起大屏小屏全覆盖、全场景的立体传播矩阵。\n\n稿件还提到，《我爱世界杯》《豪门盛宴》《聊球局》《绿茵荣耀夜》《燃动绿茵》《行走美加墨》等节目将同步推出，并将结合人工智能技术，为球迷提供更完整的观赛与资讯体验。',
    sourceName: '央视网',
    sourceUrl: 'https://news.cctv.com/2026/05/18/ARTIGVT1Ce4Gj4DYZ3FyEhIp260518.shtml',
  },
  {
    id: 'news-xinhua-countdown',
    title: '倒计时100天，美加墨世界杯准备得怎么样了？',
    category: '观察',
    date: '2026-03-03',
    image: 'https://aka.doubaocdn.com/s/f9YZ1wRrJ6',
    content: '新华社在世界杯倒计时 100 天时梳理了场馆翻新、门票销售、天气应急和转播权谈判等核心筹备进展。',
    fullContent: '新华社北京3月3日电：100天后，2026年美加墨世界杯揭幕战将在墨西哥城阿兹特克体育场打响。首届由48支球队参赛、横跨三个国家的世界杯，已正式进入倒计时。\n\n稿件从场馆改造、安保与天气预案、门票销售、转播权谈判以及人工智能观赛体验等角度，系统梳理了赛事筹备进展。报道提到，大部分球场为成熟场馆，但北美夏季高温与雷暴仍是赛事组织的重要变量。\n\n新华社还指出，本届世界杯门票需求创纪录增长，转播权与技术合作同步推进，这些背景也说明了为什么赛程信息、转播信息和官方报道会成为球迷最关注的内容。',
    sourceName: '新华社 / 新华网',
    sourceUrl: 'http://www.xinhuanet.com/20260303/a6c05b4036684c899a1ff64b4b22729c/c.html',
  },
  {
    id: 'news-cctv-format',
    title: 'FIFA确定2026年世界杯赛制：48支球队分12个小组参赛',
    category: '赛制',
    date: '2023-03-15',
    image: 'https://aka.doubaocdn.com/s/6Wlo1wRrJ6',
    content: '央视体育转载报道称，2026 世界杯采用 48 队、12 个小组、前二加 8 个最好第三晋级 32 强的赛制，总比赛场次达到 104 场。',
    fullContent: '中新网北京3月15日电：当地时间14日，国际足联在卢旺达召开理事会会议，正式确定2026年男足世界杯赛制。\n\n根据方案，48支球队将分为12个小组，每组4队。每个小组前两名以及8个成绩最好的第三名进入32强阶段比赛，这意味着淘汰赛将从32强正式开启，而不是16强。\n\n报道同时指出，2026年世界杯比赛总场次将达到104场，其中小组赛共有72场。这也是当前站内对阵图必须从小组赛开始展示、并在6月28日后只显示签位与时间的关键依据。',
    sourceName: '央视网 / 中国新闻网',
    sourceUrl: 'https://sports.cctv.com/2023/03/15/ARTI5oBKXRGjWQs8zhlVzbph230315.shtml',
  },
];
