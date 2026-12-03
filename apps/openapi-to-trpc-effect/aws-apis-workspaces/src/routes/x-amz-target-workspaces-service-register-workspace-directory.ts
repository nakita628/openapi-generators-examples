import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RegisterWorkspaceDirectoryRequestSchema,
  RegisterWorkspaceDirectoryResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceRegisterWorkspaceDirectoryRouter = t.router({
  postXAmzTargetWorkspacesServiceRegisterWorkspaceDirectory: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterWorkspaceDirectoryRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterWorkspaceDirectoryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
