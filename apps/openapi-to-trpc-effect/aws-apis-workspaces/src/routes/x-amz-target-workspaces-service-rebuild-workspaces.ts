import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RebuildWorkspacesRequestSchema, RebuildWorkspacesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceRebuildWorkspacesRouter = t.router({
  postXAmzTargetWorkspacesServiceRebuildWorkspaces: t.procedure
    .input(Schema.toStandardSchemaV1(RebuildWorkspacesRequestSchema))
    .output(Schema.toStandardSchemaV1(RebuildWorkspacesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
