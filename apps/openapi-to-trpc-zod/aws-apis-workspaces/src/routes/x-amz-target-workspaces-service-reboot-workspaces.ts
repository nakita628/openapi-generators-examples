import { initTRPC, TRPCError } from '@trpc/server'
import { RebootWorkspacesRequestSchema, RebootWorkspacesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceRebootWorkspacesRouter = t.router({
  postXAmzTargetWorkspacesServiceRebootWorkspaces: t.procedure
    .input(RebootWorkspacesRequestSchema)
    .output(RebootWorkspacesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
