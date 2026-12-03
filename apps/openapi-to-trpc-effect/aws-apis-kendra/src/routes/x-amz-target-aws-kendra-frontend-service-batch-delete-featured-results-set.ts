import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchDeleteFeaturedResultsSetRequestSchema,
  BatchDeleteFeaturedResultsSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceBatchDeleteFeaturedResultsSetRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceBatchDeleteFeaturedResultsSet: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteFeaturedResultsSetRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchDeleteFeaturedResultsSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
