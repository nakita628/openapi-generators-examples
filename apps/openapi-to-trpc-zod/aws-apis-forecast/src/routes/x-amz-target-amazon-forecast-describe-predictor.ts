import { initTRPC, TRPCError } from '@trpc/server'
import { DescribePredictorRequestSchema, DescribePredictorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribePredictorRouter = t.router({
  postXAmzTargetAmazonForecastDescribePredictor: t.procedure
    .input(DescribePredictorRequestSchema)
    .output(DescribePredictorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
