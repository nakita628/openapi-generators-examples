import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDocumentAnalysisRequestSchema, GetDocumentAnalysisResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractGetDocumentAnalysisRouter = t.router({
  postXAmzTargetTextractGetDocumentAnalysis: t.procedure
    .input(Schema.toStandardSchemaV1(GetDocumentAnalysisRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDocumentAnalysisResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
