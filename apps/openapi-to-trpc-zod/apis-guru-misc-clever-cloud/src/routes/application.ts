import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const applicationRouter = t.router({
  getApplicationAppIdEnvironment: t.procedure
    .input(z.object({ appId: z.string(), token: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationAppIdEnvironment: t.procedure
    .input(z.object({ appId: z.string(), token: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
