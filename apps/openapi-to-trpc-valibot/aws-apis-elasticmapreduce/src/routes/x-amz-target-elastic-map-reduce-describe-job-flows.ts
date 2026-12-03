import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeJobFlowsInputSchema, DescribeJobFlowsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceDescribeJobFlowsRouter = t.router({
  postXAmzTargetElasticMapReduceDescribeJobFlows: t.procedure
    .input(DescribeJobFlowsInputSchema)
    .output(DescribeJobFlowsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
