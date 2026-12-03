import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const sosRouter = t.router({
  getSosBucketPresignedUrl: t.procedure
    .input(v.object({ bucket: v.string(), key: v.optional(v.string()) }))
    .output(v.partial(v.object({ url: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
