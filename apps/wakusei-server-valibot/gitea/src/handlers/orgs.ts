import { os } from '@orpc/server'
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

export const getOrgs = os
  .route({
    method: 'GET',
    path: '/orgs',
    tags: ['organization'],
    summary: 'Get list of organizations',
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
  .input(v.object({ org: v.string() }))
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
  .input(v.object({ org: v.string() }))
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
      website: v.optional(v.pipe(v.string(), v.description('The website URL of the organization'))),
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
    v.object({
      org: v.string(),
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
    v.object({
      org: v.string(),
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

export const postOrgsOrgActionsRunnersRegistrationToken = os
  .route({
    method: 'POST',
    path: '/orgs/{org}/actions/runners/registration-token',
    tags: ['organization'],
    summary: "Get an organization's actions runner registration token",
    successDescription: 'RegistrationToken is response related to registration token',
  })
  .input(v.object({ org: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgActionsRunnersRunnerId = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/actions/runners/{runner_id}',
    tags: ['organization'],
    summary: 'Get an org-level runner',
    successDescription: 'Runner',
  })
  .input(v.object({ org: v.string(), runner_id: v.string() }))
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
  .input(v.object({ org: v.string(), runner_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrgsOrgActionsRunnersRunnerId = os
  .route({
    method: 'PATCH',
    path: '/orgs/{org}/actions/runners/{runner_id}',
    tags: ['organization'],
    summary: 'Update an org-level runner',
    successDescription: 'Runner',
  })
  .input(v.object({ org: v.string(), runner_id: v.string(), disabled: v.boolean() }))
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
    v.object({
      org: v.string(),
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

export const getOrgsOrgActionsSecrets = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/actions/secrets',
    tags: ['organization'],
    summary: "List an organization's actions secrets",
    successDescription: 'SecretList',
  })
  .input(
    v.object({
      org: v.string(),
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
  .output(v.array(SecretSchema))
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
    v.object({
      org: v.string(),
      secretname: v.string(),
      data: v.pipe(v.string(), v.description('Data of the secret to update')),
      description: v.optional(
        v.pipe(v.string(), v.description('Description of the secret to update')),
      ),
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
  .input(v.object({ org: v.string(), secretname: v.string() }))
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
    v.object({
      org: v.string(),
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

export const getOrgsOrgActionsVariablesVariablename = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/actions/variables/{variablename}',
    tags: ['organization'],
    summary: 'Get an org-level variable',
    successDescription: 'ActionVariable',
  })
  .input(v.object({ org: v.string(), variablename: v.string() }))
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
    v.object({
      org: v.string(),
      variablename: v.string(),
      description: v.optional(
        v.pipe(v.string(), v.description('Description of the variable to create')),
      ),
      value: v.pipe(v.string(), v.description('Value of the variable to create')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsOrgActionsVariablesVariablename = os
  .route({
    method: 'DELETE',
    path: '/orgs/{org}/actions/variables/{variablename}',
    tags: ['organization'],
    summary: 'Delete an org-level variable',
    successDescription: 'ActionVariable',
  })
  .input(v.object({ org: v.string(), variablename: v.string() }))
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
  .output(v.array(ActivitySchema))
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
    v.object({
      org: v.string(),
      image: v.optional(v.pipe(v.string(), v.description('image must be base64 encoded'))),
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
  .input(v.object({ org: v.string() }))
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
    v.object({
      org: v.string(),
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
  .output(v.array(UserSchema))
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
  .input(v.object({ org: v.string(), username: v.string() }))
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
  .input(v.object({ org: v.string(), username: v.string(), note: v.optional(v.string()) }))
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
  .input(v.object({ org: v.string(), username: v.string() }))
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
    v.object({
      org: v.string(),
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
  .output(v.array(HookSchema))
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
    v.object({
      org: v.string(),
      active: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether the webhook should be active upon creation'),
        ),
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
        v.pipe(v.array(v.string()), v.description('List of events that will trigger this webhook')),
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
    v.object({
      org: v.string(),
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
    v.object({
      org: v.string(),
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

export const patchOrgsOrgHooksId = os
  .route({
    method: 'PATCH',
    path: '/orgs/{org}/hooks/{id}',
    tags: ['organization'],
    summary: 'Update a hook',
    successDescription: 'Hook',
  })
  .input(
    v.object({
      org: v.string(),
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

export const getOrgsOrgLabels = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/labels',
    tags: ['organization'],
    summary: "List an organization's labels",
    successDescription: 'LabelList',
  })
  .input(
    v.object({
      org: v.string(),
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
  .output(v.array(LabelSchema))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgLabelsId = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/labels/{id}',
    tags: ['organization'],
    summary: 'Get a single label',
    successDescription: 'Label',
  })
  .input(v.object({ org: v.string(), id: v.string() }))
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
  .input(v.object({ org: v.string(), id: v.string() }))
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
    v.object({
      org: v.string(),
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
  .output(v.array(UserSchema))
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
  .input(v.object({ org: v.string(), username: v.string() }))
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
  .input(v.object({ org: v.string(), username: v.string() }))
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
    v.object({
      org: v.string(),
      state: v.optional(v.optional(v.picklist(['open', 'closed', 'all']), 'open')),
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
  .output(v.array(ProjectSchema))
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
    v.object({
      org: v.string(),
      card_type: v.optional(
        v.pipe(v.string(), v.description('Card type: "text_only" or "images_and_text"')),
      ),
      description: v.optional(v.string()),
      template_type: v.optional(
        v.pipe(v.string(), v.description('Template type: "none", "basic_kanban" or "bug_triage"')),
      ),
      title: v.string(),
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
    v.object({
      org: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
    v.object({
      org: v.string(),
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

export const patchOrgsOrgProjectsId = os
  .route({
    method: 'PATCH',
    path: '/orgs/{org}/projects/{id}',
    tags: ['organization'],
    summary: 'Edit a project',
    successDescription: 'Project',
  })
  .input(
    v.object({
      org: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
    v.object({
      org: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
  .output(v.array(ProjectColumnSchema))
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
    v.object({
      org: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
    v.object({
      org: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
    v.object({
      org: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      column_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
    v.object({
      org: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      column_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
    v.object({
      org: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      column_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
    v.object({
      org: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      column_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
    v.object({
      org: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      column_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
  .output(v.array(IssueSchema))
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
    v.object({
      org: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      column_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      issue_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
    v.object({
      org: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      column_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      issue_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
    v.object({
      org: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      issue_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
    v.object({
      org: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
  .output(v.array(ProjectWorkflowSchema))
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
    v.object({
      org: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
    v.object({
      org: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      workflow_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
    v.object({
      org: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      workflow_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
    v.object({
      org: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      workflow_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
    v.object({
      org: v.string(),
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
  .output(v.array(UserSchema))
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
  .input(v.object({ org: v.string(), username: v.string() }))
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
  .input(v.object({ org: v.string(), username: v.string() }))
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
  .input(v.object({ org: v.string(), username: v.string() }))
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
    v.object({
      org: v.string(),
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
  .output(v.array(RepositorySchema))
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
    v.object({
      org: v.string(),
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

export const deleteOrgsOrgRepos = os
  .route({
    method: 'DELETE',
    path: '/orgs/{org}/repos',
    tags: ['organization'],
    summary: 'Delete all repositories in an organization',
    successStatus: 202,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(v.object({ org: v.string() }))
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
    v.object({
      org: v.string(),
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
  .output(v.array(TeamSchema))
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
    v.object({
      org: v.string(),
      q: v.optional(v.string()),
      include_desc: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .output(v.partial(v.object({ data: v.array(TeamSchema), ok: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
