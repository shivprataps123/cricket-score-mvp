import { Match } from "../types/match";

export const matches: Match[] = [
  {
    id: "1",
    status: "live",
    venue: "Narendra Modi Stadium",
    date: "2026-07-26",

    teamA: {
      name: "India",
      shortName: "IND",
      flag: "🇮🇳",
      score: "186/4 (18.2)"
    },

    teamB: {
      name: "Australia",
      shortName: "AUS",
      flag: "🇦🇺",
    },

    matchStatus: "India are batting",

    scorecard: [
      {
        battingTeam: "India",
        runs: 186,
        wickets: 4,
        overs: "18.2"
      }
    ],

    commentary: [
      {
        over: "18.2",
        text: "FOUR! Beautiful cover drive."
      },
      {
        over: "18.1",
        text: "Single taken."
      },
      {
        over: "17.6",
        text: "Dot ball."
      }
    ]
  },

  {
    id: "2",
    status: "upcoming",
    venue: "Wankhede Stadium",
    date: "2026-07-27",

    teamA: {
      name: "England",
      shortName: "ENG",
      flag: "🏴"
    },

    teamB: {
      name: "South Africa",
      shortName: "SA",
      flag:"🇿🇦"
    },

    matchStatus: "Starts tomorrow",

    scorecard: [],

    commentary: []
  },

  {
    id: "3",
    status: "completed",
    venue: "Lords",
    date: "2026-07-24",

    teamA: {
      name: "Pakistan",
      shortName: "PAK",
      score: "245/8",
      flag:"🇵🇰"
    },

    teamB: {
      name: "New Zealand",
      shortName: "NZ",
      score: "220",
      flag: "🇳🇿"
    },

    matchStatus: "Pakistan won by 25 runs",

    scorecard: [
      {
        battingTeam: "Pakistan",
        runs: 245,
        wickets: 8,
        overs: "50"
      },
      {
        battingTeam: "New Zealand",
        runs: 220,
        wickets: 10,
        overs: "47.4"
      }
    ],

    commentary: [
      {
        over: "47.4",
        text: "OUT! That's the match."
      }
    ]
  },

  {
  id: "4",
  status: "live",
  venue: "Eden Gardens",
  date: "2026-07-26",

  teamA: {
    name: "South Africa",
    shortName: "SA",
    score: "154/5 (16.4)",
    flag:"🇿🇦"
  },

  teamB: {
    name: "England",
    shortName: "ENG",
     flag: "🏴"
  },

  matchStatus: "South Africa are batting",

  scorecard: [
    {
      battingTeam: "South Africa",
      runs: 154,
      wickets: 5,
      overs: "16.4"
    }
  ],

  commentary: [
    {
      over: "16.4",
      text: "SIX! Massive hit over long on."
    },
    {
      over: "16.3",
      text: "Single taken."
    }
  ]
},

{
  id: "5",
  status: "live",
  venue: "MCG",
  date: "2026-07-26",

  teamA: {
    name: "Australia",
    shortName: "AUS",
    flag: "🇦🇺",
    score: "98/2 (11.3)"
  },

  teamB: {
    name: "New Zealand",
    shortName: "NZ",
    flag:"🇳🇿"
  },

  matchStatus: "Australia are batting",

  scorecard: [
    {
      battingTeam: "Australia",
      runs: 98,
      wickets: 2,
      overs: "11.3"
    }
  ],

  commentary: [
    {
      over: "11.3",
      text: "FOUR! Pulled away brilliantly."
    }
  ]
},

{
  id: "6",
  status: "live",
  venue: "Dubai International Stadium",
  date: "2026-07-26",

  teamA: {
    name: "Pakistan",
    shortName: "PAK",
    score: "175/6 (19.0)",
    flag:"🇵🇰"
  },

  teamB: {
    name: "Afghanistan",
    shortName: "AFG",
    flag:"🇦🇫"
  },

  matchStatus: "Pakistan are batting",

  scorecard: [
    {
      battingTeam: "Pakistan",
      runs: 175,
      wickets: 6,
      overs: "19.0"
    }
  ],

  commentary: [
    {
      over: "19.0",
      text: "Dot ball to finish the over."
    }
  ]
},

{
  id: "7",
  status: "upcoming",
  venue: "Sydney Cricket Ground",
  date: "2026-07-28",

  teamA: {
    name: "Sri Lanka",
    shortName: "SL",
    flag:"🇱🇰"
  },

  teamB: {
    name: "Bangladesh",
    shortName: "BAN",
    flag:"🇧🇩"
  },

  matchStatus: "Starts in 2 days",

  scorecard: [],

  commentary: []
},

{
  id: "8",
  status: "upcoming",
  venue: "Old Trafford",
  date: "2026-07-29",

  teamA: {
    name: "West Indies",
    shortName: "WI",
    flag:"🏝️"
  },

  teamB: {
    name: "Ireland",
    shortName: "IRE",
    flag:"🇮🇪"
  },

  matchStatus: "Starts in 3 days",

  scorecard: [],

  commentary: []
},

{
  id: "9",
  status: "upcoming",
  venue: "The Oval",
  date: "2026-07-30",

  teamA: {
    name: "India",
    shortName: "IND",
    flag:"🇮🇳"
  },

  teamB: {
    name: "Sri Lanka",
    shortName: "SL",
    flag:"🇱🇰"
  },

  matchStatus: "Starts in 4 days",

  scorecard: [],

  commentary: []
},

{
  id: "10",
  status: "upcoming",
  venue: "Green Park",
  date: "2026-08-01",

  teamA: {
    name: "Zimbabwe",
    shortName: "ZIM",
    flag:"🇿🇼"
  },

  teamB: {
    name: "Nepal",
    shortName: "NEP",
    flag:"🇳🇵"
  },

  matchStatus: "Starts soon",

  scorecard: [],

  commentary: []
},

{
  id: "11",
  status: "upcoming",
  venue: "Trent Bridge",
  date: "2026-08-02",

  teamA: {
    name: "England",
    shortName: "ENG",
     flag: "🏴"
  },

  teamB: {
    name: "Australia",
    shortName: "AUS",
    flag: "🇦🇺",
  },

  matchStatus: "Starts in 1 week",

  scorecard: [],

  commentary: []
},

{
  id: "12",
  status: "completed",
  venue: "Perth Stadium",
  date: "2026-07-22",

  teamA: {
    name: "Australia",
    shortName: "AUS",
    score: "212/7",
    flag: "🇦🇺",
  },

  teamB: {
    name: "West Indies",
    shortName: "WI",
    score: "187",
     flag:"🏝️"
  },

  matchStatus: "Australia won by 25 runs",

  scorecard: [
    {
      battingTeam: "Australia",
      runs: 212,
      wickets: 7,
      overs: "20"
    },
    {
      battingTeam: "West Indies",
      runs: 187,
      wickets: 10,
      overs: "19.1"
    }
  ],

  commentary: [
    {
      over: "19.1",
      text: "OUT! Australia seal the victory."
    }
  ]
},

{
  id: "13",
  status: "completed",
  venue: "Sharjah Cricket Stadium",
  date: "2026-07-21",

  teamA: {
    name: "Afghanistan",
    shortName: "AFG",
    score: "169/8",
    flag:"🇦🇫"
  },

  teamB: {
    name: "Bangladesh",
    shortName: "BAN",
    score: "170/5",
    flag:"🇧🇩"
  },

  matchStatus: "Bangladesh won by 5 wickets",

  scorecard: [
    {
      battingTeam: "Afghanistan",
      runs: 169,
      wickets: 8,
      overs: "20"
    },
    {
      battingTeam: "Bangladesh",
      runs: 170,
      wickets: 5,
      overs: "18.4"
    }
  ],

  commentary: [
    {
      over: "18.4",
      text: "FOUR! Winning runs."
    }
  ]
},

{
  id: "14",
  status: "completed",
  venue: "Chinnaswamy Stadium",
  date: "2026-07-20",

  teamA: {
    name: "India",
    shortName: "IND",
    flag: "🇮🇳",
    score: "198/6"
  },

  teamB: {
    name: "England",
    shortName: "ENG",
    score: "182/9",
     flag: "🏴"
  },

  matchStatus: "India won by 16 runs",

  scorecard: [
    {
      battingTeam: "India",
      runs: 198,
      wickets: 6,
      overs: "20"
    },
    {
      battingTeam: "England",
      runs: 182,
      wickets: 9,
      overs: "20"
    }
  ],

  commentary: [
    {
      over: "20.0",
      text: "India complete an excellent win."
    }
  ]
},

{
  id: "15",
  status: "completed",
  venue: "Gaddafi Stadium",
  date: "2026-07-18",

  teamA: {
    name: "Pakistan",
    shortName: "PAK",
    score: "148",
    flag:"🇵🇰"
  },

  teamB: {
    name: "Sri Lanka",
    shortName: "SL",
    score: "149/4",
    flag:"🇱🇰"
  },

  matchStatus: "Sri Lanka won by 6 wickets",

  scorecard: [
    {
      battingTeam: "Pakistan",
      runs: 148,
      wickets: 10,
      overs: "19.3"
    },
    {
      battingTeam: "Sri Lanka",
      runs: 149,
      wickets: 4,
      overs: "17.2"
    }
  ],

  commentary: [
    {
      over: "17.2",
      text: "Boundary! Sri Lanka win comfortably."
    }
  ]
},

{
  id: "16",
  status: "completed",
  venue: "SuperSport Park",
  date: "2026-07-17",

  teamA: {
    name: "South Africa",
    shortName: "SA",
    score: "265/9",
     flag:"🇿🇦"
  },

  teamB: {
    name: "Zimbabwe",
    shortName: "ZIM",
    score: "201",
    flag:"🇿🇼"
  },

  matchStatus: "South Africa won by 64 runs",

  scorecard: [
    {
      battingTeam: "South Africa",
      runs: 265,
      wickets: 9,
      overs: "50"
    },
    {
      battingTeam: "Zimbabwe",
      runs: 201,
      wickets: 10,
      overs: "44.5"
    }
  ],

  commentary: [
    {
      over: "44.5",
      text: "Bowled! South Africa win."
    }
  ]
},

{
  id: "17",
  status: "completed",
  venue: "Basin Reserve",
  date: "2026-07-16",

  teamA: {
    name: "New Zealand",
    shortName: "NZ",
    score: "301/7",
    flag: "🇳🇿"
  },

  teamB: {
    name: "Ireland",
    shortName: "IRE",
    score: "244",
    flag:"🇮🇪"
  },

  matchStatus: "New Zealand won by 57 runs",

  scorecard: [
    {
      battingTeam: "New Zealand",
      runs: 301,
      wickets: 7,
      overs: "50"
    },
    {
      battingTeam: "Ireland",
      runs: 244,
      wickets: 10,
      overs: "46.3"
    }
  ],

  commentary: [
    {
      over: "46.3",
      text: "Caught! Match over."
    }
  ]
},

{
  id: "18",
  status: "completed",
  venue: "Rajiv Gandhi International Stadium",
  date: "2026-07-15",

  teamA: {
    name: "Bangladesh",
    shortName: "BAN",
    score: "178/8",
    flag:"🇧🇩"
  },

  teamB: {
    name: "Afghanistan",
    shortName: "AFG",
    score: "179/6",
    flag:"🇦🇫"
  },

  matchStatus: "Afghanistan won by 4 wickets",

  scorecard: [
    {
      battingTeam: "Bangladesh",
      runs: 178,
      wickets: 8,
      overs: "20"
    },
    {
      battingTeam: "Afghanistan",
      runs: 179,
      wickets: 6,
      overs: "19.2"
    }
  ],

  commentary: [
    {
      over: "19.2",
      text: "SIX! Afghanistan finish the chase in style."
    }
  ]
}
];