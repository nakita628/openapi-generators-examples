import { initTRPC, TRPCError } from '@trpc/server'
import { CreateSubscriberRequestSchema, CreateSubscriberResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayCreateSubscriberRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayCreateSubscriber: t.procedure
    .input(CreateSubscriberRequestSchema)
    .output(CreateSubscriberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
