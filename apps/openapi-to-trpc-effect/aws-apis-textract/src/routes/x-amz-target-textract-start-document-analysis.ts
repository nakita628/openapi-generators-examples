import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartDocumentAnalysisRequestSchema,
  StartDocumentAnalysisResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractStartDocumentAnalysisRouter = t.router({
  postXAmzTargetTextractStartDocumentAnalysis: t.procedure
    .input(Schema.toStandardSchemaV1(StartDocumentAnalysisRequestSchema))
    .output(Schema.toStandardSchemaV1(StartDocumentAnalysisResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
