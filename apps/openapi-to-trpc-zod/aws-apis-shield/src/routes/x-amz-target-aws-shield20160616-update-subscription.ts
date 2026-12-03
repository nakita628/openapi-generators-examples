import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateSubscriptionRequestSchema, UpdateSubscriptionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616UpdateSubscriptionRouter = t.router({
  postXAmzTargetAWSShield20160616UpdateSubscription: t.procedure
    .input(UpdateSubscriptionRequestSchema)
    .output(UpdateSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
