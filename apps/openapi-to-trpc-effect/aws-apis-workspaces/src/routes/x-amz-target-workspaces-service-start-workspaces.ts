import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartWorkspacesRequestSchema, StartWorkspacesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceStartWorkspacesRouter = t.router({
  postXAmzTargetWorkspacesServiceStartWorkspaces: t.procedure
    .input(Schema.toStandardSchemaV1(StartWorkspacesRequestSchema))
    .output(Schema.toStandardSchemaV1(StartWorkspacesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
