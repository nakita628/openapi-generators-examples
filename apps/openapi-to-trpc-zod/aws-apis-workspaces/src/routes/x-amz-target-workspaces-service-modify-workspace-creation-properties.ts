import { initTRPC, TRPCError } from '@trpc/server'
import {
  ModifyWorkspaceCreationPropertiesRequestSchema,
  ModifyWorkspaceCreationPropertiesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceModifyWorkspaceCreationPropertiesRouter = t.router({
  postXAmzTargetWorkspacesServiceModifyWorkspaceCreationProperties: t.procedure
    .input(ModifyWorkspaceCreationPropertiesRequestSchema)
    .output(ModifyWorkspaceCreationPropertiesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
