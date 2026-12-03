import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteWorkspaceImageRequestSchema, DeleteWorkspaceImageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDeleteWorkspaceImageRouter = t.router({
  postXAmzTargetWorkspacesServiceDeleteWorkspaceImage: t.procedure
    .input(DeleteWorkspaceImageRequestSchema)
    .output(DeleteWorkspaceImageResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
