import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const peersRouter = t.router({
  getPeersList: t.procedure
    .input(
      v.object({
        unreachable: v.optional(v.boolean(), false),
        closedApi: v.optional(v.boolean(), false),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
