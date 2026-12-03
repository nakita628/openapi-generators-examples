import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const dripRouter = t.router({
  getDrip: t.procedure
    .input(
      v.object({
        duration: v.optional(v.number(), 2),
        numbytes: v.optional(v.pipe(v.number(), v.integer()), 10),
        code: v.optional(v.pipe(v.number(), v.integer()), 200),
        delay: v.optional(v.number(), 2),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
