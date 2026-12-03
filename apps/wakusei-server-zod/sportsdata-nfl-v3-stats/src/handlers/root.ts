import { os } from '@orpc/server'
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
} from '../components'

export const getFormatActiveBoxScores = os
  .route({
    method: 'GET',
    path: '/{format}/ActiveBoxScores',
    summary: 'Legacy Box Scores Active',
    description:
      'This method returns box scores for all games that are either in-progress or have been updated within the last 30 minutes.',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
  .output(z.array(BoxScoreSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatAllTeams = os
  .route({
    method: 'GET',
    path: '/{format}/AllTeams',
    summary: 'Teams (All)',
    description: 'Gets all teams, including pro bowl teams.',
  })
  .input(z.object({ format: z.string() }))
  .output(z.array(TeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatAreAnyGamesInProgress = os
  .route({
    method: 'GET',
    path: '/{format}/AreAnyGamesInProgress',
    summary: 'Are Games In Progress',
    description:
      'Returns <code>true</code> if there is at least one game being played at the time of the request or <code>false</code> if there are none.',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
  .output(z.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatBoxScoreSeasonWeekHometeam = os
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
  .output(BoxScoreSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatBoxScoreByScoreIDV3Scoreid = os
  .route({
    method: 'GET',
    path: '/{format}/BoxScoreByScoreIDV3/{scoreid}',
    summary: 'Box Score by ScoreID V3',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), scoreid: z.string() }))
  .output(BoxScoreV3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatBoxScoreV3SeasonWeekHometeam = os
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
  .output(BoxScoreV3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatBoxScoresSeasonWeek = os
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
  .output(z.array(BoxScoreSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatBoxScoresDeltaSeasonWeekMinutes = os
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
  .output(z.array(BoxScoreSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatBoxScoresDeltaV3SeasonWeekPlayerstoincludeMinutes = os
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
  .output(z.array(BoxScoreV3Schema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatByesSeason = os
  .route({
    method: 'GET',
    path: '/{format}/Byes/{season}',
    summary: 'Bye Weeks',
    description: 'Get bye weeks for the teams during a specified NFL season. ',
  })
  .input(z.object({ format: z.string(), season: z.string() }))
  .output(z.array(ByeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCurrentSeason = os
  .route({
    method: 'GET',
    path: '/{format}/CurrentSeason',
    summary: 'Season Current',
    description:
      'Year of the current NFL season. This value changes at the start of the new NFL league year. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985.',
  })
  .input(z.object({ format: z.string() }))
  .output(z.int().nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCurrentWeek = os
  .route({
    method: 'GET',
    path: '/{format}/CurrentWeek',
    summary: 'Week Current',
    description:
      'Number of the current week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
  })
  .input(z.object({ format: z.string() }))
  .output(z.int().nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDailyFantasyPlayersDate = os
  .route({
    method: 'GET',
    path: '/{format}/DailyFantasyPlayers/{date}',
    summary: 'Daily Fantasy Players',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
  .output(z.array(DailyFantasyPlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDailyFantasyPointsDate = os
  .route({
    method: 'GET',
    path: '/{format}/DailyFantasyPoints/{date}',
    summary: 'Daily Fantasy Scoring',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
  .output(z.array(DailyFantasyScoringSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDfsSlatesByDateDate = os
  .route({ method: 'GET', path: '/{format}/DfsSlatesByDate/{date}', summary: 'DFS Slates by Date' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
  .output(z.array(DfsSlateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDfsSlatesByWeekSeasonWeek = os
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
  .output(z.array(DfsSlateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatFantasyDefenseByGameSeasonWeek = os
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
  .output(z.array(FantasyDefenseGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatFantasyDefenseByGameByTeamSeasonWeekTeam = os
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
  .output(FantasyDefenseGameSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatFantasyDefenseBySeasonSeason = os
  .route({
    method: 'GET',
    path: '/{format}/FantasyDefenseBySeason/{season}',
    summary: 'Fantasy Defense Season Stats',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
  .output(z.array(FantasyDefenseSeasonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatFantasyDefenseBySeasonByTeamSeasonTeam = os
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
  .output(FantasyDefenseSeasonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatFantasyPlayers = os
  .route({
    method: 'GET',
    path: '/{format}/FantasyPlayers',
    summary: 'Fantasy Players with ADP',
    description:
      'This method returns a comprehensive list of draftable fantasy football players, including QB, RB, WR, TE, K and DEF.  Players are sorted by ADP (AverageDraftPosition).',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
  .output(z.array(FantasyPlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatFantasyPlayersIDP = os
  .route({
    method: 'GET',
    path: '/{format}/FantasyPlayersIDP',
    summary: 'IDP Fantasy Players with ADP',
    description:
      'This method returns the top 300+ IDP Fantasy Players for the current or upcoming season, ordered by AverageDraftPositionIDP.',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
  .output(z.array(FantasyPlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatFinalBoxScores = os
  .route({ method: 'GET', path: '/{format}/FinalBoxScores', summary: 'Legacy Box Scores Final' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
  .output(z.array(BoxScoreSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatFreeAgents = os
  .route({ method: 'GET', path: '/{format}/FreeAgents', summary: 'Player Details by Free Agents' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
  .output(z.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatGameLeagueLeadersSeasonWeekPositionColumn = os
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
  .output(z.array(PlayerGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatGameStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/GameStats/{season}',
    summary: 'Game Stats by Season (Deprecated, use Team Game Stats instead)',
    description: 'Game stats for a specified season.',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
  .output(z.array(GameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatGameStatsByWeekSeasonWeek = os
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
  .output(z.array(GameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatInjuriesSeasonWeek = os
  .route({ method: 'GET', path: '/{format}/Injuries/{season}/{week}', summary: 'Injuries' })
  .input(
    z.object({
      format: z.enum(['XML', 'JSON']).default('XML'),
      season: z.string(),
      week: z.string(),
    }),
  )
  .output(z.array(InjurySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatInjuriesSeasonWeekTeam = os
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
  .output(z.array(InjurySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatLastCompletedSeason = os
  .route({
    method: 'GET',
    path: '/{format}/LastCompletedSeason',
    summary: 'Season Last Completed',
    description:
      'Year of the most recently completed season. this value changes immediately after the Super Bowl. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985.',
  })
  .input(z.object({ format: z.string() }))
  .output(z.int().nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatLastCompletedWeek = os
  .route({
    method: 'GET',
    path: '/{format}/LastCompletedWeek',
    summary: 'Week Last Completed',
    description:
      'Number of the current week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
  })
  .input(z.object({ format: z.string() }))
  .output(z.int().nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatLiveBoxScores = os
  .route({ method: 'GET', path: '/{format}/LiveBoxScores', summary: 'Legacy Box Scores Live' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
  .output(z.array(BoxScoreSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatNews = os
  .route({ method: 'GET', path: '/{format}/News', summary: 'News' })
  .input(z.object({ format: z.string() }))
  .output(z.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatNewsByDateDate = os
  .route({ method: 'GET', path: '/{format}/NewsByDate/{date}', summary: 'News by Date' })
  .input(z.object({ format: z.string(), date: z.string() }))
  .output(z.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatNewsByPlayerIDPlayerid = os
  .route({ method: 'GET', path: '/{format}/NewsByPlayerID/{playerid}', summary: 'News by Player' })
  .input(z.object({ format: z.string(), playerid: z.string() }))
  .output(z.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatNewsByTeamTeam = os
  .route({ method: 'GET', path: '/{format}/NewsByTeam/{team}', summary: 'News by Team' })
  .input(z.object({ format: z.string(), team: z.string() }))
  .output(z.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/Player/{playerid}',
    summary: 'Player Details by Player',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), playerid: z.string() }))
  .output(PlayerDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameRedZoneInsideFiveStatsSeasonWeek = os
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
  .output(z.array(PlayerGameRedZoneSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameRedZoneInsideTenStatsSeasonWeek = os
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
  .output(z.array(PlayerGameRedZoneSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameRedZoneStatsSeasonWeek = os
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
  .output(z.array(PlayerGameRedZoneSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameStatsByPlayerIDSeasonWeekPlayerid = os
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
  .output(PlayerGameSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgames = os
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
  .output(z.array(PlayerGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameStatsByTeamSeasonWeekTeam = os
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
  .output(z.array(PlayerGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameStatsByWeekSeasonWeek = os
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
  .output(z.array(PlayerGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameStatsByWeekDeltaSeasonWeekMinutes = os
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
  .output(z.array(PlayerGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameStatsDeltaMinutes = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameStatsDelta/{minutes}',
    summary: 'Player Game Stats Delta',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), minutes: z.string() }))
  .output(z.array(PlayerGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerOwnershipSeasonWeek = os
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
  .output(z.array(PlayerOwnershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonRedZoneInsideFiveStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonRedZoneInsideFiveStats/{season}',
    summary: 'Player Season Red Zone Stats Inside Five',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
  .output(z.array(PlayerSeasonRedZoneSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonRedZoneInsideTenStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonRedZoneInsideTenStats/{season}',
    summary: 'Player Season Red Zone Stats Inside Ten',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
  .output(z.array(PlayerSeasonRedZoneSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonRedZoneStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonRedZoneStats/{season}',
    summary: 'Player Season Red Zone Stats',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
  .output(z.array(PlayerSeasonRedZoneSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonStats/{season}',
    summary: 'Player Season Stats',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
  .output(z.array(PlayerSeasonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonStatsByPlayerIDSeasonPlayerid = os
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
  .output(z.array(PlayerSeasonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonStatsByTeamSeasonTeam = os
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
  .output(z.array(PlayerSeasonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonThirdDownStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonThirdDownStats/{season}',
    summary: 'Player Season Third Down Stats',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
  .output(z.array(PlayerSeasonThirdDownSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayers = os
  .route({ method: 'GET', path: '/{format}/Players', summary: 'Player Details by Available' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
  .output(z.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayersTeam = os
  .route({ method: 'GET', path: '/{format}/Players/{team}', summary: 'Player Details by Team' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), team: z.string() }))
  .output(z.array(PlayerDetailSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatProBowlersSeason = os
  .route({ method: 'GET', path: '/{format}/ProBowlers/{season}', summary: 'Pro Bowlers' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
  .output(z.array(PlayerInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRecentlyUpdatedBoxScoresMinutes = os
  .route({
    method: 'GET',
    path: '/{format}/RecentlyUpdatedBoxScores/{minutes}',
    summary: 'Legacy Box Scores Delta (Current Week)',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), minutes: z.string() }))
  .output(z.array(BoxScoreSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRookiesSeason = os
  .route({
    method: 'GET',
    path: '/{format}/Rookies/{season}',
    summary: 'Player Details by Rookie Draft Year',
  })
  .input(z.object({ format: z.string(), season: z.string() }))
  .output(z.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatSchedulesSeason = os
  .route({
    method: 'GET',
    path: '/{format}/Schedules/{season}',
    summary: 'Schedule',
    description: 'Game schedule for a specified season.',
  })
  .input(z.object({ format: z.string(), season: z.string() }))
  .output(z.array(ScheduleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatScoresSeason = os
  .route({
    method: 'GET',
    path: '/{format}/Scores/{season}',
    summary: 'Scores by Season ',
    description: 'Game scores for a specified season.',
  })
  .input(z.object({ format: z.string(), season: z.string() }))
  .output(z.array(ScoreSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatScoresByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/ScoresByDate/{date}',
    summary: 'Scores by Date',
    description: 'Get game scores for a specified week of a season.',
  })
  .input(z.object({ format: z.string(), date: z.string() }))
  .output(z.array(ScoreSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatScoresByWeekSeasonWeek = os
  .route({
    method: 'GET',
    path: '/{format}/ScoresByWeek/{season}/{week}',
    summary: 'Scores by Week',
    description: 'Get game scores for a specified week of a season.',
  })
  .input(z.object({ format: z.string(), season: z.string(), week: z.string() }))
  .output(z.array(ScoreSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatSeasonLeagueLeadersSeasonPositionColumn = os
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
  .output(z.array(PlayerSeasonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatSimulatedBoxScoresV3Numberofplays = os
  .route({
    method: 'GET',
    path: '/{format}/SimulatedBoxScoresV3/{numberofplays}',
    summary: 'Box Scores V3 Simulation',
    description:
      'Gets simulated live box scores of NFL games, covering the Conference Championship games on January 21, 2018.',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), numberofplays: z.string() }))
  .output(z.array(BoxScoreV3Schema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatSimulatedScoresNumberofplays = os
  .route({
    method: 'GET',
    path: '/{format}/SimulatedScores/{numberofplays}',
    summary: 'Scores by Week Simulation',
    description:
      'Gets simulated live scores of NFL games, covering the Conference Championship games on January 21, 2018.',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), numberofplays: z.string() }))
  .output(z.array(ScoreSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatStadiums = os
  .route({
    method: 'GET',
    path: '/{format}/Stadiums',
    summary: 'Stadiums',
    description: 'This method returns all stadiums.',
  })
  .input(z.object({ format: z.string() }))
  .output(z.array(StadiumSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatStandingsSeason = os
  .route({ method: 'GET', path: '/{format}/Standings/{season}', summary: 'Standings' })
  .input(z.object({ format: z.string(), season: z.string() }))
  .output(z.array(StandingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamGameStatsSeasonWeek = os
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
  .output(z.array(TeamGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames = os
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
  .output(z.array(TeamGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamSeasonStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/TeamSeasonStats/{season}',
    summary: 'Team Season Stats',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
  .output(z.array(TeamSeasonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeams = os
  .route({
    method: 'GET',
    path: '/{format}/Teams',
    summary: 'Teams (Active)',
    description: 'Gets all active teams.',
  })
  .input(z.object({ format: z.string() }))
  .output(z.array(TeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/Teams/{season}',
    summary: 'Teams by Season',
    description: 'List of teams playing in a specified season.',
  })
  .input(z.object({ format: z.string(), season: z.string() }))
  .output(z.array(TeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTimeframesType = os
  .route({
    method: 'GET',
    path: '/{format}/Timeframes/{type}',
    summary: 'Timeframes',
    description: 'Get detailed information about past, present, and future timeframes.',
  })
  .input(z.object({ format: z.string(), type: z.string() }))
  .output(z.array(TimeframeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatUpcomingSeason = os
  .route({
    method: 'GET',
    path: '/{format}/UpcomingSeason',
    summary: 'Season Upcoming',
    description:
      'Year of the current NFL season, if we are in the mid-season. If we are in the off-season, then year of the next upcoming season. This value changes immediately after the Super Bowl. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985.',
  })
  .input(z.object({ format: z.string() }))
  .output(z.int().nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatUpcomingWeek = os
  .route({
    method: 'GET',
    path: '/{format}/UpcomingWeek',
    summary: 'Week Upcoming',
    description:
      'Number of the current week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
  })
  .input(z.object({ format: z.string() }))
  .output(z.int().nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
