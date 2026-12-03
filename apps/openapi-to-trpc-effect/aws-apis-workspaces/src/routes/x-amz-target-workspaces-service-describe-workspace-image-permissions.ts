import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeWorkspaceImagePermissionsRequestSchema,
  DescribeWorkspaceImagePermissionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissionsRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissions: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeWorkspaceImagePermissionsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeWorkspaceImagePermissionsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
