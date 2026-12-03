import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ActionRunnerSchema,
  ActionRunnersResponseSchema,
  ActionVariableSchema,
  ActionWorkflowJobsResponseSchema,
  ActionWorkflowRunsResponseSchema,
  CreateEmailOptionSchema,
  CreateGPGKeyOptionSchema,
  CreateHookOptionSchema,
  CreateKeyOptionSchema,
  CreateOAuth2ApplicationOptionsSchema,
  CreateProjectOptionSchema,
  CreateRepoOptionSchema,
  DeleteEmailOptionSchema,
  EmailSchema,
  GPGKeySchema,
  HookSchema,
  IssueSchema,
  OAuth2ApplicationSchema,
  OrganizationSchema,
  ProjectColumnSchema,
  ProjectSchema,
  ProjectWorkflowActionsSchema,
  ProjectWorkflowFiltersSchema,
  ProjectWorkflowSchema,
  PublicKeySchema,
  RepositorySchema,
  StateTypeSchema,
  StopWatchSchema,
  TeamSchema,
  TrackedTimeSchema,
  UpdateUserAvatarOptionSchema,
  UserSchema,
  UserSettingsOptionsSchema,
  UserSettingsSchema,
} from '../components'

export const getUser = os
  .route({
    method: 'GET',
    path: '/user',
    tags: ['user'],
    summary: 'Get the authenticated user',
    successDescription: 'User',
  })
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserActionsJobs = os
  .route({
    method: 'GET',
    path: '/user/actions/jobs',
    tags: ['user'],
    summary: 'Get workflow jobs',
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

export const getUserActionsRunners = os
  .route({
    method: 'GET',
    path: '/user/actions/runners',
    tags: ['user'],
    summary: 'Get user-level runners',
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

export const postUserActionsRunnersRegistrationToken = os
  .route({
    method: 'POST',
    path: '/user/actions/runners/registration-token',
    tags: ['user'],
    summary: "Get a user's actions runner registration token",
    successDescription: 'RegistrationToken is response related to registration token',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserActionsRunnersRunnerId = os
  .route({
    method: 'GET',
    path: '/user/actions/runners/{runner_id}',
    tags: ['user'],
    summary: 'Get a user-level runner',
    successDescription: 'Runner',
  })
  .input(v.object({ runner_id: v.string() }))
  .output(ActionRunnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserActionsRunnersRunnerId = os
  .route({
    method: 'DELETE',
    path: '/user/actions/runners/{runner_id}',
    tags: ['user'],
    summary: 'Delete a user-level runner',
    successStatus: 204,
    successDescription: 'runner has been deleted',
  })
  .input(v.object({ runner_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUserActionsRunnersRunnerId = os
  .route({
    method: 'PATCH',
    path: '/user/actions/runners/{runner_id}',
    tags: ['user'],
    summary: 'Update a user-level runner',
    successDescription: 'Runner',
  })
  .input(v.object({ runner_id: v.string(), disabled: v.boolean() }))
  .output(ActionRunnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserActionsRuns = os
  .route({
    method: 'GET',
    path: '/user/actions/runs',
    tags: ['user'],
    summary: 'Get workflow runs',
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

export const putUserActionsSecretsSecretname = os
  .route({
    method: 'PUT',
    path: '/user/actions/secrets/{secretname}',
    tags: ['user'],
    summary: 'Create or Update a secret value in a user scope',
    successStatus: 201,
    successDescription: 'response when creating a secret',
  })
  .input(
    v.object({
      secretname: v.string(),
      data: v.pipe(v.string(), v.description('Data of the secret to update')),
      description: v.optional(
        v.pipe(v.string(), v.description('Description of the secret to update')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserActionsSecretsSecretname = os
  .route({
    method: 'DELETE',
    path: '/user/actions/secrets/{secretname}',
    tags: ['user'],
    summary: 'Delete a secret in a user scope',
    successStatus: 204,
    successDescription: 'delete one secret of the user',
  })
  .input(v.object({ secretname: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserActionsVariables = os
  .route({
    method: 'GET',
    path: '/user/actions/variables',
    tags: ['user'],
    summary: 'Get the user-level list of variables which is created by current doer',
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

export const getUserActionsVariablesVariablename = os
  .route({
    method: 'GET',
    path: '/user/actions/variables/{variablename}',
    tags: ['user'],
    summary: 'Get a user-level variable which is created by current doer',
    successDescription: 'ActionVariable',
  })
  .input(v.object({ variablename: v.string() }))
  .output(ActionVariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserActionsVariablesVariablename = os
  .route({
    method: 'POST',
    path: '/user/actions/variables/{variablename}',
    tags: ['user'],
    summary: 'Create a user-level variable',
    successStatus: 201,
    successDescription: 'successfully created the user-level variable',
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

export const putUserActionsVariablesVariablename = os
  .route({
    method: 'PUT',
    path: '/user/actions/variables/{variablename}',
    tags: ['user'],
    summary: 'Update a user-level variable which is created by current doer',
    successStatus: 201,
    successDescription: 'response when updating a variable',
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

export const deleteUserActionsVariablesVariablename = os
  .route({
    method: 'DELETE',
    path: '/user/actions/variables/{variablename}',
    tags: ['user'],
    summary: 'Delete a user-level variable which is created by current doer',
    successStatus: 201,
    successDescription: 'response when deleting a variable',
  })
  .input(v.object({ variablename: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserApplicationsOauth2 = os
  .route({
    method: 'GET',
    path: '/user/applications/oauth2',
    tags: ['user'],
    summary: "List the authenticated user's oauth2 applications",
    successDescription: 'OAuth2ApplicationList represents a list of OAuth2 applications.',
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
  .output(v.array(OAuth2ApplicationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserApplicationsOauth2 = os
  .route({
    method: 'POST',
    path: '/user/applications/oauth2',
    tags: ['user'],
    summary: 'creates a new OAuth2 application',
    successStatus: 201,
    successDescription: 'OAuth2Application',
  })
  .input(CreateOAuth2ApplicationOptionsSchema)
  .output(OAuth2ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserApplicationsOauth2Id = os
  .route({
    method: 'GET',
    path: '/user/applications/oauth2/{id}',
    tags: ['user'],
    summary: 'get an OAuth2 Application',
    successDescription: 'OAuth2Application',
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
  .output(OAuth2ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserApplicationsOauth2Id = os
  .route({
    method: 'DELETE',
    path: '/user/applications/oauth2/{id}',
    tags: ['user'],
    summary: 'delete an OAuth2 Application',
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

export const patchUserApplicationsOauth2Id = os
  .route({
    method: 'PATCH',
    path: '/user/applications/oauth2/{id}',
    tags: ['user'],
    summary: 'update an OAuth2 Application, this includes regenerating the client secret',
    successDescription: 'OAuth2Application',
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
      confidential_client: v.optional(
        v.pipe(v.boolean(), v.description('Whether the client is confidential')),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The name of the OAuth2 application'))),
      redirect_uris: v.optional(
        v.pipe(v.array(v.string()), v.description('The list of allowed redirect URIs')),
      ),
      skip_secondary_authorization: v.optional(
        v.pipe(v.boolean(), v.description('Whether to skip secondary authorization')),
      ),
    }),
  )
  .output(OAuth2ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserAvatar = os
  .route({
    method: 'POST',
    path: '/user/avatar',
    tags: ['user'],
    summary: 'Update Avatar',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(UpdateUserAvatarOptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserAvatar = os
  .route({
    method: 'DELETE',
    path: '/user/avatar',
    tags: ['user'],
    summary: 'Delete Avatar',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserBlocks = os
  .route({
    method: 'GET',
    path: '/user/blocks',
    tags: ['user'],
    summary: 'List users blocked by the authenticated user',
    successDescription: 'UserList',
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
  .output(v.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserBlocksUsername = os
  .route({
    method: 'GET',
    path: '/user/blocks/{username}',
    tags: ['user'],
    summary: 'Check if a user is blocked by the authenticated user',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(v.object({ username: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserBlocksUsername = os
  .route({
    method: 'PUT',
    path: '/user/blocks/{username}',
    tags: ['user'],
    summary: 'Block a user',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(v.object({ username: v.string(), note: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserBlocksUsername = os
  .route({
    method: 'DELETE',
    path: '/user/blocks/{username}',
    tags: ['user'],
    summary: 'Unblock a user',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(v.object({ username: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserEmails = os
  .route({
    method: 'GET',
    path: '/user/emails',
    tags: ['user'],
    summary: "List the authenticated user's email addresses",
    successDescription: 'EmailList',
  })
  .output(v.array(EmailSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserEmails = os
  .route({
    method: 'POST',
    path: '/user/emails',
    tags: ['user'],
    summary: 'Add email addresses',
    successStatus: 201,
    successDescription: 'EmailList',
  })
  .input(CreateEmailOptionSchema)
  .output(v.array(EmailSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserEmails = os
  .route({
    method: 'DELETE',
    path: '/user/emails',
    tags: ['user'],
    summary: 'Delete email addresses',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(DeleteEmailOptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserFollowers = os
  .route({
    method: 'GET',
    path: '/user/followers',
    tags: ['user'],
    summary: "List the authenticated user's followers",
    successDescription: 'UserList',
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
  .output(v.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserFollowing = os
  .route({
    method: 'GET',
    path: '/user/following',
    tags: ['user'],
    summary: 'List the users that the authenticated user is following',
    successDescription: 'UserList',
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
  .output(v.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserFollowingUsername = os
  .route({
    method: 'GET',
    path: '/user/following/{username}',
    tags: ['user'],
    summary: 'Check whether a user is followed by the authenticated user',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(v.object({ username: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserFollowingUsername = os
  .route({
    method: 'PUT',
    path: '/user/following/{username}',
    tags: ['user'],
    summary: 'Follow a user',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(v.object({ username: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserFollowingUsername = os
  .route({
    method: 'DELETE',
    path: '/user/following/{username}',
    tags: ['user'],
    summary: 'Unfollow a user',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(v.object({ username: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserGpgKeyToken = os
  .route({
    method: 'GET',
    path: '/user/gpg_key_token',
    tags: ['user'],
    summary: 'Get a Token to verify',
    successDescription: 'APIString is a string response',
  })
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserGpgKeyVerify = os
  .route({
    method: 'POST',
    path: '/user/gpg_key_verify',
    tags: ['user'],
    summary: 'Verify a GPG key',
    successStatus: 201,
    successDescription: 'GPGKey',
  })
  .output(GPGKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserGpgKeys = os
  .route({
    method: 'GET',
    path: '/user/gpg_keys',
    tags: ['user'],
    summary: "List the authenticated user's GPG keys",
    successDescription: 'GPGKeyList',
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
  .output(v.array(GPGKeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserGpgKeys = os
  .route({
    method: 'POST',
    path: '/user/gpg_keys',
    tags: ['user'],
    summary: 'Create a GPG key',
    successStatus: 201,
    successDescription: 'GPGKey',
  })
  .input(CreateGPGKeyOptionSchema)
  .output(GPGKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserGpgKeysId = os
  .route({
    method: 'GET',
    path: '/user/gpg_keys/{id}',
    tags: ['user'],
    summary: 'Get a GPG key',
    successDescription: 'GPGKey',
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
  .output(GPGKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserGpgKeysId = os
  .route({
    method: 'DELETE',
    path: '/user/gpg_keys/{id}',
    tags: ['user'],
    summary: 'Remove a GPG key',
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

export const getUserHooks = os
  .route({
    method: 'GET',
    path: '/user/hooks',
    tags: ['user'],
    summary: "List the authenticated user's webhooks",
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
    }),
  )
  .output(v.array(HookSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserHooks = os
  .route({
    method: 'POST',
    path: '/user/hooks',
    tags: ['user'],
    summary: 'Create a hook',
    successStatus: 201,
    successDescription: 'Hook',
  })
  .input(CreateHookOptionSchema)
  .output(HookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserHooksId = os
  .route({
    method: 'GET',
    path: '/user/hooks/{id}',
    tags: ['user'],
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

export const deleteUserHooksId = os
  .route({
    method: 'DELETE',
    path: '/user/hooks/{id}',
    tags: ['user'],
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

export const patchUserHooksId = os
  .route({
    method: 'PATCH',
    path: '/user/hooks/{id}',
    tags: ['user'],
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

export const getUserKeys = os
  .route({
    method: 'GET',
    path: '/user/keys',
    tags: ['user'],
    summary: "List the authenticated user's public keys",
    successDescription: 'PublicKeyList',
  })
  .input(
    v.object({
      fingerprint: v.optional(v.string()),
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
  .output(v.array(PublicKeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserKeys = os
  .route({
    method: 'POST',
    path: '/user/keys',
    tags: ['user'],
    summary: 'Create a public key',
    successStatus: 201,
    successDescription: 'PublicKey',
  })
  .input(CreateKeyOptionSchema)
  .output(PublicKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserKeysId = os
  .route({
    method: 'GET',
    path: '/user/keys/{id}',
    tags: ['user'],
    summary: 'Get a public key',
    successDescription: 'PublicKey',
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
  .output(PublicKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserKeysId = os
  .route({
    method: 'DELETE',
    path: '/user/keys/{id}',
    tags: ['user'],
    summary: 'Delete a public key',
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

export const getUserOrgs = os
  .route({
    method: 'GET',
    path: '/user/orgs',
    tags: ['organization'],
    summary: "List the current user's organizations",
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

export const getUserProjects = os
  .route({
    method: 'GET',
    path: '/user/projects',
    tags: ['user'],
    summary: 'List your projects',
    successDescription: 'ProjectList',
  })
  .input(
    v.object({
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

export const postUserProjects = os
  .route({
    method: 'POST',
    path: '/user/projects',
    tags: ['user'],
    summary: 'Create a project owned by the authenticated user',
    successStatus: 201,
    successDescription: 'Project',
  })
  .input(CreateProjectOptionSchema)
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserProjectsId = os
  .route({
    method: 'GET',
    path: '/user/projects/{id}',
    tags: ['user'],
    summary: 'Get a project',
    successDescription: 'Project',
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
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserProjectsId = os
  .route({
    method: 'DELETE',
    path: '/user/projects/{id}',
    tags: ['user'],
    summary: 'Delete a project',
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

export const patchUserProjectsId = os
  .route({
    method: 'PATCH',
    path: '/user/projects/{id}',
    tags: ['user'],
    summary: 'Edit a project',
    successDescription: 'Project',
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

export const getUserProjectsIdColumns = os
  .route({
    method: 'GET',
    path: '/user/projects/{id}/columns',
    tags: ['user'],
    summary: "List a project's columns",
    successDescription: 'ProjectColumnList',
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

export const postUserProjectsIdColumns = os
  .route({
    method: 'POST',
    path: '/user/projects/{id}/columns',
    tags: ['user'],
    summary: 'Create a column in a project',
    successStatus: 201,
    successDescription: 'ProjectColumn',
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
      color: v.optional(
        v.pipe(v.string(), v.description('Column color in 6-digit hex format, e.g. #FF0000')),
      ),
      title: v.string(),
    }),
  )
  .output(ProjectColumnSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserProjectsIdColumnsMove = os
  .route({
    method: 'POST',
    path: '/user/projects/{id}/columns/move',
    tags: ['user'],
    summary: "Reorder a project's columns",
    description:
      'Reorders every column of the project at once. The body lists all column IDs in their new order.',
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

export const getUserProjectsIdColumnsColumnId = os
  .route({
    method: 'GET',
    path: '/user/projects/{id}/columns/{column_id}',
    tags: ['user'],
    summary: 'Get a project column',
    successDescription: 'ProjectColumn',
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

export const deleteUserProjectsIdColumnsColumnId = os
  .route({
    method: 'DELETE',
    path: '/user/projects/{id}/columns/{column_id}',
    tags: ['user'],
    summary: 'Delete a project column',
    description:
      'The default column cannot be deleted while it is still the column new issues land in.',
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

export const patchUserProjectsIdColumnsColumnId = os
  .route({
    method: 'PATCH',
    path: '/user/projects/{id}/columns/{column_id}',
    tags: ['user'],
    summary: 'Edit a project column',
    successDescription: 'ProjectColumn',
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

export const postUserProjectsIdColumnsColumnIdDefault = os
  .route({
    method: 'POST',
    path: '/user/projects/{id}/columns/{column_id}/default',
    tags: ['user'],
    summary: "Set a project's default column",
    description: 'The default column is where newly assigned issues land.',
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

export const getUserProjectsIdColumnsColumnIdIssues = os
  .route({
    method: 'GET',
    path: '/user/projects/{id}/columns/{column_id}/issues',
    tags: ['user'],
    summary: 'List the issues in a project column',
    successDescription: 'IssueList',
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

export const postUserProjectsIdColumnsColumnIdIssuesIssueId = os
  .route({
    method: 'POST',
    path: '/user/projects/{id}/columns/{column_id}/issues/{issue_id}',
    tags: ['user'],
    summary: 'Add an issue to a project column',
    description:
      'Assigns the issue to the project if it is not a member yet, then places it in the column.',
    successStatus: 201,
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

export const deleteUserProjectsIdColumnsColumnIdIssuesIssueId = os
  .route({
    method: 'DELETE',
    path: '/user/projects/{id}/columns/{column_id}/issues/{issue_id}',
    tags: ['user'],
    summary: 'Remove an issue from a project column',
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

export const postUserProjectsIdIssuesIssueIdMove = os
  .route({
    method: 'POST',
    path: '/user/projects/{id}/issues/{issue_id}/move',
    tags: ['user'],
    summary: "Move an issue between a project's columns",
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

export const getUserProjectsIdWorkflows = os
  .route({
    method: 'GET',
    path: '/user/projects/{id}/workflows',
    tags: ['user'],
    summary: "List a project's workflows",
    successDescription: 'ProjectWorkflowList',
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

export const postUserProjectsIdWorkflows = os
  .route({
    method: 'POST',
    path: '/user/projects/{id}/workflows',
    tags: ['user'],
    summary: 'Create a project workflow',
    successStatus: 201,
    successDescription: 'ProjectWorkflow',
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
      actions: v.optional(ProjectWorkflowActionsSchema),
      enabled: v.optional(v.pipe(v.boolean(), v.description('defaults to true'))),
      event: v.string(),
      filters: v.optional(ProjectWorkflowFiltersSchema),
    }),
  )
  .output(ProjectWorkflowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserProjectsIdWorkflowsWorkflowId = os
  .route({
    method: 'GET',
    path: '/user/projects/{id}/workflows/{workflow_id}',
    tags: ['user'],
    summary: 'Get a project workflow',
    successDescription: 'ProjectWorkflow',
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

export const deleteUserProjectsIdWorkflowsWorkflowId = os
  .route({
    method: 'DELETE',
    path: '/user/projects/{id}/workflows/{workflow_id}',
    tags: ['user'],
    summary: 'Delete a project workflow',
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

export const patchUserProjectsIdWorkflowsWorkflowId = os
  .route({
    method: 'PATCH',
    path: '/user/projects/{id}/workflows/{workflow_id}',
    tags: ['user'],
    summary: 'Edit a project workflow',
    successDescription: 'ProjectWorkflow',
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

export const getUserRepos = os
  .route({
    method: 'GET',
    path: '/user/repos',
    tags: ['user'],
    summary: 'List the repos that the authenticated user owns',
    successDescription: 'RepositoryList',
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
  .output(v.array(RepositorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserRepos = os
  .route({
    method: 'POST',
    path: '/user/repos',
    tags: ['user'],
    summary: 'Create a repository',
    successStatus: 201,
    successDescription: 'Repository',
  })
  .input(CreateRepoOptionSchema)
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserSettings = os
  .route({
    method: 'GET',
    path: '/user/settings',
    tags: ['user'],
    summary: 'Get user settings',
    successDescription: 'UserSettings',
  })
  .output(UserSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUserSettings = os
  .route({
    method: 'PATCH',
    path: '/user/settings',
    tags: ['user'],
    summary: 'Update user settings',
    successDescription: 'UserSettings',
  })
  .input(UserSettingsOptionsSchema)
  .output(UserSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserStarred = os
  .route({
    method: 'GET',
    path: '/user/starred',
    tags: ['user'],
    summary: 'The repos that the authenticated user has starred',
    successDescription: 'RepositoryList',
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
  .output(v.array(RepositorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserStarredOwnerRepo = os
  .route({
    method: 'GET',
    path: '/user/starred/{owner}/{repo}',
    tags: ['user'],
    summary: 'Whether the authenticated is starring the repo',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(v.object({ owner: v.string(), repo: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserStarredOwnerRepo = os
  .route({
    method: 'PUT',
    path: '/user/starred/{owner}/{repo}',
    tags: ['user'],
    summary: 'Star the given repo',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(v.object({ owner: v.string(), repo: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserStarredOwnerRepo = os
  .route({
    method: 'DELETE',
    path: '/user/starred/{owner}/{repo}',
    tags: ['user'],
    summary: 'Unstar the given repo',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(v.object({ owner: v.string(), repo: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserStopwatches = os
  .route({
    method: 'GET',
    path: '/user/stopwatches',
    tags: ['user'],
    summary: 'Get list of all existing stopwatches',
    successDescription: 'StopWatchList',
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
  .output(v.array(StopWatchSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserSubscriptions = os
  .route({
    method: 'GET',
    path: '/user/subscriptions',
    tags: ['user'],
    summary: 'List repositories watched by the authenticated user',
    successDescription: 'RepositoryList',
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
  .output(v.array(RepositorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserTeams = os
  .route({
    method: 'GET',
    path: '/user/teams',
    tags: ['user'],
    summary: 'List all the teams a user belongs to',
    successDescription: 'TeamList',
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
  .output(v.array(TeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserTimes = os
  .route({
    method: 'GET',
    path: '/user/times',
    tags: ['user'],
    summary: "List the current user's tracked times",
    successDescription: 'TrackedTimeList',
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
      since: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      before: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(v.array(TrackedTimeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
