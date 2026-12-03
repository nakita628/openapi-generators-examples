import { initTRPC, TRPCError } from '@trpc/server'
import { RestoreWorkspaceRequestSchema, RestoreWorkspaceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceRestoreWorkspaceRouter = t.router({
  postXAmzTargetWorkspacesServiceRestoreWorkspace: t.procedure
    .input(RestoreWorkspaceRequestSchema)
    .output(RestoreWorkspaceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
