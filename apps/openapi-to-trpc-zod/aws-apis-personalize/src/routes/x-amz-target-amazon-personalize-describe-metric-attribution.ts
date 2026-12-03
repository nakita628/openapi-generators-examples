import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeMetricAttributionRequestSchema,
  DescribeMetricAttributionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeMetricAttributionRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeMetricAttribution: t.procedure
    .input(DescribeMetricAttributionRequestSchema)
    .output(DescribeMetricAttributionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
