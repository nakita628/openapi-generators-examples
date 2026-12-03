import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateSubscriberRequestSchema, UpdateSubscriberResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayUpdateSubscriberRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayUpdateSubscriber: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSubscriberRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateSubscriberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
