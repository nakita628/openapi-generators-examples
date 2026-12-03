import { os } from '@orpc/server'
import * as z from 'zod'
import { PlayByPlaySchema } from '../components'

export const getFormatPlayByPlaySeasonWeekHometeam = os
  .route({
    method: 'GET',
    path: '/{format}/PlayByPlay/{season}/{week}/{hometeam}',
    summary: 'Play By Play',
  })
  .input(
    z.object({
      format: z.enum(['XML', 'JSON']).default('XML'),
      season: z.string(),
      week: z.string(),
      hometeam: z.string(),
    }),
  )
  .output(PlayByPlaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayByPlayDeltaSeasonWeekMinutes = os
  .route({
    method: 'GET',
    path: '/{format}/PlayByPlayDelta/{season}/{week}/{minutes}',
    summary: 'Play By Play Delta',
  })
  .input(
    z.object({
      format: z.enum(['XML', 'JSON']).default('XML'),
      season: z.string(),
      week: z.string(),
      minutes: z.string(),
    }),
  )
  .output(z.array(PlayByPlaySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatSimulatedPlayByPlayNumberofplays = os
  .route({
    method: 'GET',
    path: '/{format}/SimulatedPlayByPlay/{numberofplays}',
    summary: 'Play By Play Simulation',
    description:
      'Gets simulated live play-by-play of NFL games, covering the Conference Championship games on January 21, 2018.',
  })
  .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), numberofplays: z.string() }))
  .output(z.array(PlayByPlaySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
