import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeDeploymentsRequestSchema, DescribeDeploymentsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeDeploymentsRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeDeployments: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDeploymentsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDeploymentsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
