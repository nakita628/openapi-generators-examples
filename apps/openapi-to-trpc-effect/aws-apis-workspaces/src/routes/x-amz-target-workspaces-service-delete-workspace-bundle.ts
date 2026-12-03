import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteWorkspaceBundleRequestSchema,
  DeleteWorkspaceBundleResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDeleteWorkspaceBundleRouter = t.router({
  postXAmzTargetWorkspacesServiceDeleteWorkspaceBundle: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteWorkspaceBundleRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteWorkspaceBundleResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
