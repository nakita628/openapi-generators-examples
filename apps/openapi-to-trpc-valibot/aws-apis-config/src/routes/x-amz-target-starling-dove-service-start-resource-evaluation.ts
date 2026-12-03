import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartResourceEvaluationRequestSchema,
  StartResourceEvaluationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceStartResourceEvaluationRouter = t.router({
  postXAmzTargetStarlingDoveServiceStartResourceEvaluation: t.procedure
    .input(StartResourceEvaluationRequestSchema)
    .output(StartResourceEvaluationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
