import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(SeasonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDfsSlatesByTournamentTournamentid = os
  .route({
    method: 'GET',
    path: '/{format}/DfsSlatesByTournament/{tournamentid}',
    summary: 'DFS Slates',
  })
  .input(type({ format: type("'XML' | 'JSON'"), tournamentid: type('string') }))
  .output(type(DfsSlateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatInjuries = os
  .route({ method: 'GET', path: '/{format}/Injuries', summary: 'Injuries' })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(InjurySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatInjuriesByHistorical = os
  .route({
    method: 'GET',
    path: '/{format}/InjuriesByHistorical',
    summary: 'Injuries (Historical)',
  })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(InjurySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatLeaderboardTournamentid = os
  .route({ method: 'GET', path: '/{format}/Leaderboard/{tournamentid}', summary: 'Leaderboard' })
  .input(type({ format: type("'XML' | 'JSON'"), tournamentid: type('string') }))
  .output(LeaderboardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatNews = os
  .route({ method: 'GET', path: '/{format}/News', summary: 'News' })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(NewsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatNewsByDateDate = os
  .route({ method: 'GET', path: '/{format}/NewsByDate/{date}', summary: 'News by Date' })
  .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
  .output(type(NewsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatNewsByPlayerIDPlayerid = os
  .route({ method: 'GET', path: '/{format}/NewsByPlayerID/{playerid}', summary: 'News by Player' })
  .input(type({ format: type("'XML' | 'JSON'"), playerid: type('string') }))
  .output(type(NewsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerPlayerid = os
  .route({ method: 'GET', path: '/{format}/Player/{playerid}', summary: 'Player' })
  .input(type({ format: type("'XML' | 'JSON'"), playerid: type('string') }))
  .output(PlayerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonStats/{season}',
    summary: 'Player Season Stats (w/ World Golf Rankings)',
  })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
  .output(type(PlayerSeasonSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerTournamentProjectionStatsTournamentid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerTournamentProjectionStats/{tournamentid}',
    summary: 'Player Tournament Projected Stats (w/ DraftKings Salaries)',
  })
  .input(type({ format: type("'XML' | 'JSON'"), tournamentid: type('string') }))
  .output(type(PlayerTournamentProjectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerTournamentStatsByPlayerTournamentidPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerTournamentStatsByPlayer/{tournamentid}/{playerid}',
    summary: 'Player Tournament Stats By Player',
  })
  .input(
    type({
      format: type("'XML' | 'JSON'"),
      tournamentid: type('string'),
      playerid: type('string'),
    }),
  )
  .output(PlayerTournamentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayers = os
  .route({ method: 'GET', path: '/{format}/Players', summary: 'Players' })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(PlayerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTournaments = os
  .route({ method: 'GET', path: '/{format}/Tournaments', summary: 'Schedule' })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(TournamentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTournamentsSeason = os
  .route({ method: 'GET', path: '/{format}/Tournaments/{season}', summary: 'Schedule by Season' })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
  .output(type(TournamentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
