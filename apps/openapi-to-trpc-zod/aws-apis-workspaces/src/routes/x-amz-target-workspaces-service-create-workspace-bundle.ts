import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateWorkspaceBundleRequestSchema,
  CreateWorkspaceBundleResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceCreateWorkspaceBundleRouter = t.router({
  postXAmzTargetWorkspacesServiceCreateWorkspaceBundle: t.procedure
    .input(CreateWorkspaceBundleRequestSchema)
    .output(CreateWorkspaceBundleResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
