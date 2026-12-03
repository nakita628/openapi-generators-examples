import { initTRPC, TRPCError } from '@trpc/server'
import {
  ModifySelfservicePermissionsRequestSchema,
  ModifySelfservicePermissionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceModifySelfservicePermissionsRouter = t.router({
  postXAmzTargetWorkspacesServiceModifySelfservicePermissions: t.procedure
    .input(ModifySelfservicePermissionsRequestSchema)
    .output(ModifySelfservicePermissionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
