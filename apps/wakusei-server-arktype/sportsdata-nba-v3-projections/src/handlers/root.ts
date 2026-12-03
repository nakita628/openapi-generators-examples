import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DfsSlateSchema,
  PlayerGameProjectionSchema,
  PlayerSchema,
  PlayerSeasonProjectionSchema,
  StartingLineupsSchema,
  TeamDepthChartSchema,
} from '../components'

export const getFormatDepthCharts = os
  .route({
    method: 'GET',
    path: '/{format}/DepthCharts',
    summary: 'Depth Charts',
    description: 'This endpoint provides a depth chart for each NBA team.',
  })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(TeamDepthChartSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDfsSlatesByDateDate = os
  .route({ method: 'GET', path: '/{format}/DfsSlatesByDate/{date}', summary: 'DFS Slates by Date' })
  .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
  .output(type(DfsSlateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatInjuredPlayers = os
  .route({
    method: 'GET',
    path: '/{format}/InjuredPlayers',
    summary: 'Injured Players',
    description:
      'This endpoint provides all currently injured NBA players, along with injury details.',
  })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(PlayerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameProjectionStatsByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameProjectionStatsByDate/{date}',
    summary: 'Projected Player Game Stats by Date (w/ Injuries, DFS Salaries)',
  })
  .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
  .output(type(PlayerGameProjectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameProjectionStatsByPlayerDatePlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameProjectionStatsByPlayer/{date}/{playerid}',
    summary: 'Projected Player Game Stats by Player (w/ Injuries, DFS Salaries)',
  })
  .input(type({ format: type("'XML' | 'JSON'"), date: type('string'), playerid: type('string') }))
  .output(PlayerGameProjectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonProjectionStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonProjectionStats/{season}',
    summary: 'Projected Player Season Stats',
  })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
  .output(type(PlayerSeasonProjectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonProjectionStatsByPlayerSeasonPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonProjectionStatsByPlayer/{season}/{playerid}',
    summary: 'Projected Player Season Stats by Player',
  })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), playerid: type('string') }))
  .output(PlayerSeasonProjectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonProjectionStatsByTeamSeasonTeam = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonProjectionStatsByTeam/{season}/{team}',
    summary: 'Projected Player Season Stats by Team',
  })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), team: type('string') }))
  .output(type(PlayerSeasonProjectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatStartingLineupsByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/StartingLineupsByDate/{date}',
    summary: 'Starting Lineups by Date',
    description:
      'This endpoint provides the projected & confirmed starting lineups for NBA games on a given date.',
  })
  .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
  .output(type(StartingLineupsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
