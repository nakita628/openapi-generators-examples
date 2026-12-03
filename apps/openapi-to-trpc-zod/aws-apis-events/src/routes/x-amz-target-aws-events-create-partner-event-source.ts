import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreatePartnerEventSourceRequestSchema,
  CreatePartnerEventSourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsCreatePartnerEventSourceRouter = t.router({
  postXAmzTargetAWSEventsCreatePartnerEventSource: t.procedure
    .input(CreatePartnerEventSourceRequestSchema)
    .output(CreatePartnerEventSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
