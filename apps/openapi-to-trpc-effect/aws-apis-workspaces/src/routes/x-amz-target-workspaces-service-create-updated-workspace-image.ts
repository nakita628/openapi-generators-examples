import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateUpdatedWorkspaceImageRequestSchema,
  CreateUpdatedWorkspaceImageResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImageRouter = t.router({
  postXAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImage: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUpdatedWorkspaceImageRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateUpdatedWorkspaceImageResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
