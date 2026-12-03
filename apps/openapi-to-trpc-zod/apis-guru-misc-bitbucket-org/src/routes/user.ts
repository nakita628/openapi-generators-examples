import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountSchema,
  PaginatedRepositoryPermissionsSchema,
  PaginatedWorkspaceMembershipsSchema,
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
  getUserPermissionsRepositories: t.procedure
    .input(z.object({ q: z.string().exactOptional(), sort: z.string().exactOptional() }))
    .output(PaginatedRepositoryPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserPermissionsWorkspaces: t.procedure
    .input(z.object({ q: z.string().exactOptional(), sort: z.string().exactOptional() }))
    .output(PaginatedWorkspaceMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
