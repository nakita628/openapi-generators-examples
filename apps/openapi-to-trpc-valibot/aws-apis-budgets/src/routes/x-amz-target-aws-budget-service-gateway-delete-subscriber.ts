import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteSubscriberRequestSchema, DeleteSubscriberResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDeleteSubscriberRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDeleteSubscriber: t.procedure
    .input(DeleteSubscriberRequestSchema)
    .output(DeleteSubscriberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
