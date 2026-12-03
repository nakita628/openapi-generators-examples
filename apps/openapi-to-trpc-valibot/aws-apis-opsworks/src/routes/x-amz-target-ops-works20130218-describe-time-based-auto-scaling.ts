import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeTimeBasedAutoScalingRequestSchema,
  DescribeTimeBasedAutoScalingResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeTimeBasedAutoScalingRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeTimeBasedAutoScaling: t.procedure
    .input(DescribeTimeBasedAutoScalingRequestSchema)
    .output(DescribeTimeBasedAutoScalingResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
