import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteDocumentClassifierRequestSchema,
  DeleteDocumentClassifierResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DeleteDocumentClassifierRouter = t.router({
  postXAmzTargetComprehend20171127DeleteDocumentClassifier: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDocumentClassifierRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDocumentClassifierResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
