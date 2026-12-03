import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeMetricAttributionRequestSchema,
  DescribeMetricAttributionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeMetricAttributionRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeMetricAttribution: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeMetricAttributionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeMetricAttributionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
