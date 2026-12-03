import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteNotificationRequestSchema, DeleteNotificationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDeleteNotificationRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDeleteNotification: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteNotificationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteNotificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
