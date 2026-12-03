import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(SeasonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDfsSlatesByTournamentTournamentid = os
  .route({
    method: 'GET',
    path: '/{format}/DfsSlatesByTournament/{tournamentid}',
    summary: 'DFS Slates',
  })
  .input(
    v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), tournamentid: v.string() }),
  )
  .output(v.array(DfsSlateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatInjuries = os
  .route({ method: 'GET', path: '/{format}/Injuries', summary: 'Injuries' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(InjurySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatInjuriesByHistorical = os
  .route({
    method: 'GET',
    path: '/{format}/InjuriesByHistorical',
    summary: 'Injuries (Historical)',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(InjurySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatLeaderboardTournamentid = os
  .route({ method: 'GET', path: '/{format}/Leaderboard/{tournamentid}', summary: 'Leaderboard' })
  .input(
    v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), tournamentid: v.string() }),
  )
  .output(LeaderboardSchema)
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

export const getFormatPlayerPlayerid = os
  .route({ method: 'GET', path: '/{format}/Player/{playerid}', summary: 'Player' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), playerid: v.string() }))
  .output(PlayerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonStats/{season}',
    summary: 'Player Season Stats (w/ World Golf Rankings)',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
  .output(v.array(PlayerSeasonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerTournamentProjectionStatsTournamentid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerTournamentProjectionStats/{tournamentid}',
    summary: 'Player Tournament Projected Stats (w/ DraftKings Salaries)',
  })
  .input(
    v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), tournamentid: v.string() }),
  )
  .output(v.array(PlayerTournamentProjectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerTournamentStatsByPlayerTournamentidPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerTournamentStatsByPlayer/{tournamentid}/{playerid}',
    summary: 'Player Tournament Stats By Player',
  })
  .input(
    v.object({
      format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
      tournamentid: v.string(),
      playerid: v.string(),
    }),
  )
  .output(PlayerTournamentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayers = os
  .route({ method: 'GET', path: '/{format}/Players', summary: 'Players' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTournaments = os
  .route({ method: 'GET', path: '/{format}/Tournaments', summary: 'Schedule' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(TournamentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTournamentsSeason = os
  .route({ method: 'GET', path: '/{format}/Tournaments/{season}', summary: 'Schedule by Season' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
  .output(v.array(TournamentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
