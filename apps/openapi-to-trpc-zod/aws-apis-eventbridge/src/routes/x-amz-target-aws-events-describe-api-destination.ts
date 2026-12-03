import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeApiDestinationRequestSchema,
  DescribeApiDestinationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDescribeApiDestinationRouter = t.router({
  postXAmzTargetAWSEventsDescribeApiDestination: t.procedure
    .input(DescribeApiDestinationRequestSchema)
    .output(DescribeApiDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
