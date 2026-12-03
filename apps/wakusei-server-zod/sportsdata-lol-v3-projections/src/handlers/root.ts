import { os } from '@orpc/server'
import * as z from 'zod'
import { DfsSlateSchema, PlayerGameProjectionSchema } from '../components'

export const getFormatDfsSlatesByDateDate = os
  .route({ method: 'GET', path: '/{format}/DfsSlatesByDate/{date}', summary: 'Dfs Slates By Date' })
  .input(z.object({ format: z.enum(['json', 'xml']), date: z.string() }))
  .output(z.array(DfsSlateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameProjectionStatsByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameProjectionStatsByDate/{date}',
    summary: 'Projected Player Game Stats by Date',
    description: 'Projected Player Game Stats by Date',
  })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }))
  .output(z.array(PlayerGameProjectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameProjectionStatsByPlayerDatePlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameProjectionStatsByPlayer/{date}/{playerid}',
    summary: 'Projected Player Game Stats by Player',
    description: 'Projected Player Game Stats by Date',
  })
  .input(
    z.object({
      format: z.enum(['xml', 'json']).default('xml'),
      date: z.string(),
      playerid: z.string(),
    }),
  )
  .output(z.array(PlayerGameProjectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
