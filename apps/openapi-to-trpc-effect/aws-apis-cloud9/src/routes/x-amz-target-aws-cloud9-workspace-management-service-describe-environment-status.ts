import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeEnvironmentStatusRequestSchema,
  DescribeEnvironmentStatusResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatusRouter =
  t.router({
    postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatus: t.procedure
      .input(Schema.toStandardSchemaV1(DescribeEnvironmentStatusRequestSchema))
      .output(Schema.toStandardSchemaV1(DescribeEnvironmentStatusResultSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
