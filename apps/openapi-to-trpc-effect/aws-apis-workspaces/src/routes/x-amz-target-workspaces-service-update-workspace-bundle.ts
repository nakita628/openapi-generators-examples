import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateWorkspaceBundleRequestSchema,
  UpdateWorkspaceBundleResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceUpdateWorkspaceBundleRouter = t.router({
  postXAmzTargetWorkspacesServiceUpdateWorkspaceBundle: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateWorkspaceBundleRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateWorkspaceBundleResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
