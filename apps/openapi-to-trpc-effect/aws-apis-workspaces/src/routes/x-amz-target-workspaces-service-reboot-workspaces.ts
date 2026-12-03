import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RebootWorkspacesRequestSchema, RebootWorkspacesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceRebootWorkspacesRouter = t.router({
  postXAmzTargetWorkspacesServiceRebootWorkspaces: t.procedure
    .input(Schema.toStandardSchemaV1(RebootWorkspacesRequestSchema))
    .output(Schema.toStandardSchemaV1(RebootWorkspacesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
