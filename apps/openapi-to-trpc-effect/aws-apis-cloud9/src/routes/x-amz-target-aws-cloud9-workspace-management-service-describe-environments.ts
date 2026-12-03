import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeEnvironmentsRequestSchema, DescribeEnvironmentsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentsRouter = t.router({
  postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironments: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEnvironmentsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEnvironmentsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
