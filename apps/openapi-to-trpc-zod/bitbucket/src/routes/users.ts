import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ selected_user: z.string() }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserGpgKeys: t.procedure
    .input(z.object({ selected_user: z.string() }))
    .output(PaginatedGpgUserKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSelectedUserGpgKeys: t.procedure
    .input(z.object({ selected_user: z.string(), body: GPGAccountKeySchema }))
    .output(GPGAccountKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserGpgKeysFingerprint: t.procedure
    .input(z.object({ fingerprint: z.string(), selected_user: z.string() }))
    .output(GPGAccountKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersSelectedUserGpgKeysFingerprint: t.procedure
    .input(z.object({ fingerprint: z.string(), selected_user: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserPipelinesConfigVariables: t.procedure
    .input(z.object({ selected_user: z.string() }))
    .output(PaginatedPipelineVariablesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSelectedUserPipelinesConfigVariables: t.procedure
    .input(z.object({ selected_user: z.string(), body: PipelineVariableSchema }))
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserPipelinesConfigVariablesVariableUuid: t.procedure
    .input(z.object({ selected_user: z.string(), variable_uuid: z.string() }))
    .output(PipelineVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersSelectedUserPipelinesConfigVariablesVariableUuid: t.procedure
    .input(
      z.object({
        selected_user: z.string(),
        variable_uuid: z.string(),
        body: PipelineVariableSchema,
      }),
    )
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersSelectedUserPipelinesConfigVariablesVariableUuid: t.procedure
    .input(z.object({ selected_user: z.string(), variable_uuid: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserPropertiesAppKeyPropertyName: t.procedure
    .input(z.object({ selected_user: z.string(), app_key: z.string(), property_name: z.string() }))
    .output(ApplicationPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersSelectedUserPropertiesAppKeyPropertyName: t.procedure
    .input(
      z.object({
        selected_user: z.string(),
        app_key: z.string(),
        property_name: z.string(),
        _attributes: z.array(z.enum(['public', 'read_only'])).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersSelectedUserPropertiesAppKeyPropertyName: t.procedure
    .input(z.object({ selected_user: z.string(), app_key: z.string(), property_name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserSshKeys: t.procedure
    .input(z.object({ selected_user: z.string() }))
    .output(PaginatedSshUserKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSelectedUserSshKeys: t.procedure
    .input(
      z.object({
        selected_user: z.string(),
        expires_on: z.string().exactOptional(),
        body: SshAccountKeySchema,
      }),
    )
    .output(SshAccountKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserSshKeysKeyId: t.procedure
    .input(z.object({ key_id: z.string(), selected_user: z.string() }))
    .output(SshAccountKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersSelectedUserSshKeysKeyId: t.procedure
    .input(z.object({ key_id: z.string(), selected_user: z.string(), body: SshAccountKeySchema }))
    .output(SshAccountKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersSelectedUserSshKeysKeyId: t.procedure
    .input(z.object({ key_id: z.string(), selected_user: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
