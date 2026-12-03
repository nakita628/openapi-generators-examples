import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GameSchema,
  NewsSchema,
  PlayerSchema,
  RefereeSchema,
  SeasonSchema,
  StadiumSchema,
  StandingSchema,
  TeamDepthChartSchema,
  TeamGameSchema,
  TeamSchema,
  TeamSeasonSchema,
} from '../components'

export const getFormatAllTeams = os
  .route({ method: 'GET', path: '/{format}/AllTeams', summary: 'Teams (All)' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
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

export const getFormatCurrentSeason = os
  .route({ method: 'GET', path: '/{format}/CurrentSeason', summary: 'Current Season' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
  .output(SeasonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDepthCharts = os
  .route({
    method: 'GET',
    path: '/{format}/DepthCharts',
    summary: 'Depth Charts',
    description: 'Returns the full list of NBA Referees.',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
  .output(z.array(TeamDepthChartSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatFreeAgents = os
  .route({ method: 'GET', path: '/{format}/FreeAgents', summary: 'Player Details by Free Agent' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
  .output(z.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatGamesSeason = os
  .route({ method: 'GET', path: '/{format}/Games/{season}', summary: 'Schedules' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
  .output(z.array(GameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatGamesByDateDate = os
  .route({ method: 'GET', path: '/{format}/GamesByDate/{date}', summary: 'Games by Date' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
  .output(z.array(GameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatNews = os
  .route({ method: 'GET', path: '/{format}/News', summary: 'News' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
  .output(z.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatNewsByDateDate = os
  .route({ method: 'GET', path: '/{format}/NewsByDate/{date}', summary: 'News by Date' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
  .output(z.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatNewsByPlayerIDPlayerid = os
  .route({ method: 'GET', path: '/{format}/NewsByPlayerID/{playerid}', summary: 'News by Player' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), playerid: z.string() }))
  .output(z.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/Player/{playerid}',
    summary: 'Player Details by Player',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), playerid: z.string() }))
  .output(PlayerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayers = os
  .route({ method: 'GET', path: '/{format}/Players', summary: 'Player Details by Active' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
  .output(z.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayersTeam = os
  .route({
    method: 'GET',
    path: '/{format}/Players/{team}',
    summary: 'Players by Team',
    description: 'This endpoint provides active player details by team.',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), team: z.string() }))
  .output(z.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatReferees = os
  .route({
    method: 'GET',
    path: '/{format}/Referees',
    summary: 'Referees',
    description: 'Returns the full list of NBA Referees.',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
  .output(z.array(RefereeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatStadiums = os
  .route({ method: 'GET', path: '/{format}/Stadiums', summary: 'Stadiums' })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
  .output(z.array(StadiumSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatStandingsSeason = os
  .route({ method: 'GET', path: '/{format}/Standings/{season}', summary: 'Standings' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
  .output(z.array(StandingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamGameStatsByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/TeamGameStatsByDate/{date}',
    summary: 'Team Game Stats by Date',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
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
      format: z.enum(['XML', 'JSON']).default('XML'),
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
  .route({ method: 'GET', path: '/{format}/teams', summary: 'Teams (Active)' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
  .output(z.array(TeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
