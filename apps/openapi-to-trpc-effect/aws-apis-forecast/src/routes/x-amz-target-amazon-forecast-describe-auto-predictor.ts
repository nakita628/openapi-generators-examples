import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeAutoPredictorRequestSchema,
  DescribeAutoPredictorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribeAutoPredictorRouter = t.router({
  postXAmzTargetAmazonForecastDescribeAutoPredictor: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAutoPredictorRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAutoPredictorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
