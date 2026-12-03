import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartExpenseAnalysisRequestSchema,
  StartExpenseAnalysisResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractStartExpenseAnalysisRouter = t.router({
  postXAmzTargetTextractStartExpenseAnalysis: t.procedure
    .input(StartExpenseAnalysisRequestSchema)
    .output(StartExpenseAnalysisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
