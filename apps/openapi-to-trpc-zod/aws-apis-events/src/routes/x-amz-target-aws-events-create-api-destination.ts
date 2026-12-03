import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateApiDestinationRequestSchema,
  CreateApiDestinationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsCreateApiDestinationRouter = t.router({
  postXAmzTargetAWSEventsCreateApiDestination: t.procedure
    .input(CreateApiDestinationRequestSchema)
    .output(CreateApiDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
