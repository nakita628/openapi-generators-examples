import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopWorkspacesRequestSchema, StopWorkspacesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceStopWorkspacesRouter = t.router({
  postXAmzTargetWorkspacesServiceStopWorkspaces: t.procedure
    .input(Schema.toStandardSchemaV1(StopWorkspacesRequestSchema))
    .output(Schema.toStandardSchemaV1(StopWorkspacesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
