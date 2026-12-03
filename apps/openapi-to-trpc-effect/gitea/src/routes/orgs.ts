import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgs: t.procedure
    .input(Schema.toStandardSchemaV1(CreateOrgOptionSchema))
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrg: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrg: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the organization' }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email address of the organization; use empty string to clear',
            }),
          ),
          full_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The full display name of the organization' }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({ description: 'The location of the organization' }),
          ),
          repo_admin_change_team_access: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether repository administrators can change team access',
            }),
          ),
          visibility: Schema.optionalKey(
            VisibilityStringSchema.annotate({
              description: 'possible values are `public`, `limited` or `private`',
            }),
          ),
          website: Schema.optionalKey(
            Schema.String.annotate({ description: 'The website URL of the organization' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          status: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionWorkflowJobsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsRunners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ org: Schema.String, disabled: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionRunnersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgActionsRunnersRegistrationToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsRunnersRunnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, runner_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ActionRunnerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgActionsRunnersRunnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, runner_id: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgActionsRunnersRunnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ org: Schema.String, runner_id: Schema.String, disabled: Schema.Boolean }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionRunnerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          event: Schema.optionalKey(Schema.String),
          branch: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          actor: Schema.optionalKey(Schema.String),
          head_sha: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionWorkflowRunsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsSecrets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SecretSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgsOrgActionsSecretsSecretname: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          secretname: Schema.String,
          data: Schema.String.annotate({ description: 'Data of the secret to update' }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the secret to update' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgActionsSecretsSecretname: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, secretname: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ActionVariableSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsVariablesVariablename: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, variablename: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ActionVariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgsOrgActionsVariablesVariablename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          variablename: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the variable to update' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "New name for the variable. If the field is empty, the variable name won't be updated.",
            }),
          ),
          value: Schema.String.annotate({ description: 'Value of the variable to update' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgActionsVariablesVariablename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          variablename: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the variable to create' }),
          ),
          value: Schema.String.annotate({ description: 'Value of the variable to create' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgActionsVariablesVariablename: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, variablename: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ActionVariableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActivitiesFeeds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ActivitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgAvatar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          image: Schema.optionalKey(
            Schema.String.annotate({ description: 'image must be base64 encoded' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgAvatar: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgBlocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgBlocksUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgsOrgBlocksUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          username: Schema.String,
          note: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgBlocksUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgHooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HookSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgHooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Whether the webhook should be active upon creation',
          }),
          authorization_header: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Authorization header to include in webhook requests',
            }),
          ),
          branch_filter: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Branch filter pattern to determine which branches trigger the webhook',
            }),
          ),
          config: CreateHookOptionConfigSchema,
          events: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of events that will trigger this webhook',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional human-readable name for the webhook' }),
          ),
          type: Schema.Literals([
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
          ]).annotate({ description: 'The type of the webhook to create' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgHooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgHooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgHooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the webhook is active and will be triggered',
            }),
          ),
          authorization_header: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
            }),
          ),
          branch_filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
            }),
          ),
          config: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Configuration settings for the webhook',
            }),
          ),
          events: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of events that trigger this webhook, omitted or empty keeps the current events',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional human-readable name' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LabelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          color: Schema.String.annotate({ jsonSchemaExamples: ['#00aabb'] }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: "Description provides additional context about the label's purpose",
            }),
          ),
          exclusive: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          is_archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          name: Schema.String.annotate({
            description: 'Name is the display name for the new label',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgLabelsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LabelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgLabelsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgLabelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.String,
          color: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['#00aabb'] })),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: "Description provides additional context about the label's purpose",
            }),
          ),
          exclusive: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          is_archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name is the new display name for the label' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgMembersUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgMembersUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          state: Schema.Literals(['open', 'closed', 'all']).pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProjectSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          card_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Card type: "text_only" or "images_and_text"' }),
          ),
          description: Schema.optionalKey(Schema.String),
          template_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Template type: "none", "basic_kanban" or "bug_triage"',
            }),
          ),
          title: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjectsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgProjectsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgProjectsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          card_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Card type: "text_only" or "images_and_text"' }),
          ),
          description: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(StateTypeSchema),
          title: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjectsIdColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProjectColumnSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjectsIdColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Column color in 6-digit hex format, e.g. #FF0000',
            }),
          ),
          title: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectColumnSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjectsIdColumnsMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          column_ids: Schema.Array(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ).annotate({
            description: 'Every column ID of the project, in the desired left-to-right order',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjectsIdColumnsColumnId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          column_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectColumnSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgProjectsIdColumnsColumnId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          column_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgProjectsIdColumnsColumnId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          column_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Column color in 6-digit hex format, e.g. #FF0000',
            }),
          ),
          sorting: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Position of the column within the project, between -128 and 127',
              }),
          ),
          title: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectColumnSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjectsIdColumnsColumnIdDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          column_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjectsIdColumnsColumnIdIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          column_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IssueSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjectsIdColumnsColumnIdIssuesIssueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          column_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          issue_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgProjectsIdColumnsColumnIdIssuesIssueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          column_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          issue_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjectsIdIssuesIssueIdMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          issue_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          column_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Target column to move the issue into' }),
          sorting: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Position within the column, ascending. Omit to append. Negative values sort above\nthe rest, equal values are ordered newest first.',
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjectsIdWorkflows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProjectWorkflowSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjectsIdWorkflows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          actions: Schema.optionalKey(ProjectWorkflowActionsSchema),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'defaults to true' })),
          event: Schema.String,
          filters: Schema.optionalKey(ProjectWorkflowFiltersSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectWorkflowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          workflow_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectWorkflowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          workflow_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          workflow_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          actions: Schema.optionalKey(ProjectWorkflowActionsSchema),
          enabled: Schema.optionalKey(Schema.Boolean),
          filters: Schema.optionalKey(ProjectWorkflowFiltersSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectWorkflowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgPublicMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgPublicMembersUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgsOrgPublicMembersUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgPublicMembersUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgRename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          new_name: Schema.String.annotate({
            description:
              'New username for this org. This name cannot be in use yet by any other user.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgRepos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RepositorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgRepos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          auto_init: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the repository should be auto-initialized?',
            }),
          ),
          default_branch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'DefaultBranch of the repository (used when initializes and in template)',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the repository to create' }),
          ),
          gitignores: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gitignores to use' }),
          ),
          issue_labels: Schema.optionalKey(
            Schema.String.annotate({ description: 'Label-Set to use' }),
          ),
          license: Schema.optionalKey(Schema.String.annotate({ description: 'License to use' })),
          name: Schema.String.annotate({ description: 'Name of the repository to create' }),
          object_format_name: Schema.optionalKey(
            ObjectFormatNameSchema.annotate({
              description:
                'ObjectFormatName of the underlying git repository, empty string for default (sha1)',
            }),
          ),
          private: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the repository is private' }),
          ),
          readme: Schema.optionalKey(
            Schema.String.annotate({ description: 'Readme of the repository to create' }),
          ),
          template: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the repository is template' }),
          ),
          trust_model: Schema.optionalKey(
            Schema.Literals([
              'default',
              'collaborator',
              'committer',
              'collaboratorcommitter',
            ]).annotate({ description: 'TrustModel of the repository' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgRepos: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          can_create_org_repo: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the team can create repositories in the organization',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the team' }),
          ),
          includes_all_repositories: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the team has access to all repositories in the organization',
            }),
          ),
          name: Schema.String,
          permission: Schema.optionalKey(
            RepoWritePermissionSchema.annotate({
              description: 'All units have this permission (read/write/admin)',
            }),
          ),
          units: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
              jsonSchemaExamples: [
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
              jsonSchemaDeprecated: true,
            }),
          ),
          units_map: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              jsonSchemaExamples: [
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
          visibility: Schema.optionalKey(
            TeamVisibilitySchema.annotate({
              description:
                'Team visibility within the organization. Defaults to the instance\'s default team visibility, "private" unless configured.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgTeamsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          q: Schema.optionalKey(Schema.String),
          include_desc: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(TeamSchema)),
          ok: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
