import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AnalyzeExpenseRequestSchema, AnalyzeExpenseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractAnalyzeExpenseRouter = t.router({
  postXAmzTargetTextractAnalyzeExpense: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyzeExpenseRequestSchema))
    .output(Schema.toStandardSchemaV1(AnalyzeExpenseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
