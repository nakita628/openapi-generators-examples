import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CopyWorkspaceImageRequestSchema, CopyWorkspaceImageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceCopyWorkspaceImageRouter = t.router({
  postXAmzTargetWorkspacesServiceCopyWorkspaceImage: t.procedure
    .input(Schema.toStandardSchemaV1(CopyWorkspaceImageRequestSchema))
    .output(Schema.toStandardSchemaV1(CopyWorkspaceImageResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
