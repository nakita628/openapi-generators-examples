import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartDocumentClassificationJobRequestSchema,
  StartDocumentClassificationJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StartDocumentClassificationJobRouter = t.router({
  postXAmzTargetComprehend20171127StartDocumentClassificationJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartDocumentClassificationJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartDocumentClassificationJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
