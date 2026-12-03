import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateSubscriberRequestSchema, CreateSubscriberResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayCreateSubscriberRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayCreateSubscriber: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSubscriberRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSubscriberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
