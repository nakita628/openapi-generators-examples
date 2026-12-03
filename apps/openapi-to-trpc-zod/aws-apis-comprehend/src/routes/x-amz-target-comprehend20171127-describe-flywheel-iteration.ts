import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeFlywheelIterationRequestSchema,
  DescribeFlywheelIterationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeFlywheelIterationRouter = t.router({
  postXAmzTargetComprehend20171127DescribeFlywheelIteration: t.procedure
    .input(DescribeFlywheelIterationRequestSchema)
    .output(DescribeFlywheelIterationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
