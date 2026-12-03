import { initTRPC, TRPCError } from '@trpc/server'
import { PredictInputSchema, PredictOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212PredictRouter = t.router({
  postXAmzTargetAmazonML20141212Predict: t.procedure
    .input(PredictInputSchema)
    .output(PredictOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
