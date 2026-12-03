import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(BoxScoreSchema)),
  getFormatAllTeams: oc
    .route({
      method: 'GET',
      path: '/{format}/AllTeams',
      summary: 'Teams (All)',
      description: 'Gets all teams, including pro bowl teams.',
    })
    .input(z.object({ format: z.string() }))
    .output(z.array(TeamSchema)),
  getFormatAreAnyGamesInProgress: oc
    .route({
      method: 'GET',
      path: '/{format}/AreAnyGamesInProgress',
      summary: 'Are Games In Progress',
      description:
        'Returns <code>true</code> if there is at least one game being played at the time of the request or <code>false</code> if there are none.',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.boolean()),
  getFormatBoxScoreSeasonWeekHometeam: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScore/{season}/{week}/{hometeam}',
      summary: 'Legacy Box Score',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        hometeam: z.string(),
      }),
    )
    .output(BoxScoreSchema),
  getFormatBoxScoreByScoreIDV3Scoreid: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScoreByScoreIDV3/{scoreid}',
      summary: 'Box Score by ScoreID V3',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), scoreid: z.string() }))
    .output(BoxScoreV3Schema),
  getFormatBoxScoreV3SeasonWeekHometeam: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScoreV3/{season}/{week}/{hometeam}',
      summary: 'Box Score V3',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        hometeam: z.string(),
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
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    )
    .output(z.array(BoxScoreSchema)),
  getFormatBoxScoresDeltaSeasonWeekMinutes: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScoresDelta/{season}/{week}/{minutes}',
      summary: 'Legacy Box Scores Delta',
      description:
        'This method returns all box scores for a given season and week, but only returns player stats that have changed in the last X minutes.',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        minutes: z.string(),
      }),
    )
    .output(z.array(BoxScoreSchema)),
  getFormatBoxScoresDeltaV3SeasonWeekPlayerstoincludeMinutes: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScoresDeltaV3/{season}/{week}/{playerstoinclude}/{minutes}',
      summary: 'Box Scores Delta V3',
      description:
        'This method returns all box scores for a given season and week, but only returns player stats that have changed in the last X minutes. You can also filter by type of player stats to include, such as traditional fantasy players, IDP players or all players.',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        playerstoinclude: z.enum(['all', 'fantasy', 'idp']).default('all'),
        minutes: z.string(),
      }),
    )
    .output(z.array(BoxScoreV3Schema)),
  getFormatByesSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/Byes/{season}',
      summary: 'Bye Weeks',
      description: 'Get bye weeks for the teams during a specified NFL season. ',
    })
    .input(z.object({ format: z.string(), season: z.string() }))
    .output(z.array(ByeSchema)),
  getFormatCurrentSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/CurrentSeason',
      summary: 'Season Current',
      description:
        'Year of the current NFL season. This value changes at the start of the new NFL league year. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985.',
    })
    .input(z.object({ format: z.string() }))
    .output(z.int().nullable()),
  getFormatCurrentWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/CurrentWeek',
      summary: 'Week Current',
      description:
        'Number of the current week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
    })
    .input(z.object({ format: z.string() }))
    .output(z.int().nullable()),
  getFormatDailyFantasyPlayersDate: oc
    .route({
      method: 'GET',
      path: '/{format}/DailyFantasyPlayers/{date}',
      summary: 'Daily Fantasy Players',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
    .output(z.array(DailyFantasyPlayerSchema)),
  getFormatDailyFantasyPointsDate: oc
    .route({
      method: 'GET',
      path: '/{format}/DailyFantasyPoints/{date}',
      summary: 'Daily Fantasy Scoring',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
    .output(z.array(DailyFantasyScoringSchema)),
  getFormatDfsSlatesByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/DfsSlatesByDate/{date}',
      summary: 'DFS Slates by Date',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
    .output(z.array(DfsSlateSchema)),
  getFormatDfsSlatesByWeekSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/DfsSlatesByWeek/{season}/{week}',
      summary: 'DFS Slates by Week',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    )
    .output(z.array(DfsSlateSchema)),
  getFormatFantasyDefenseByGameSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/FantasyDefenseByGame/{season}/{week}',
      summary: 'Fantasy Defense Game Stats',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    )
    .output(z.array(FantasyDefenseGameSchema)),
  getFormatFantasyDefenseByGameByTeamSeasonWeekTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/FantasyDefenseByGameByTeam/{season}/{week}/{team}',
      summary: 'Fantasy Defense Game Stats by Team',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        team: z.string(),
      }),
    )
    .output(FantasyDefenseGameSchema),
  getFormatFantasyDefenseBySeasonSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/FantasyDefenseBySeason/{season}',
      summary: 'Fantasy Defense Season Stats',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(z.array(FantasyDefenseSeasonSchema)),
  getFormatFantasyDefenseBySeasonByTeamSeasonTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/FantasyDefenseBySeasonByTeam/{season}/{team}',
      summary: 'Fantasy Defense Season Stats by Team',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        team: z.string(),
      }),
    )
    .output(FantasyDefenseSeasonSchema),
  getFormatFantasyPlayers: oc
    .route({
      method: 'GET',
      path: '/{format}/FantasyPlayers',
      summary: 'Fantasy Players with ADP',
      description:
        'This method returns a comprehensive list of draftable fantasy football players, including QB, RB, WR, TE, K and DEF.  Players are sorted by ADP (AverageDraftPosition).',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(FantasyPlayerSchema)),
  getFormatFantasyPlayersIDP: oc
    .route({
      method: 'GET',
      path: '/{format}/FantasyPlayersIDP',
      summary: 'IDP Fantasy Players with ADP',
      description:
        'This method returns the top 300+ IDP Fantasy Players for the current or upcoming season, ordered by AverageDraftPositionIDP.',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(FantasyPlayerSchema)),
  getFormatFinalBoxScores: oc
    .route({ method: 'GET', path: '/{format}/FinalBoxScores', summary: 'Legacy Box Scores Final' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(BoxScoreSchema)),
  getFormatFreeAgents: oc
    .route({
      method: 'GET',
      path: '/{format}/FreeAgents',
      summary: 'Player Details by Free Agents',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(PlayerSchema)),
  getFormatGameLeagueLeadersSeasonWeekPositionColumn: oc
    .route({
      method: 'GET',
      path: '/{format}/GameLeagueLeaders/{season}/{week}/{position}/{column}',
      summary: 'League Leaders by Week',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        position: z
          .enum(['ALL', 'OFFENSE', 'QB', 'RB', 'WR', 'TE', 'DEFENSE', 'DL', 'LB', 'DB', 'K'])
          .default('ALL'),
        column: z.enum([
          'FantasyPoints',
          'PassingYards',
          'RushingYards',
          'Receptions',
          'Sacks',
          'Interceptions',
          'Touchdowns',
        ]),
      }),
    )
    .output(z.array(PlayerGameSchema)),
  getFormatGameStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/GameStats/{season}',
      summary: 'Game Stats by Season (Deprecated, use Team Game Stats instead)',
      description: 'Game stats for a specified season.',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(z.array(GameSchema)),
  getFormatGameStatsByWeekSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/GameStatsByWeek/{season}/{week}',
      summary: 'Game Stats by Week (Deprecated, use Team Game Stats instead)',
      description: 'Game stats for a specified season and week.',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    )
    .output(z.array(GameSchema)),
  getFormatInjuriesSeasonWeek: oc
    .route({ method: 'GET', path: '/{format}/Injuries/{season}/{week}', summary: 'Injuries' })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    )
    .output(z.array(InjurySchema)),
  getFormatInjuriesSeasonWeekTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/Injuries/{season}/{week}/{team}',
      summary: 'Injuries by Team',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        team: z.string(),
      }),
    )
    .output(z.array(InjurySchema)),
  getFormatLastCompletedSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/LastCompletedSeason',
      summary: 'Season Last Completed',
      description:
        'Year of the most recently completed season. this value changes immediately after the Super Bowl. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985.',
    })
    .input(z.object({ format: z.string() }))
    .output(z.int().nullable()),
  getFormatLastCompletedWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/LastCompletedWeek',
      summary: 'Week Last Completed',
      description:
        'Number of the current week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
    })
    .input(z.object({ format: z.string() }))
    .output(z.int().nullable()),
  getFormatLiveBoxScores: oc
    .route({ method: 'GET', path: '/{format}/LiveBoxScores', summary: 'Legacy Box Scores Live' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(BoxScoreSchema)),
  getFormatNews: oc
    .route({ method: 'GET', path: '/{format}/News', summary: 'News' })
    .input(z.object({ format: z.string() }))
    .output(z.array(NewsSchema)),
  getFormatNewsByDateDate: oc
    .route({ method: 'GET', path: '/{format}/NewsByDate/{date}', summary: 'News by Date' })
    .input(z.object({ format: z.string(), date: z.string() }))
    .output(z.array(NewsSchema)),
  getFormatNewsByPlayerIDPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/NewsByPlayerID/{playerid}',
      summary: 'News by Player',
    })
    .input(z.object({ format: z.string(), playerid: z.string() }))
    .output(z.array(NewsSchema)),
  getFormatNewsByTeamTeam: oc
    .route({ method: 'GET', path: '/{format}/NewsByTeam/{team}', summary: 'News by Team' })
    .input(z.object({ format: z.string(), team: z.string() }))
    .output(z.array(NewsSchema)),
  getFormatPlayerPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/Player/{playerid}',
      summary: 'Player Details by Player',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), playerid: z.string() }))
    .output(PlayerDetailSchema),
  getFormatPlayerGameRedZoneInsideFiveStatsSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameRedZoneInsideFiveStats/{season}/{week}',
      summary: 'Player Game Red Zone Stats Inside Five',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    )
    .output(z.array(PlayerGameRedZoneSchema)),
  getFormatPlayerGameRedZoneInsideTenStatsSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameRedZoneInsideTenStats/{season}/{week}',
      summary: 'Player Game Red Zone Stats Inside Ten',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    )
    .output(z.array(PlayerGameRedZoneSchema)),
  getFormatPlayerGameRedZoneStatsSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameRedZoneStats/{season}/{week}',
      summary: 'Player Game Red Zone Stats',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    )
    .output(z.array(PlayerGameRedZoneSchema)),
  getFormatPlayerGameStatsByPlayerIDSeasonWeekPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameStatsByPlayerID/{season}/{week}/{playerid}',
      summary: 'Player Game Stats by Player',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        playerid: z.string(),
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
      z.object({
        format: z.enum(['JSON', 'XML']),
        season: z.string(),
        playerid: z.string(),
        numberofgames: z.string(),
      }),
    )
    .output(z.array(PlayerGameSchema)),
  getFormatPlayerGameStatsByTeamSeasonWeekTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameStatsByTeam/{season}/{week}/{team}',
      summary: 'Player Game Stats by Team',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        team: z.string(),
      }),
    )
    .output(z.array(PlayerGameSchema)),
  getFormatPlayerGameStatsByWeekSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameStatsByWeek/{season}/{week}',
      summary: 'Player Game Stats by Week',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    )
    .output(z.array(PlayerGameSchema)),
  getFormatPlayerGameStatsByWeekDeltaSeasonWeekMinutes: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameStatsByWeekDelta/{season}/{week}/{minutes}',
      summary: 'Player Game Stats by Week Delta',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        minutes: z.string(),
      }),
    )
    .output(z.array(PlayerGameSchema)),
  getFormatPlayerGameStatsDeltaMinutes: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameStatsDelta/{minutes}',
      summary: 'Player Game Stats Delta',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), minutes: z.string() }))
    .output(z.array(PlayerGameSchema)),
  getFormatPlayerOwnershipSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerOwnership/{season}/{week}',
      summary: 'Fantasy Player Ownership Percentages (Season-Long)',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    )
    .output(z.array(PlayerOwnershipSchema)),
  getFormatPlayerSeasonRedZoneInsideFiveStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonRedZoneInsideFiveStats/{season}',
      summary: 'Player Season Red Zone Stats Inside Five',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(z.array(PlayerSeasonRedZoneSchema)),
  getFormatPlayerSeasonRedZoneInsideTenStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonRedZoneInsideTenStats/{season}',
      summary: 'Player Season Red Zone Stats Inside Ten',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(z.array(PlayerSeasonRedZoneSchema)),
  getFormatPlayerSeasonRedZoneStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonRedZoneStats/{season}',
      summary: 'Player Season Red Zone Stats',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(z.array(PlayerSeasonRedZoneSchema)),
  getFormatPlayerSeasonStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonStats/{season}',
      summary: 'Player Season Stats',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(z.array(PlayerSeasonSchema)),
  getFormatPlayerSeasonStatsByPlayerIDSeasonPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonStatsByPlayerID/{season}/{playerid}',
      summary: 'Player Season Stats by Player',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        playerid: z.string(),
      }),
    )
    .output(z.array(PlayerSeasonSchema)),
  getFormatPlayerSeasonStatsByTeamSeasonTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonStatsByTeam/{season}/{team}',
      summary: 'Player Season Stats by Team',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        team: z.string(),
      }),
    )
    .output(z.array(PlayerSeasonSchema)),
  getFormatPlayerSeasonThirdDownStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonThirdDownStats/{season}',
      summary: 'Player Season Third Down Stats',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(z.array(PlayerSeasonThirdDownSchema)),
  getFormatPlayers: oc
    .route({ method: 'GET', path: '/{format}/Players', summary: 'Player Details by Available' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(PlayerSchema)),
  getFormatPlayersTeam: oc
    .route({ method: 'GET', path: '/{format}/Players/{team}', summary: 'Player Details by Team' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), team: z.string() }))
    .output(z.array(PlayerDetailSchema)),
  getFormatProBowlersSeason: oc
    .route({ method: 'GET', path: '/{format}/ProBowlers/{season}', summary: 'Pro Bowlers' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(z.array(PlayerInfoSchema)),
  getFormatRecentlyUpdatedBoxScoresMinutes: oc
    .route({
      method: 'GET',
      path: '/{format}/RecentlyUpdatedBoxScores/{minutes}',
      summary: 'Legacy Box Scores Delta (Current Week)',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), minutes: z.string() }))
    .output(z.array(BoxScoreSchema)),
  getFormatRookiesSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/Rookies/{season}',
      summary: 'Player Details by Rookie Draft Year',
    })
    .input(z.object({ format: z.string(), season: z.string() }))
    .output(z.array(PlayerSchema)),
  getFormatSchedulesSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/Schedules/{season}',
      summary: 'Schedule',
      description: 'Game schedule for a specified season.',
    })
    .input(z.object({ format: z.string(), season: z.string() }))
    .output(z.array(ScheduleSchema)),
  getFormatScoresSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/Scores/{season}',
      summary: 'Scores by Season ',
      description: 'Game scores for a specified season.',
    })
    .input(z.object({ format: z.string(), season: z.string() }))
    .output(z.array(ScoreSchema)),
  getFormatScoresByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/ScoresByDate/{date}',
      summary: 'Scores by Date',
      description: 'Get game scores for a specified week of a season.',
    })
    .input(z.object({ format: z.string(), date: z.string() }))
    .output(z.array(ScoreSchema)),
  getFormatScoresByWeekSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/ScoresByWeek/{season}/{week}',
      summary: 'Scores by Week',
      description: 'Get game scores for a specified week of a season.',
    })
    .input(z.object({ format: z.string(), season: z.string(), week: z.string() }))
    .output(z.array(ScoreSchema)),
  getFormatSeasonLeagueLeadersSeasonPositionColumn: oc
    .route({
      method: 'GET',
      path: '/{format}/SeasonLeagueLeaders/{season}/{position}/{column}',
      summary: 'League Leaders by Season',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        position: z
          .enum(['ALL', 'OFFENSE', 'QB', 'RB', 'WR', 'TE', 'DEFENSE', 'DL', 'LB', 'DB', 'K'])
          .default('ALL'),
        column: z.enum([
          'FantasyPoints',
          'PassingYards',
          'RushingYards',
          'Receptions',
          'Sacks',
          'Interceptions',
          'Touchdowns',
        ]),
      }),
    )
    .output(z.array(PlayerSeasonSchema)),
  getFormatSimulatedBoxScoresV3Numberofplays: oc
    .route({
      method: 'GET',
      path: '/{format}/SimulatedBoxScoresV3/{numberofplays}',
      summary: 'Box Scores V3 Simulation',
      description:
        'Gets simulated live box scores of NFL games, covering the Conference Championship games on January 21, 2018.',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), numberofplays: z.string() }))
    .output(z.array(BoxScoreV3Schema)),
  getFormatSimulatedScoresNumberofplays: oc
    .route({
      method: 'GET',
      path: '/{format}/SimulatedScores/{numberofplays}',
      summary: 'Scores by Week Simulation',
      description:
        'Gets simulated live scores of NFL games, covering the Conference Championship games on January 21, 2018.',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), numberofplays: z.string() }))
    .output(z.array(ScoreSchema)),
  getFormatStadiums: oc
    .route({
      method: 'GET',
      path: '/{format}/Stadiums',
      summary: 'Stadiums',
      description: 'This method returns all stadiums.',
    })
    .input(z.object({ format: z.string() }))
    .output(z.array(StadiumSchema)),
  getFormatStandingsSeason: oc
    .route({ method: 'GET', path: '/{format}/Standings/{season}', summary: 'Standings' })
    .input(z.object({ format: z.string(), season: z.string() }))
    .output(z.array(StandingSchema)),
  getFormatTeamGameStatsSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamGameStats/{season}/{week}',
      summary: 'Team Game Stats',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    )
    .output(z.array(TeamGameSchema)),
  getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamGameStatsBySeason/{season}/{teamid}/{numberofgames}',
      summary: 'Team Game Logs By Season',
      description: 'Game by game log of total team statistics.',
    })
    .input(
      z.object({
        format: z.enum(['JSON', 'XML']),
        season: z.string(),
        teamid: z.string(),
        numberofgames: z.string(),
      }),
    )
    .output(z.array(TeamGameSchema)),
  getFormatTeamSeasonStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamSeasonStats/{season}',
      summary: 'Team Season Stats',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(z.array(TeamSeasonSchema)),
  getFormatTeams: oc
    .route({
      method: 'GET',
      path: '/{format}/Teams',
      summary: 'Teams (Active)',
      description: 'Gets all active teams.',
    })
    .input(z.object({ format: z.string() }))
    .output(z.array(TeamSchema)),
  getFormatTeamsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/Teams/{season}',
      summary: 'Teams by Season',
      description: 'List of teams playing in a specified season.',
    })
    .input(z.object({ format: z.string(), season: z.string() }))
    .output(z.array(TeamSchema)),
  getFormatTimeframesType: oc
    .route({
      method: 'GET',
      path: '/{format}/Timeframes/{type}',
      summary: 'Timeframes',
      description: 'Get detailed information about past, present, and future timeframes.',
    })
    .input(z.object({ format: z.string(), type: z.string() }))
    .output(z.array(TimeframeSchema)),
  getFormatUpcomingSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/UpcomingSeason',
      summary: 'Season Upcoming',
      description:
        'Year of the current NFL season, if we are in the mid-season. If we are in the off-season, then year of the next upcoming season. This value changes immediately after the Super Bowl. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985.',
    })
    .input(z.object({ format: z.string() }))
    .output(z.int().nullable()),
  getFormatUpcomingWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/UpcomingWeek',
      summary: 'Week Upcoming',
      description:
        'Number of the current week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
    })
    .input(z.object({ format: z.string() }))
    .output(z.int().nullable()),
}
