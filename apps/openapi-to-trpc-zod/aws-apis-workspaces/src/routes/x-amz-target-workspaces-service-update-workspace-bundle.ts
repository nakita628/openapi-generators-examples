import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateWorkspaceBundleRequestSchema,
  UpdateWorkspaceBundleResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceUpdateWorkspaceBundleRouter = t.router({
  postXAmzTargetWorkspacesServiceUpdateWorkspaceBundle: t.procedure
    .input(UpdateWorkspaceBundleRequestSchema)
    .output(UpdateWorkspaceBundleResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
