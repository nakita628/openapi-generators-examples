import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccountSchema,
  ApplicationPropertySchema,
  GPGAccountKeySchema,
  PaginatedGpgUserKeysSchema,
  PaginatedPipelineVariablesSchema,
  PaginatedSshUserKeysSchema,
  PipelineVariableSchema,
  SshAccountKeySchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersSelectedUser: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserGpgKeys: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String })))
    .output(Schema.toStandardSchemaV1(PaginatedGpgUserKeysSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSelectedUserGpgKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ selected_user: Schema.String, body: GPGAccountKeySchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GPGAccountKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserGpgKeysFingerprint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fingerprint: Schema.String, selected_user: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GPGAccountKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersSelectedUserGpgKeysFingerprint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fingerprint: Schema.String, selected_user: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserPipelinesConfigVariables: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String })))
    .output(Schema.toStandardSchemaV1(PaginatedPipelineVariablesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSelectedUserPipelinesConfigVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ selected_user: Schema.String, body: PipelineVariableSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineVariableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserPipelinesConfigVariablesVariableUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ selected_user: Schema.String, variable_uuid: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineVariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersSelectedUserPipelinesConfigVariablesVariableUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selected_user: Schema.String,
          variable_uuid: Schema.String,
          body: PipelineVariableSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineVariableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersSelectedUserPipelinesConfigVariablesVariableUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ selected_user: Schema.String, variable_uuid: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserPropertiesAppKeyPropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selected_user: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersSelectedUserPropertiesAppKeyPropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selected_user: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
          _attributes: Schema.optionalKey(Schema.Array(Schema.Literals(['public', 'read_only']))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersSelectedUserPropertiesAppKeyPropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selected_user: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserSshKeys: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String })))
    .output(Schema.toStandardSchemaV1(PaginatedSshUserKeysSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSelectedUserSshKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selected_user: Schema.String,
          expires_on: Schema.optionalKey(Schema.String),
          body: SshAccountKeySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SshAccountKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserSshKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ key_id: Schema.String, selected_user: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SshAccountKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersSelectedUserSshKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: Schema.String,
          selected_user: Schema.String,
          body: SshAccountKeySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SshAccountKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersSelectedUserSshKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ key_id: Schema.String, selected_user: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
