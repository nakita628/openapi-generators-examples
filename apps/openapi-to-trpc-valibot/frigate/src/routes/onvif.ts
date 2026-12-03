import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const onvifRouter = t.router({
  getOnvifProbe: t.procedure
    .input(
      v.object({
        host: v.optional(v.string()),
        port: v.optional(v.pipe(v.number(), v.integer()), 80),
        username: v.optional(v.string(), ''),
        password: v.optional(v.string(), ''),
        test: v.optional(v.boolean(), false),
        auth_type: v.optional(v.string(), 'basic'),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
