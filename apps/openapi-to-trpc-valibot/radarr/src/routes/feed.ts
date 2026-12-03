import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CalendarReleaseTypeSchema } from '../components'

const t = initTRPC.create()

export const feedRouter = t.router({
  getFeedV3CalendarRadarrIcs: t.procedure
    .input(
      v.object({
        pastDays: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          7,
        ),
        futureDays: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          28,
        ),
        tags: v.optional(v.string(), ''),
        unmonitored: v.optional(v.boolean(), false),
        releaseTypes: v.optional(v.array(CalendarReleaseTypeSchema)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
