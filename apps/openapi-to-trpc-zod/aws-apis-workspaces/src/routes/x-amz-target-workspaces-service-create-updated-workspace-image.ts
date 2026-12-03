import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateUpdatedWorkspaceImageRequestSchema,
  CreateUpdatedWorkspaceImageResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImageRouter = t.router({
  postXAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImage: t.procedure
    .input(CreateUpdatedWorkspaceImageRequestSchema)
    .output(CreateUpdatedWorkspaceImageResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
