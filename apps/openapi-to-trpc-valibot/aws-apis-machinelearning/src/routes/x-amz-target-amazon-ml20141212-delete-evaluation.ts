import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteEvaluationInputSchema, DeleteEvaluationOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212DeleteEvaluationRouter = t.router({
  postXAmzTargetAmazonML20141212DeleteEvaluation: t.procedure
    .input(DeleteEvaluationInputSchema)
    .output(DeleteEvaluationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
