import { initTRPC, TRPCError } from '@trpc/server'
import { CreateEvaluationInputSchema, CreateEvaluationOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212CreateEvaluationRouter = t.router({
  postXAmzTargetAmazonML20141212CreateEvaluation: t.procedure
    .input(CreateEvaluationInputSchema)
    .output(CreateEvaluationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
