import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const reolinkRouter = t.router({
  getReolinkDetect: t.procedure
    .input(
      v.object({
        host: v.optional(v.string(), ''),
        username: v.optional(v.string(), ''),
        password: v.optional(v.string(), ''),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
