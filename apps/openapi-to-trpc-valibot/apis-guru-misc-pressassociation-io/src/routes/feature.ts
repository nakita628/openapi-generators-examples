import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const featureRouter = t.router({
  getFeature: t.procedure
    .input(
      v.object({
        type: v.optional(v.string(), 'netflix-monthly'),
        date: v.optional(v.pipe(v.string(), v.regex(/date/)), '2018-09-15'),
        start: v.optional(v.pipe(v.string(), v.regex(/date/)), '2018-09-15'),
        end: v.optional(v.pipe(v.string(), v.regex(/date/)), '2018-10-15'),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeatureFeatureId: t.procedure
    .input(v.object({ featureId: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
