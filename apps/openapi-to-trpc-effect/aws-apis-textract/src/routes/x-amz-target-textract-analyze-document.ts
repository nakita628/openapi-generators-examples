import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AnalyzeDocumentRequestSchema, AnalyzeDocumentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractAnalyzeDocumentRouter = t.router({
  postXAmzTargetTextractAnalyzeDocument: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyzeDocumentRequestSchema))
    .output(Schema.toStandardSchemaV1(AnalyzeDocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
