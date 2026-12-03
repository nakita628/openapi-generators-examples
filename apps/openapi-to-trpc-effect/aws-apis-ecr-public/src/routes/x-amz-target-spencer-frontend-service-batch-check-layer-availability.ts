import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchCheckLayerAvailabilityRequestSchema,
  BatchCheckLayerAvailabilityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceBatchCheckLayerAvailabilityRouter = t.router({
  postXAmzTargetSpencerFrontendServiceBatchCheckLayerAvailability: t.procedure
    .input(Schema.toStandardSchemaV1(BatchCheckLayerAvailabilityRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchCheckLayerAvailabilityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
