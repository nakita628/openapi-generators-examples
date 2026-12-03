import { os } from '@orpc/server'
import * as z from 'zod'
import { PlayWPSchema, PregameWPSchema } from '../components'

export const getMetricsWp = os
  .route({
    method: 'GET',
    path: '/metrics/wp',
    tags: ['metrics'],
    summary: 'Win probability chart data',
    description: 'Win probability data',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      gameId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(PlayWPSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsWpPregame = os
  .route({
    method: 'GET',
    path: '/metrics/wp/pregame',
    tags: ['metrics'],
    summary: 'Pregame win probability data',
    description: 'Pregame win probabilities',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2001),
        )
        .exactOptional(),
      week: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(16),
        )
        .exactOptional(),
      team: z.string().exactOptional(),
      seasonType: z.string().exactOptional(),
    }),
  )
  .output(z.array(PregameWPSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
