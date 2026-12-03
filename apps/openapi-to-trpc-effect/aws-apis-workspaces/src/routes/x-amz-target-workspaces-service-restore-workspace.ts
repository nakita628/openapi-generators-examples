import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RestoreWorkspaceRequestSchema, RestoreWorkspaceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceRestoreWorkspaceRouter = t.router({
  postXAmzTargetWorkspacesServiceRestoreWorkspace: t.procedure
    .input(Schema.toStandardSchemaV1(RestoreWorkspaceRequestSchema))
    .output(Schema.toStandardSchemaV1(RestoreWorkspaceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
