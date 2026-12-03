import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ByeSchema,
  GameSchema,
  NewsSchema,
  PlayerDetailSchema,
  PlayerSchema,
  RefereeSchema,
  ScheduleSchema,
  ScoreSchema,
  StadiumSchema,
  StandingSchema,
  TeamDepthChartSchema,
  TeamGameSchema,
  TeamSchema,
  TeamSeasonSchema,
  TimeframeSchema,
} from '../components'

export const getFormatAllTeams = os
  .route({
    method: 'GET',
    path: '/{format}/AllTeams',
    summary: 'Teams (All)',
    description: 'Gets all teams, including pro bowl teams.',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(TeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatAreAnyGamesInProgress = os
  .route({
    method: 'GET',
    path: '/{format}/AreAnyGamesInProgress',
    summary: 'Are Games In Progress',
    description:
      'Returns <code>true</code> if there is at least one game being played at the time of the request or <code>false</code> if there are none.',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatByesSeason = os
  .route({
    method: 'GET',
    path: '/{format}/Byes/{season}',
    summary: 'Bye Weeks',
    description: 'Get bye weeks for the teams during a specified NFL season. ',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
  .output(v.array(ByeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCurrentSeason = os
  .route({
    method: 'GET',
    path: '/{format}/CurrentSeason',
    summary: 'Season Current',
    description:
      'Year of the current NFL season. This value changes at the start of the new NFL league year. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985.',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.nullable(v.pipe(v.number(), v.integer())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCurrentWeek = os
  .route({
    method: 'GET',
    path: '/{format}/CurrentWeek',
    summary: 'Week Current',
    description:
      'Number of the current week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.nullable(v.pipe(v.number(), v.integer())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDepthCharts = os
  .route({
    method: 'GET',
    path: '/{format}/DepthCharts',
    summary: 'Depth Charts',
    description:
      'Depth charts for all NFL teams split by offensive, defensive, and special teams position groupings.',
  })
  .input(v.object({ format: v.picklist(['XML', 'JSON']) }))
  .output(v.array(TeamDepthChartSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatFreeAgents = os
  .route({ method: 'GET', path: '/{format}/FreeAgents', summary: 'Player Details by Free Agents' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatGameStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/GameStats/{season}',
    summary: 'Game Stats by Season (Deprecated, use Team Game Stats instead)',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
  .output(v.array(GameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatGameStatsByWeekSeasonWeek = os
  .route({
    method: 'GET',
    path: '/{format}/GameStatsByWeek/{season}/{week}',
    summary: 'Game Stats by Week (Deprecated, use Team Game Stats instead)',
  })
  .input(
    v.object({
      format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
      season: v.string(),
      week: v.string(),
    }),
  )
  .output(v.array(GameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatLastCompletedSeason = os
  .route({
    method: 'GET',
    path: '/{format}/LastCompletedSeason',
    summary: 'Season Last Completed',
    description:
      'Year of the most recently completed season. this value changes immediately after the Super Bowl. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985.',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.nullable(v.pipe(v.number(), v.integer())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatLastCompletedWeek = os
  .route({
    method: 'GET',
    path: '/{format}/LastCompletedWeek',
    summary: 'Week Last Completed',
    description:
      'Number of the last completed week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.nullable(v.pipe(v.number(), v.integer())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatNews = os
  .route({ method: 'GET', path: '/{format}/News', summary: 'News' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatNewsByDateDate = os
  .route({ method: 'GET', path: '/{format}/NewsByDate/{date}', summary: 'News by Date' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
  .output(v.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatNewsByPlayerIDPlayerid = os
  .route({ method: 'GET', path: '/{format}/NewsByPlayerID/{playerid}', summary: 'News by Player' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), playerid: v.string() }))
  .output(v.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatNewsByTeamTeam = os
  .route({ method: 'GET', path: '/{format}/NewsByTeam/{team}', summary: 'News by Team' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), team: v.string() }))
  .output(v.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPingSeconds = os
  .route({
    method: 'GET',
    path: '/{format}/Ping/{seconds}',
    summary: 'X Ping',
    description: 'Ping NFL API',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), seconds: v.string() }))
  .output(v.nullable(v.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/Player/{playerid}',
    summary: 'Player Details by Player',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), playerid: v.string() }))
  .output(PlayerDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayers = os
  .route({ method: 'GET', path: '/{format}/Players', summary: 'Player Details by Available' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayersTeam = os
  .route({ method: 'GET', path: '/{format}/Players/{team}', summary: 'Player Details by Team' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), team: v.string() }))
  .output(v.array(PlayerDetailSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatReferees = os
  .route({
    method: 'GET',
    path: '/{format}/Referees',
    summary: 'Referees',
    description: 'Returns full list of NFL Referees',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(RefereeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRookiesSeason = os
  .route({
    method: 'GET',
    path: '/{format}/Rookies/{season}',
    summary: 'Player Details by Rookie Draft Year',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
  .output(v.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatSchedulesSeason = os
  .route({
    method: 'GET',
    path: '/{format}/Schedules/{season}',
    summary: 'Schedule',
    description: 'Game schedule for a specified season.',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
  .output(v.array(ScheduleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatScoresSeason = os
  .route({
    method: 'GET',
    path: '/{format}/Scores/{season}',
    summary: 'Scores by Season ',
    description: 'Game scores for a specified season.',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
  .output(v.array(ScoreSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatScoresByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/ScoresByDate/{date}',
    summary: 'Scores by Date',
    description: 'Get game scores for a specified week of a season.',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
  .output(v.array(ScoreSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatScoresByWeekSeasonWeek = os
  .route({
    method: 'GET',
    path: '/{format}/ScoresByWeek/{season}/{week}',
    summary: 'Scores by Week',
    description: 'Get game scores for a specified week of a season.',
  })
  .input(
    v.object({
      format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
      season: v.string(),
      week: v.string(),
    }),
  )
  .output(v.array(ScoreSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatSimulatedScoresNumberofplays = os
  .route({
    method: 'GET',
    path: '/{format}/SimulatedScores/{numberofplays}',
    summary: 'Scores by Week Simulation',
    description:
      'Gets simulated live scores of NFL games, covering the Conference Championship games on January 21, 2018.',
  })
  .input(
    v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), numberofplays: v.string() }),
  )
  .output(v.array(ScoreSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatStadiums = os
  .route({
    method: 'GET',
    path: '/{format}/Stadiums',
    summary: 'Stadiums',
    description: 'This method returns all stadiums.',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(StadiumSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatStandingsSeason = os
  .route({ method: 'GET', path: '/{format}/Standings/{season}', summary: 'Standings' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
  .output(v.array(StandingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamGameStatsSeasonWeek = os
  .route({
    method: 'GET',
    path: '/{format}/TeamGameStats/{season}/{week}',
    summary: 'Team Game Stats',
  })
  .input(
    v.object({
      format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
      season: v.string(),
      week: v.string(),
    }),
  )
  .output(v.array(TeamGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames = os
  .route({
    method: 'GET',
    path: '/{format}/TeamGameStatsBySeason/{season}/{teamid}/{numberofgames}',
    summary: 'Team Game Logs By Season',
    description: 'Game by game log of total team statistics.',
  })
  .input(
    v.object({
      format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
      season: v.string(),
      teamid: v.string(),
      numberofgames: v.string(),
    }),
  )
  .output(v.array(TeamGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamSeasonStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/TeamSeasonStats/{season}',
    summary: 'Team Season Stats',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
  .output(v.array(TeamSeasonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeams = os
  .route({
    method: 'GET',
    path: '/{format}/Teams',
    summary: 'Teams (Active)',
    description: 'Gets all active teams.',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(TeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/Teams/{season}',
    summary: 'Teams by Season',
    description: 'List of teams playing in a specified season.',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
  .output(v.array(TeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTimeframesType = os
  .route({
    method: 'GET',
    path: '/{format}/Timeframes/{type}',
    summary: 'Timeframes',
    description: 'Get detailed information about past, present, and future timeframes.',
  })
  .input(
    v.object({
      format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
      type: v.optional(
        v.picklist(['current', 'upcoming', 'completed', 'recent', 'all']),
        'current',
      ),
    }),
  )
  .output(v.array(TimeframeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatUpcomingSeason = os
  .route({
    method: 'GET',
    path: '/{format}/UpcomingSeason',
    summary: 'Season Upcoming',
    description:
      'Year of the current NFL season, if we are in the mid-season. If we are in the off-season, then year of the next upcoming season. This value changes immediately after the Super Bowl. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985.',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.nullable(v.pipe(v.number(), v.integer())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatUpcomingWeek = os
  .route({
    method: 'GET',
    path: '/{format}/UpcomingWeek',
    summary: 'Week Upcoming',
    description:
      'Number of the upcoming week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.nullable(v.pipe(v.number(), v.integer())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
