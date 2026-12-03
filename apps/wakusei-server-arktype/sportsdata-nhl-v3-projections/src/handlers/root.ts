import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DfsSlateSchema,
  PlayerGameProjectionSchema,
  PlayerSchema,
  StartingGoaltendersSchema,
} from '../components'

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
      'This endpoint provides all currently injured NHL players, along with injury details.',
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

export const getFormatStartingGoaltendersByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/StartingGoaltendersByDate/{date}',
    summary: 'Starting Goaltenders by Date',
    description:
      'This endpoint provides the projected & confirmed starting goaltenders for NHL games on a given date.',
  })
  .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
  .output(type(StartingGoaltendersSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
