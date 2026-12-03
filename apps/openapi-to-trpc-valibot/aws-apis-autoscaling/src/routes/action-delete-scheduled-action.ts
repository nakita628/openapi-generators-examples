import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteScheduledActionRouter = t.router({
  getActionDeleteScheduledAction: t.procedure
    .input(
      v.object({
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        ScheduledActionName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        Action: v.literal('DeleteScheduledAction'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteScheduledAction: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteScheduledAction'), Version: v.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
