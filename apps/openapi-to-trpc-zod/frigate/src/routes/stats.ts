import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStats: t.procedure.output(z.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatsHistory: t.procedure
    .input(z.object({ keys: z.string().exactOptional() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
