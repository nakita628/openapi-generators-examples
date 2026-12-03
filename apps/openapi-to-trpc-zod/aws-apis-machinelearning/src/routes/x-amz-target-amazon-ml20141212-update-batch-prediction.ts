import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateBatchPredictionInputSchema, UpdateBatchPredictionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212UpdateBatchPredictionRouter = t.router({
  postXAmzTargetAmazonML20141212UpdateBatchPrediction: t.procedure
    .input(UpdateBatchPredictionInputSchema)
    .output(UpdateBatchPredictionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
