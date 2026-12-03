import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const priceguideRouter = t.router({
  getPriceguideIdTransactionsSummary: t.procedure
    .input(
      v.object({
        id: v.string(),
        number_of_months: v.optional(v.pipe(v.number(), v.integer()), 3),
        condition: v.optional(v.string(), 'used'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
