import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const internalRouter = t.router({
  getInternalNetmonCorrelation: t.procedure
    .input(z.object({ macAddress: z.string().exactOptional() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
