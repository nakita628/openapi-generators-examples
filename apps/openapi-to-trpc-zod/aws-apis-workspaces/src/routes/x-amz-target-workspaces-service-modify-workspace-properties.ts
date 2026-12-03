import { initTRPC, TRPCError } from '@trpc/server'
import {
  ModifyWorkspacePropertiesRequestSchema,
  ModifyWorkspacePropertiesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceModifyWorkspacePropertiesRouter = t.router({
  postXAmzTargetWorkspacesServiceModifyWorkspaceProperties: t.procedure
    .input(ModifyWorkspacePropertiesRequestSchema)
    .output(ModifyWorkspacePropertiesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
