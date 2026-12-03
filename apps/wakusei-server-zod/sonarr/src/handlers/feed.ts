import { os } from '@orpc/server'
import * as z from 'zod'

export const getFeedV3CalendarSonarrIcs = os
  .route({ method: 'GET', path: '/feed/v3/calendar/sonarr.ics', tags: ['CalendarFeed'] })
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
      tags: z.string().default('').exactOptional(),
      unmonitored: z.stringbool().default(false).exactOptional(),
      premieresOnly: z.stringbool().default(false).exactOptional(),
      asAllDay: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
