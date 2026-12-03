import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rootRouter = t.router({
  getAddress: t.procedure
    .input(z.object({ address: z.string() }))
    .output(
      z.object({ description: z.string().exactOptional(), trap: z.boolean().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
