import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  DfsSlateSchema,
  PlayerGameProjectionSchema,
  PlayerSchema,
  PlayerSeasonProjectionSchema,
  StartingLineupsSchema,
  TeamDepthChartSchema,
} from './components'

export const contract = {
  getFormatDepthCharts: oc
    .route({
      method: 'GET',
      path: '/{format}/DepthCharts',
      summary: 'Depth Charts',
      description: 'Returns Depth Charts for all active MLB teams.',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(TeamDepthChartSchema).array()),
  getFormatDfsSlatesByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/DfsSlatesByDate/{date}',
      summary: 'DFS Slates by Date',
    })
    .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
    .output(type(DfsSlateSchema).array()),
  getFormatInjuredPlayers: oc
    .route({
      method: 'GET',
      path: '/{format}/InjuredPlayers',
      summary: 'Injured Players',
      description:
        'This endpoint provides all currently injured MLB players, along with injury details.',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(PlayerSchema).array()),
  getFormatPlayerGameProjectionStatsByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameProjectionStatsByDate/{date}',
      summary: 'Projected Player Game Stats by Date (w/ Injuries, DFS Salaries)',
    })
    .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
    .output(type(PlayerGameProjectionSchema).array()),
  getFormatPlayerGameProjectionStatsByPlayerDatePlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameProjectionStatsByPlayer/{date}/{playerid}',
      summary: 'Projected Player Game Stats by Player (w/ Injuries, DFS Salaries)',
    })
    .input(type({ format: type("'XML' | 'JSON'"), date: type('string'), playerid: type('string') }))
    .output(type(PlayerGameProjectionSchema).array()),
  getFormatPlayerSeasonProjectionStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonProjectionStats/{season}',
      summary: 'Projected Player Season Stats (with ADP)',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(PlayerSeasonProjectionSchema).array()),
  getFormatStartingLineupsByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/StartingLineupsByDate/{date}',
      summary: 'Starting Lineups by Date',
    })
    .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
    .output(type(StartingLineupsSchema).array()),
}
