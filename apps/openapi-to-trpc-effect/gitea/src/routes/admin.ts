import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ActionRunnerSchema,
  ActionRunnersResponseSchema,
  ActionVariableSchema,
  ActionWorkflowJobsResponseSchema,
  ActionWorkflowRunsResponseSchema,
  BadgeSchema,
  CreateHookOptionSchema,
  CreateUserOptionSchema,
  CronSchema,
  EmailSchema,
  HookSchema,
  ObjectFormatNameSchema,
  OrganizationSchema,
  PackageSchema,
  PublicKeySchema,
  RepositorySchema,
  UserSchema,
  UserTypeStringSchema,
  VisibilityStringSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminActionsJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionWorkflowJobsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminActionsRunners: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ disabled: Schema.optionalKey(Schema.Boolean) })),
    )
    .output(Schema.toStandardSchemaV1(ActionRunnersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminActionsRunnersRegistrationToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminActionsRunnersRunnerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ runner_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ActionRunnerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminActionsRunnersRunnerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ runner_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminActionsRunnersRunnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ runner_id: Schema.String, disabled: Schema.Boolean }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionRunnerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminActionsRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  getAdminActionsVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ActionVariableSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminActionsVariablesVariablename: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ variablename: Schema.String })))
    .output(Schema.toStandardSchemaV1(ActionVariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminActionsVariablesVariablename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  postAdminActionsVariablesVariablename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  deleteAdminActionsVariablesVariablename: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ variablename: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminCron: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CronSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminCronTask: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ task: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminEmails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EmailSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminEmailsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EmailSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminHooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          type: Schema.Literals(['system', 'default', 'all']).pipe(
            Schema.withDecodingDefault(Effect.succeed('system')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HookSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminHooks: t.procedure
    .input(Schema.toStandardSchemaV1(CreateHookOptionSchema))
    .output(Schema.toStandardSchemaV1(HookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminHooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  deleteAdminHooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  patchAdminHooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  getAdminOrgs: t.procedure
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
  getAdminPackages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          type: Schema.optionalKey(
            Schema.Literals([
              'alpine',
              'arch',
              'cargo',
              'chef',
              'composer',
              'conan',
              'conda',
              'container',
              'cran',
              'debian',
              'generic',
              'go',
              'helm',
              'maven',
              'npm',
              'nuget',
              'pub',
              'pypi',
              'rpm',
              'rubygems',
              'swift',
              'terraform',
              'terraform-module',
              'vagrant',
            ]),
          ),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PackageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_id: Schema.optionalKey(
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
          ),
          login_name: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          visibility: Schema.optionalKey(Schema.String),
          is_active: Schema.optionalKey(Schema.Boolean),
          is_admin: Schema.optionalKey(Schema.Boolean),
          is_restricted: Schema.optionalKey(Schema.Boolean),
          is_2fa_enabled: Schema.optionalKey(Schema.Boolean),
          is_prohibit_login: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsers: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUserOptionSchema))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String, purge: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminUsersUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          active: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the user account is active' }),
          ),
          admin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the user has administrator privileges',
            }),
          ),
          allow_create_organization: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the user can create organizations' }),
          ),
          allow_git_hook: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the user can use Git hooks' }),
          ),
          allow_import_local: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the user can import local repositories',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's personal description or bio" }),
          ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ description: 'The email address of the user' }),
          ),
          full_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The full display name of the user' }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's location or address" }),
          ),
          login_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'identifier of the user, provided by the external authenticator (if configured)',
            }),
          ),
          max_repo_creation: Schema.optionalKey(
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
              .annotate({ description: 'Maximum number of repositories the user can create' }),
          ),
          must_change_password: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the user must change password on next login',
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({ description: 'The plain text password for the user' }),
          ),
          prohibit_login: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the user is prohibited from logging in',
            }),
          ),
          restricted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the user has restricted access privileges',
            }),
          ),
          source_id: Schema.Union([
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
            .annotate({ description: 'The authentication source ID to associate with the user' }),
          type: Schema.optionalKey(UserTypeStringSchema.annotate({ description: 'The user type' })),
          visibility: Schema.optionalKey(
            VisibilityStringSchema.annotate({
              description: 'User visibility level: public, limited, or private',
            }),
          ),
          website: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's personal website URL" }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersUsernameBadges: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(BadgeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsersUsernameBadges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          badge_slugs: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['badge1', 'badge2']] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersUsernameBadges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          badge_slugs: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['badge1', 'badge2']] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsersUsernameKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          key: Schema.String.annotate({ description: 'An armored SSH key to add' }),
          read_only: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Describe if the key has only read access or read/write',
            }),
          ),
          title: Schema.String.annotate({ description: 'Title of the key to add' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersUsernameKeysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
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
  postAdminUsersUsernameOrgs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the organization' }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ description: 'The email address of the organization' }),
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
              description: 'possible values are `public` (default), `limited` or `private`',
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
  postAdminUsersUsernameRename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          new_username: Schema.String.annotate({
            description:
              'New username for this user. This name cannot be in use yet by any other user.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsersUsernameRepos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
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
})
