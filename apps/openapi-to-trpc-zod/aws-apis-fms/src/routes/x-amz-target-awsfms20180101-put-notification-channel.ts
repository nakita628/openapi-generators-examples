import { initTRPC, TRPCError } from '@trpc/server'
import { PutNotificationChannelRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101PutNotificationChannelRouter = t.router({
  postXAmzTargetAWSFMS20180101PutNotificationChannel: t.procedure
    .input(PutNotificationChannelRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
