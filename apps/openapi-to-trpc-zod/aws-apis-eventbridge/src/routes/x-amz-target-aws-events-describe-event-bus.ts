import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeEventBusRequestSchema, DescribeEventBusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDescribeEventBusRouter = t.router({
  postXAmzTargetAWSEventsDescribeEventBus: t.procedure
    .input(DescribeEventBusRequestSchema)
    .output(DescribeEventBusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
