import { initTRPC, TRPCError } from '@trpc/server'
import { CreateWorkspacesRequestSchema, CreateWorkspacesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceCreateWorkspacesRouter = t.router({
  postXAmzTargetWorkspacesServiceCreateWorkspaces: t.procedure
    .input(CreateWorkspacesRequestSchema)
    .output(CreateWorkspacesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
