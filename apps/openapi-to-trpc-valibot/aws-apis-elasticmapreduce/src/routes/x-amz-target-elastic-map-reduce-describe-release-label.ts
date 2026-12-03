import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeReleaseLabelInputSchema, DescribeReleaseLabelOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceDescribeReleaseLabelRouter = t.router({
  postXAmzTargetElasticMapReduceDescribeReleaseLabel: t.procedure
    .input(DescribeReleaseLabelInputSchema)
    .output(DescribeReleaseLabelOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
