import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeFlywheelRequestSchema, DescribeFlywheelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeFlywheelRouter = t.router({
  postXAmzTargetComprehend20171127DescribeFlywheel: t.procedure
    .input(DescribeFlywheelRequestSchema)
    .output(DescribeFlywheelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
