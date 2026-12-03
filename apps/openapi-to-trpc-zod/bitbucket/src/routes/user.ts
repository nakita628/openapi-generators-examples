import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountSchema,
  PaginatedRepositoryPermissionsSchema,
  PaginatedWorkspaceAccessSchema,
  WorkspaceMembershipSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure.output(AccountSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserEmails: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserEmailsEmail: t.procedure.input(z.object({ email: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserWorkspaces: t.procedure
    .input(
      z.object({ sort: z.string().exactOptional(), administrator: z.boolean().exactOptional() }),
    )
    .output(PaginatedWorkspaceAccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWorkspacesWorkspacePermission: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(WorkspaceMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWorkspacesWorkspacePermissionsRepositories: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PaginatedRepositoryPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
