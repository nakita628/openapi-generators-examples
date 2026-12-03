import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeDeploymentsRequestSchema, DescribeDeploymentsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeDeploymentsRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeDeployments: t.procedure
    .input(DescribeDeploymentsRequestSchema)
    .output(DescribeDeploymentsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
