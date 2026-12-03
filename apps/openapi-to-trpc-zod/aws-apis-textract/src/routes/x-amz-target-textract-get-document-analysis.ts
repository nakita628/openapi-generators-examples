import { initTRPC, TRPCError } from '@trpc/server'
import { GetDocumentAnalysisRequestSchema, GetDocumentAnalysisResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractGetDocumentAnalysisRouter = t.router({
  postXAmzTargetTextractGetDocumentAnalysis: t.procedure
    .input(GetDocumentAnalysisRequestSchema)
    .output(GetDocumentAnalysisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
