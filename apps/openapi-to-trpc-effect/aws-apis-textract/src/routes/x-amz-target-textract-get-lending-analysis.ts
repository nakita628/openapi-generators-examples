import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetLendingAnalysisRequestSchema, GetLendingAnalysisResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractGetLendingAnalysisRouter = t.router({
  postXAmzTargetTextractGetLendingAnalysis: t.procedure
    .input(Schema.toStandardSchemaV1(GetLendingAnalysisRequestSchema))
    .output(Schema.toStandardSchemaV1(GetLendingAnalysisResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
