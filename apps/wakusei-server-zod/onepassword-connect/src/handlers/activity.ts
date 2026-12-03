import { os } from '@orpc/server'
import * as z from 'zod'
import { APIRequestSchema } from '../components'

export const getActivity = os
  .route({
    method: 'GET',
    path: '/activity',
    tags: ['Activity'],
    summary: 'Retrieve a list of API Requests that have been made.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(50)
        .meta({ examples: [10] })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .meta({ examples: [50] })
        .exactOptional(),
    }),
  )
  .output(z.array(APIRequestSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
