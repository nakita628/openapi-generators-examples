import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ModifyWorkspaceCreationPropertiesRequestSchema,
  ModifyWorkspaceCreationPropertiesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceModifyWorkspaceCreationPropertiesRouter = t.router({
  postXAmzTargetWorkspacesServiceModifyWorkspaceCreationProperties: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyWorkspaceCreationPropertiesRequestSchema))
    .output(Schema.toStandardSchemaV1(ModifyWorkspaceCreationPropertiesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
