import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  DeploymentOutputSchema,
  NameSearchSchema,
  UserGroupListSchema,
  WorkspaceOutputSchema,
  WorkspaceSchema,
  WorkspaceSearchSchema,
} from '../components'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  postWorkspaces: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('{{workspaceId}}')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkspaceOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('{{workspaceId}}')),
          ),
          name: Schema.String.annotate({ description: 'The name of the app.' }),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL by which the app is accessed, this must be URL encoded.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkspaceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('{{workspaceId}}')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkspaceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdPublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('{{workspaceId}}')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdUnpublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('{{workspaceId}}')),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('{{workspaceId}}')),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('{{workspaceId}}')),
          ),
          encryptPassword: Schema.String.annotate({
            description: 'An optional password used to encrypt the export.',
          }),
          excludeRows: Schema.Boolean.annotate({
            description: 'Set whether the internal table rows should be excluded from the export.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceIdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('{{workspaceId}}')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserGroupListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesSearch: t.procedure
    .input(Schema.toStandardSchemaV1(NameSearchSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceSearchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
