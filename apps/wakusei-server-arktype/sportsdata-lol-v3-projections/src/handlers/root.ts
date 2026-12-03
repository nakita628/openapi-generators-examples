import { os } from '@orpc/server'
import { type } from 'arktype'
import { DfsSlateSchema, PlayerGameProjectionSchema } from '../components'

export const getFormatDfsSlatesByDateDate = os
  .route({ method: 'GET', path: '/{format}/DfsSlatesByDate/{date}', summary: 'Dfs Slates By Date' })
  .input(type({ format: type("'json' | 'xml'"), date: type('string') }))
  .output(type(DfsSlateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameProjectionStatsByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameProjectionStatsByDate/{date}',
    summary: 'Projected Player Game Stats by Date',
    description: 'Projected Player Game Stats by Date',
  })
  .input(type({ format: type("'xml' | 'json'"), date: type('string') }))
  .output(type(PlayerGameProjectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameProjectionStatsByPlayerDatePlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameProjectionStatsByPlayer/{date}/{playerid}',
    summary: 'Projected Player Game Stats by Player',
    description: 'Projected Player Game Stats by Date',
  })
  .input(type({ format: type("'xml' | 'json'"), date: type('string'), playerid: type('string') }))
  .output(type(PlayerGameProjectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
