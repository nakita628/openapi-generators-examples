import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSetInstanceHealthRouter = t.router({
  getActionSetInstanceHealth: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(19),
        HealthStatus: z.string().min(1).max(32),
        ShouldRespectGracePeriod: z.boolean().exactOptional(),
        Action: z.literal('SetInstanceHealth'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetInstanceHealth: t.procedure
    .input(z.object({ Action: z.literal('SetInstanceHealth'), Version: z.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
