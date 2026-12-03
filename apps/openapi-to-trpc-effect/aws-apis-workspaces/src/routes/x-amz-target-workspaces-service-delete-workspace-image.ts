import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteWorkspaceImageRequestSchema, DeleteWorkspaceImageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDeleteWorkspaceImageRouter = t.router({
  postXAmzTargetWorkspacesServiceDeleteWorkspaceImage: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteWorkspaceImageRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteWorkspaceImageResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
