import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeWorkspaceSnapshotsRequestSchema,
  DescribeWorkspaceSnapshotsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeWorkspaceSnapshotsRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeWorkspaceSnapshots: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeWorkspaceSnapshotsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeWorkspaceSnapshotsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
