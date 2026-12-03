import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeWorkspaceImagePermissionsRequestSchema,
  DescribeWorkspaceImagePermissionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissionsRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissions: t.procedure
    .input(DescribeWorkspaceImagePermissionsRequestSchema)
    .output(DescribeWorkspaceImagePermissionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
