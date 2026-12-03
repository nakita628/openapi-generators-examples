import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ClassifyDocumentRequestSchema, ClassifyDocumentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ClassifyDocumentRouter = t.router({
  postXAmzTargetComprehend20171127ClassifyDocument: t.procedure
    .input(Schema.toStandardSchemaV1(ClassifyDocumentRequestSchema))
    .output(Schema.toStandardSchemaV1(ClassifyDocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
