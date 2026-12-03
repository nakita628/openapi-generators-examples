import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionPutNotificationConfigurationRouter = t.router({
  getActionPutNotificationConfiguration: t.procedure
    .input(
      v.object({
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        TopicARN: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        NotificationTypes: v.array(XmlStringMaxLen255Schema),
        Action: v.literal('PutNotificationConfiguration'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutNotificationConfiguration: t.procedure
    .input(
      v.object({
        Action: v.literal('PutNotificationConfiguration'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
