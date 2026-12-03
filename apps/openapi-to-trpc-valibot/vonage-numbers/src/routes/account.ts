import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CountrySchema, InboundNumbersSchema } from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccountNumbers: t.procedure
    .input(
      v.object({
        application_id: v.optional(v.string()),
        has_application: v.optional(v.boolean()),
        country: v.optional(CountrySchema),
        pattern: v.optional(v.string()),
        search_pattern: v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 0),
        size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 10),
        index: v.optional(v.pipe(v.number(), v.integer()), 1),
      }),
    )
    .output(InboundNumbersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
