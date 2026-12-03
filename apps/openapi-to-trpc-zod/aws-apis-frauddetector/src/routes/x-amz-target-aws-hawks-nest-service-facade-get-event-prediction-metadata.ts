import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetEventPredictionMetadataRequestSchema,
  GetEventPredictionMetadataResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetEventPredictionMetadataRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetEventPredictionMetadata: t.procedure
    .input(GetEventPredictionMetadataRequestSchema)
    .output(GetEventPredictionMetadataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
