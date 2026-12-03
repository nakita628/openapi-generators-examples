import { initTRPC, TRPCError } from '@trpc/server'
import { RebuildWorkspacesRequestSchema, RebuildWorkspacesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceRebuildWorkspacesRouter = t.router({
  postXAmzTargetWorkspacesServiceRebuildWorkspaces: t.procedure
    .input(RebuildWorkspacesRequestSchema)
    .output(RebuildWorkspacesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
