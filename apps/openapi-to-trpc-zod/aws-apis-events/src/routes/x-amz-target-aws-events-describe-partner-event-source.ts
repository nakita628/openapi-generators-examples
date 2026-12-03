import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribePartnerEventSourceRequestSchema,
  DescribePartnerEventSourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDescribePartnerEventSourceRouter = t.router({
  postXAmzTargetAWSEventsDescribePartnerEventSource: t.procedure
    .input(DescribePartnerEventSourceRequestSchema)
    .output(DescribePartnerEventSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
