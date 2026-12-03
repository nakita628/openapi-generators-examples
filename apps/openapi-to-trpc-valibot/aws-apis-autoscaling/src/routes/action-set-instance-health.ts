import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionSetInstanceHealthRouter = t.router({
  getActionSetInstanceHealth: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19)),
        HealthStatus: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        ShouldRespectGracePeriod: v.optional(v.boolean()),
        Action: v.literal('SetInstanceHealth'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetInstanceHealth: t.procedure
    .input(v.object({ Action: v.literal('SetInstanceHealth'), Version: v.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
