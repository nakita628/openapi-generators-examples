import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetLendingAnalysisSummaryRequestSchema,
  GetLendingAnalysisSummaryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractGetLendingAnalysisSummaryRouter = t.router({
  postXAmzTargetTextractGetLendingAnalysisSummary: t.procedure
    .input(Schema.toStandardSchemaV1(GetLendingAnalysisSummaryRequestSchema))
    .output(Schema.toStandardSchemaV1(GetLendingAnalysisSummaryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
