import { os } from '@orpc/server'
import * as z from 'zod'
import { CoachSchema } from '../components'

export const getCoaches = os
  .route({
    method: 'GET',
    path: '/coaches',
    tags: ['coaches'],
    summary: 'Coaching records and history',
    description: 'Coaching history',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      firstName: z.string().exactOptional(),
      lastName: z.string().exactOptional(),
      team: z.string().exactOptional(),
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1869),
        )
        .exactOptional(),
      minYear: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1869),
        )
        .exactOptional(),
      maxYear: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1869),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(CoachSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
