export type MatchStatus = "live" | "upcoming" | "completed";

export interface Team {
  name: string;
  shortName: string;
  score?: string;
  flag?: string;
}

export interface Scorecard {
  battingTeam: string;
  runs: number;
  wickets: number;
  overs: string;
}

export interface Commentary {
  over: string;
  text: string;
}

export interface Match {
  id: string;
  status: MatchStatus;
  venue: string;
  date: string;

  teamA: Team;
  teamB: Team;

  matchStatus: string;

  scorecard: Scorecard[];

  commentary: Commentary[];
}