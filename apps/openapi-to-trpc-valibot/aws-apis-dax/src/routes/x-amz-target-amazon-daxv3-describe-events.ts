import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeEventsRequestSchema, DescribeEventsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3DescribeEventsRouter = t.router({
  postXAmzTargetAmazonDAXV3DescribeEvents: t.procedure
    .input(DescribeEventsRequestSchema)
    .output(DescribeEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
