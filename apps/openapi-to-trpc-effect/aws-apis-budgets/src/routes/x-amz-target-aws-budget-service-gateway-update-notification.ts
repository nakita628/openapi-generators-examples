import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateNotificationRequestSchema, UpdateNotificationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayUpdateNotificationRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayUpdateNotification: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateNotificationRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateNotificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
