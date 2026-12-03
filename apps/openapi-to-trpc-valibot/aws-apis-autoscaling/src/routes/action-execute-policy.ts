import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionExecutePolicyRouter = t.router({
  getActionExecutePolicy: t.procedure
    .input(
      v.object({
        AutoScalingGroupName: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        ),
        PolicyName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600)),
        HonorCooldown: v.optional(v.boolean()),
        MetricValue: v.optional(v.number()),
        BreachThreshold: v.optional(v.number()),
        Action: v.literal('ExecutePolicy'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionExecutePolicy: t.procedure
    .input(v.object({ Action: v.literal('ExecutePolicy'), Version: v.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
