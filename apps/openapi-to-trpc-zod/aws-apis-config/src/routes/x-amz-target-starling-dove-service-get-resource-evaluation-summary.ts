import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetResourceEvaluationSummaryRequestSchema,
  GetResourceEvaluationSummaryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetResourceEvaluationSummaryRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetResourceEvaluationSummary: t.procedure
    .input(GetResourceEvaluationSummaryRequestSchema)
    .output(GetResourceEvaluationSummaryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
