import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const wimRouter = t.router({
  getWimStatus: t.procedure
    .input(z.object({ vid: z.string().exactOptional() }))
    .output(
      z.object({
        wim_started: z
          .int()
          .meta({ description: 'Starting time of process', examples: [1615914297977] })
          .exactOptional(),
        wim_status: z
          .string()
          .meta({ description: 'Latest Status', examples: ['Erfolgreiche Prüfung'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
