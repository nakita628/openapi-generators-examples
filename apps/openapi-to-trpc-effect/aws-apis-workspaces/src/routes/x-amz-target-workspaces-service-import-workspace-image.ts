import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportWorkspaceImageRequestSchema, ImportWorkspaceImageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceImportWorkspaceImageRouter = t.router({
  postXAmzTargetWorkspacesServiceImportWorkspaceImage: t.procedure
    .input(Schema.toStandardSchemaV1(ImportWorkspaceImageRequestSchema))
    .output(Schema.toStandardSchemaV1(ImportWorkspaceImageResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
