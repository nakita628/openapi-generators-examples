import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateWorkspaceSchema, UserWorkspaceListSchema, WorkspaceSchema } from '../components'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspacesList: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(WorkspaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesAllowedDomainAutoInvite: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesUsers: t.procedure
    .output(Schema.toStandardSchemaV1(UserWorkspaceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesSessionWorkspaceStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace_ids: Schema.Array(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Literals(['active', 'archived', 'deleted'])),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesSessionWorkspaceRetention: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace_ids: Schema.Array(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Number.check(Schema.isInt()))),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesListAsSuperadmin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WorkspaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesCreate: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWorkspaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesExists: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesExistsUsername: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, username: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesUnarchiveWorkspace: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesDeleteWorkspace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          only_delete_forks: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
