import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeregisterWorkspaceDirectoryRequestSchema,
  DeregisterWorkspaceDirectoryResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDeregisterWorkspaceDirectoryRouter = t.router({
  postXAmzTargetWorkspacesServiceDeregisterWorkspaceDirectory: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterWorkspaceDirectoryRequestSchema))
    .output(Schema.toStandardSchemaV1(DeregisterWorkspaceDirectoryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
