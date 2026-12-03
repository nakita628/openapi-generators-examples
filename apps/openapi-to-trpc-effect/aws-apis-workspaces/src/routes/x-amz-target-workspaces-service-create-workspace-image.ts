import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateWorkspaceImageRequestSchema, CreateWorkspaceImageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceCreateWorkspaceImageRouter = t.router({
  postXAmzTargetWorkspacesServiceCreateWorkspaceImage: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWorkspaceImageRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateWorkspaceImageResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
