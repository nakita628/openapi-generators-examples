import { initTRPC, TRPCError } from '@trpc/server'
import { ImportWorkspaceImageRequestSchema, ImportWorkspaceImageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceImportWorkspaceImageRouter = t.router({
  postXAmzTargetWorkspacesServiceImportWorkspaceImage: t.procedure
    .input(ImportWorkspaceImageRequestSchema)
    .output(ImportWorkspaceImageResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
