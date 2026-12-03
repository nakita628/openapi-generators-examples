import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartDocumentAnalysisRequestSchema,
  StartDocumentAnalysisResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractStartDocumentAnalysisRouter = t.router({
  postXAmzTargetTextractStartDocumentAnalysis: t.procedure
    .input(StartDocumentAnalysisRequestSchema)
    .output(StartDocumentAnalysisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
