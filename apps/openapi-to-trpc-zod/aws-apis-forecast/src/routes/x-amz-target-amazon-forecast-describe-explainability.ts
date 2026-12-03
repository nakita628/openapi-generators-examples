import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeExplainabilityRequestSchema,
  DescribeExplainabilityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribeExplainabilityRouter = t.router({
  postXAmzTargetAmazonForecastDescribeExplainability: t.procedure
    .input(DescribeExplainabilityRequestSchema)
    .output(DescribeExplainabilityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
