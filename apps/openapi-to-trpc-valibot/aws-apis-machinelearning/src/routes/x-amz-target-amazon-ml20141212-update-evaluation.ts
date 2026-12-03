import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateEvaluationInputSchema, UpdateEvaluationOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212UpdateEvaluationRouter = t.router({
  postXAmzTargetAmazonML20141212UpdateEvaluation: t.procedure
    .input(UpdateEvaluationInputSchema)
    .output(UpdateEvaluationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
