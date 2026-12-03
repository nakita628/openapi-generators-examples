import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeLoadBasedAutoScalingRequestSchema,
  DescribeLoadBasedAutoScalingResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeLoadBasedAutoScalingRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeLoadBasedAutoScaling: t.procedure
    .input(DescribeLoadBasedAutoScalingRequestSchema)
    .output(DescribeLoadBasedAutoScalingResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
