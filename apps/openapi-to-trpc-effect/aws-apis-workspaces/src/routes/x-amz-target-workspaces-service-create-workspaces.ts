import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateWorkspacesRequestSchema, CreateWorkspacesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceCreateWorkspacesRouter = t.router({
  postXAmzTargetWorkspacesServiceCreateWorkspaces: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWorkspacesRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateWorkspacesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
