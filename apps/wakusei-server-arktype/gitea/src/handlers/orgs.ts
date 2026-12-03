import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getOrgs = os
  .route({
    method: 'GET',
    path: '/orgs',
    tags: ['organization'],
    summary: 'Get list of organizations',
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

export const postOrgs = os
  .route({
    method: 'POST',
    path: '/orgs',
    tags: ['organization'],
    summary: 'Create an organization',
    successStatus: 201,
    successDescription: 'Organization',
  })
  .input(CreateOrgOptionSchema)
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrg = os
  .route({
    method: 'GET',
    path: '/orgs/{org}',
    tags: ['organization'],
    summary: 'Get an organization',
    successDescription: 'Organization',
  })
  .input(type({ org: type('string') }))
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsOrg = os
  .route({
    method: 'DELETE',
    path: '/orgs/{org}',
    tags: ['organization'],
    summary: 'Delete an organization',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ org: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrgsOrg = os
  .route({
    method: 'PATCH',
    path: '/orgs/{org}',
    tags: ['organization'],
    summary: 'Edit an organization',
    successDescription: 'Organization',
  })
  .input(
    type({
      org: type('string'),
      'description?': type('string').describe('The description of the organization'),
      'email?': type('string').describe(
        'The email address of the organization; use empty string to clear',
      ),
      'full_name?': type('string').describe('The full display name of the organization'),
      'location?': type('string').describe('The location of the organization'),
      'repo_admin_change_team_access?': type('boolean').describe(
        'Whether repository administrators can change team access',
      ),
      'visibility?': VisibilityStringSchema.describe(
        'possible values are `public`, `limited` or `private`',
      ),
      'website?': type('string').describe('The website URL of the organization'),
    }),
  )
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgActionsJobs = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/actions/jobs',
    tags: ['organization'],
    summary: 'Get org-level workflow jobs',
    successDescription: 'WorkflowJobsList',
  })
  .input(
    type({
      org: type('string'),
      'status?': type('string'),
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
  .output(ActionWorkflowJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgActionsRunners = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/actions/runners',
    tags: ['organization'],
    summary: 'Get org-level runners',
    successDescription: 'RunnerList',
  })
  .input(
    type({
      org: type('string'),
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ActionRunnersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsOrgActionsRunnersRegistrationToken = os
  .route({
    method: 'POST',
    path: '/orgs/{org}/actions/runners/registration-token',
    tags: ['organization'],
    summary: "Get an organization's actions runner registration token",
    successDescription: 'RegistrationToken is response related to registration token',
  })
  .input(type({ org: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgActionsRunnersRunnerId = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/actions/runners/{runner_id}',
    tags: ['organization'],
    summary: 'Get an org-level runner',
    successDescription: 'Runner',
  })
  .input(type({ org: type('string'), runner_id: type('string') }))
  .output(ActionRunnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsOrgActionsRunnersRunnerId = os
  .route({
    method: 'DELETE',
    path: '/orgs/{org}/actions/runners/{runner_id}',
    tags: ['organization'],
    summary: 'Delete an org-level runner',
    successStatus: 204,
    successDescription: 'runner has been deleted',
  })
  .input(type({ org: type('string'), runner_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrgsOrgActionsRunnersRunnerId = os
  .route({
    method: 'PATCH',
    path: '/orgs/{org}/actions/runners/{runner_id}',
    tags: ['organization'],
    summary: 'Update an org-level runner',
    successDescription: 'Runner',
  })
  .input(type({ org: type('string'), runner_id: type('string'), disabled: type('boolean') }))
  .output(ActionRunnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgActionsRuns = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/actions/runs',
    tags: ['organization'],
    summary: 'Get org-level workflow runs',
    successDescription: 'WorkflowRunsList',
  })
  .input(
    type({
      org: type('string'),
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

export const getOrgsOrgActionsSecrets = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/actions/secrets',
    tags: ['organization'],
    summary: "List an organization's actions secrets",
    successDescription: 'SecretList',
  })
  .input(
    type({
      org: type('string'),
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
  .output(type(SecretSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgsOrgActionsSecretsSecretname = os
  .route({
    method: 'PUT',
    path: '/orgs/{org}/actions/secrets/{secretname}',
    tags: ['organization'],
    summary: 'Create or Update a secret value in an organization',
    successStatus: 201,
    successDescription: 'response when creating a secret',
  })
  .input(
    type({
      org: type('string'),
      secretname: type('string'),
      data: type('string').describe('Data of the secret to update'),
      'description?': type('string').describe('Description of the secret to update'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsOrgActionsSecretsSecretname = os
  .route({
    method: 'DELETE',
    path: '/orgs/{org}/actions/secrets/{secretname}',
    tags: ['organization'],
    summary: 'Delete a secret in an organization',
    successStatus: 204,
    successDescription: 'delete one secret of the organization',
  })
  .input(type({ org: type('string'), secretname: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgActionsVariables = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/actions/variables',
    tags: ['organization'],
    summary: 'Get an org-level variables list',
    successDescription: 'VariableList',
  })
  .input(
    type({
      org: type('string'),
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

export const getOrgsOrgActionsVariablesVariablename = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/actions/variables/{variablename}',
    tags: ['organization'],
    summary: 'Get an org-level variable',
    successDescription: 'ActionVariable',
  })
  .input(type({ org: type('string'), variablename: type('string') }))
  .output(ActionVariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsOrgActionsVariablesVariablename = os
  .route({
    method: 'POST',
    path: '/orgs/{org}/actions/variables/{variablename}',
    tags: ['organization'],
    summary: 'Create an org-level variable',
    successStatus: 201,
    successDescription: 'successfully created the org-level variable',
  })
  .input(
    type({
      org: type('string'),
      variablename: type('string'),
      'description?': type('string').describe('Description of the variable to create'),
      value: type('string').describe('Value of the variable to create'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgsOrgActionsVariablesVariablename = os
  .route({
    method: 'PUT',
    path: '/orgs/{org}/actions/variables/{variablename}',
    tags: ['organization'],
    summary: 'Update an org-level variable',
    successStatus: 201,
    successDescription: 'response when updating an org-level variable',
  })
  .input(
    type({
      org: type('string'),
      variablename: type('string'),
      'description?': type('string').describe('Description of the variable to update'),
      'name?': type('string').describe(
        "New name for the variable. If the field is empty, the variable name won't be updated.",
      ),
      value: type('string').describe('Value of the variable to update'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsOrgActionsVariablesVariablename = os
  .route({
    method: 'DELETE',
    path: '/orgs/{org}/actions/variables/{variablename}',
    tags: ['organization'],
    summary: 'Delete an org-level variable',
    successDescription: 'ActionVariable',
  })
  .input(type({ org: type('string'), variablename: type('string') }))
  .output(ActionVariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgActivitiesFeeds = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/activities/feeds',
    tags: ['organization'],
    summary: "List an organization's activity feeds",
    successDescription: 'ActivityFeedsList',
  })
  .input(
    type({
      org: type('string'),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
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
  .output(type(ActivitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsOrgAvatar = os
  .route({
    method: 'POST',
    path: '/orgs/{org}/avatar',
    tags: ['organization'],
    summary: 'Update Avatar',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(
    type({
      org: type('string'),
      'image?': type('string').describe('image must be base64 encoded'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsOrgAvatar = os
  .route({
    method: 'DELETE',
    path: '/orgs/{org}/avatar',
    tags: ['organization'],
    summary: 'Delete Avatar',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ org: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgBlocks = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/blocks',
    tags: ['organization'],
    summary: 'List users blocked by the organization',
    successDescription: 'UserList',
  })
  .input(
    type({
      org: type('string'),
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
  .output(type(UserSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgBlocksUsername = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/blocks/{username}',
    tags: ['organization'],
    summary: 'Check if a user is blocked by the organization',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ org: type('string'), username: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgsOrgBlocksUsername = os
  .route({
    method: 'PUT',
    path: '/orgs/{org}/blocks/{username}',
    tags: ['organization'],
    summary: 'Block a user',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ org: type('string'), username: type('string'), 'note?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsOrgBlocksUsername = os
  .route({
    method: 'DELETE',
    path: '/orgs/{org}/blocks/{username}',
    tags: ['organization'],
    summary: 'Unblock a user',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ org: type('string'), username: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgHooks = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/hooks',
    tags: ['organization'],
    summary: "List an organization's webhooks",
    successDescription: 'HookList',
  })
  .input(
    type({
      org: type('string'),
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
  .output(type(HookSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsOrgHooks = os
  .route({
    method: 'POST',
    path: '/orgs/{org}/hooks',
    tags: ['organization'],
    summary: 'Create a hook',
    successStatus: 201,
    successDescription: 'Hook',
  })
  .input(
    type({
      org: type('string'),
      'active?': type('boolean').describe('Whether the webhook should be active upon creation'),
      'authorization_header?': type('string').describe(
        'Authorization header to include in webhook requests',
      ),
      'branch_filter?': type('string').describe(
        'Branch filter pattern to determine which branches trigger the webhook',
      ),
      config: CreateHookOptionConfigSchema,
      'events?': type('string[]').describe('List of events that will trigger this webhook'),
      'name?': type('string').describe('Optional human-readable name for the webhook'),
      type: type(
        "'dingtalk' | 'discord' | 'gitea' | 'gogs' | 'msteams' | 'slack' | 'telegram' | 'feishu' | 'wechatwork' | 'packagist'",
      ).describe('The type of the webhook to create'),
    }),
  )
  .output(HookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgHooksId = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/hooks/{id}',
    tags: ['organization'],
    summary: 'Get a hook',
    successDescription: 'Hook',
  })
  .input(
    type({
      org: type('string'),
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

export const deleteOrgsOrgHooksId = os
  .route({
    method: 'DELETE',
    path: '/orgs/{org}/hooks/{id}',
    tags: ['organization'],
    summary: 'Delete a hook',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(
    type({
      org: type('string'),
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

export const patchOrgsOrgHooksId = os
  .route({
    method: 'PATCH',
    path: '/orgs/{org}/hooks/{id}',
    tags: ['organization'],
    summary: 'Update a hook',
    successDescription: 'Hook',
  })
  .input(
    type({
      org: type('string'),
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

export const getOrgsOrgLabels = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/labels',
    tags: ['organization'],
    summary: "List an organization's labels",
    successDescription: 'LabelList',
  })
  .input(
    type({
      org: type('string'),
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
  .output(type(LabelSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsOrgLabels = os
  .route({
    method: 'POST',
    path: '/orgs/{org}/labels',
    tags: ['organization'],
    summary: 'Create a label for an organization',
    successStatus: 201,
    successDescription: 'Label',
  })
  .input(
    type({
      org: type('string'),
      color: type('string'),
      'description?': type('string').describe(
        "Description provides additional context about the label's purpose",
      ),
      'exclusive?': type('boolean'),
      'is_archived?': type('boolean'),
      name: type('string').describe('Name is the display name for the new label'),
    }),
  )
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgLabelsId = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/labels/{id}',
    tags: ['organization'],
    summary: 'Get a single label',
    successDescription: 'Label',
  })
  .input(type({ org: type('string'), id: type('string') }))
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsOrgLabelsId = os
  .route({
    method: 'DELETE',
    path: '/orgs/{org}/labels/{id}',
    tags: ['organization'],
    summary: 'Delete a label',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ org: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrgsOrgLabelsId = os
  .route({
    method: 'PATCH',
    path: '/orgs/{org}/labels/{id}',
    tags: ['organization'],
    summary: 'Update a label',
    successDescription: 'Label',
  })
  .input(
    type({
      org: type('string'),
      id: type('string'),
      'color?': type('string'),
      'description?': type('string').describe(
        "Description provides additional context about the label's purpose",
      ),
      'exclusive?': type('boolean'),
      'is_archived?': type('boolean'),
      'name?': type('string').describe('Name is the new display name for the label'),
    }),
  )
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgMembers = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/members',
    tags: ['organization'],
    summary: "List an organization's members",
    successDescription: 'UserList',
  })
  .input(
    type({
      org: type('string'),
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
  .output(type(UserSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgMembersUsername = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/members/{username}',
    tags: ['organization'],
    summary: 'Check if a user is a member of an organization',
    successStatus: 204,
    successDescription: 'user is a member',
  })
  .input(type({ org: type('string'), username: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsOrgMembersUsername = os
  .route({
    method: 'DELETE',
    path: '/orgs/{org}/members/{username}',
    tags: ['organization'],
    summary: 'Remove a member from an organization',
    successStatus: 204,
    successDescription: 'member removed',
  })
  .input(type({ org: type('string'), username: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgProjects = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/projects',
    tags: ['organization'],
    summary: "List an organization's projects",
    successDescription: 'ProjectList',
  })
  .input(
    type({
      org: type('string'),
      'state?': type("'open' | 'closed' | 'all'"),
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
  .output(type(ProjectSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsOrgProjects = os
  .route({
    method: 'POST',
    path: '/orgs/{org}/projects',
    tags: ['organization'],
    summary: 'Create a project owned by an organization',
    successStatus: 201,
    successDescription: 'Project',
  })
  .input(
    type({
      org: type('string'),
      'card_type?': type('string').describe('Card type: "text_only" or "images_and_text"'),
      'description?': type('string'),
      'template_type?': type('string').describe(
        'Template type: "none", "basic_kanban" or "bug_triage"',
      ),
      title: type('string'),
    }),
  )
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgProjectsId = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/projects/{id}',
    tags: ['organization'],
    summary: 'Get a project',
    successDescription: 'Project',
  })
  .input(
    type({
      org: type('string'),
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsOrgProjectsId = os
  .route({
    method: 'DELETE',
    path: '/orgs/{org}/projects/{id}',
    tags: ['organization'],
    summary: 'Delete a project',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(
    type({
      org: type('string'),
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

export const patchOrgsOrgProjectsId = os
  .route({
    method: 'PATCH',
    path: '/orgs/{org}/projects/{id}',
    tags: ['organization'],
    summary: 'Edit a project',
    successDescription: 'Project',
  })
  .input(
    type({
      org: type('string'),
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'card_type?': type('string').describe('Card type: "text_only" or "images_and_text"'),
      'description?': type('string'),
      'state?': StateTypeSchema,
      'title?': type('string'),
    }),
  )
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgProjectsIdColumns = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/projects/{id}/columns',
    tags: ['organization'],
    summary: "List a project's columns",
    successDescription: 'ProjectColumnList',
  })
  .input(
    type({
      org: type('string'),
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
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
  .output(type(ProjectColumnSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsOrgProjectsIdColumns = os
  .route({
    method: 'POST',
    path: '/orgs/{org}/projects/{id}/columns',
    tags: ['organization'],
    summary: 'Create a column in a project',
    successStatus: 201,
    successDescription: 'ProjectColumn',
  })
  .input(
    type({
      org: type('string'),
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'color?': type('string').describe('Column color in 6-digit hex format, e.g. #FF0000'),
      title: type('string'),
    }),
  )
  .output(ProjectColumnSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsOrgProjectsIdColumnsMove = os
  .route({
    method: 'POST',
    path: '/orgs/{org}/projects/{id}/columns/move',
    tags: ['organization'],
    summary: "Reorder a project's columns",
    description:
      'Reorders every column of the project at once. The body lists all column IDs in their new order.',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(
    type({
      org: type('string'),
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      column_ids: type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('Every column ID of the project, in the desired left-to-right order'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgProjectsIdColumnsColumnId = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/projects/{id}/columns/{column_id}',
    tags: ['organization'],
    summary: 'Get a project column',
    successDescription: 'ProjectColumn',
  })
  .input(
    type({
      org: type('string'),
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      column_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(ProjectColumnSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsOrgProjectsIdColumnsColumnId = os
  .route({
    method: 'DELETE',
    path: '/orgs/{org}/projects/{id}/columns/{column_id}',
    tags: ['organization'],
    summary: 'Delete a project column',
    description:
      'The default column cannot be deleted while it is still the column new issues land in.',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(
    type({
      org: type('string'),
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      column_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrgsOrgProjectsIdColumnsColumnId = os
  .route({
    method: 'PATCH',
    path: '/orgs/{org}/projects/{id}/columns/{column_id}',
    tags: ['organization'],
    summary: 'Edit a project column',
    successDescription: 'ProjectColumn',
  })
  .input(
    type({
      org: type('string'),
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      column_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'color?': type('string').describe('Column color in 6-digit hex format, e.g. #FF0000'),
      'sorting?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Position of the column within the project, between -128 and 127'),
      'title?': type('string'),
    }),
  )
  .output(ProjectColumnSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsOrgProjectsIdColumnsColumnIdDefault = os
  .route({
    method: 'POST',
    path: '/orgs/{org}/projects/{id}/columns/{column_id}/default',
    tags: ['organization'],
    summary: "Set a project's default column",
    description: 'The default column is where newly assigned issues land.',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(
    type({
      org: type('string'),
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      column_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgProjectsIdColumnsColumnIdIssues = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/projects/{id}/columns/{column_id}/issues',
    tags: ['organization'],
    summary: 'List the issues in a project column',
    successDescription: 'IssueList',
  })
  .input(
    type({
      org: type('string'),
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      column_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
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
  .output(type(IssueSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsOrgProjectsIdColumnsColumnIdIssuesIssueId = os
  .route({
    method: 'POST',
    path: '/orgs/{org}/projects/{id}/columns/{column_id}/issues/{issue_id}',
    tags: ['organization'],
    summary: 'Add an issue to a project column',
    description:
      'Assigns the issue to the project if it is not a member yet, then places it in the column.',
    successStatus: 201,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(
    type({
      org: type('string'),
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      column_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      issue_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsOrgProjectsIdColumnsColumnIdIssuesIssueId = os
  .route({
    method: 'DELETE',
    path: '/orgs/{org}/projects/{id}/columns/{column_id}/issues/{issue_id}',
    tags: ['organization'],
    summary: 'Remove an issue from a project column',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(
    type({
      org: type('string'),
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      column_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      issue_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsOrgProjectsIdIssuesIssueIdMove = os
  .route({
    method: 'POST',
    path: '/orgs/{org}/projects/{id}/issues/{issue_id}/move',
    tags: ['organization'],
    summary: "Move an issue between a project's columns",
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(
    type({
      org: type('string'),
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      issue_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      column_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Target column to move the issue into'),
      'sorting?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Position within the column, ascending. Omit to append. Negative values sort above\nthe rest, equal values are ordered newest first.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgProjectsIdWorkflows = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/projects/{id}/workflows',
    tags: ['organization'],
    summary: "List a project's workflows",
    successDescription: 'ProjectWorkflowList',
  })
  .input(
    type({
      org: type('string'),
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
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
  .output(type(ProjectWorkflowSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsOrgProjectsIdWorkflows = os
  .route({
    method: 'POST',
    path: '/orgs/{org}/projects/{id}/workflows',
    tags: ['organization'],
    summary: 'Create a project workflow',
    successStatus: 201,
    successDescription: 'ProjectWorkflow',
  })
  .input(
    type({
      org: type('string'),
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'actions?': ProjectWorkflowActionsSchema,
      'enabled?': type('boolean').describe('defaults to true'),
      event: type('string'),
      'filters?': ProjectWorkflowFiltersSchema,
    }),
  )
  .output(ProjectWorkflowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgProjectsIdWorkflowsWorkflowId = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/projects/{id}/workflows/{workflow_id}',
    tags: ['organization'],
    summary: 'Get a project workflow',
    successDescription: 'ProjectWorkflow',
  })
  .input(
    type({
      org: type('string'),
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      workflow_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(ProjectWorkflowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsOrgProjectsIdWorkflowsWorkflowId = os
  .route({
    method: 'DELETE',
    path: '/orgs/{org}/projects/{id}/workflows/{workflow_id}',
    tags: ['organization'],
    summary: 'Delete a project workflow',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(
    type({
      org: type('string'),
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      workflow_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrgsOrgProjectsIdWorkflowsWorkflowId = os
  .route({
    method: 'PATCH',
    path: '/orgs/{org}/projects/{id}/workflows/{workflow_id}',
    tags: ['organization'],
    summary: 'Edit a project workflow',
    successDescription: 'ProjectWorkflow',
  })
  .input(
    type({
      org: type('string'),
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      workflow_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'actions?': ProjectWorkflowActionsSchema,
      'enabled?': type('boolean'),
      'filters?': ProjectWorkflowFiltersSchema,
    }),
  )
  .output(ProjectWorkflowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgPublicMembers = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/public_members',
    tags: ['organization'],
    summary: "List an organization's public members",
    successDescription: 'UserList',
  })
  .input(
    type({
      org: type('string'),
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
  .output(type(UserSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgPublicMembersUsername = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/public_members/{username}',
    tags: ['organization'],
    summary: 'Check if a user is a public member of an organization',
    successStatus: 204,
    successDescription: 'user is a public member',
  })
  .input(type({ org: type('string'), username: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgsOrgPublicMembersUsername = os
  .route({
    method: 'PUT',
    path: '/orgs/{org}/public_members/{username}',
    tags: ['organization'],
    summary: "Publicize a user's membership",
    successStatus: 204,
    successDescription: 'membership publicized',
  })
  .input(type({ org: type('string'), username: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsOrgPublicMembersUsername = os
  .route({
    method: 'DELETE',
    path: '/orgs/{org}/public_members/{username}',
    tags: ['organization'],
    summary: "Conceal a user's membership",
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ org: type('string'), username: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsOrgRename = os
  .route({
    method: 'POST',
    path: '/orgs/{org}/rename',
    tags: ['organization'],
    summary: 'Rename an organization',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(
    type({
      org: type('string'),
      new_name: type('string').describe(
        'New username for this org. This name cannot be in use yet by any other user.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgRepos = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/repos',
    tags: ['organization'],
    summary: "List an organization's repos",
    successDescription: 'RepositoryList',
  })
  .input(
    type({
      org: type('string'),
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
  .output(type(RepositorySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsOrgRepos = os
  .route({
    method: 'POST',
    path: '/orgs/{org}/repos',
    tags: ['organization'],
    summary: 'Create a repository in an organization',
    successStatus: 201,
    successDescription: 'Repository',
  })
  .input(
    type({
      org: type('string'),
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

export const deleteOrgsOrgRepos = os
  .route({
    method: 'DELETE',
    path: '/orgs/{org}/repos',
    tags: ['organization'],
    summary: 'Delete all repositories in an organization',
    successStatus: 202,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ org: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgTeams = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/teams',
    tags: ['organization'],
    summary: "List an organization's teams",
    successDescription: 'TeamList',
  })
  .input(
    type({
      org: type('string'),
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
  .output(type(TeamSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsOrgTeams = os
  .route({
    method: 'POST',
    path: '/orgs/{org}/teams',
    tags: ['organization'],
    summary: 'Create a team',
    successStatus: 201,
    successDescription: 'Team',
  })
  .input(
    type({
      org: type('string'),
      'can_create_org_repo?': type('boolean').describe(
        'Whether the team can create repositories in the organization',
      ),
      'description?': type('string').describe('The description of the team'),
      'includes_all_repositories?': type('boolean').describe(
        'Whether the team has access to all repositories in the organization',
      ),
      name: type('string'),
      'permission?': RepoWritePermissionSchema.describe(
        'All units have this permission (read/write/admin)',
      ),
      'units?': type('string[]').describe(
        'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
      ),
      'units_map?': type({ '[string]': 'string' }),
      'visibility?': TeamVisibilitySchema.describe(
        'Team visibility within the organization. Defaults to the instance\'s default team visibility, "private" unless configured.',
      ),
    }),
  )
  .output(TeamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgTeamsSearch = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/teams/search',
    tags: ['organization'],
    summary: 'Search for teams within an organization',
    successDescription: 'SearchResults of a successful search',
  })
  .input(
    type({
      org: type('string'),
      'q?': type('string'),
      'include_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  .output(type({ 'data?': type(TeamSchema).array(), 'ok?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
