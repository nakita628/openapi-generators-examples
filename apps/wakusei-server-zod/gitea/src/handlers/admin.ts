import { os } from '@orpc/server'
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

export const getAdminActionsJobs = os
  .route({
    method: 'GET',
    path: '/admin/actions/jobs',
    tags: ['admin'],
    summary: 'Lists all jobs',
    successDescription: 'WorkflowJobsList',
  })
  .input(
    z.object({
      status: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
      order: z.string().exactOptional(),
    }),
  )
  .output(ActionWorkflowJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminActionsRunners = os
  .route({
    method: 'GET',
    path: '/admin/actions/runners',
    tags: ['admin'],
    summary: 'Get all runners',
    successDescription: 'RunnerList',
  })
  .input(z.object({ disabled: z.stringbool().exactOptional() }))
  .output(ActionRunnersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminActionsRunnersRegistrationToken = os
  .route({
    method: 'POST',
    path: '/admin/actions/runners/registration-token',
    tags: ['admin'],
    summary: 'Get a global actions runner registration token',
    successDescription: 'RegistrationToken is response related to registration token',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminActionsRunnersRunnerId = os
  .route({
    method: 'GET',
    path: '/admin/actions/runners/{runner_id}',
    tags: ['admin'],
    summary: 'Get a global runner',
    successDescription: 'Runner',
  })
  .input(z.object({ runner_id: z.string() }))
  .output(ActionRunnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminActionsRunnersRunnerId = os
  .route({
    method: 'DELETE',
    path: '/admin/actions/runners/{runner_id}',
    tags: ['admin'],
    summary: 'Delete a global runner',
    successStatus: 204,
    successDescription: 'runner has been deleted',
  })
  .input(z.object({ runner_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminActionsRunnersRunnerId = os
  .route({
    method: 'PATCH',
    path: '/admin/actions/runners/{runner_id}',
    tags: ['admin'],
    summary: 'Update a global runner',
    successDescription: 'Runner',
  })
  .input(z.object({ runner_id: z.string(), disabled: z.boolean() }))
  .output(ActionRunnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminActionsRuns = os
  .route({
    method: 'GET',
    path: '/admin/actions/runs',
    tags: ['admin'],
    summary: 'Lists all runs',
    successDescription: 'WorkflowRunsList',
  })
  .input(
    z.object({
      event: z.string().exactOptional(),
      branch: z.string().exactOptional(),
      status: z.string().exactOptional(),
      actor: z.string().exactOptional(),
      head_sha: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(ActionWorkflowRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminActionsVariables = os
  .route({
    method: 'GET',
    path: '/admin/actions/variables',
    tags: ['admin'],
    summary: 'Get the instance-level variables list',
    successDescription: 'VariableList',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ActionVariableSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminActionsVariablesVariablename = os
  .route({
    method: 'GET',
    path: '/admin/actions/variables/{variablename}',
    tags: ['admin'],
    summary: 'Get an instance-level variable',
    successDescription: 'ActionVariable',
  })
  .input(z.object({ variablename: z.string() }))
  .output(ActionVariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminActionsVariablesVariablename = os
  .route({
    method: 'POST',
    path: '/admin/actions/variables/{variablename}',
    tags: ['admin'],
    summary: 'Create an instance-level variable',
    successStatus: 201,
    successDescription: 'successfully created the instance-level variable',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminActionsVariablesVariablename = os
  .route({
    method: 'PUT',
    path: '/admin/actions/variables/{variablename}',
    tags: ['admin'],
    summary: 'Update an instance-level variable',
    successStatus: 204,
    successDescription: 'response when updating an instance-level variable',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminActionsVariablesVariablename = os
  .route({
    method: 'DELETE',
    path: '/admin/actions/variables/{variablename}',
    tags: ['admin'],
    summary: 'Delete an instance-level variable',
    successStatus: 204,
    successDescription: 'response when deleting an instance-level variable',
  })
  .input(z.object({ variablename: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminCron = os
  .route({
    method: 'GET',
    path: '/admin/cron',
    tags: ['admin'],
    summary: 'List cron tasks',
    successDescription: 'CronList',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(CronSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminCronTask = os
  .route({
    method: 'POST',
    path: '/admin/cron/{task}',
    tags: ['admin'],
    summary: 'Run cron task',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(z.object({ task: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminEmails = os
  .route({
    method: 'GET',
    path: '/admin/emails',
    tags: ['admin'],
    summary: 'List all emails',
    successDescription: 'EmailList',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(EmailSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminEmailsSearch = os
  .route({
    method: 'GET',
    path: '/admin/emails/search',
    tags: ['admin'],
    summary: 'Search all emails',
    successDescription: 'EmailList',
  })
  .input(
    z.object({
      q: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(EmailSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminHooks = os
  .route({
    method: 'GET',
    path: '/admin/hooks',
    tags: ['admin'],
    summary: "List system's webhooks",
    successDescription: 'HookList',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      type: z.enum(['system', 'default', 'all']).default('system').exactOptional(),
    }),
  )
  .output(z.array(HookSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminHooks = os
  .route({
    method: 'POST',
    path: '/admin/hooks',
    tags: ['admin'],
    summary: 'Create a hook',
    successStatus: 201,
    successDescription: 'Hook',
  })
  .input(CreateHookOptionSchema)
  .output(HookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminHooksId = os
  .route({
    method: 'GET',
    path: '/admin/hooks/{id}',
    tags: ['admin'],
    summary: 'Get a hook',
    successDescription: 'Hook',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(HookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminHooksId = os
  .route({
    method: 'DELETE',
    path: '/admin/hooks/{id}',
    tags: ['admin'],
    summary: 'Delete a hook',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminHooksId = os
  .route({
    method: 'PATCH',
    path: '/admin/hooks/{id}',
    tags: ['admin'],
    summary: 'Update a hook',
    successDescription: 'Hook',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminOrgs = os
  .route({
    method: 'GET',
    path: '/admin/orgs',
    tags: ['admin'],
    summary: 'List all organizations',
    successDescription: 'OrganizationList',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(OrganizationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminPackages = os
  .route({
    method: 'GET',
    path: '/admin/packages',
    tags: ['admin'],
    summary: 'List all packages',
    successDescription: 'PackageList',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsers = os
  .route({
    method: 'GET',
    path: '/admin/users',
    tags: ['admin'],
    summary: 'Search users according filter conditions',
    successDescription: 'UserList',
  })
  .input(
    z.object({
      source_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      login_name: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
      order: z.string().exactOptional(),
      q: z.string().exactOptional(),
      visibility: z.string().exactOptional(),
      is_active: z.stringbool().exactOptional(),
      is_admin: z.stringbool().exactOptional(),
      is_restricted: z.stringbool().exactOptional(),
      is_2fa_enabled: z.stringbool().exactOptional(),
      is_prohibit_login: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminUsers = os
  .route({
    method: 'POST',
    path: '/admin/users',
    tags: ['admin'],
    summary: 'Create a user',
    successStatus: 201,
    successDescription: 'User',
  })
  .input(CreateUserOptionSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminUsersUsername = os
  .route({
    method: 'DELETE',
    path: '/admin/users/{username}',
    tags: ['admin'],
    summary: 'Delete a user',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(z.object({ username: z.string(), purge: z.stringbool().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminUsersUsername = os
  .route({
    method: 'PATCH',
    path: '/admin/users/{username}',
    tags: ['admin'],
    summary: 'Edit an existing user',
    successDescription: 'User',
  })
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
      location: z.string().meta({ description: "The user's location or address" }).exactOptional(),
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
      website: z.string().meta({ description: "The user's personal website URL" }).exactOptional(),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsersUsernameBadges = os
  .route({
    method: 'GET',
    path: '/admin/users/{username}/badges',
    tags: ['admin'],
    summary: "List a user's badges",
    successDescription: 'BadgeList',
  })
  .input(z.object({ username: z.string() }))
  .output(z.array(BadgeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminUsersUsernameBadges = os
  .route({
    method: 'POST',
    path: '/admin/users/{username}/badges',
    tags: ['admin'],
    summary: 'Add a badge to a user',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(
    z.object({
      username: z.string(),
      badge_slugs: z
        .array(z.string())
        .meta({ examples: [['badge1', 'badge2']] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminUsersUsernameBadges = os
  .route({
    method: 'DELETE',
    path: '/admin/users/{username}/badges',
    tags: ['admin'],
    summary: 'Remove a badge from a user',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(
    z.object({
      username: z.string(),
      badge_slugs: z
        .array(z.string())
        .meta({ examples: [['badge1', 'badge2']] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminUsersUsernameKeys = os
  .route({
    method: 'POST',
    path: '/admin/users/{username}/keys',
    tags: ['admin'],
    summary: 'Add a public key on behalf of a user',
    successStatus: 201,
    successDescription: 'PublicKey',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminUsersUsernameKeysId = os
  .route({
    method: 'DELETE',
    path: '/admin/users/{username}/keys/{id}',
    tags: ['admin'],
    summary: "Delete a user's public key",
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(z.object({ username: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminUsersUsernameOrgs = os
  .route({
    method: 'POST',
    path: '/admin/users/{username}/orgs',
    tags: ['admin'],
    summary: 'Create an organization',
    successStatus: 201,
    successDescription: 'Organization',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminUsersUsernameRename = os
  .route({
    method: 'POST',
    path: '/admin/users/{username}/rename',
    tags: ['admin'],
    summary: 'Rename a user',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminUsersUsernameRepos = os
  .route({
    method: 'POST',
    path: '/admin/users/{username}/repos',
    tags: ['admin'],
    summary: 'Create a repository on behalf of a user',
    successStatus: 201,
    successDescription: 'Repository',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
