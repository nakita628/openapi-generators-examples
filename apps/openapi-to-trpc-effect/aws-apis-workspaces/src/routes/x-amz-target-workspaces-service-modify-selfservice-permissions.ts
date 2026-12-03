import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ModifySelfservicePermissionsRequestSchema,
  ModifySelfservicePermissionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceModifySelfservicePermissionsRouter = t.router({
  postXAmzTargetWorkspacesServiceModifySelfservicePermissions: t.procedure
    .input(Schema.toStandardSchemaV1(ModifySelfservicePermissionsRequestSchema))
    .output(Schema.toStandardSchemaV1(ModifySelfservicePermissionsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
