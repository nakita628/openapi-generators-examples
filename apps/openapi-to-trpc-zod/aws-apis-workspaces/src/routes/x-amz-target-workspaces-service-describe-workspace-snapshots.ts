import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeWorkspaceSnapshotsRequestSchema,
  DescribeWorkspaceSnapshotsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeWorkspaceSnapshotsRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeWorkspaceSnapshots: t.procedure
    .input(DescribeWorkspaceSnapshotsRequestSchema)
    .output(DescribeWorkspaceSnapshotsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
