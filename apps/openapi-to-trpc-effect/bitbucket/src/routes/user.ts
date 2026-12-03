import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccountSchema,
  PaginatedRepositoryPermissionsSchema,
  PaginatedWorkspaceAccessSchema,
  WorkspaceMembershipSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure.output(Schema.toStandardSchemaV1(AccountSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserEmails: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserEmailsEmail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWorkspaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(Schema.String),
          administrator: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedWorkspaceAccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWorkspacesWorkspacePermission: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkspaceMembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWorkspacesWorkspacePermissionsRepositories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedRepositoryPermissionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
