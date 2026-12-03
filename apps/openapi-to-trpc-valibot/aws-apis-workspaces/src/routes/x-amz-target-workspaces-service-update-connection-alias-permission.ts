import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateConnectionAliasPermissionRequestSchema,
  UpdateConnectionAliasPermissionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceUpdateConnectionAliasPermissionRouter = t.router({
  postXAmzTargetWorkspacesServiceUpdateConnectionAliasPermission: t.procedure
    .input(UpdateConnectionAliasPermissionRequestSchema)
    .output(UpdateConnectionAliasPermissionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
