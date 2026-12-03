import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ModifyWorkspaceStateRequestSchema, ModifyWorkspaceStateResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceModifyWorkspaceStateRouter = t.router({
  postXAmzTargetWorkspacesServiceModifyWorkspaceState: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyWorkspaceStateRequestSchema))
    .output(Schema.toStandardSchemaV1(ModifyWorkspaceStateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
