import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TerminateWorkspacesRequestSchema, TerminateWorkspacesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceTerminateWorkspacesRouter = t.router({
  postXAmzTargetWorkspacesServiceTerminateWorkspaces: t.procedure
    .input(Schema.toStandardSchemaV1(TerminateWorkspacesRequestSchema))
    .output(Schema.toStandardSchemaV1(TerminateWorkspacesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
