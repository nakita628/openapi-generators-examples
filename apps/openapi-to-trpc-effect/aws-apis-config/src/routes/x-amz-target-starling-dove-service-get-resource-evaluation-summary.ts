import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetResourceEvaluationSummaryRequestSchema,
  GetResourceEvaluationSummaryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetResourceEvaluationSummaryRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetResourceEvaluationSummary: t.procedure
    .input(Schema.toStandardSchemaV1(GetResourceEvaluationSummaryRequestSchema))
    .output(Schema.toStandardSchemaV1(GetResourceEvaluationSummaryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
