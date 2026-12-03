import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchDeleteFeaturedResultsSetRequestSchema,
  BatchDeleteFeaturedResultsSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceBatchDeleteFeaturedResultsSetRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceBatchDeleteFeaturedResultsSet: t.procedure
    .input(BatchDeleteFeaturedResultsSetRequestSchema)
    .output(BatchDeleteFeaturedResultsSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
