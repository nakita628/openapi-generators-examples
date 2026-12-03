import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ScheduledUpdateGroupActionRequestSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchPutScheduledUpdateGroupActionRouter = t.router({
  getActionBatchPutScheduledUpdateGroupAction: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        ScheduledUpdateGroupActions: z.array(ScheduledUpdateGroupActionRequestSchema),
        Action: z.literal('BatchPutScheduledUpdateGroupAction'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchPutScheduledUpdateGroupAction: t.procedure
    .input(
      z.object({
        Action: z.literal('BatchPutScheduledUpdateGroupAction'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
