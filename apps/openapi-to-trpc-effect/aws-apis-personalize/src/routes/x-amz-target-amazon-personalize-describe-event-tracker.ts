import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeEventTrackerRequestSchema,
  DescribeEventTrackerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeEventTrackerRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeEventTracker: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEventTrackerRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEventTrackerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
