import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getAdminActionsRunners: t.procedure
    .input(z.object({ disabled: z.boolean().exactOptional() }))
    .output(ActionRunnersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminActionsRunnersRegistrationToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminActionsRunnersRunnerId: t.procedure
    .input(z.object({ runner_id: z.string() }))
    .output(ActionRunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminActionsRunnersRunnerId: t.procedure
    .input(z.object({ runner_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminActionsRunnersRunnerId: t.procedure
    .input(z.object({ runner_id: z.string(), disabled: z.boolean() }))
    .output(ActionRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminActionsRuns: t.procedure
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
  getAdminActionsVariables: t.procedure
    .input(z.object({ page: z.int().exactOptional(), limit: z.int().exactOptional() }))
    .output(z.array(ActionVariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminActionsVariablesVariablename: t.procedure
    .input(z.object({ variablename: z.string() }))
    .output(ActionVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminActionsVariablesVariablename: t.procedure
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
  postAdminActionsVariablesVariablename: t.procedure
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
  deleteAdminActionsVariablesVariablename: t.procedure
    .input(z.object({ variablename: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminCron: t.procedure
    .input(z.object({ page: z.int().exactOptional(), limit: z.int().exactOptional() }))
    .output(z.array(CronSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminCronTask: t.procedure.input(z.object({ task: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminEmails: t.procedure
    .input(z.object({ page: z.int().exactOptional(), limit: z.int().exactOptional() }))
    .output(z.array(EmailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminEmailsSearch: t.procedure
    .input(
      z.object({
        q: z.string().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(EmailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminHooks: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        type: z.enum(['system', 'default', 'all']).default('system').exactOptional(),
      }),
    )
    .output(z.array(HookSchema))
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
  deleteAdminHooksId: t.procedure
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
  patchAdminHooksId: t.procedure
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
  getAdminOrgs: t.procedure
    .input(z.object({ page: z.int().exactOptional(), limit: z.int().exactOptional() }))
    .output(z.array(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminPackages: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        type: z
          .enum([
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
          ])
          .exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(z.array(PackageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsers: t.procedure
    .input(
      z.object({
        source_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        login_name: z.string().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        sort: z.string().exactOptional(),
        order: z.string().exactOptional(),
        q: z.string().exactOptional(),
        visibility: z.string().exactOptional(),
        is_active: z.boolean().exactOptional(),
        is_admin: z.boolean().exactOptional(),
        is_restricted: z.boolean().exactOptional(),
        is_2fa_enabled: z.boolean().exactOptional(),
        is_prohibit_login: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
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
    .input(z.object({ username: z.string(), purge: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminUsersUsername: t.procedure
    .input(
      z.object({
        username: z.string(),
        active: z
          .boolean()
          .meta({ description: 'Whether the user account is active' })
          .exactOptional(),
        admin: z
          .boolean()
          .meta({ description: 'Whether the user has administrator privileges' })
          .exactOptional(),
        allow_create_organization: z
          .boolean()
          .meta({ description: 'Whether the user can create organizations' })
          .exactOptional(),
        allow_git_hook: z
          .boolean()
          .meta({ description: 'Whether the user can use Git hooks' })
          .exactOptional(),
        allow_import_local: z
          .boolean()
          .meta({ description: 'Whether the user can import local repositories' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: "The user's personal description or bio" })
          .exactOptional(),
        email: z.email().meta({ description: 'The email address of the user' }).exactOptional(),
        full_name: z
          .string()
          .meta({ description: 'The full display name of the user' })
          .exactOptional(),
        location: z
          .string()
          .meta({ description: "The user's location or address" })
          .exactOptional(),
        login_name: z
          .string()
          .meta({
            description:
              'identifier of the user, provided by the external authenticator (if configured)',
          })
          .exactOptional(),
        max_repo_creation: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Maximum number of repositories the user can create' })
          .exactOptional(),
        must_change_password: z
          .boolean()
          .meta({ description: 'Whether the user must change password on next login' })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'The plain text password for the user' })
          .exactOptional(),
        prohibit_login: z
          .boolean()
          .meta({ description: 'Whether the user is prohibited from logging in' })
          .exactOptional(),
        restricted: z
          .boolean()
          .meta({ description: 'Whether the user has restricted access privileges' })
          .exactOptional(),
        source_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The authentication source ID to associate with the user' }),
        type: UserTypeStringSchema.meta({ description: 'The user type' }).exactOptional(),
        visibility: VisibilityStringSchema.meta({
          description: 'User visibility level: public, limited, or private',
        }).exactOptional(),
        website: z
          .string()
          .meta({ description: "The user's personal website URL" })
          .exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersUsernameBadges: t.procedure
    .input(z.object({ username: z.string() }))
    .output(z.array(BadgeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsersUsernameBadges: t.procedure
    .input(
      z.object({
        username: z.string(),
        badge_slugs: z
          .array(z.string())
          .meta({ examples: [['badge1', 'badge2']] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersUsernameBadges: t.procedure
    .input(
      z.object({
        username: z.string(),
        badge_slugs: z
          .array(z.string())
          .meta({ examples: [['badge1', 'badge2']] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsersUsernameKeys: t.procedure
    .input(
      z.object({
        username: z.string(),
        key: z.string().meta({ description: 'An armored SSH key to add' }),
        read_only: z
          .boolean()
          .meta({ description: 'Describe if the key has only read access or read/write' })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of the key to add' }),
      }),
    )
    .output(PublicKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersUsernameKeysId: t.procedure
    .input(
      z.object({
        username: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsersUsernameOrgs: t.procedure
    .input(
      z.object({
        username: z.string(),
        description: z
          .string()
          .meta({ description: 'The description of the organization' })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'The email address of the organization' })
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
          description: 'possible values are `public` (default), `limited` or `private`',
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
  postAdminUsersUsernameRename: t.procedure
    .input(
      z.object({
        username: z.string(),
        new_username: z
          .string()
          .meta({
            description:
              'New username for this user. This name cannot be in use yet by any other user.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsersUsernameRepos: t.procedure
    .input(
      z.object({
        username: z.string(),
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
})
