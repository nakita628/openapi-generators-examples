import { os } from '@orpc/server'
import * as z from 'zod'

export const getFeedV1CalendarReadarrIcs = os
  .route({ method: 'GET', path: '/feed/v1/calendar/readarr.ics', tags: ['CalendarFeed'] })
  .input(
    z.object({
      pastDays: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(7)
        .exactOptional(),
      futureDays: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(28)
        .exactOptional(),
      tagList: z.string().default('').exactOptional(),
      unmonitored: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
