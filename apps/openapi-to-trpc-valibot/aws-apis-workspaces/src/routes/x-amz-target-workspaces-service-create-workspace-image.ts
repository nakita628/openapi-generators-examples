import { initTRPC, TRPCError } from '@trpc/server'
import { CreateWorkspaceImageRequestSchema, CreateWorkspaceImageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceCreateWorkspaceImageRouter = t.router({
  postXAmzTargetWorkspacesServiceCreateWorkspaceImage: t.procedure
    .input(CreateWorkspaceImageRequestSchema)
    .output(CreateWorkspaceImageResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
