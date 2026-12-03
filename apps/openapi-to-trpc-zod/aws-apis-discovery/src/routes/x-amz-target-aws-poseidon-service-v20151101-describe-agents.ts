import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeAgentsRequestSchema, DescribeAgentsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DescribeAgentsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101DescribeAgents: t.procedure
    .input(DescribeAgentsRequestSchema)
    .output(DescribeAgentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
