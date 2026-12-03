import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const sosRouter = t.router({
  getSosBucketPresignedUrl: t.procedure
    .input(z.object({ bucket: z.string(), key: z.string().exactOptional() }))
    .output(z.object({ url: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
