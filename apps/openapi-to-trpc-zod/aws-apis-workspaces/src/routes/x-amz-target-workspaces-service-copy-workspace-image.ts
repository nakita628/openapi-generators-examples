import { initTRPC, TRPCError } from '@trpc/server'
import { CopyWorkspaceImageRequestSchema, CopyWorkspaceImageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceCopyWorkspaceImageRouter = t.router({
  postXAmzTargetWorkspacesServiceCopyWorkspaceImage: t.procedure
    .input(CopyWorkspaceImageRequestSchema)
    .output(CopyWorkspaceImageResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
