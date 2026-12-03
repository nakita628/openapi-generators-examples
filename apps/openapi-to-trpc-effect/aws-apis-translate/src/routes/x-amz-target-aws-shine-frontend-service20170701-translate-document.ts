import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TranslateDocumentRequestSchema, TranslateDocumentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701TranslateDocumentRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701TranslateDocument: t.procedure
    .input(Schema.toStandardSchemaV1(TranslateDocumentRequestSchema))
    .output(Schema.toStandardSchemaV1(TranslateDocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
