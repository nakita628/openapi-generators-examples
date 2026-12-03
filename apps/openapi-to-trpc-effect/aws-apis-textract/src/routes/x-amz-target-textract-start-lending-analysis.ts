import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartLendingAnalysisRequestSchema,
  StartLendingAnalysisResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractStartLendingAnalysisRouter = t.router({
  postXAmzTargetTextractStartLendingAnalysis: t.procedure
    .input(Schema.toStandardSchemaV1(StartLendingAnalysisRequestSchema))
    .output(Schema.toStandardSchemaV1(StartLendingAnalysisResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
