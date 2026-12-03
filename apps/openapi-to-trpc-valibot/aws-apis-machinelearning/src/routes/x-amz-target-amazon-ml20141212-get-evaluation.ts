import { initTRPC, TRPCError } from '@trpc/server'
import { GetEvaluationInputSchema, GetEvaluationOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212GetEvaluationRouter = t.router({
  postXAmzTargetAmazonML20141212GetEvaluation: t.procedure
    .input(GetEvaluationInputSchema)
    .output(GetEvaluationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
