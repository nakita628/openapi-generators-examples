import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutNotificationChannelRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101PutNotificationChannelRouter = t.router({
  postXAmzTargetAWSFMS20180101PutNotificationChannel: t.procedure
    .input(Schema.toStandardSchemaV1(PutNotificationChannelRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
