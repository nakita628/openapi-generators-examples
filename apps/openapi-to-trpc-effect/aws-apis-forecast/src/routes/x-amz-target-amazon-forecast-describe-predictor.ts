import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribePredictorRequestSchema, DescribePredictorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribePredictorRouter = t.router({
  postXAmzTargetAmazonForecastDescribePredictor: t.procedure
    .input(Schema.toStandardSchemaV1(DescribePredictorRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribePredictorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
