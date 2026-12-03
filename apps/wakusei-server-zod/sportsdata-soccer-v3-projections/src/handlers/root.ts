import { os } from '@orpc/server'
import * as z from 'zod'
import { DfsSlateSchema, PlayerGameProjectionSchema, PlayerSchema } from '../components'

export const getFormatDfsSlatesByDateDate = os
  .route({ method: 'GET', path: '/{format}/DfsSlatesByDate/{date}', summary: 'Dfs Slates By Date' })
  .input(z.object({ format: z.enum(['json', 'xml']), date: z.string() }))
  .output(z.array(DfsSlateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatInjuredPlayersCompetition = os
  .route({
    method: 'GET',
    path: '/{format}/InjuredPlayers/{competition}',
    summary: 'Injured Players By Competition',
    description:
      'This endpoint provides all currently injured soccer players by competition, along with injury details.',
  })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }))
  .output(z.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameProjectionStatsByCompetitionCompetitionDate = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameProjectionStatsByCompetition/{competition}/{date}',
    summary: 'Projected Player Game Stats by Competition (w/ DFS Salaries)',
  })
  .input(
    z.object({
      format: z.enum(['xml', 'json']).default('xml'),
      competition: z.string(),
      date: z.string(),
    }),
  )
  .output(z.array(PlayerGameProjectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameProjectionStatsByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameProjectionStatsByDate/{date}',
    summary: 'Projected Player Game Stats by Date (w/ DFS Salaries)',
  })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }))
  .output(z.array(PlayerGameProjectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameProjectionStatsByPlayerDatePlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameProjectionStatsByPlayer/{date}/{playerid}',
    summary: 'Projected Player Game Stats by Player (w/ DFS Salaries)',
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

export const getFormatUpcomingDfsSlatesByCompetitionCompetitionId = os
  .route({
    method: 'GET',
    path: '/{format}/UpcomingDfsSlatesByCompetition/{competitionId}',
    summary: 'Upcoming Dfs Slates By Competition',
  })
  .input(z.object({ format: z.enum(['json', 'xml']), competitionId: z.string() }))
  .output(z.array(DfsSlateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
