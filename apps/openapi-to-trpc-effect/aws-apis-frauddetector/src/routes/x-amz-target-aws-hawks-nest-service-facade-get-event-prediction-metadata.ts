import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetEventPredictionMetadataRequestSchema,
  GetEventPredictionMetadataResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetEventPredictionMetadataRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetEventPredictionMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(GetEventPredictionMetadataRequestSchema))
    .output(Schema.toStandardSchemaV1(GetEventPredictionMetadataResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
