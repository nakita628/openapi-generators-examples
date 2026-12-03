import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DfsSlateSchema,
  InjurySchema,
  LeaderboardSchema,
  NewsSchema,
  PlayerSchema,
  PlayerSeasonSchema,
  PlayerTournamentProjectionSchema,
  PlayerTournamentSchema,
  SeasonSchema,
  TournamentSchema,
} from '../components'

export const getFormatCurrentSeason = os
  .route({ method: 'GET', path: '/{format}/CurrentSeason', summary: 'Current Season' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
  .output(SeasonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDfsSlatesByTournamentTournamentid = os
  .route({
    method: 'GET',
    path: '/{format}/DfsSlatesByTournament/{tournamentid}',
    summary: 'DFS Slates',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), tournamentid: z.string() }))
  .output(z.array(DfsSlateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatInjuries = os
  .route({ method: 'GET', path: '/{format}/Injuries', summary: 'Injuries' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
  .output(z.array(InjurySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatInjuriesByHistorical = os
  .route({
    method: 'GET',
    path: '/{format}/InjuriesByHistorical',
    summary: 'Injuries (Historical)',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
  .output(z.array(InjurySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatLeaderboardTournamentid = os
  .route({ method: 'GET', path: '/{format}/Leaderboard/{tournamentid}', summary: 'Leaderboard' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), tournamentid: z.string() }))
  .output(LeaderboardSchema)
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
  .route({ method: 'GET', path: '/{format}/Player/{playerid}', summary: 'Player' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), playerid: z.string() }))
  .output(PlayerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonStats/{season}',
    summary: 'Player Season Stats (w/ World Golf Rankings)',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
  .output(z.array(PlayerSeasonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerTournamentProjectionStatsTournamentid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerTournamentProjectionStats/{tournamentid}',
    summary: 'Player Tournament Projected Stats (w/ DraftKings Salaries)',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), tournamentid: z.string() }))
  .output(z.array(PlayerTournamentProjectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerTournamentStatsByPlayerTournamentidPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerTournamentStatsByPlayer/{tournamentid}/{playerid}',
    summary: 'Player Tournament Stats By Player',
  })
  .input(
    z.object({
      format: z.enum(['XML', 'JSON']).default('XML'),
      tournamentid: z.string(),
      playerid: z.string(),
    }),
  )
  .output(PlayerTournamentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayers = os
  .route({ method: 'GET', path: '/{format}/Players', summary: 'Players' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
  .output(z.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTournaments = os
  .route({ method: 'GET', path: '/{format}/Tournaments', summary: 'Schedule' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
  .output(z.array(TournamentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTournamentsSeason = os
  .route({ method: 'GET', path: '/{format}/Tournaments/{season}', summary: 'Schedule by Season' })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
  .output(z.array(TournamentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
