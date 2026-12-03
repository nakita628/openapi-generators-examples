import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeAutoPredictorRequestSchema,
  DescribeAutoPredictorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribeAutoPredictorRouter = t.router({
  postXAmzTargetAmazonForecastDescribeAutoPredictor: t.procedure
    .input(DescribeAutoPredictorRequestSchema)
    .output(DescribeAutoPredictorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
