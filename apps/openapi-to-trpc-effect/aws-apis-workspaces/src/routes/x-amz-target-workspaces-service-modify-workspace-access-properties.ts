import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ModifyWorkspaceAccessPropertiesRequestSchema,
  ModifyWorkspaceAccessPropertiesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceModifyWorkspaceAccessPropertiesRouter = t.router({
  postXAmzTargetWorkspacesServiceModifyWorkspaceAccessProperties: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyWorkspaceAccessPropertiesRequestSchema))
    .output(Schema.toStandardSchemaV1(ModifyWorkspaceAccessPropertiesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
