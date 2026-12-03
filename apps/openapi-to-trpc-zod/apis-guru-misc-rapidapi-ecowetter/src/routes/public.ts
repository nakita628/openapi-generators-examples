import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublicHistory: t.procedure
    .input(
      z.object({
        q: z.string().exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
