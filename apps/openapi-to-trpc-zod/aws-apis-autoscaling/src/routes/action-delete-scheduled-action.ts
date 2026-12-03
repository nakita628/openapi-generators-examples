import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteScheduledActionRouter = t.router({
  getActionDeleteScheduledAction: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        ScheduledActionName: z.string().min(1).max(255),
        Action: z.literal('DeleteScheduledAction'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteScheduledAction: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteScheduledAction'), Version: z.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
