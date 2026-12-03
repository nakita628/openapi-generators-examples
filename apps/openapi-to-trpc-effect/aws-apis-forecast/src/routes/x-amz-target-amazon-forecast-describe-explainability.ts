import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeExplainabilityRequestSchema,
  DescribeExplainabilityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribeExplainabilityRouter = t.router({
  postXAmzTargetAmazonForecastDescribeExplainability: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeExplainabilityRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeExplainabilityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
