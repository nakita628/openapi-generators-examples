import { initTRPC, TRPCError } from '@trpc/server'
import { CreatePredictorRequestSchema, CreatePredictorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreatePredictorRouter = t.router({
  postXAmzTargetAmazonForecastCreatePredictor: t.procedure
    .input(CreatePredictorRequestSchema)
    .output(CreatePredictorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
