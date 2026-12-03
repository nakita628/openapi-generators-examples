import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateWorkspaceBundleRequestSchema,
  CreateWorkspaceBundleResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceCreateWorkspaceBundleRouter = t.router({
  postXAmzTargetWorkspacesServiceCreateWorkspaceBundle: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWorkspaceBundleRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateWorkspaceBundleResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
