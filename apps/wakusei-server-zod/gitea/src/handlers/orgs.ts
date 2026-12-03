import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ org: z.string() }))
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
  .input(z.object({ org: z.string() }))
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
    z.object({
      org: z.string(),
      description: z
        .string()
        .meta({ description: 'The description of the organization' })
        .exactOptional(),
      email: z
        .string()
        .meta({ description: 'The email address of the organization; use empty string to clear' })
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
        description: 'possible values are `public`, `limited` or `private`',
      }).exactOptional(),
      website: z
        .string()
        .meta({ description: 'The website URL of the organization' })
        .exactOptional(),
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
    z.object({
      org: z.string(),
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
  .input(z.object({ org: z.string(), disabled: z.stringbool().exactOptional() }))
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
  .input(z.object({ org: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgActionsRunnersRunnerId = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/actions/runners/{runner_id}',
    tags: ['organization'],
    summary: 'Get an org-level runner',
    successDescription: 'Runner',
  })
  .input(z.object({ org: z.string(), runner_id: z.string() }))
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
  .input(z.object({ org: z.string(), runner_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrgsOrgActionsRunnersRunnerId = os
  .route({
    method: 'PATCH',
    path: '/orgs/{org}/actions/runners/{runner_id}',
    tags: ['organization'],
    summary: 'Update an org-level runner',
    successDescription: 'Runner',
  })
  .input(z.object({ org: z.string(), runner_id: z.string(), disabled: z.boolean() }))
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
    z.object({
      org: z.string(),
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

export const getOrgsOrgActionsSecrets = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/actions/secrets',
    tags: ['organization'],
    summary: "List an organization's actions secrets",
    successDescription: 'SecretList',
  })
  .input(
    z.object({
      org: z.string(),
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
  .output(z.array(SecretSchema))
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
    z.object({
      org: z.string(),
      secretname: z.string(),
      data: z.string().meta({ description: 'Data of the secret to update' }),
      description: z
        .string()
        .meta({ description: 'Description of the secret to update' })
        .exactOptional(),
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
  .input(z.object({ org: z.string(), secretname: z.string() }))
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
    z.object({
      org: z.string(),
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

export const getOrgsOrgActionsVariablesVariablename = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/actions/variables/{variablename}',
    tags: ['organization'],
    summary: 'Get an org-level variable',
    successDescription: 'ActionVariable',
  })
  .input(z.object({ org: z.string(), variablename: z.string() }))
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
    z.object({
      org: z.string(),
      variablename: z.string(),
      description: z
        .string()
        .meta({ description: 'Description of the variable to create' })
        .exactOptional(),
      value: z.string().meta({ description: 'Value of the variable to create' }),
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
    z.object({
      org: z.string(),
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

export const deleteOrgsOrgActionsVariablesVariablename = os
  .route({
    method: 'DELETE',
    path: '/orgs/{org}/actions/variables/{variablename}',
    tags: ['organization'],
    summary: 'Delete an org-level variable',
    successDescription: 'ActionVariable',
  })
  .input(z.object({ org: z.string(), variablename: z.string() }))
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
    z.object({
      org: z.string(),
      date: z.iso.date().exactOptional(),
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
  .output(z.array(ActivitySchema))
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
    z.object({
      org: z.string(),
      image: z.string().meta({ description: 'image must be base64 encoded' }).exactOptional(),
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
  .input(z.object({ org: z.string() }))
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
    z.object({
      org: z.string(),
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
  .output(z.array(UserSchema))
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
  .input(z.object({ org: z.string(), username: z.string() }))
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
  .input(z.object({ org: z.string(), username: z.string(), note: z.string().exactOptional() }))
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
  .input(z.object({ org: z.string(), username: z.string() }))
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
    z.object({
      org: z.string(),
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
  .output(z.array(HookSchema))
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
    z.object({
      org: z.string(),
      active: z
        .boolean()
        .default(false)
        .meta({ description: 'Whether the webhook should be active upon creation' })
        .exactOptional(),
      authorization_header: z
        .string()
        .meta({ description: 'Authorization header to include in webhook requests' })
        .exactOptional(),
      branch_filter: z
        .string()
        .meta({
          description: 'Branch filter pattern to determine which branches trigger the webhook',
        })
        .exactOptional(),
      config: CreateHookOptionConfigSchema,
      events: z
        .array(z.string())
        .meta({ description: 'List of events that will trigger this webhook' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Optional human-readable name for the webhook' })
        .exactOptional(),
      type: z
        .enum([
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
        ])
        .meta({ description: 'The type of the webhook to create' }),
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
  .input(z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      org: z.string(),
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

export const getOrgsOrgLabels = os
  .route({
    method: 'GET',
    path: '/orgs/{org}/labels',
    tags: ['organization'],
    summary: "List an organization's labels",
    successDescription: 'LabelList',
  })
  .input(
    z.object({
      org: z.string(),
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
  .output(z.array(LabelSchema))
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
    z.object({
      org: z.string(),
      color: z.string().meta({ examples: ['#00aabb'] }),
      description: z
        .string()
        .meta({ description: "Description provides additional context about the label's purpose" })
        .exactOptional(),
      exclusive: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      is_archived: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      name: z.string().meta({ description: 'Name is the display name for the new label' }),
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
  .input(z.object({ org: z.string(), id: z.string() }))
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
  .input(z.object({ org: z.string(), id: z.string() }))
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
    z.object({
      org: z.string(),
      id: z.string(),
      color: z
        .string()
        .meta({ examples: ['#00aabb'] })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: "Description provides additional context about the label's purpose" })
        .exactOptional(),
      exclusive: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      is_archived: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Name is the new display name for the label' })
        .exactOptional(),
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
    z.object({
      org: z.string(),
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
  .output(z.array(UserSchema))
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
  .input(z.object({ org: z.string(), username: z.string() }))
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
  .input(z.object({ org: z.string(), username: z.string() }))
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
    z.object({
      org: z.string(),
      state: z.enum(['open', 'closed', 'all']).default('open').exactOptional(),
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
  .output(z.array(ProjectSchema))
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
    z.object({
      org: z.string(),
      card_type: z
        .string()
        .meta({ description: 'Card type: "text_only" or "images_and_text"' })
        .exactOptional(),
      description: z.string().exactOptional(),
      template_type: z
        .string()
        .meta({ description: 'Template type: "none", "basic_kanban" or "bug_triage"' })
        .exactOptional(),
      title: z.string(),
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
  .input(z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      org: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      card_type: z
        .string()
        .meta({ description: 'Card type: "text_only" or "images_and_text"' })
        .exactOptional(),
      description: z.string().exactOptional(),
      state: StateTypeSchema.exactOptional(),
      title: z.string().exactOptional(),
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
    z.object({
      org: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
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
  .output(z.array(ProjectColumnSchema))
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
    z.object({
      org: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      color: z
        .string()
        .meta({ description: 'Column color in 6-digit hex format, e.g. #FF0000' })
        .exactOptional(),
      title: z.string(),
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
    z.object({
      org: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      column_ids: z
        .array(
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        )
        .meta({
          description: 'Every column ID of the project, in the desired left-to-right order',
        }),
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
    z.object({
      org: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      column_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      org: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      column_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      org: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      column_id: z.coerce.bigint().pipe(z.int64()),
      color: z
        .string()
        .meta({ description: 'Column color in 6-digit hex format, e.g. #FF0000' })
        .exactOptional(),
      sorting: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Position of the column within the project, between -128 and 127' })
        .exactOptional(),
      title: z.string().exactOptional(),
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
    z.object({
      org: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      column_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      org: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      column_id: z.coerce.bigint().pipe(z.int64()),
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
  .output(z.array(IssueSchema))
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
    z.object({
      org: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      column_id: z.coerce.bigint().pipe(z.int64()),
      issue_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      org: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      column_id: z.coerce.bigint().pipe(z.int64()),
      issue_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      org: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      issue_id: z.coerce.bigint().pipe(z.int64()),
      column_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Target column to move the issue into' }),
      sorting: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Position within the column, ascending. Omit to append. Negative values sort above\nthe rest, equal values are ordered newest first.',
        })
        .exactOptional(),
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
    z.object({
      org: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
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
  .output(z.array(ProjectWorkflowSchema))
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
    z.object({
      org: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      actions: ProjectWorkflowActionsSchema.exactOptional(),
      enabled: z.boolean().meta({ description: 'defaults to true' }).exactOptional(),
      event: z.string(),
      filters: ProjectWorkflowFiltersSchema.exactOptional(),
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
    z.object({
      org: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      workflow_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      org: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      workflow_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      org: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      workflow_id: z.coerce.bigint().pipe(z.int64()),
      actions: ProjectWorkflowActionsSchema.exactOptional(),
      enabled: z.boolean().exactOptional(),
      filters: ProjectWorkflowFiltersSchema.exactOptional(),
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
    z.object({
      org: z.string(),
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
  .output(z.array(UserSchema))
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
  .input(z.object({ org: z.string(), username: z.string() }))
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
  .input(z.object({ org: z.string(), username: z.string() }))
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
  .input(z.object({ org: z.string(), username: z.string() }))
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
    z.object({
      org: z.string(),
      new_name: z
        .string()
        .meta({
          description:
            'New username for this org. This name cannot be in use yet by any other user.',
        }),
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
    z.object({
      org: z.string(),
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
  .output(z.array(RepositorySchema))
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
    z.object({
      org: z.string(),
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

export const deleteOrgsOrgRepos = os
  .route({
    method: 'DELETE',
    path: '/orgs/{org}/repos',
    tags: ['organization'],
    summary: 'Delete all repositories in an organization',
    successStatus: 202,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(z.object({ org: z.string() }))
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
    z.object({
      org: z.string(),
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
  .output(z.array(TeamSchema))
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
    z.object({
      org: z.string(),
      can_create_org_repo: z
        .boolean()
        .meta({ description: 'Whether the team can create repositories in the organization' })
        .exactOptional(),
      description: z.string().meta({ description: 'The description of the team' }).exactOptional(),
      includes_all_repositories: z
        .boolean()
        .meta({
          description: 'Whether the team has access to all repositories in the organization',
        })
        .exactOptional(),
      name: z.string(),
      permission: RepoWritePermissionSchema.meta({
        description: 'All units have this permission (read/write/admin)',
      }).exactOptional(),
      units: z
        .array(z.string())
        .meta({
          description:
            'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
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
        })
        .exactOptional(),
      units_map: z
        .record(z.string(), z.string())
        .meta({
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
        })
        .exactOptional(),
      visibility: TeamVisibilitySchema.meta({
        description:
          'Team visibility within the organization. Defaults to the instance\'s default team visibility, "private" unless configured.',
      }).exactOptional(),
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
    z.object({
      org: z.string(),
      q: z.string().exactOptional(),
      include_desc: z.stringbool().exactOptional(),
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
  .output(z.object({ data: z.array(TeamSchema).exactOptional(), ok: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
