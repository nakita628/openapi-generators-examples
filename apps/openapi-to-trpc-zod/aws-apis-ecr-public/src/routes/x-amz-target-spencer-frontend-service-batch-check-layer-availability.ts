import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchCheckLayerAvailabilityRequestSchema,
  BatchCheckLayerAvailabilityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceBatchCheckLayerAvailabilityRouter = t.router({
  postXAmzTargetSpencerFrontendServiceBatchCheckLayerAvailability: t.procedure
    .input(BatchCheckLayerAvailabilityRequestSchema)
    .output(BatchCheckLayerAvailabilityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
