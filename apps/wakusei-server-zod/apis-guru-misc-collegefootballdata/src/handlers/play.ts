import { os } from '@orpc/server'
import * as z from 'zod'
import { PlayStatSchema, PlayStatTypeSchema, PlayTypeSchema } from '../components'

export const getPlayStatTypes = os
  .route({
    method: 'GET',
    path: '/play/stat/types',
    tags: ['plays'],
    summary: 'Types of player play stats',
    description: 'Type of play stats',
    successDescription: 'successful operation',
  })
  .output(z.array(PlayStatTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlayStats = os
  .route({
    method: 'GET',
    path: '/play/stats',
    tags: ['plays'],
    summary: 'Play stats by play',
    description: 'Gets player stats associated by play (limit 1000)',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2013),
        )
        .exactOptional(),
      week: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(16),
        )
        .exactOptional(),
      team: z.string().exactOptional(),
      gameId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      athleteId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      statTypeId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      seasonType: z.string().exactOptional(),
      conference: z.string().exactOptional(),
    }),
  )
  .output(z.array(PlayStatSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlayTypes = os
  .route({
    method: 'GET',
    path: '/play/types',
    tags: ['plays'],
    summary: 'Play types',
    description: 'Types of plays',
    successDescription: 'successful operation',
  })
  .output(z.array(PlayTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
