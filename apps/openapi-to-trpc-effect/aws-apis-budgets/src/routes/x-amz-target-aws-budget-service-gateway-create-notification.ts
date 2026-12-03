import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateNotificationRequestSchema, CreateNotificationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayCreateNotificationRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayCreateNotification: t.procedure
    .input(Schema.toStandardSchemaV1(CreateNotificationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateNotificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
