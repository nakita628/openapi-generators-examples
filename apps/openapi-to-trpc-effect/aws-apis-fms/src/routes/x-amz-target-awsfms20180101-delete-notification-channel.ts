import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteNotificationChannelRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101DeleteNotificationChannelRouter = t.router({
  postXAmzTargetAWSFMS20180101DeleteNotificationChannel: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteNotificationChannelRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
