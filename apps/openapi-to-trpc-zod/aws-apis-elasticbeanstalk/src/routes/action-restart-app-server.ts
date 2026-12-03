import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRestartAppServerRouter = t.router({
  getActionRestartAppServer: t.procedure
    .input(
      z.object({
        EnvironmentId: z.string().exactOptional(),
        EnvironmentName: z.string().min(4).max(40).exactOptional(),
        Action: z.literal('RestartAppServer'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestartAppServer: t.procedure
    .input(z.object({ Action: z.literal('RestartAppServer'), Version: z.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
