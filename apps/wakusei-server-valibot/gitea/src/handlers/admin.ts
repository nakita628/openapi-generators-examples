import { os } from '@orpc/server'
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

export const getAdminActionsJobs = os
  .route({
    method: 'GET',
    path: '/admin/actions/jobs',
    tags: ['admin'],
    summary: 'Lists all jobs',
    successDescription: 'WorkflowJobsList',
  })
  .input(
    v.object({
      status: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.string()),
      order: v.optional(v.string()),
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
    v.object({
      disabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
  .input(v.object({ runner_id: v.string() }))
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
  .input(v.object({ runner_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminActionsRunnersRunnerId = os
  .route({
    method: 'PATCH',
    path: '/admin/actions/runners/{runner_id}',
    tags: ['admin'],
    summary: 'Update a global runner',
    successDescription: 'Runner',
  })
  .input(v.object({ runner_id: v.string(), disabled: v.boolean() }))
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
    v.object({
      event: v.optional(v.string()),
      branch: v.optional(v.string()),
      status: v.optional(v.string()),
      actor: v.optional(v.string()),
      head_sha: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(ActionVariableSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminActionsVariablesVariablename = os
  .route({
    method: 'GET',
    path: '/admin/actions/variables/{variablename}',
    tags: ['admin'],
    summary: 'Get an instance-level variable',
    successDescription: 'ActionVariable',
  })
  .input(v.object({ variablename: v.string() }))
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
    v.object({
      variablename: v.string(),
      description: v.optional(
        v.pipe(v.string(), v.description('Description of the variable to create')),
      ),
      value: v.pipe(v.string(), v.description('Value of the variable to create')),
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
  .input(v.object({ variablename: v.string() }))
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(CronSchema))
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
  .input(v.object({ task: v.string() }))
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(EmailSchema))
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
    v.object({
      q: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(EmailSchema))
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      type: v.optional(v.optional(v.picklist(['system', 'default', 'all']), 'system')),
    }),
  )
  .output(v.array(HookSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(OrganizationSchema))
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      type: v.optional(
        v.picklist([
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
      q: v.optional(v.string()),
    }),
  )
  .output(v.array(PackageSchema))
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
    v.object({
      source_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      login_name: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.string()),
      order: v.optional(v.string()),
      q: v.optional(v.string()),
      visibility: v.optional(v.string()),
      is_active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      is_admin: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      is_restricted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      is_2fa_enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      is_prohibit_login: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(UserSchema))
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
    v.object({
      username: v.string(),
      purge: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
    v.object({
      username: v.string(),
      active: v.optional(v.pipe(v.boolean(), v.description('Whether the user account is active'))),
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
      full_name: v.optional(v.pipe(v.string(), v.description('The full display name of the user'))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsersUsernameBadges = os
  .route({
    method: 'GET',
    path: '/admin/users/{username}/badges',
    tags: ['admin'],
    summary: "List a user's badges",
    successDescription: 'BadgeList',
  })
  .input(v.object({ username: v.string() }))
  .output(v.array(BadgeSchema))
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
    v.object({
      username: v.string(),
      badge_slugs: v.optional(
        v.pipe(v.array(v.string()), v.metadata({ examples: [['badge1', 'badge2']] })),
      ),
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
    v.object({
      username: v.string(),
      badge_slugs: v.optional(
        v.pipe(v.array(v.string()), v.metadata({ examples: [['badge1', 'badge2']] })),
      ),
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
    v.object({
      username: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
    v.object({
      username: v.string(),
      description: v.optional(
        v.pipe(v.string(), v.description('The description of the organization')),
      ),
      email: v.optional(v.pipe(v.string(), v.description('The email address of the organization'))),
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
      website: v.optional(v.pipe(v.string(), v.description('The website URL of the organization'))),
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
    v.object({
      username: v.string(),
      auto_init: v.optional(
        v.pipe(v.boolean(), v.description('Whether the repository should be auto-initialized?')),
      ),
      default_branch: v.optional(
        v.pipe(
          v.string(),
          v.description('DefaultBranch of the repository (used when initializes and in template)'),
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
      private: v.optional(v.pipe(v.boolean(), v.description('Whether the repository is private'))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
