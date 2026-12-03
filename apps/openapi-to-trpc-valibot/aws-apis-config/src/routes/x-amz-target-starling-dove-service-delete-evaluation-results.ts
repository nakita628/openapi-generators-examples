import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteEvaluationResultsRequestSchema,
  DeleteEvaluationResultsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteEvaluationResultsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteEvaluationResults: t.procedure
    .input(DeleteEvaluationResultsRequestSchema)
    .output(DeleteEvaluationResultsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
