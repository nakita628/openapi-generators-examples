import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const timelineRouter = t.router({
  getTimeline: t.procedure
    .input(
      v.object({
        camera: v.optional(v.string(), 'all'),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        source_id: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimelineHourly: t.procedure
    .input(
      v.object({
        cameras: v.optional(v.union([v.string(), v.null()]), 'all'),
        labels: v.optional(v.union([v.string(), v.null()]), 'all'),
        after: v.optional(v.union([v.number(), v.null()])),
        before: v.optional(v.union([v.number(), v.null()])),
        limit: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()]), 200),
        timezone: v.optional(v.union([v.string(), v.null()]), 'UTC'),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
