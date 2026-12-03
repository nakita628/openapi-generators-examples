import { initTRPC, TRPCError } from '@trpc/server'
import { StartWorkspacesRequestSchema, StartWorkspacesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceStartWorkspacesRouter = t.router({
  postXAmzTargetWorkspacesServiceStartWorkspaces: t.procedure
    .input(StartWorkspacesRequestSchema)
    .output(StartWorkspacesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
