import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const minKeepAliveVersionRouter = t.router({
  getMinKeepAliveVersion: t.procedure
    .output(
      z.object({
        worker: z.string().meta({ description: 'minimum version for normal workers' }),
        agent: z.string().meta({ description: 'minimum version for agent workers' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
