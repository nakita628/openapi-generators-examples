import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionExecutePolicyRouter = t.router({
  getActionExecutePolicy: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255).exactOptional(),
        PolicyName: z.string().min(1).max(1600),
        HonorCooldown: z.boolean().exactOptional(),
        MetricValue: z.number().exactOptional(),
        BreachThreshold: z.number().exactOptional(),
        Action: z.literal('ExecutePolicy'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionExecutePolicy: t.procedure
    .input(z.object({ Action: z.literal('ExecutePolicy'), Version: z.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
