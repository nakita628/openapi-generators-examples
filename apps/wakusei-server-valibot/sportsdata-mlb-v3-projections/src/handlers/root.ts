import { os } from '@orpc/server'
import * as v from 'valibot'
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
    description: 'Returns Depth Charts for all active MLB teams.',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(TeamDepthChartSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDfsSlatesByDateDate = os
  .route({ method: 'GET', path: '/{format}/DfsSlatesByDate/{date}', summary: 'DFS Slates by Date' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
  .output(v.array(DfsSlateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatInjuredPlayers = os
  .route({
    method: 'GET',
    path: '/{format}/InjuredPlayers',
    summary: 'Injured Players',
    description:
      'This endpoint provides all currently injured MLB players, along with injury details.',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameProjectionStatsByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameProjectionStatsByDate/{date}',
    summary: 'Projected Player Game Stats by Date (w/ Injuries, DFS Salaries)',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
  .output(v.array(PlayerGameProjectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameProjectionStatsByPlayerDatePlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameProjectionStatsByPlayer/{date}/{playerid}',
    summary: 'Projected Player Game Stats by Player (w/ Injuries, DFS Salaries)',
  })
  .input(
    v.object({
      format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
      date: v.string(),
      playerid: v.string(),
    }),
  )
  .output(v.array(PlayerGameProjectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonProjectionStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonProjectionStats/{season}',
    summary: 'Projected Player Season Stats (with ADP)',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
  .output(v.array(PlayerSeasonProjectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatStartingLineupsByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/StartingLineupsByDate/{date}',
    summary: 'Starting Lineups by Date',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
  .output(v.array(StartingLineupsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
