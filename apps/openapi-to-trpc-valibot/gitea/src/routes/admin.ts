import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          status: v.string(),
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          sort: v.string(),
          order: v.string(),
        }),
      ),
    )
    .output(ActionWorkflowJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminActionsRunners: t.procedure
    .input(v.partial(v.object({ disabled: v.boolean() })))
    .output(ActionRunnersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminActionsRunnersRegistrationToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminActionsRunnersRunnerId: t.procedure
    .input(v.object({ runner_id: v.string() }))
    .output(ActionRunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminActionsRunnersRunnerId: t.procedure
    .input(v.object({ runner_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminActionsRunnersRunnerId: t.procedure
    .input(v.object({ runner_id: v.string(), disabled: v.boolean() }))
    .output(ActionRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminActionsRuns: t.procedure
    .input(
      v.partial(
        v.object({
          event: v.string(),
          branch: v.string(),
          status: v.string(),
          actor: v.string(),
          head_sha: v.string(),
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(ActionWorkflowRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminActionsVariables: t.procedure
    .input(
      v.partial(
        v.object({ page: v.pipe(v.number(), v.integer()), limit: v.pipe(v.number(), v.integer()) }),
      ),
    )
    .output(v.array(ActionVariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminActionsVariablesVariablename: t.procedure
    .input(v.object({ variablename: v.string() }))
    .output(ActionVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminActionsVariablesVariablename: t.procedure
    .input(
      v.object({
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
  postAdminActionsVariablesVariablename: t.procedure
    .input(
      v.object({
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
  deleteAdminActionsVariablesVariablename: t.procedure
    .input(v.object({ variablename: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminCron: t.procedure
    .input(
      v.partial(
        v.object({ page: v.pipe(v.number(), v.integer()), limit: v.pipe(v.number(), v.integer()) }),
      ),
    )
    .output(v.array(CronSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminCronTask: t.procedure.input(v.object({ task: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminEmails: t.procedure
    .input(
      v.partial(
        v.object({ page: v.pipe(v.number(), v.integer()), limit: v.pipe(v.number(), v.integer()) }),
      ),
    )
    .output(v.array(EmailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminEmailsSearch: t.procedure
    .input(
      v.partial(
        v.object({
          q: v.string(),
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(EmailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminHooks: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        type: v.optional(v.picklist(['system', 'default', 'all']), 'system'),
      }),
    )
    .output(v.array(HookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminHooks: t.procedure
    .input(CreateHookOptionSchema)
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminHooksId: t.procedure
    .input(
      v.object({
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
  deleteAdminHooksId: t.procedure
    .input(
      v.object({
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
  patchAdminHooksId: t.procedure
    .input(
      v.object({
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
  getAdminOrgs: t.procedure
    .input(
      v.partial(
        v.object({ page: v.pipe(v.number(), v.integer()), limit: v.pipe(v.number(), v.integer()) }),
      ),
    )
    .output(v.array(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminPackages: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          type: v.picklist([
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
          q: v.string(),
        }),
      ),
    )
    .output(v.array(PackageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsers: t.procedure
    .input(
      v.partial(
        v.object({
          source_id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          login_name: v.string(),
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          sort: v.string(),
          order: v.string(),
          q: v.string(),
          visibility: v.string(),
          is_active: v.boolean(),
          is_admin: v.boolean(),
          is_restricted: v.boolean(),
          is_2fa_enabled: v.boolean(),
          is_prohibit_login: v.boolean(),
        }),
      ),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsers: t.procedure
    .input(CreateUserOptionSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersUsername: t.procedure
    .input(v.object({ username: v.string(), purge: v.optional(v.boolean()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminUsersUsername: t.procedure
    .input(
      v.object({
        username: v.string(),
        active: v.optional(
          v.pipe(v.boolean(), v.description('Whether the user account is active')),
        ),
        admin: v.optional(
          v.pipe(v.boolean(), v.description('Whether the user has administrator privileges')),
        ),
        allow_create_organization: v.optional(
          v.pipe(v.boolean(), v.description('Whether the user can create organizations')),
        ),
        allow_git_hook: v.optional(
          v.pipe(v.boolean(), v.description('Whether the user can use Git hooks')),
        ),
        allow_import_local: v.optional(
          v.pipe(v.boolean(), v.description('Whether the user can import local repositories')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description("The user's personal description or bio")),
        ),
        email: v.optional(
          v.pipe(v.pipe(v.string(), v.email()), v.description('The email address of the user')),
        ),
        full_name: v.optional(
          v.pipe(v.string(), v.description('The full display name of the user')),
        ),
        location: v.optional(v.pipe(v.string(), v.description("The user's location or address"))),
        login_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'identifier of the user, provided by the external authenticator (if configured)',
            ),
          ),
        ),
        max_repo_creation: v.optional(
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
            v.description('Maximum number of repositories the user can create'),
          ),
        ),
        must_change_password: v.optional(
          v.pipe(v.boolean(), v.description('Whether the user must change password on next login')),
        ),
        password: v.optional(
          v.pipe(v.string(), v.description('The plain text password for the user')),
        ),
        prohibit_login: v.optional(
          v.pipe(v.boolean(), v.description('Whether the user is prohibited from logging in')),
        ),
        restricted: v.optional(
          v.pipe(v.boolean(), v.description('Whether the user has restricted access privileges')),
        ),
        source_id: v.pipe(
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
          v.description('The authentication source ID to associate with the user'),
        ),
        type: v.optional(v.pipe(UserTypeStringSchema, v.description('The user type'))),
        visibility: v.optional(
          v.pipe(
            VisibilityStringSchema,
            v.description('User visibility level: public, limited, or private'),
          ),
        ),
        website: v.optional(v.pipe(v.string(), v.description("The user's personal website URL"))),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersUsernameBadges: t.procedure
    .input(v.object({ username: v.string() }))
    .output(v.array(BadgeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsersUsernameBadges: t.procedure
    .input(
      v.object({
        username: v.string(),
        badge_slugs: v.optional(
          v.pipe(v.array(v.string()), v.metadata({ examples: [['badge1', 'badge2']] })),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersUsernameBadges: t.procedure
    .input(
      v.object({
        username: v.string(),
        badge_slugs: v.optional(
          v.pipe(v.array(v.string()), v.metadata({ examples: [['badge1', 'badge2']] })),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsersUsernameKeys: t.procedure
    .input(
      v.object({
        username: v.string(),
        key: v.pipe(v.string(), v.description('An armored SSH key to add')),
        read_only: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Describe if the key has only read access or read/write'),
          ),
        ),
        title: v.pipe(v.string(), v.description('Title of the key to add')),
      }),
    )
    .output(PublicKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersUsernameKeysId: t.procedure
    .input(
      v.object({
        username: v.string(),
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
  postAdminUsersUsernameOrgs: t.procedure
    .input(
      v.object({
        username: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the organization')),
        ),
        email: v.optional(
          v.pipe(v.string(), v.description('The email address of the organization')),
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
            v.description('possible values are `public` (default), `limited` or `private`'),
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
  postAdminUsersUsernameRename: t.procedure
    .input(
      v.object({
        username: v.string(),
        new_username: v.pipe(
          v.string(),
          v.description(
            'New username for this user. This name cannot be in use yet by any other user.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsersUsernameRepos: t.procedure
    .input(
      v.object({
        username: v.string(),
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
})
