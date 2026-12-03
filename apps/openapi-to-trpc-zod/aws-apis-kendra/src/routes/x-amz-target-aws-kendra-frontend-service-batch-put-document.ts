import { initTRPC, TRPCError } from '@trpc/server'
import { BatchPutDocumentRequestSchema, BatchPutDocumentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceBatchPutDocumentRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceBatchPutDocument: t.procedure
    .input(BatchPutDocumentRequestSchema)
    .output(BatchPutDocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
