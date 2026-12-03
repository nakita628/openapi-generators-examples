import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetEvents = os
  .route({
    method: 'GET',
    path: '/get_events',
    summary: 'the Upcoming for You page',
    successDescription: 'a list of events',
  })
  .input(
    z.object({
      is_filtered: z.stringbool().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
