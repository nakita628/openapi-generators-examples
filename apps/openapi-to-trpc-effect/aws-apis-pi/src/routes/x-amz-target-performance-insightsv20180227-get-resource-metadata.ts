import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetResourceMetadataRequestSchema, GetResourceMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPerformanceInsightsv20180227GetResourceMetadataRouter = t.router({
  postXAmzTargetPerformanceInsightsv20180227GetResourceMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(GetResourceMetadataRequestSchema))
    .output(Schema.toStandardSchemaV1(GetResourceMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
