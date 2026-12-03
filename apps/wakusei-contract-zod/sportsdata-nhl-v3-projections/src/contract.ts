import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  DfsSlateSchema,
  PlayerGameProjectionSchema,
  PlayerSchema,
  StartingGoaltendersSchema,
} from './components'

export const contract = {
  getFormatDfsSlatesByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/DfsSlatesByDate/{date}',
      summary: 'DFS Slates by Date',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
    .output(z.array(DfsSlateSchema)),
  getFormatInjuredPlayers: oc
    .route({
      method: 'GET',
      path: '/{format}/InjuredPlayers',
      summary: 'Injured Players',
      description:
        'This endpoint provides all currently injured NHL players, along with injury details.',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(PlayerSchema)),
  getFormatPlayerGameProjectionStatsByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameProjectionStatsByDate/{date}',
      summary: 'Projected Player Game Stats by Date (w/ Injuries, DFS Salaries)',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
    .output(z.array(PlayerGameProjectionSchema)),
  getFormatPlayerGameProjectionStatsByPlayerDatePlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameProjectionStatsByPlayer/{date}/{playerid}',
      summary: 'Projected Player Game Stats by Player (w/ Injuries, DFS Salaries)',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        date: z.string(),
        playerid: z.string(),
      }),
    )
    .output(PlayerGameProjectionSchema),
  getFormatStartingGoaltendersByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/StartingGoaltendersByDate/{date}',
      summary: 'Starting Goaltenders by Date',
      description:
        'This endpoint provides the projected & confirmed starting goaltenders for NHL games on a given date.',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
    .output(z.array(StartingGoaltendersSchema)),
}
