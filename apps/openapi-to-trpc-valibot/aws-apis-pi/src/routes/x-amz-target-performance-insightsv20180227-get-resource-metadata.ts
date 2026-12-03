import { initTRPC, TRPCError } from '@trpc/server'
import { GetResourceMetadataRequestSchema, GetResourceMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPerformanceInsightsv20180227GetResourceMetadataRouter = t.router({
  postXAmzTargetPerformanceInsightsv20180227GetResourceMetadata: t.procedure
    .input(GetResourceMetadataRequestSchema)
    .output(GetResourceMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
