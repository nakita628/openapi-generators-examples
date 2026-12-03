import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionPutNotificationConfigurationRouter = t.router({
  getActionPutNotificationConfiguration: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        TopicARN: z.string().min(1).max(255),
        NotificationTypes: z.array(XmlStringMaxLen255Schema),
        Action: z.literal('PutNotificationConfiguration'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutNotificationConfiguration: t.procedure
    .input(
      z.object({
        Action: z.literal('PutNotificationConfiguration'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
