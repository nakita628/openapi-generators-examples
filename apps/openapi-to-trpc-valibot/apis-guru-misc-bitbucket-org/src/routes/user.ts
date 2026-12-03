import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getUserEmailsEmail: t.procedure.input(v.object({ email: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserPermissionsRepositories: t.procedure
    .input(v.partial(v.object({ q: v.string(), sort: v.string() })))
    .output(PaginatedRepositoryPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserPermissionsWorkspaces: t.procedure
    .input(v.partial(v.object({ q: v.string(), sort: v.string() })))
    .output(PaginatedWorkspaceMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
