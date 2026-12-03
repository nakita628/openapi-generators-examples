import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const logoutRouter = t.router({
  postLogout: t.procedure
    .input(z.object({ scope: z.enum(['global', 'local', 'others']).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
