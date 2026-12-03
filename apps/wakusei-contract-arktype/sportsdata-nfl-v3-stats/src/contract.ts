import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  BoxScoreSchema,
  BoxScoreV3Schema,
  ByeSchema,
  DailyFantasyPlayerSchema,
  DailyFantasyScoringSchema,
  DfsSlateSchema,
  FantasyDefenseGameSchema,
  FantasyDefenseSeasonSchema,
  FantasyPlayerSchema,
  GameSchema,
  InjurySchema,
  NewsSchema,
  PlayerDetailSchema,
  PlayerGameRedZoneSchema,
  PlayerGameSchema,
  PlayerInfoSchema,
  PlayerOwnershipSchema,
  PlayerSchema,
  PlayerSeasonRedZoneSchema,
  PlayerSeasonSchema,
  PlayerSeasonThirdDownSchema,
  ScheduleSchema,
  ScoreSchema,
  StadiumSchema,
  StandingSchema,
  TeamGameSchema,
  TeamSchema,
  TeamSeasonSchema,
  TimeframeSchema,
} from './components'

export const contract = {
  getFormatActiveBoxScores: oc
    .route({
      method: 'GET',
      path: '/{format}/ActiveBoxScores',
      summary: 'Legacy Box Scores Active',
      description:
        'This method returns box scores for all games that are either in-progress or have been updated within the last 30 minutes.',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(BoxScoreSchema).array()),
  getFormatAllTeams: oc
    .route({
      method: 'GET',
      path: '/{format}/AllTeams',
      summary: 'Teams (All)',
      description: 'Gets all teams, including pro bowl teams.',
    })
    .input(type({ format: type('string') }))
    .output(type(TeamSchema).array()),
  getFormatAreAnyGamesInProgress: oc
    .route({
      method: 'GET',
      path: '/{format}/AreAnyGamesInProgress',
      summary: 'Are Games In Progress',
      description:
        'Returns <code>true</code> if there is at least one game being played at the time of the request or <code>false</code> if there are none.',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type('boolean')),
  getFormatBoxScoreSeasonWeekHometeam: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScore/{season}/{week}/{hometeam}',
      summary: 'Legacy Box Score',
    })
    .input(
      type({
        format: type("'XML' | 'JSON'"),
        season: type('string'),
        week: type('string'),
        hometeam: type('string'),
      }),
    )
    .output(BoxScoreSchema),
  getFormatBoxScoreByScoreIDV3Scoreid: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScoreByScoreIDV3/{scoreid}',
      summary: 'Box Score by ScoreID V3',
    })
    .input(type({ format: type("'XML' | 'JSON'"), scoreid: type('string') }))
    .output(BoxScoreV3Schema),
  getFormatBoxScoreV3SeasonWeekHometeam: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScoreV3/{season}/{week}/{hometeam}',
      summary: 'Box Score V3',
    })
    .input(
      type({
        format: type("'XML' | 'JSON'"),
        season: type('string'),
        week: type('string'),
        hometeam: type('string'),
      }),
    )
    .output(BoxScoreV3Schema),
  getFormatBoxScoresSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScores/{season}/{week}',
      summary: 'Legacy Box Scores',
      description: 'This method returns all box scores for a given season and week.',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
    .output(type(BoxScoreSchema).array()),
  getFormatBoxScoresDeltaSeasonWeekMinutes: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScoresDelta/{season}/{week}/{minutes}',
      summary: 'Legacy Box Scores Delta',
      description:
        'This method returns all box scores for a given season and week, but only returns player stats that have changed in the last X minutes.',
    })
    .input(
      type({
        format: type("'XML' | 'JSON'"),
        season: type('string'),
        week: type('string'),
        minutes: type('string'),
      }),
    )
    .output(type(BoxScoreSchema).array()),
  getFormatBoxScoresDeltaV3SeasonWeekPlayerstoincludeMinutes: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScoresDeltaV3/{season}/{week}/{playerstoinclude}/{minutes}',
      summary: 'Box Scores Delta V3',
      description:
        'This method returns all box scores for a given season and week, but only returns player stats that have changed in the last X minutes. You can also filter by type of player stats to include, such as traditional fantasy players, IDP players or all players.',
    })
    .input(
      type({
        format: type("'XML' | 'JSON'"),
        season: type('string'),
        week: type('string'),
        playerstoinclude: type("'all' | 'fantasy' | 'idp'"),
        minutes: type('string'),
      }),
    )
    .output(type(BoxScoreV3Schema).array()),
  getFormatByesSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/Byes/{season}',
      summary: 'Bye Weeks',
      description: 'Get bye weeks for the teams during a specified NFL season. ',
    })
    .input(type({ format: type('string'), season: type('string') }))
    .output(type(ByeSchema).array()),
  getFormatCurrentSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/CurrentSeason',
      summary: 'Season Current',
      description:
        'Year of the current NFL season. This value changes at the start of the new NFL league year. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985.',
    })
    .input(type({ format: type('string') }))
    .output(type('number.integer | null')),
  getFormatCurrentWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/CurrentWeek',
      summary: 'Week Current',
      description:
        'Number of the current week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
    })
    .input(type({ format: type('string') }))
    .output(type('number.integer | null')),
  getFormatDailyFantasyPlayersDate: oc
    .route({
      method: 'GET',
      path: '/{format}/DailyFantasyPlayers/{date}',
      summary: 'Daily Fantasy Players',
    })
    .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
    .output(type(DailyFantasyPlayerSchema).array()),
  getFormatDailyFantasyPointsDate: oc
    .route({
      method: 'GET',
      path: '/{format}/DailyFantasyPoints/{date}',
      summary: 'Daily Fantasy Scoring',
    })
    .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
    .output(type(DailyFantasyScoringSchema).array()),
  getFormatDfsSlatesByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/DfsSlatesByDate/{date}',
      summary: 'DFS Slates by Date',
    })
    .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
    .output(type(DfsSlateSchema).array()),
  getFormatDfsSlatesByWeekSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/DfsSlatesByWeek/{season}/{week}',
      summary: 'DFS Slates by Week',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
    .output(type(DfsSlateSchema).array()),
  getFormatFantasyDefenseByGameSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/FantasyDefenseByGame/{season}/{week}',
      summary: 'Fantasy Defense Game Stats',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
    .output(type(FantasyDefenseGameSchema).array()),
  getFormatFantasyDefenseByGameByTeamSeasonWeekTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/FantasyDefenseByGameByTeam/{season}/{week}/{team}',
      summary: 'Fantasy Defense Game Stats by Team',
    })
    .input(
      type({
        format: type("'XML' | 'JSON'"),
        season: type('string'),
        week: type('string'),
        team: type('string'),
      }),
    )
    .output(FantasyDefenseGameSchema),
  getFormatFantasyDefenseBySeasonSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/FantasyDefenseBySeason/{season}',
      summary: 'Fantasy Defense Season Stats',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(FantasyDefenseSeasonSchema).array()),
  getFormatFantasyDefenseBySeasonByTeamSeasonTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/FantasyDefenseBySeasonByTeam/{season}/{team}',
      summary: 'Fantasy Defense Season Stats by Team',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), team: type('string') }))
    .output(FantasyDefenseSeasonSchema),
  getFormatFantasyPlayers: oc
    .route({
      method: 'GET',
      path: '/{format}/FantasyPlayers',
      summary: 'Fantasy Players with ADP',
      description:
        'This method returns a comprehensive list of draftable fantasy football players, including QB, RB, WR, TE, K and DEF.  Players are sorted by ADP (AverageDraftPosition).',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(FantasyPlayerSchema).array()),
  getFormatFantasyPlayersIDP: oc
    .route({
      method: 'GET',
      path: '/{format}/FantasyPlayersIDP',
      summary: 'IDP Fantasy Players with ADP',
      description:
        'This method returns the top 300+ IDP Fantasy Players for the current or upcoming season, ordered by AverageDraftPositionIDP.',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(FantasyPlayerSchema).array()),
  getFormatFinalBoxScores: oc
    .route({ method: 'GET', path: '/{format}/FinalBoxScores', summary: 'Legacy Box Scores Final' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(BoxScoreSchema).array()),
  getFormatFreeAgents: oc
    .route({
      method: 'GET',
      path: '/{format}/FreeAgents',
      summary: 'Player Details by Free Agents',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(PlayerSchema).array()),
  getFormatGameLeagueLeadersSeasonWeekPositionColumn: oc
    .route({
      method: 'GET',
      path: '/{format}/GameLeagueLeaders/{season}/{week}/{position}/{column}',
      summary: 'League Leaders by Week',
    })
    .input(
      type({
        format: type("'XML' | 'JSON'"),
        season: type('string'),
        week: type('string'),
        position: type(
          "'ALL' | 'OFFENSE' | 'QB' | 'RB' | 'WR' | 'TE' | 'DEFENSE' | 'DL' | 'LB' | 'DB' | 'K'",
        ),
        column: type(
          "'FantasyPoints' | 'PassingYards' | 'RushingYards' | 'Receptions' | 'Sacks' | 'Interceptions' | 'Touchdowns'",
        ),
      }),
    )
    .output(type(PlayerGameSchema).array()),
  getFormatGameStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/GameStats/{season}',
      summary: 'Game Stats by Season (Deprecated, use Team Game Stats instead)',
      description: 'Game stats for a specified season.',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(GameSchema).array()),
  getFormatGameStatsByWeekSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/GameStatsByWeek/{season}/{week}',
      summary: 'Game Stats by Week (Deprecated, use Team Game Stats instead)',
      description: 'Game stats for a specified season and week.',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
    .output(type(GameSchema).array()),
  getFormatInjuriesSeasonWeek: oc
    .route({ method: 'GET', path: '/{format}/Injuries/{season}/{week}', summary: 'Injuries' })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
    .output(type(InjurySchema).array()),
  getFormatInjuriesSeasonWeekTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/Injuries/{season}/{week}/{team}',
      summary: 'Injuries by Team',
    })
    .input(
      type({
        format: type("'XML' | 'JSON'"),
        season: type('string'),
        week: type('string'),
        team: type('string'),
      }),
    )
    .output(type(InjurySchema).array()),
  getFormatLastCompletedSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/LastCompletedSeason',
      summary: 'Season Last Completed',
      description:
        'Year of the most recently completed season. this value changes immediately after the Super Bowl. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985.',
    })
    .input(type({ format: type('string') }))
    .output(type('number.integer | null')),
  getFormatLastCompletedWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/LastCompletedWeek',
      summary: 'Week Last Completed',
      description:
        'Number of the current week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
    })
    .input(type({ format: type('string') }))
    .output(type('number.integer | null')),
  getFormatLiveBoxScores: oc
    .route({ method: 'GET', path: '/{format}/LiveBoxScores', summary: 'Legacy Box Scores Live' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(BoxScoreSchema).array()),
  getFormatNews: oc
    .route({ method: 'GET', path: '/{format}/News', summary: 'News' })
    .input(type({ format: type('string') }))
    .output(type(NewsSchema).array()),
  getFormatNewsByDateDate: oc
    .route({ method: 'GET', path: '/{format}/NewsByDate/{date}', summary: 'News by Date' })
    .input(type({ format: type('string'), date: type('string') }))
    .output(type(NewsSchema).array()),
  getFormatNewsByPlayerIDPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/NewsByPlayerID/{playerid}',
      summary: 'News by Player',
    })
    .input(type({ format: type('string'), playerid: type('string') }))
    .output(type(NewsSchema).array()),
  getFormatNewsByTeamTeam: oc
    .route({ method: 'GET', path: '/{format}/NewsByTeam/{team}', summary: 'News by Team' })
    .input(type({ format: type('string'), team: type('string') }))
    .output(type(NewsSchema).array()),
  getFormatPlayerPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/Player/{playerid}',
      summary: 'Player Details by Player',
    })
    .input(type({ format: type("'XML' | 'JSON'"), playerid: type('string') }))
    .output(PlayerDetailSchema),
  getFormatPlayerGameRedZoneInsideFiveStatsSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameRedZoneInsideFiveStats/{season}/{week}',
      summary: 'Player Game Red Zone Stats Inside Five',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
    .output(type(PlayerGameRedZoneSchema).array()),
  getFormatPlayerGameRedZoneInsideTenStatsSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameRedZoneInsideTenStats/{season}/{week}',
      summary: 'Player Game Red Zone Stats Inside Ten',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
    .output(type(PlayerGameRedZoneSchema).array()),
  getFormatPlayerGameRedZoneStatsSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameRedZoneStats/{season}/{week}',
      summary: 'Player Game Red Zone Stats',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
    .output(type(PlayerGameRedZoneSchema).array()),
  getFormatPlayerGameStatsByPlayerIDSeasonWeekPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameStatsByPlayerID/{season}/{week}/{playerid}',
      summary: 'Player Game Stats by Player',
    })
    .input(
      type({
        format: type("'XML' | 'JSON'"),
        season: type('string'),
        week: type('string'),
        playerid: type('string'),
      }),
    )
    .output(PlayerGameSchema),
  getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgames: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameStatsBySeason/{season}/{playerid}/{numberofgames}',
      summary: 'Player Game Logs By Season',
    })
    .input(
      type({
        format: type("'JSON' | 'XML'"),
        season: type('string'),
        playerid: type('string'),
        numberofgames: type('string'),
      }),
    )
    .output(type(PlayerGameSchema).array()),
  getFormatPlayerGameStatsByTeamSeasonWeekTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameStatsByTeam/{season}/{week}/{team}',
      summary: 'Player Game Stats by Team',
    })
    .input(
      type({
        format: type("'XML' | 'JSON'"),
        season: type('string'),
        week: type('string'),
        team: type('string'),
      }),
    )
    .output(type(PlayerGameSchema).array()),
  getFormatPlayerGameStatsByWeekSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameStatsByWeek/{season}/{week}',
      summary: 'Player Game Stats by Week',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
    .output(type(PlayerGameSchema).array()),
  getFormatPlayerGameStatsByWeekDeltaSeasonWeekMinutes: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameStatsByWeekDelta/{season}/{week}/{minutes}',
      summary: 'Player Game Stats by Week Delta',
    })
    .input(
      type({
        format: type("'XML' | 'JSON'"),
        season: type('string'),
        week: type('string'),
        minutes: type('string'),
      }),
    )
    .output(type(PlayerGameSchema).array()),
  getFormatPlayerGameStatsDeltaMinutes: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameStatsDelta/{minutes}',
      summary: 'Player Game Stats Delta',
    })
    .input(type({ format: type("'XML' | 'JSON'"), minutes: type('string') }))
    .output(type(PlayerGameSchema).array()),
  getFormatPlayerOwnershipSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerOwnership/{season}/{week}',
      summary: 'Fantasy Player Ownership Percentages (Season-Long)',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
    .output(type(PlayerOwnershipSchema).array()),
  getFormatPlayerSeasonRedZoneInsideFiveStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonRedZoneInsideFiveStats/{season}',
      summary: 'Player Season Red Zone Stats Inside Five',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(PlayerSeasonRedZoneSchema).array()),
  getFormatPlayerSeasonRedZoneInsideTenStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonRedZoneInsideTenStats/{season}',
      summary: 'Player Season Red Zone Stats Inside Ten',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(PlayerSeasonRedZoneSchema).array()),
  getFormatPlayerSeasonRedZoneStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonRedZoneStats/{season}',
      summary: 'Player Season Red Zone Stats',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(PlayerSeasonRedZoneSchema).array()),
  getFormatPlayerSeasonStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonStats/{season}',
      summary: 'Player Season Stats',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(PlayerSeasonSchema).array()),
  getFormatPlayerSeasonStatsByPlayerIDSeasonPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonStatsByPlayerID/{season}/{playerid}',
      summary: 'Player Season Stats by Player',
    })
    .input(
      type({ format: type("'XML' | 'JSON'"), season: type('string'), playerid: type('string') }),
    )
    .output(type(PlayerSeasonSchema).array()),
  getFormatPlayerSeasonStatsByTeamSeasonTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonStatsByTeam/{season}/{team}',
      summary: 'Player Season Stats by Team',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), team: type('string') }))
    .output(type(PlayerSeasonSchema).array()),
  getFormatPlayerSeasonThirdDownStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonThirdDownStats/{season}',
      summary: 'Player Season Third Down Stats',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(PlayerSeasonThirdDownSchema).array()),
  getFormatPlayers: oc
    .route({ method: 'GET', path: '/{format}/Players', summary: 'Player Details by Available' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(PlayerSchema).array()),
  getFormatPlayersTeam: oc
    .route({ method: 'GET', path: '/{format}/Players/{team}', summary: 'Player Details by Team' })
    .input(type({ format: type("'XML' | 'JSON'"), team: type('string') }))
    .output(type(PlayerDetailSchema).array()),
  getFormatProBowlersSeason: oc
    .route({ method: 'GET', path: '/{format}/ProBowlers/{season}', summary: 'Pro Bowlers' })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(PlayerInfoSchema).array()),
  getFormatRecentlyUpdatedBoxScoresMinutes: oc
    .route({
      method: 'GET',
      path: '/{format}/RecentlyUpdatedBoxScores/{minutes}',
      summary: 'Legacy Box Scores Delta (Current Week)',
    })
    .input(type({ format: type("'XML' | 'JSON'"), minutes: type('string') }))
    .output(type(BoxScoreSchema).array()),
  getFormatRookiesSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/Rookies/{season}',
      summary: 'Player Details by Rookie Draft Year',
    })
    .input(type({ format: type('string'), season: type('string') }))
    .output(type(PlayerSchema).array()),
  getFormatSchedulesSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/Schedules/{season}',
      summary: 'Schedule',
      description: 'Game schedule for a specified season.',
    })
    .input(type({ format: type('string'), season: type('string') }))
    .output(type(ScheduleSchema).array()),
  getFormatScoresSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/Scores/{season}',
      summary: 'Scores by Season ',
      description: 'Game scores for a specified season.',
    })
    .input(type({ format: type('string'), season: type('string') }))
    .output(type(ScoreSchema).array()),
  getFormatScoresByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/ScoresByDate/{date}',
      summary: 'Scores by Date',
      description: 'Get game scores for a specified week of a season.',
    })
    .input(type({ format: type('string'), date: type('string') }))
    .output(type(ScoreSchema).array()),
  getFormatScoresByWeekSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/ScoresByWeek/{season}/{week}',
      summary: 'Scores by Week',
      description: 'Get game scores for a specified week of a season.',
    })
    .input(type({ format: type('string'), season: type('string'), week: type('string') }))
    .output(type(ScoreSchema).array()),
  getFormatSeasonLeagueLeadersSeasonPositionColumn: oc
    .route({
      method: 'GET',
      path: '/{format}/SeasonLeagueLeaders/{season}/{position}/{column}',
      summary: 'League Leaders by Season',
    })
    .input(
      type({
        format: type("'XML' | 'JSON'"),
        season: type('string'),
        position: type(
          "'ALL' | 'OFFENSE' | 'QB' | 'RB' | 'WR' | 'TE' | 'DEFENSE' | 'DL' | 'LB' | 'DB' | 'K'",
        ),
        column: type(
          "'FantasyPoints' | 'PassingYards' | 'RushingYards' | 'Receptions' | 'Sacks' | 'Interceptions' | 'Touchdowns'",
        ),
      }),
    )
    .output(type(PlayerSeasonSchema).array()),
  getFormatSimulatedBoxScoresV3Numberofplays: oc
    .route({
      method: 'GET',
      path: '/{format}/SimulatedBoxScoresV3/{numberofplays}',
      summary: 'Box Scores V3 Simulation',
      description:
        'Gets simulated live box scores of NFL games, covering the Conference Championship games on January 21, 2018.',
    })
    .input(type({ format: type("'XML' | 'JSON'"), numberofplays: type('string') }))
    .output(type(BoxScoreV3Schema).array()),
  getFormatSimulatedScoresNumberofplays: oc
    .route({
      method: 'GET',
      path: '/{format}/SimulatedScores/{numberofplays}',
      summary: 'Scores by Week Simulation',
      description:
        'Gets simulated live scores of NFL games, covering the Conference Championship games on January 21, 2018.',
    })
    .input(type({ format: type("'XML' | 'JSON'"), numberofplays: type('string') }))
    .output(type(ScoreSchema).array()),
  getFormatStadiums: oc
    .route({
      method: 'GET',
      path: '/{format}/Stadiums',
      summary: 'Stadiums',
      description: 'This method returns all stadiums.',
    })
    .input(type({ format: type('string') }))
    .output(type(StadiumSchema).array()),
  getFormatStandingsSeason: oc
    .route({ method: 'GET', path: '/{format}/Standings/{season}', summary: 'Standings' })
    .input(type({ format: type('string'), season: type('string') }))
    .output(type(StandingSchema).array()),
  getFormatTeamGameStatsSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamGameStats/{season}/{week}',
      summary: 'Team Game Stats',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
    .output(type(TeamGameSchema).array()),
  getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamGameStatsBySeason/{season}/{teamid}/{numberofgames}',
      summary: 'Team Game Logs By Season',
      description: 'Game by game log of total team statistics.',
    })
    .input(
      type({
        format: type("'JSON' | 'XML'"),
        season: type('string'),
        teamid: type('string'),
        numberofgames: type('string'),
      }),
    )
    .output(type(TeamGameSchema).array()),
  getFormatTeamSeasonStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamSeasonStats/{season}',
      summary: 'Team Season Stats',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(TeamSeasonSchema).array()),
  getFormatTeams: oc
    .route({
      method: 'GET',
      path: '/{format}/Teams',
      summary: 'Teams (Active)',
      description: 'Gets all active teams.',
    })
    .input(type({ format: type('string') }))
    .output(type(TeamSchema).array()),
  getFormatTeamsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/Teams/{season}',
      summary: 'Teams by Season',
      description: 'List of teams playing in a specified season.',
    })
    .input(type({ format: type('string'), season: type('string') }))
    .output(type(TeamSchema).array()),
  getFormatTimeframesType: oc
    .route({
      method: 'GET',
      path: '/{format}/Timeframes/{type}',
      summary: 'Timeframes',
      description: 'Get detailed information about past, present, and future timeframes.',
    })
    .input(type({ format: type('string'), type: type('string') }))
    .output(type(TimeframeSchema).array()),
  getFormatUpcomingSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/UpcomingSeason',
      summary: 'Season Upcoming',
      description:
        'Year of the current NFL season, if we are in the mid-season. If we are in the off-season, then year of the next upcoming season. This value changes immediately after the Super Bowl. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985.',
    })
    .input(type({ format: type('string') }))
    .output(type('number.integer | null')),
  getFormatUpcomingWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/UpcomingWeek',
      summary: 'Week Upcoming',
      description:
        'Number of the current week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
    })
    .input(type({ format: type('string') }))
    .output(type('number.integer | null')),
}
