import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteNotificationConfigurationRouter = t.router({
  getActionDeleteNotificationConfiguration: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        TopicARN: z.string().min(1).max(255),
        Action: z.literal('DeleteNotificationConfiguration'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNotificationConfiguration: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteNotificationConfiguration'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
