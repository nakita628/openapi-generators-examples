import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MigrateWorkspaceRequestSchema, MigrateWorkspaceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceMigrateWorkspaceRouter = t.router({
  postXAmzTargetWorkspacesServiceMigrateWorkspace: t.procedure
    .input(Schema.toStandardSchemaV1(MigrateWorkspaceRequestSchema))
    .output(Schema.toStandardSchemaV1(MigrateWorkspaceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
