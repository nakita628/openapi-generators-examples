import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionSetDesiredCapacityRouter = t.router({
  getActionSetDesiredCapacity: t.procedure
    .input(
      v.object({
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        DesiredCapacity: v.pipe(v.number(), v.integer()),
        HonorCooldown: v.optional(v.boolean()),
        Action: v.literal('SetDesiredCapacity'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetDesiredCapacity: t.procedure
    .input(v.object({ Action: v.literal('SetDesiredCapacity'), Version: v.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
