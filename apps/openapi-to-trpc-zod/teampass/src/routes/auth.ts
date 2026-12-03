import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthLogout: t.procedure
    .output(z.object({ error: z.boolean().exactOptional(), message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
