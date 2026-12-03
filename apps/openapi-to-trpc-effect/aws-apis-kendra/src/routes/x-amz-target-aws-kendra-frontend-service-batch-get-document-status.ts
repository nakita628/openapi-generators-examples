import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchGetDocumentStatusRequestSchema,
  BatchGetDocumentStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceBatchGetDocumentStatusRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceBatchGetDocumentStatus: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetDocumentStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchGetDocumentStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
