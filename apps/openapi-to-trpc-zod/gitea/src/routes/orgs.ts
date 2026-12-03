import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActionRunnerSchema,
  ActionRunnersResponseSchema,
  ActionVariableSchema,
  ActionWorkflowJobsResponseSchema,
  ActionWorkflowRunsResponseSchema,
  ActivitySchema,
  CreateHookOptionConfigSchema,
  CreateOrgOptionSchema,
  HookSchema,
  IssueSchema,
  LabelSchema,
  ObjectFormatNameSchema,
  OrganizationSchema,
  ProjectColumnSchema,
  ProjectSchema,
  ProjectWorkflowActionsSchema,
  ProjectWorkflowFiltersSchema,
  ProjectWorkflowSchema,
  RepoWritePermissionSchema,
  RepositorySchema,
  SecretSchema,
  StateTypeSchema,
  TeamSchema,
  TeamVisibilitySchema,
  UserSchema,
  VisibilityStringSchema,
} from '../components'

const t = initTRPC.create()

export const orgsRouter = t.router({
  getOrgs: t.procedure
    .input(z.object({ page: z.int().exactOptional(), limit: z.int().exactOptional() }))
    .output(z.array(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgs: t.procedure
    .input(CreateOrgOptionSchema)
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrg: t.procedure
    .input(z.object({ org: z.string() }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrg: t.procedure.input(z.object({ org: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOrgsOrg: t.procedure
    .input(
      z.object({
        org: z.string(),
        description: z
          .string()
          .meta({ description: 'The description of the organization' })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'The email address of the organization; use empty string to clear' })
          .exactOptional(),
        full_name: z
          .string()
          .meta({ description: 'The full display name of the organization' })
          .exactOptional(),
        location: z
          .string()
          .meta({ description: 'The location of the organization' })
          .exactOptional(),
        repo_admin_change_team_access: z
          .boolean()
          .meta({ description: 'Whether repository administrators can change team access' })
          .exactOptional(),
        visibility: VisibilityStringSchema.meta({
          description: 'possible values are `public`, `limited` or `private`',
        }).exactOptional(),
        website: z
          .string()
          .meta({ description: 'The website URL of the organization' })
          .exactOptional(),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsJobs: t.procedure
    .input(
      z.object({
        org: z.string(),
        status: z.string().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(ActionWorkflowJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsRunners: t.procedure
    .input(z.object({ org: z.string(), disabled: z.boolean().exactOptional() }))
    .output(ActionRunnersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgActionsRunnersRegistrationToken: t.procedure
    .input(z.object({ org: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsRunnersRunnerId: t.procedure
    .input(z.object({ org: z.string(), runner_id: z.string() }))
    .output(ActionRunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgActionsRunnersRunnerId: t.procedure
    .input(z.object({ org: z.string(), runner_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgActionsRunnersRunnerId: t.procedure
    .input(z.object({ org: z.string(), runner_id: z.string(), disabled: z.boolean() }))
    .output(ActionRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsRuns: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  getOrgsOrgActionsSecrets: t.procedure
    .input(
      z.object({ org: z.string(), page: z.int().exactOptional(), limit: z.int().exactOptional() }),
    )
    .output(z.array(SecretSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgsOrgActionsSecretsSecretname: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  deleteOrgsOrgActionsSecretsSecretname: t.procedure
    .input(z.object({ org: z.string(), secretname: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsVariables: t.procedure
    .input(
      z.object({ org: z.string(), page: z.int().exactOptional(), limit: z.int().exactOptional() }),
    )
    .output(z.array(ActionVariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsVariablesVariablename: t.procedure
    .input(z.object({ org: z.string(), variablename: z.string() }))
    .output(ActionVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgsOrgActionsVariablesVariablename: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  postOrgsOrgActionsVariablesVariablename: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  deleteOrgsOrgActionsVariablesVariablename: t.procedure
    .input(z.object({ org: z.string(), variablename: z.string() }))
    .output(ActionVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActivitiesFeeds: t.procedure
    .input(
      z.object({
        org: z.string(),
        date: z.iso.date().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(ActivitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgAvatar: t.procedure
    .input(
      z.object({
        org: z.string(),
        image: z.string().meta({ description: 'image must be base64 encoded' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgAvatar: t.procedure.input(z.object({ org: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgsOrgBlocks: t.procedure
    .input(
      z.object({ org: z.string(), page: z.int().exactOptional(), limit: z.int().exactOptional() }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgBlocksUsername: t.procedure
    .input(z.object({ org: z.string(), username: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgsOrgBlocksUsername: t.procedure
    .input(z.object({ org: z.string(), username: z.string(), note: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgBlocksUsername: t.procedure
    .input(z.object({ org: z.string(), username: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgHooks: t.procedure
    .input(
      z.object({ org: z.string(), page: z.int().exactOptional(), limit: z.int().exactOptional() }),
    )
    .output(z.array(HookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgHooks: t.procedure
    .input(
      z.object({
        org: z.string(),
        active: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether the webhook should be active upon creation' })
          .exactOptional(),
        authorization_header: z
          .string()
          .meta({ description: 'Authorization header to include in webhook requests' })
          .exactOptional(),
        branch_filter: z
          .string()
          .meta({
            description: 'Branch filter pattern to determine which branches trigger the webhook',
          })
          .exactOptional(),
        config: CreateHookOptionConfigSchema,
        events: z
          .array(z.string())
          .meta({ description: 'List of events that will trigger this webhook' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Optional human-readable name for the webhook' })
          .exactOptional(),
        type: z
          .enum([
            'dingtalk',
            'discord',
            'gitea',
            'gogs',
            'msteams',
            'slack',
            'telegram',
            'feishu',
            'wechatwork',
            'packagist',
          ])
          .meta({ description: 'The type of the webhook to create' }),
      }),
    )
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgHooksId: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  deleteOrgsOrgHooksId: t.procedure
    .input(
      z.object({
        org: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgHooksId: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  getOrgsOrgLabels: t.procedure
    .input(
      z.object({ org: z.string(), page: z.int().exactOptional(), limit: z.int().exactOptional() }),
    )
    .output(z.array(LabelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgLabels: t.procedure
    .input(
      z.object({
        org: z.string(),
        color: z.string().meta({ examples: ['#00aabb'] }),
        description: z
          .string()
          .meta({
            description: "Description provides additional context about the label's purpose",
          })
          .exactOptional(),
        exclusive: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        is_archived: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        name: z.string().meta({ description: 'Name is the display name for the new label' }),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgLabelsId: t.procedure
    .input(z.object({ org: z.string(), id: z.string() }))
    .output(LabelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgLabelsId: t.procedure
    .input(z.object({ org: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgLabelsId: t.procedure
    .input(
      z.object({
        org: z.string(),
        id: z.string(),
        color: z
          .string()
          .meta({ examples: ['#00aabb'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: "Description provides additional context about the label's purpose",
          })
          .exactOptional(),
        exclusive: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        is_archived: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name is the new display name for the label' })
          .exactOptional(),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgMembers: t.procedure
    .input(
      z.object({ org: z.string(), page: z.int().exactOptional(), limit: z.int().exactOptional() }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgMembersUsername: t.procedure
    .input(z.object({ org: z.string(), username: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgMembersUsername: t.procedure
    .input(z.object({ org: z.string(), username: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjects: t.procedure
    .input(
      z.object({
        org: z.string(),
        state: z.enum(['open', 'closed', 'all']).default('open').exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjects: t.procedure
    .input(
      z.object({
        org: z.string(),
        card_type: z
          .string()
          .meta({ description: 'Card type: "text_only" or "images_and_text"' })
          .exactOptional(),
        description: z.string().exactOptional(),
        template_type: z
          .string()
          .meta({ description: 'Template type: "none", "basic_kanban" or "bug_triage"' })
          .exactOptional(),
        title: z.string(),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjectsId: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  deleteOrgsOrgProjectsId: t.procedure
    .input(
      z.object({
        org: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgProjectsId: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  getOrgsOrgProjectsIdColumns: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  postOrgsOrgProjectsIdColumns: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  postOrgsOrgProjectsIdColumnsMove: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  getOrgsOrgProjectsIdColumnsColumnId: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  deleteOrgsOrgProjectsIdColumnsColumnId: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  patchOrgsOrgProjectsIdColumnsColumnId: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  postOrgsOrgProjectsIdColumnsColumnIdDefault: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  getOrgsOrgProjectsIdColumnsColumnIdIssues: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  postOrgsOrgProjectsIdColumnsColumnIdIssuesIssueId: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  deleteOrgsOrgProjectsIdColumnsColumnIdIssuesIssueId: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  postOrgsOrgProjectsIdIssuesIssueIdMove: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  getOrgsOrgProjectsIdWorkflows: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  postOrgsOrgProjectsIdWorkflows: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  getOrgsOrgProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  deleteOrgsOrgProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  patchOrgsOrgProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      z.object({
        org: z.string(),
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
  getOrgsOrgPublicMembers: t.procedure
    .input(
      z.object({ org: z.string(), page: z.int().exactOptional(), limit: z.int().exactOptional() }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgPublicMembersUsername: t.procedure
    .input(z.object({ org: z.string(), username: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgsOrgPublicMembersUsername: t.procedure
    .input(z.object({ org: z.string(), username: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgPublicMembersUsername: t.procedure
    .input(z.object({ org: z.string(), username: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgRename: t.procedure
    .input(
      z.object({
        org: z.string(),
        new_name: z
          .string()
          .meta({
            description:
              'New username for this org. This name cannot be in use yet by any other user.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgRepos: t.procedure
    .input(
      z.object({ org: z.string(), page: z.int().exactOptional(), limit: z.int().exactOptional() }),
    )
    .output(z.array(RepositorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgRepos: t.procedure
    .input(
      z.object({
        org: z.string(),
        auto_init: z
          .boolean()
          .meta({ description: 'Whether the repository should be auto-initialized?' })
          .exactOptional(),
        default_branch: z
          .string()
          .meta({
            description: 'DefaultBranch of the repository (used when initializes and in template)',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of the repository to create' })
          .exactOptional(),
        gitignores: z.string().meta({ description: 'Gitignores to use' }).exactOptional(),
        issue_labels: z.string().meta({ description: 'Label-Set to use' }).exactOptional(),
        license: z.string().meta({ description: 'License to use' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the repository to create' }),
        object_format_name: ObjectFormatNameSchema.meta({
          description:
            'ObjectFormatName of the underlying git repository, empty string for default (sha1)',
        }).exactOptional(),
        private: z
          .boolean()
          .meta({ description: 'Whether the repository is private' })
          .exactOptional(),
        readme: z
          .string()
          .meta({ description: 'Readme of the repository to create' })
          .exactOptional(),
        template: z
          .boolean()
          .meta({ description: 'Whether the repository is template' })
          .exactOptional(),
        trust_model: z
          .enum(['default', 'collaborator', 'committer', 'collaboratorcommitter'])
          .meta({ description: 'TrustModel of the repository' })
          .exactOptional(),
      }),
    )
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgRepos: t.procedure.input(z.object({ org: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgsOrgTeams: t.procedure
    .input(
      z.object({ org: z.string(), page: z.int().exactOptional(), limit: z.int().exactOptional() }),
    )
    .output(z.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgTeams: t.procedure
    .input(
      z.object({
        org: z.string(),
        can_create_org_repo: z
          .boolean()
          .meta({ description: 'Whether the team can create repositories in the organization' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the team' })
          .exactOptional(),
        includes_all_repositories: z
          .boolean()
          .meta({
            description: 'Whether the team has access to all repositories in the organization',
          })
          .exactOptional(),
        name: z.string(),
        permission: RepoWritePermissionSchema.meta({
          description: 'All units have this permission (read/write/admin)',
        }).exactOptional(),
        units: z
          .array(z.string())
          .meta({
            description:
              'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
            examples: [
              [
                'repo.actions',
                'repo.packages',
                'repo.code',
                'repo.issues',
                'repo.ext_issues',
                'repo.wiki',
                'repo.pulls',
                'repo.releases',
                'repo.projects',
                'repo.ext_wiki',
              ],
            ],
            deprecated: true,
          })
          .exactOptional(),
        units_map: z
          .record(z.string(), z.string())
          .meta({
            examples: [
              {
                'repo.actions': 'read',
                'repo.code': 'read',
                'repo.ext_issues': 'none',
                'repo.ext_wiki': 'none',
                'repo.issues': 'write',
                'repo.packages': 'read',
                'repo.projects': 'none',
                'repo.pulls': 'owner',
                'repo.releases': 'none',
                'repo.wiki': 'admin',
              },
            ],
          })
          .exactOptional(),
        visibility: TeamVisibilitySchema.meta({
          description:
            'Team visibility within the organization. Defaults to the instance\'s default team visibility, "private" unless configured.',
        }).exactOptional(),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgTeamsSearch: t.procedure
    .input(
      z.object({
        org: z.string(),
        q: z.string().exactOptional(),
        include_desc: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(TeamSchema).exactOptional(), ok: z.boolean().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
