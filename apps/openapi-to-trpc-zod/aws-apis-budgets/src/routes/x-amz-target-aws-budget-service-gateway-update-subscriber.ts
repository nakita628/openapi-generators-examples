import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateSubscriberRequestSchema, UpdateSubscriberResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayUpdateSubscriberRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayUpdateSubscriber: t.procedure
    .input(UpdateSubscriberRequestSchema)
    .output(UpdateSubscriberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
