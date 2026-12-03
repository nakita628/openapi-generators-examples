import { initTRPC, TRPCError } from '@trpc/server'
import { StopWorkspacesRequestSchema, StopWorkspacesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceStopWorkspacesRouter = t.router({
  postXAmzTargetWorkspacesServiceStopWorkspaces: t.procedure
    .input(StopWorkspacesRequestSchema)
    .output(StopWorkspacesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
