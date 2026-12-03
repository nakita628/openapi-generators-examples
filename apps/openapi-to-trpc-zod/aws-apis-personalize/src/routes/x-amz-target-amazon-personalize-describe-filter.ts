import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeFilterRequestSchema, DescribeFilterResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeFilterRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeFilter: t.procedure
    .input(DescribeFilterRequestSchema)
    .output(DescribeFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
