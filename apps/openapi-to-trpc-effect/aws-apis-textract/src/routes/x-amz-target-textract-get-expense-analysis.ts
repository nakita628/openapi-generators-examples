import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetExpenseAnalysisRequestSchema, GetExpenseAnalysisResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractGetExpenseAnalysisRouter = t.router({
  postXAmzTargetTextractGetExpenseAnalysis: t.procedure
    .input(Schema.toStandardSchemaV1(GetExpenseAnalysisRequestSchema))
    .output(Schema.toStandardSchemaV1(GetExpenseAnalysisResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
