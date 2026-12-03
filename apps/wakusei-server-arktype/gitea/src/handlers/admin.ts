import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'status?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('string'),
      'order?': type('string'),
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
  .input(
    type({
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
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
  .input(type({ runner_id: type('string') }))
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
  .input(type({ runner_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminActionsRunnersRunnerId = os
  .route({
    method: 'PATCH',
    path: '/admin/actions/runners/{runner_id}',
    tags: ['admin'],
    summary: 'Update a global runner',
    successDescription: 'Runner',
  })
  .input(type({ runner_id: type('string'), disabled: type('boolean') }))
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
    type({
      'event?': type('string'),
      'branch?': type('string'),
      'status?': type('string'),
      'actor?': type('string'),
      'head_sha?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(ActionVariableSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminActionsVariablesVariablename = os
  .route({
    method: 'GET',
    path: '/admin/actions/variables/{variablename}',
    tags: ['admin'],
    summary: 'Get an instance-level variable',
    successDescription: 'ActionVariable',
  })
  .input(type({ variablename: type('string') }))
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
    type({
      variablename: type('string'),
      'description?': type('string').describe('Description of the variable to create'),
      value: type('string').describe('Value of the variable to create'),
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
    type({
      variablename: type('string'),
      'description?': type('string').describe('Description of the variable to update'),
      'name?': type('string').describe(
        "New name for the variable. If the field is empty, the variable name won't be updated.",
      ),
      value: type('string').describe('Value of the variable to update'),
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
  .input(type({ variablename: type('string') }))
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(CronSchema).array())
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
  .input(type({ task: type('string') }))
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(EmailSchema).array())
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
    type({
      'q?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(EmailSchema).array())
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?': type("'system' | 'default' | 'all'"),
    }),
  )
  .output(type(HookSchema).array())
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
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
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
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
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
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'active?': type('boolean').describe('Whether the webhook is active and will be triggered'),
      'authorization_header?': type('string').describe(
        'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
      ),
      'branch_filter?': type('string').describe(
        'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
      ),
      'config?': type({ '[string]': 'string' }).describe('Configuration settings for the webhook'),
      'events?': type('string[]').describe(
        'List of events that trigger this webhook, omitted or empty keeps the current events',
      ),
      'name?': type('string').describe('Optional human-readable name'),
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(OrganizationSchema).array())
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?': type.enumerated(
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
      ),
      'q?': type('string'),
    }),
  )
  .output(type(PackageSchema).array())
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
    type({
      'source_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'login_name?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('string'),
      'order?': type('string'),
      'q?': type('string'),
      'visibility?': type('string'),
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_admin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_restricted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_2fa_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_prohibit_login?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(UserSchema).array())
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
  .input(
    type({
      username: type('string'),
      'purge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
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
    type({
      username: type('string'),
      'active?': type('boolean').describe('Whether the user account is active'),
      'admin?': type('boolean').describe('Whether the user has administrator privileges'),
      'allow_create_organization?': type('boolean').describe(
        'Whether the user can create organizations',
      ),
      'allow_git_hook?': type('boolean').describe('Whether the user can use Git hooks'),
      'allow_import_local?': type('boolean').describe(
        'Whether the user can import local repositories',
      ),
      'description?': type('string').describe("The user's personal description or bio"),
      'email?': type('string.email').describe('The email address of the user'),
      'full_name?': type('string').describe('The full display name of the user'),
      'location?': type('string').describe("The user's location or address"),
      'login_name?': type('string').describe(
        'identifier of the user, provided by the external authenticator (if configured)',
      ),
      'max_repo_creation?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Maximum number of repositories the user can create'),
      'must_change_password?': type('boolean').describe(
        'Whether the user must change password on next login',
      ),
      'password?': type('string').describe('The plain text password for the user'),
      'prohibit_login?': type('boolean').describe('Whether the user is prohibited from logging in'),
      'restricted?': type('boolean').describe('Whether the user has restricted access privileges'),
      source_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The authentication source ID to associate with the user'),
      'type?': UserTypeStringSchema.describe('The user type'),
      'visibility?': VisibilityStringSchema.describe(
        'User visibility level: public, limited, or private',
      ),
      'website?': type('string').describe("The user's personal website URL"),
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
  .input(type({ username: type('string') }))
  .output(type(BadgeSchema).array())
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
  .input(type({ username: type('string'), 'badge_slugs?': type('string[]') }))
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
  .input(type({ username: type('string'), 'badge_slugs?': type('string[]') }))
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
    type({
      username: type('string'),
      key: type('string').describe('An armored SSH key to add'),
      'read_only?': type('boolean').describe(
        'Describe if the key has only read access or read/write',
      ),
      title: type('string').describe('Title of the key to add'),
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
  .input(
    type({
      username: type('string'),
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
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
    type({
      username: type('string'),
      'description?': type('string').describe('The description of the organization'),
      'email?': type('string').describe('The email address of the organization'),
      'full_name?': type('string').describe('The full display name of the organization'),
      'location?': type('string').describe('The location of the organization'),
      'repo_admin_change_team_access?': type('boolean').describe(
        'Whether repository administrators can change team access',
      ),
      'visibility?': VisibilityStringSchema.describe(
        'possible values are `public` (default), `limited` or `private`',
      ),
      'website?': type('string').describe('The website URL of the organization'),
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
    type({
      username: type('string'),
      new_username: type('string').describe(
        'New username for this user. This name cannot be in use yet by any other user.',
      ),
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
    type({
      username: type('string'),
      'auto_init?': type('boolean').describe('Whether the repository should be auto-initialized?'),
      'default_branch?': type('string').describe(
        'DefaultBranch of the repository (used when initializes and in template)',
      ),
      'description?': type('string').describe('Description of the repository to create'),
      'gitignores?': type('string').describe('Gitignores to use'),
      'issue_labels?': type('string').describe('Label-Set to use'),
      'license?': type('string').describe('License to use'),
      name: type('string').describe('Name of the repository to create'),
      'object_format_name?': ObjectFormatNameSchema.describe(
        'ObjectFormatName of the underlying git repository, empty string for default (sha1)',
      ),
      'private?': type('boolean').describe('Whether the repository is private'),
      'readme?': type('string').describe('Readme of the repository to create'),
      'template?': type('boolean').describe('Whether the repository is template'),
      'trust_model?': type(
        "'default' | 'collaborator' | 'committer' | 'collaboratorcommitter'",
      ).describe('TrustModel of the repository'),
    }),
  )
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
