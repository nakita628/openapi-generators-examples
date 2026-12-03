import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartConfigRulesEvaluationRequestSchema,
  StartConfigRulesEvaluationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceStartConfigRulesEvaluationRouter = t.router({
  postXAmzTargetStarlingDoveServiceStartConfigRulesEvaluation: t.procedure
    .input(StartConfigRulesEvaluationRequestSchema)
    .output(StartConfigRulesEvaluationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
