import { initTRPC, TRPCError } from '@trpc/server'
import { GetBatchPredictionInputSchema, GetBatchPredictionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212GetBatchPredictionRouter = t.router({
  postXAmzTargetAmazonML20141212GetBatchPrediction: t.procedure
    .input(GetBatchPredictionInputSchema)
    .output(GetBatchPredictionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
