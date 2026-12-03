import { os } from '@orpc/server'
import * as z from 'zod'
import { SigninSchema } from '../components'

export const getSignins = os
  .route({
    method: 'GET',
    path: '/signins',
    tags: ['Attendees signins'],
    summary: 'Get signin info',
    description: 'Returns a list of signin objects sorted by signin ID descending.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      less_than: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      return_count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(z.array(SigninSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
