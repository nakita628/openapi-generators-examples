import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ selected_user: v.string() }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserGpgKeys: t.procedure
    .input(v.object({ selected_user: v.string() }))
    .output(PaginatedGpgUserKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSelectedUserGpgKeys: t.procedure
    .input(v.object({ selected_user: v.string(), body: GPGAccountKeySchema }))
    .output(GPGAccountKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserGpgKeysFingerprint: t.procedure
    .input(v.object({ fingerprint: v.string(), selected_user: v.string() }))
    .output(GPGAccountKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersSelectedUserGpgKeysFingerprint: t.procedure
    .input(v.object({ fingerprint: v.string(), selected_user: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserPipelinesConfigVariables: t.procedure
    .input(v.object({ selected_user: v.string() }))
    .output(PaginatedPipelineVariablesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSelectedUserPipelinesConfigVariables: t.procedure
    .input(v.object({ selected_user: v.string(), body: PipelineVariableSchema }))
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserPipelinesConfigVariablesVariableUuid: t.procedure
    .input(v.object({ selected_user: v.string(), variable_uuid: v.string() }))
    .output(PipelineVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersSelectedUserPipelinesConfigVariablesVariableUuid: t.procedure
    .input(
      v.object({
        selected_user: v.string(),
        variable_uuid: v.string(),
        body: PipelineVariableSchema,
      }),
    )
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersSelectedUserPipelinesConfigVariablesVariableUuid: t.procedure
    .input(v.object({ selected_user: v.string(), variable_uuid: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserPropertiesAppKeyPropertyName: t.procedure
    .input(v.object({ selected_user: v.string(), app_key: v.string(), property_name: v.string() }))
    .output(ApplicationPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersSelectedUserPropertiesAppKeyPropertyName: t.procedure
    .input(
      v.object({
        selected_user: v.string(),
        app_key: v.string(),
        property_name: v.string(),
        _attributes: v.optional(v.array(v.picklist(['public', 'read_only']))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersSelectedUserPropertiesAppKeyPropertyName: t.procedure
    .input(v.object({ selected_user: v.string(), app_key: v.string(), property_name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserSshKeys: t.procedure
    .input(v.object({ selected_user: v.string() }))
    .output(PaginatedSshUserKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSelectedUserSshKeys: t.procedure
    .input(
      v.object({
        selected_user: v.string(),
        expires_on: v.optional(v.string()),
        body: SshAccountKeySchema,
      }),
    )
    .output(SshAccountKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserSshKeysKeyId: t.procedure
    .input(v.object({ key_id: v.string(), selected_user: v.string() }))
    .output(SshAccountKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersSelectedUserSshKeysKeyId: t.procedure
    .input(v.object({ key_id: v.string(), selected_user: v.string(), body: SshAccountKeySchema }))
    .output(SshAccountKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersSelectedUserSshKeysKeyId: t.procedure
    .input(v.object({ key_id: v.string(), selected_user: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
