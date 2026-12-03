import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ScheduledUpdateGroupActionRequestSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchPutScheduledUpdateGroupActionRouter = t.router({
  getActionBatchPutScheduledUpdateGroupAction: t.procedure
    .input(
      v.object({
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        ScheduledUpdateGroupActions: v.array(ScheduledUpdateGroupActionRequestSchema),
        Action: v.literal('BatchPutScheduledUpdateGroupAction'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchPutScheduledUpdateGroupAction: t.procedure
    .input(
      v.object({
        Action: v.literal('BatchPutScheduledUpdateGroupAction'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
