import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetrics: t.procedure
    .input(
      v.object({
        anonymize: v.optional(v.boolean()),
        per_collection: v.optional(v.boolean()),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 60),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
