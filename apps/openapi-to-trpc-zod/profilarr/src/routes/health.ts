import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure
    .output(
      z.object({
        status: z
          .enum(['healthy', 'degraded', 'unhealthy'])
          .meta({ description: 'Overall health status' }),
        timestamp: z.iso.datetime({ offset: true }).meta({ description: 'Current server time' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
