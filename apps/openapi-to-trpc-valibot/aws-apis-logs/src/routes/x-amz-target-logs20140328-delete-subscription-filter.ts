import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteSubscriptionFilterRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DeleteSubscriptionFilterRouter = t.router({
  postXAmzTargetLogs20140328DeleteSubscriptionFilter: t.procedure
    .input(DeleteSubscriptionFilterRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
