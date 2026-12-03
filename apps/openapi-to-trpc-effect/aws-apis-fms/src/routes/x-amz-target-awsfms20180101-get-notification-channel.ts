import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetNotificationChannelRequestSchema,
  GetNotificationChannelResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101GetNotificationChannelRouter = t.router({
  postXAmzTargetAWSFMS20180101GetNotificationChannel: t.procedure
    .input(Schema.toStandardSchemaV1(GetNotificationChannelRequestSchema))
    .output(Schema.toStandardSchemaV1(GetNotificationChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
