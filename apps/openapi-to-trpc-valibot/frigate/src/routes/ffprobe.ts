import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ffprobeRouter = t.router({
  getFfprobe: t.procedure
    .input(
      v.object({ paths: v.optional(v.string(), ''), detailed: v.optional(v.boolean(), false) }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFfprobeSnapshot: t.procedure
    .input(
      v.object({
        url: v.optional(v.string(), ''),
        timeout: v.optional(v.pipe(v.number(), v.integer()), 10),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
