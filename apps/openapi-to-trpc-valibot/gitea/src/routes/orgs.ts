import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(
      v.partial(
        v.object({ page: v.pipe(v.number(), v.integer()), limit: v.pipe(v.number(), v.integer()) }),
      ),
    )
    .output(v.array(OrganizationSchema))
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
    .input(v.object({ org: v.string() }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrg: t.procedure.input(v.object({ org: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOrgsOrg: t.procedure
    .input(
      v.object({
        org: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the organization')),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email address of the organization; use empty string to clear'),
          ),
        ),
        full_name: v.optional(
          v.pipe(v.string(), v.description('The full display name of the organization')),
        ),
        location: v.optional(v.pipe(v.string(), v.description('The location of the organization'))),
        repo_admin_change_team_access: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether repository administrators can change team access'),
          ),
        ),
        visibility: v.optional(
          v.pipe(
            VisibilityStringSchema,
            v.description('possible values are `public`, `limited` or `private`'),
          ),
        ),
        website: v.optional(
          v.pipe(v.string(), v.description('The website URL of the organization')),
        ),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsJobs: t.procedure
    .input(
      v.object({
        org: v.string(),
        status: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ActionWorkflowJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsRunners: t.procedure
    .input(v.object({ org: v.string(), disabled: v.optional(v.boolean()) }))
    .output(ActionRunnersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgActionsRunnersRegistrationToken: t.procedure
    .input(v.object({ org: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsRunnersRunnerId: t.procedure
    .input(v.object({ org: v.string(), runner_id: v.string() }))
    .output(ActionRunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgActionsRunnersRunnerId: t.procedure
    .input(v.object({ org: v.string(), runner_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgActionsRunnersRunnerId: t.procedure
    .input(v.object({ org: v.string(), runner_id: v.string(), disabled: v.boolean() }))
    .output(ActionRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsRuns: t.procedure
    .input(
      v.object({
        org: v.string(),
        event: v.optional(v.string()),
        branch: v.optional(v.string()),
        status: v.optional(v.string()),
        actor: v.optional(v.string()),
        head_sha: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ActionWorkflowRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsSecrets: t.procedure
    .input(
      v.object({
        org: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(SecretSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgsOrgActionsSecretsSecretname: t.procedure
    .input(
      v.object({
        org: v.string(),
        secretname: v.string(),
        data: v.pipe(v.string(), v.description('Data of the secret to update')),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the secret to update')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgActionsSecretsSecretname: t.procedure
    .input(v.object({ org: v.string(), secretname: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsVariables: t.procedure
    .input(
      v.object({
        org: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(ActionVariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsVariablesVariablename: t.procedure
    .input(v.object({ org: v.string(), variablename: v.string() }))
    .output(ActionVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgsOrgActionsVariablesVariablename: t.procedure
    .input(
      v.object({
        org: v.string(),
        variablename: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the variable to update')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "New name for the variable. If the field is empty, the variable name won't be updated.",
            ),
          ),
        ),
        value: v.pipe(v.string(), v.description('Value of the variable to update')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgActionsVariablesVariablename: t.procedure
    .input(
      v.object({
        org: v.string(),
        variablename: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the variable to create')),
        ),
        value: v.pipe(v.string(), v.description('Value of the variable to create')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgActionsVariablesVariablename: t.procedure
    .input(v.object({ org: v.string(), variablename: v.string() }))
    .output(ActionVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActivitiesFeeds: t.procedure
    .input(
      v.object({
        org: v.string(),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(ActivitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgAvatar: t.procedure
    .input(
      v.object({
        org: v.string(),
        image: v.optional(v.pipe(v.string(), v.description('image must be base64 encoded'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgAvatar: t.procedure.input(v.object({ org: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgsOrgBlocks: t.procedure
    .input(
      v.object({
        org: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgBlocksUsername: t.procedure
    .input(v.object({ org: v.string(), username: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgsOrgBlocksUsername: t.procedure
    .input(v.object({ org: v.string(), username: v.string(), note: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgBlocksUsername: t.procedure
    .input(v.object({ org: v.string(), username: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgHooks: t.procedure
    .input(
      v.object({
        org: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(HookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgHooks: t.procedure
    .input(
      v.object({
        org: v.string(),
        active: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether the webhook should be active upon creation'),
        ),
        authorization_header: v.optional(
          v.pipe(v.string(), v.description('Authorization header to include in webhook requests')),
        ),
        branch_filter: v.optional(
          v.pipe(
            v.string(),
            v.description('Branch filter pattern to determine which branches trigger the webhook'),
          ),
        ),
        config: CreateHookOptionConfigSchema,
        events: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of events that will trigger this webhook'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Optional human-readable name for the webhook')),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of the webhook to create'),
        ),
      }),
    )
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgHooksId: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(HookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgHooksId: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgHooksId: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        active: v.optional(
          v.pipe(v.boolean(), v.description('Whether the webhook is active and will be triggered')),
        ),
        authorization_header: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
            ),
          ),
        ),
        branch_filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
            ),
          ),
        ),
        config: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Configuration settings for the webhook'),
          ),
        ),
        events: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of events that trigger this webhook, omitted or empty keeps the current events',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Optional human-readable name'))),
      }),
    )
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgLabels: t.procedure
    .input(
      v.object({
        org: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(LabelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgLabels: t.procedure
    .input(
      v.object({
        org: v.string(),
        color: v.pipe(v.string(), v.metadata({ examples: ['#00aabb'] })),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description("Description provides additional context about the label's purpose"),
          ),
        ),
        exclusive: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        is_archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        name: v.pipe(v.string(), v.description('Name is the display name for the new label')),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgLabelsId: t.procedure
    .input(v.object({ org: v.string(), id: v.string() }))
    .output(LabelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgLabelsId: t.procedure
    .input(v.object({ org: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgLabelsId: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.string(),
        color: v.optional(v.pipe(v.string(), v.metadata({ examples: ['#00aabb'] }))),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description("Description provides additional context about the label's purpose"),
          ),
        ),
        exclusive: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        is_archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        name: v.optional(
          v.pipe(v.string(), v.description('Name is the new display name for the label')),
        ),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgMembers: t.procedure
    .input(
      v.object({
        org: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgMembersUsername: t.procedure
    .input(v.object({ org: v.string(), username: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgMembersUsername: t.procedure
    .input(v.object({ org: v.string(), username: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjects: t.procedure
    .input(
      v.object({
        org: v.string(),
        state: v.optional(v.picklist(['open', 'closed', 'all']), 'open'),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjects: t.procedure
    .input(
      v.object({
        org: v.string(),
        card_type: v.optional(
          v.pipe(v.string(), v.description('Card type: "text_only" or "images_and_text"')),
        ),
        description: v.optional(v.string()),
        template_type: v.optional(
          v.pipe(
            v.string(),
            v.description('Template type: "none", "basic_kanban" or "bug_triage"'),
          ),
        ),
        title: v.string(),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjectsId: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgProjectsId: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgProjectsId: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        card_type: v.optional(
          v.pipe(v.string(), v.description('Card type: "text_only" or "images_and_text"')),
        ),
        description: v.optional(v.string()),
        state: v.optional(StateTypeSchema),
        title: v.optional(v.string()),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjectsIdColumns: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(ProjectColumnSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjectsIdColumns: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        color: v.optional(
          v.pipe(v.string(), v.description('Column color in 6-digit hex format, e.g. #FF0000')),
        ),
        title: v.string(),
      }),
    )
    .output(ProjectColumnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjectsIdColumnsMove: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_ids: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('Every column ID of the project, in the desired left-to-right order'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjectsIdColumnsColumnId: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectColumnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgProjectsIdColumnsColumnId: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgProjectsIdColumnsColumnId: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        color: v.optional(
          v.pipe(v.string(), v.description('Column color in 6-digit hex format, e.g. #FF0000')),
        ),
        sorting: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Position of the column within the project, between -128 and 127'),
          ),
        ),
        title: v.optional(v.string()),
      }),
    )
    .output(ProjectColumnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjectsIdColumnsColumnIdDefault: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjectsIdColumnsColumnIdIssues: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(IssueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjectsIdColumnsColumnIdIssuesIssueId: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issue_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgProjectsIdColumnsColumnIdIssuesIssueId: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issue_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjectsIdIssuesIssueIdMove: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issue_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Target column to move the issue into'),
        ),
        sorting: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Position within the column, ascending. Omit to append. Negative values sort above\nthe rest, equal values are ordered newest first.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjectsIdWorkflows: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(ProjectWorkflowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjectsIdWorkflows: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        actions: v.optional(ProjectWorkflowActionsSchema),
        enabled: v.optional(v.pipe(v.boolean(), v.description('defaults to true'))),
        event: v.string(),
        filters: v.optional(ProjectWorkflowFiltersSchema),
      }),
    )
    .output(ProjectWorkflowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflow_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectWorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflow_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflow_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        actions: v.optional(ProjectWorkflowActionsSchema),
        enabled: v.optional(v.boolean()),
        filters: v.optional(ProjectWorkflowFiltersSchema),
      }),
    )
    .output(ProjectWorkflowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgPublicMembers: t.procedure
    .input(
      v.object({
        org: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgPublicMembersUsername: t.procedure
    .input(v.object({ org: v.string(), username: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgsOrgPublicMembersUsername: t.procedure
    .input(v.object({ org: v.string(), username: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgPublicMembersUsername: t.procedure
    .input(v.object({ org: v.string(), username: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgRename: t.procedure
    .input(
      v.object({
        org: v.string(),
        new_name: v.pipe(
          v.string(),
          v.description(
            'New username for this org. This name cannot be in use yet by any other user.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgRepos: t.procedure
    .input(
      v.object({
        org: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(RepositorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgRepos: t.procedure
    .input(
      v.object({
        org: v.string(),
        auto_init: v.optional(
          v.pipe(v.boolean(), v.description('Whether the repository should be auto-initialized?')),
        ),
        default_branch: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'DefaultBranch of the repository (used when initializes and in template)',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the repository to create')),
        ),
        gitignores: v.optional(v.pipe(v.string(), v.description('Gitignores to use'))),
        issue_labels: v.optional(v.pipe(v.string(), v.description('Label-Set to use'))),
        license: v.optional(v.pipe(v.string(), v.description('License to use'))),
        name: v.pipe(v.string(), v.description('Name of the repository to create')),
        object_format_name: v.optional(
          v.pipe(
            ObjectFormatNameSchema,
            v.description(
              'ObjectFormatName of the underlying git repository, empty string for default (sha1)',
            ),
          ),
        ),
        private: v.optional(
          v.pipe(v.boolean(), v.description('Whether the repository is private')),
        ),
        readme: v.optional(v.pipe(v.string(), v.description('Readme of the repository to create'))),
        template: v.optional(
          v.pipe(v.boolean(), v.description('Whether the repository is template')),
        ),
        trust_model: v.optional(
          v.pipe(
            v.picklist(['default', 'collaborator', 'committer', 'collaboratorcommitter']),
            v.description('TrustModel of the repository'),
          ),
        ),
      }),
    )
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgRepos: t.procedure.input(v.object({ org: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgsOrgTeams: t.procedure
    .input(
      v.object({
        org: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgTeams: t.procedure
    .input(
      v.object({
        org: v.string(),
        can_create_org_repo: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the team can create repositories in the organization'),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('The description of the team'))),
        includes_all_repositories: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the team has access to all repositories in the organization'),
          ),
        ),
        name: v.string(),
        permission: v.optional(
          v.pipe(
            RepoWritePermissionSchema,
            v.description('All units have this permission (read/write/admin)'),
          ),
        ),
        units: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
            ),
            v.metadata({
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
            }),
          ),
        ),
        units_map: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.metadata({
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
            }),
          ),
        ),
        visibility: v.optional(
          v.pipe(
            TeamVisibilitySchema,
            v.description(
              'Team visibility within the organization. Defaults to the instance\'s default team visibility, "private" unless configured.',
            ),
          ),
        ),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgTeamsSearch: t.procedure
    .input(
      v.object({
        org: v.string(),
        q: v.optional(v.string()),
        include_desc: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TeamSchema), ok: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
