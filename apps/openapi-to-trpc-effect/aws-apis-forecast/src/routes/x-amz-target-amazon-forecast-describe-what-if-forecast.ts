import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeWhatIfForecastRequestSchema,
  DescribeWhatIfForecastResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribeWhatIfForecastRouter = t.router({
  postXAmzTargetAmazonForecastDescribeWhatIfForecast: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeWhatIfForecastRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeWhatIfForecastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
