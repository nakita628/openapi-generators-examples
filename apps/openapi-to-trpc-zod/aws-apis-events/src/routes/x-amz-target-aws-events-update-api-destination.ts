import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateApiDestinationRequestSchema,
  UpdateApiDestinationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsUpdateApiDestinationRouter = t.router({
  postXAmzTargetAWSEventsUpdateApiDestination: t.procedure
    .input(UpdateApiDestinationRequestSchema)
    .output(UpdateApiDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
