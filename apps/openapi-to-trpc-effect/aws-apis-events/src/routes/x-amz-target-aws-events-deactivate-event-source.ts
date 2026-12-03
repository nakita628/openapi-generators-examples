import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeactivateEventSourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDeactivateEventSourceRouter = t.router({
  postXAmzTargetAWSEventsDeactivateEventSource: t.procedure
    .input(Schema.toStandardSchemaV1(DeactivateEventSourceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
