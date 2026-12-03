import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActionRunnerSchema,
  ActionRunnersResponseSchema,
  ActionVariableSchema,
  ActionWorkflowJobsResponseSchema,
  ActionWorkflowRunsResponseSchema,
  CreateEmailOptionSchema,
  CreateGPGKeyOptionSchema,
  CreateHookOptionSchema,
  CreateKeyOptionSchema,
  CreateOAuth2ApplicationOptionsSchema,
  CreateProjectOptionSchema,
  CreateRepoOptionSchema,
  DeleteEmailOptionSchema,
  EmailSchema,
  GPGKeySchema,
  HookSchema,
  IssueSchema,
  OAuth2ApplicationSchema,
  OrganizationSchema,
  ProjectColumnSchema,
  ProjectSchema,
  ProjectWorkflowActionsSchema,
  ProjectWorkflowFiltersSchema,
  ProjectWorkflowSchema,
  PublicKeySchema,
  RepositorySchema,
  StateTypeSchema,
  StopWatchSchema,
  TeamSchema,
  TrackedTimeSchema,
  UpdateUserAvatarOptionSchema,
  UserSchema,
  UserSettingsOptionsSchema,
  UserSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure.output(UserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserActionsJobs: t.procedure
    .input(
      z.object({
        status: z.string().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        sort: z.string().exactOptional(),
        order: z.string().exactOptional(),
      }),
    )
    .output(ActionWorkflowJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserActionsRunners: t.procedure
    .input(z.object({ disabled: z.boolean().exactOptional() }))
    .output(ActionRunnersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserActionsRunnersRegistrationToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserActionsRunnersRunnerId: t.procedure
    .input(z.object({ runner_id: z.string() }))
    .output(ActionRunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserActionsRunnersRunnerId: t.procedure
    .input(z.object({ runner_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserActionsRunnersRunnerId: t.procedure
    .input(z.object({ runner_id: z.string(), disabled: z.boolean() }))
    .output(ActionRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserActionsRuns: t.procedure
    .input(
      z.object({
        event: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        status: z.string().exactOptional(),
        actor: z.string().exactOptional(),
        head_sha: z.string().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(ActionWorkflowRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserActionsSecretsSecretname: t.procedure
    .input(
      z.object({
        secretname: z.string(),
        data: z.string().meta({ description: 'Data of the secret to update' }),
        description: z
          .string()
          .meta({ description: 'Description of the secret to update' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserActionsSecretsSecretname: t.procedure
    .input(z.object({ secretname: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserActionsVariables: t.procedure
    .input(z.object({ page: z.int().exactOptional(), limit: z.int().exactOptional() }))
    .output(z.array(ActionVariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserActionsVariablesVariablename: t.procedure
    .input(z.object({ variablename: z.string() }))
    .output(ActionVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserActionsVariablesVariablename: t.procedure
    .input(
      z.object({
        variablename: z.string(),
        description: z
          .string()
          .meta({ description: 'Description of the variable to update' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              "New name for the variable. If the field is empty, the variable name won't be updated.",
          })
          .exactOptional(),
        value: z.string().meta({ description: 'Value of the variable to update' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserActionsVariablesVariablename: t.procedure
    .input(
      z.object({
        variablename: z.string(),
        description: z
          .string()
          .meta({ description: 'Description of the variable to create' })
          .exactOptional(),
        value: z.string().meta({ description: 'Value of the variable to create' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserActionsVariablesVariablename: t.procedure
    .input(z.object({ variablename: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserApplicationsOauth2: t.procedure
    .input(z.object({ page: z.int().exactOptional(), limit: z.int().exactOptional() }))
    .output(z.array(OAuth2ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserApplicationsOauth2: t.procedure
    .input(CreateOAuth2ApplicationOptionsSchema)
    .output(OAuth2ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserApplicationsOauth2Id: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OAuth2ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserApplicationsOauth2Id: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserApplicationsOauth2Id: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        confidential_client: z
          .boolean()
          .meta({ description: 'Whether the client is confidential' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the OAuth2 application' })
          .exactOptional(),
        redirect_uris: z
          .array(z.string())
          .meta({ description: 'The list of allowed redirect URIs' })
          .exactOptional(),
        skip_secondary_authorization: z
          .boolean()
          .meta({ description: 'Whether to skip secondary authorization' })
          .exactOptional(),
      }),
    )
    .output(OAuth2ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserAvatar: t.procedure.input(UpdateUserAvatarOptionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUserAvatar: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserBlocks: t.procedure
    .input(z.object({ page: z.int().exactOptional(), limit: z.int().exactOptional() }))
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserBlocksUsername: t.procedure.input(z.object({ username: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUserBlocksUsername: t.procedure
    .input(z.object({ username: z.string(), note: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserBlocksUsername: t.procedure.input(z.object({ username: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserEmails: t.procedure.output(z.array(EmailSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserEmails: t.procedure
    .input(CreateEmailOptionSchema)
    .output(z.array(EmailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserEmails: t.procedure.input(DeleteEmailOptionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserFollowers: t.procedure
    .input(z.object({ page: z.int().exactOptional(), limit: z.int().exactOptional() }))
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowing: t.procedure
    .input(z.object({ page: z.int().exactOptional(), limit: z.int().exactOptional() }))
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowingUsername: t.procedure.input(z.object({ username: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUserFollowingUsername: t.procedure.input(z.object({ username: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUserFollowingUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserGpgKeyToken: t.procedure.output(z.string()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserGpgKeyVerify: t.procedure.output(GPGKeySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserGpgKeys: t.procedure
    .input(z.object({ page: z.int().exactOptional(), limit: z.int().exactOptional() }))
    .output(z.array(GPGKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserGpgKeys: t.procedure
    .input(CreateGPGKeyOptionSchema)
    .output(GPGKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserGpgKeysId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(GPGKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserGpgKeysId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserHooks: t.procedure
    .input(z.object({ page: z.int().exactOptional(), limit: z.int().exactOptional() }))
    .output(z.array(HookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserHooks: t.procedure
    .input(CreateHookOptionSchema)
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserHooksId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(HookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserHooksId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserHooksId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        active: z
          .boolean()
          .meta({ description: 'Whether the webhook is active and will be triggered' })
          .exactOptional(),
        authorization_header: z
          .string()
          .meta({
            description:
              'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
          })
          .exactOptional(),
        branch_filter: z
          .string()
          .meta({
            description:
              'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
          })
          .exactOptional(),
        config: z
          .record(z.string(), z.string())
          .meta({ description: 'Configuration settings for the webhook' })
          .exactOptional(),
        events: z
          .array(z.string())
          .meta({
            description:
              'List of events that trigger this webhook, omitted or empty keeps the current events',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Optional human-readable name' }).exactOptional(),
      }),
    )
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserKeys: t.procedure
    .input(
      z.object({
        fingerprint: z.string().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(PublicKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserKeys: t.procedure
    .input(CreateKeyOptionSchema)
    .output(PublicKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserKeysId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(PublicKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserKeysId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserOrgs: t.procedure
    .input(z.object({ page: z.int().exactOptional(), limit: z.int().exactOptional() }))
    .output(z.array(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserProjects: t.procedure
    .input(
      z.object({
        state: z.enum(['open', 'closed', 'all']).default('open').exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserProjects: t.procedure
    .input(CreateProjectOptionSchema)
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserProjectsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserProjectsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserProjectsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        card_type: z
          .string()
          .meta({ description: 'Card type: "text_only" or "images_and_text"' })
          .exactOptional(),
        description: z.string().exactOptional(),
        state: StateTypeSchema.exactOptional(),
        title: z.string().exactOptional(),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserProjectsIdColumns: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(ProjectColumnSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserProjectsIdColumns: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        color: z
          .string()
          .meta({ description: 'Column color in 6-digit hex format, e.g. #FF0000' })
          .exactOptional(),
        title: z.string(),
      }),
    )
    .output(ProjectColumnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserProjectsIdColumnsMove: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        column_ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Every column ID of the project, in the desired left-to-right order',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserProjectsIdColumnsColumnId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        column_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ProjectColumnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserProjectsIdColumnsColumnId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        column_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserProjectsIdColumnsColumnId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        column_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        color: z
          .string()
          .meta({ description: 'Column color in 6-digit hex format, e.g. #FF0000' })
          .exactOptional(),
        sorting: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Position of the column within the project, between -128 and 127' })
          .exactOptional(),
        title: z.string().exactOptional(),
      }),
    )
    .output(ProjectColumnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserProjectsIdColumnsColumnIdDefault: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        column_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserProjectsIdColumnsColumnIdIssues: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        column_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(IssueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserProjectsIdColumnsColumnIdIssuesIssueId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        column_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        issue_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserProjectsIdColumnsColumnIdIssuesIssueId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        column_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        issue_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserProjectsIdIssuesIssueIdMove: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        issue_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        column_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Target column to move the issue into' }),
        sorting: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Position within the column, ascending. Omit to append. Negative values sort above\nthe rest, equal values are ordered newest first.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserProjectsIdWorkflows: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(ProjectWorkflowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserProjectsIdWorkflows: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        actions: ProjectWorkflowActionsSchema.exactOptional(),
        enabled: z.boolean().meta({ description: 'defaults to true' }).exactOptional(),
        event: z.string(),
        filters: ProjectWorkflowFiltersSchema.exactOptional(),
      }),
    )
    .output(ProjectWorkflowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        workflow_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ProjectWorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        workflow_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        workflow_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        actions: ProjectWorkflowActionsSchema.exactOptional(),
        enabled: z.boolean().exactOptional(),
        filters: ProjectWorkflowFiltersSchema.exactOptional(),
      }),
    )
    .output(ProjectWorkflowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserRepos: t.procedure
    .input(z.object({ page: z.int().exactOptional(), limit: z.int().exactOptional() }))
    .output(z.array(RepositorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserRepos: t.procedure
    .input(CreateRepoOptionSchema)
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserSettings: t.procedure.output(UserSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUserSettings: t.procedure
    .input(UserSettingsOptionsSchema)
    .output(UserSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserStarred: t.procedure
    .input(z.object({ page: z.int().exactOptional(), limit: z.int().exactOptional() }))
    .output(z.array(RepositorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserStarredOwnerRepo: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserStarredOwnerRepo: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserStarredOwnerRepo: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserStopwatches: t.procedure
    .input(z.object({ page: z.int().exactOptional(), limit: z.int().exactOptional() }))
    .output(z.array(StopWatchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserSubscriptions: t.procedure
    .input(z.object({ page: z.int().exactOptional(), limit: z.int().exactOptional() }))
    .output(z.array(RepositorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserTeams: t.procedure
    .input(z.object({ page: z.int().exactOptional(), limit: z.int().exactOptional() }))
    .output(z.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserTimes: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(TrackedTimeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
