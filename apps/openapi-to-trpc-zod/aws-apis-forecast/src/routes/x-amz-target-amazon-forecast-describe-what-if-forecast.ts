import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeWhatIfForecastRequestSchema,
  DescribeWhatIfForecastResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribeWhatIfForecastRouter = t.router({
  postXAmzTargetAmazonForecastDescribeWhatIfForecast: t.procedure
    .input(DescribeWhatIfForecastRequestSchema)
    .output(DescribeWhatIfForecastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
