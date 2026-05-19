

export interface Team {
  id: string;
  name: string;
  flag: string;
  group: string;
}

export type MatchStage =
  | 'group'
  | 'round32'
  | 'round16'
  | 'quarter'
  | 'semi'
  | 'third'
  | 'final';

export interface Match {
  id: string;
  date: string;
  time: string;
  venue: string;
  stage: MatchStage;
  group?: string;
  team1?: Team;
  team2?: Team;
  team1Label?: string;
  team2Label?: string;
  score1?: number;
  score2?: number;
  status?: 'upcoming' | 'live' | 'finished';
}

export interface News {
  id: string;
  title: string;
  content: string;
  fullContent: string;
  date: string;
  category: string;
  image?: string;
  sourceName: string;
  sourceUrl: string;
}
