import { initTRPC, TRPCError } from '@trpc/server'
import {
  RegisterWorkspaceDirectoryRequestSchema,
  RegisterWorkspaceDirectoryResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceRegisterWorkspaceDirectoryRouter = t.router({
  postXAmzTargetWorkspacesServiceRegisterWorkspaceDirectory: t.procedure
    .input(RegisterWorkspaceDirectoryRequestSchema)
    .output(RegisterWorkspaceDirectoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
