import { initTRPC, TRPCError } from '@trpc/server'
import { DeactivateEventSourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDeactivateEventSourceRouter = t.router({
  postXAmzTargetAWSEventsDeactivateEventSource: t.procedure
    .input(DeactivateEventSourceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
