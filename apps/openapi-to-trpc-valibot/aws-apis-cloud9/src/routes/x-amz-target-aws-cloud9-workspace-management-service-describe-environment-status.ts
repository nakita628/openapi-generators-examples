import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeEnvironmentStatusRequestSchema,
  DescribeEnvironmentStatusResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatusRouter =
  t.router({
    postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatus: t.procedure
      .input(DescribeEnvironmentStatusRequestSchema)
      .output(DescribeEnvironmentStatusResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
