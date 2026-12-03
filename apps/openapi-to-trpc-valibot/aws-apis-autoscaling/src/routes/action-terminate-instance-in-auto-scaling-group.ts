import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionTerminateInstanceInAutoScalingGroupRouter = t.router({
  getActionTerminateInstanceInAutoScalingGroup: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19)),
        ShouldDecrementDesiredCapacity: v.boolean(),
        Action: v.literal('TerminateInstanceInAutoScalingGroup'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTerminateInstanceInAutoScalingGroup: t.procedure
    .input(
      v.object({
        Action: v.literal('TerminateInstanceInAutoScalingGroup'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
