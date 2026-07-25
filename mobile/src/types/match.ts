export interface Team {
  name: string;
  shortName: string;
  flag: string;
  score?: string;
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

  series: string;

  matchType: string;

  status: "live" | "upcoming" | "completed";

  venue: string;

  date: string;

  toss: string;

  result?: string;

  teamA: Team;

  teamB: Team;

  matchStatus: string;

  scorecard: Scorecard[];

  commentary: Commentary[];
}