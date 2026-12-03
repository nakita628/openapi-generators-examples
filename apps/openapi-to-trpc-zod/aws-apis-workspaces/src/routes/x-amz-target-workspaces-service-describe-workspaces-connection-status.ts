import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeWorkspacesConnectionStatusRequestSchema,
  DescribeWorkspacesConnectionStatusResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatusRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatus: t.procedure
    .input(DescribeWorkspacesConnectionStatusRequestSchema)
    .output(DescribeWorkspacesConnectionStatusResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
