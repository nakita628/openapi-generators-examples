import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateConnectionAliasPermissionRequestSchema,
  UpdateConnectionAliasPermissionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceUpdateConnectionAliasPermissionRouter = t.router({
  postXAmzTargetWorkspacesServiceUpdateConnectionAliasPermission: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateConnectionAliasPermissionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateConnectionAliasPermissionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
