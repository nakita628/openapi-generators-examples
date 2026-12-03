import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ActivateEventSourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsActivateEventSourceRouter = t.router({
  postXAmzTargetAWSEventsActivateEventSource: t.procedure
    .input(Schema.toStandardSchemaV1(ActivateEventSourceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
