import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchPutDocumentRequestSchema, BatchPutDocumentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceBatchPutDocumentRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceBatchPutDocument: t.procedure
    .input(Schema.toStandardSchemaV1(BatchPutDocumentRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchPutDocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
