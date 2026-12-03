import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartExpenseAnalysisRequestSchema,
  StartExpenseAnalysisResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractStartExpenseAnalysisRouter = t.router({
  postXAmzTargetTextractStartExpenseAnalysis: t.procedure
    .input(Schema.toStandardSchemaV1(StartExpenseAnalysisRequestSchema))
    .output(Schema.toStandardSchemaV1(StartExpenseAnalysisResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
