import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchDeleteDocumentRequestSchema, BatchDeleteDocumentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceBatchDeleteDocumentRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceBatchDeleteDocument: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteDocumentRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchDeleteDocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
