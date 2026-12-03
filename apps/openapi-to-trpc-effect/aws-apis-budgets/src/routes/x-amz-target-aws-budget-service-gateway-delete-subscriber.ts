import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteSubscriberRequestSchema, DeleteSubscriberResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDeleteSubscriberRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDeleteSubscriber: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSubscriberRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteSubscriberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
