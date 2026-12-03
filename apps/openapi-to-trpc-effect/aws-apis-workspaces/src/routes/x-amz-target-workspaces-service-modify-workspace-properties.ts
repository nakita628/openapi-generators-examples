import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ModifyWorkspacePropertiesRequestSchema,
  ModifyWorkspacePropertiesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceModifyWorkspacePropertiesRouter = t.router({
  postXAmzTargetWorkspacesServiceModifyWorkspaceProperties: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyWorkspacePropertiesRequestSchema))
    .output(Schema.toStandardSchemaV1(ModifyWorkspacePropertiesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
