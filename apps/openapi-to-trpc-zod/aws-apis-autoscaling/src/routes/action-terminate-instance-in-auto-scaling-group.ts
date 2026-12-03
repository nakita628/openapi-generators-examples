import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionTerminateInstanceInAutoScalingGroupRouter = t.router({
  getActionTerminateInstanceInAutoScalingGroup: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(19),
        ShouldDecrementDesiredCapacity: z.boolean(),
        Action: z.literal('TerminateInstanceInAutoScalingGroup'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTerminateInstanceInAutoScalingGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('TerminateInstanceInAutoScalingGroup'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
