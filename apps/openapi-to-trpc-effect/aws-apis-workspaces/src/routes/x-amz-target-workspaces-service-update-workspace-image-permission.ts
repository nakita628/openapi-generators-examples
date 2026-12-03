import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateWorkspaceImagePermissionRequestSchema,
  UpdateWorkspaceImagePermissionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceUpdateWorkspaceImagePermissionRouter = t.router({
  postXAmzTargetWorkspacesServiceUpdateWorkspaceImagePermission: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateWorkspaceImagePermissionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateWorkspaceImagePermissionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
