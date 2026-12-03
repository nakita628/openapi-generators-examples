import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeConnectionRequestSchema, DescribeConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDescribeConnectionRouter = t.router({
  postXAmzTargetAWSEventsDescribeConnection: t.procedure
    .input(DescribeConnectionRequestSchema)
    .output(DescribeConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
