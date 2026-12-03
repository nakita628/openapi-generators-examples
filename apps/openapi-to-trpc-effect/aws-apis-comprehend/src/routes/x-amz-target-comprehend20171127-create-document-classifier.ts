import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDocumentClassifierRequestSchema,
  CreateDocumentClassifierResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127CreateDocumentClassifierRouter = t.router({
  postXAmzTargetComprehend20171127CreateDocumentClassifier: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDocumentClassifierRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDocumentClassifierResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
