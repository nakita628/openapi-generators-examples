import { initTRPC, TRPCError } from '@trpc/server'
import { ActivateEventSourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsActivateEventSourceRouter = t.router({
  postXAmzTargetAWSEventsActivateEventSource: t.procedure
    .input(ActivateEventSourceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
