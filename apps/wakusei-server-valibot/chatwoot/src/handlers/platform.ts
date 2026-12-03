import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountCreateUpdatePayloadSchema,
  AccountUserSchema,
  AgentBotSchema,
  PlatformAccountSchema,
  PlatformAgentBotCreateUpdatePayloadSchema,
  UserCreateUpdatePayloadSchema,
  UserSchema,
} from '../components'

export const postPlatformApiV1Accounts = os
  .route({
    method: 'POST',
    path: '/platform/api/v1/accounts',
    tags: ['Accounts'],
    summary: 'Create an Account',
    description: 'Create an Account',
    successDescription: 'Success',
  })
  .input(AccountCreateUpdatePayloadSchema)
  .output(PlatformAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformApiV1AccountsAccountId = os
  .route({
    method: 'GET',
    path: '/platform/api/v1/accounts/{account_id}',
    tags: ['Accounts'],
    summary: 'Get an account details',
    description: 'Get the details of an account',
    successDescription: 'Success',
  })
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PlatformAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlatformApiV1AccountsAccountId = os
  .route({
    method: 'DELETE',
    path: '/platform/api/v1/accounts/{account_id}',
    tags: ['Accounts'],
    summary: 'Delete an Account',
    description: 'Delete an Account',
    successDescription: 'Success',
  })
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlatformApiV1AccountsAccountId = os
  .route({
    method: 'PATCH',
    path: '/platform/api/v1/accounts/{account_id}',
    tags: ['Accounts'],
    summary: 'Update an account',
    description: "Update an account's attributes",
    successDescription: 'Success',
  })
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('Name of the account'),
          v.metadata({ examples: ['My Account'] }),
        ),
      ),
      locale: v.optional(
        v.pipe(
          v.string(),
          v.description('The locale of the account'),
          v.metadata({ examples: ['en'] }),
        ),
      ),
      domain: v.optional(
        v.pipe(
          v.string(),
          v.description('The domain of the account'),
          v.metadata({ examples: ['example.com'] }),
        ),
      ),
      support_email: v.optional(
        v.pipe(
          v.string(),
          v.description('The support email of the account'),
          v.metadata({ examples: ['support@example.com'] }),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'suspended']),
          v.description('The status of the account'),
          v.metadata({ examples: ['active'] }),
        ),
      ),
      limits: v.optional(
        v.pipe(
          v.object({}),
          v.description('The limits of the account'),
          v.metadata({ examples: [{}] }),
        ),
      ),
      custom_attributes: v.optional(
        v.pipe(
          v.object({}),
          v.description('The custom attributes of the account'),
          v.metadata({ examples: [{}] }),
        ),
      ),
    }),
  )
  .output(PlatformAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformApiV1AccountsAccountIdAccountUsers = os
  .route({
    method: 'GET',
    path: '/platform/api/v1/accounts/{account_id}/account_users',
    tags: ['Account Users'],
    summary: 'List all Account Users',
    description: 'List all account users',
    successDescription: 'Success',
  })
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(AccountUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlatformApiV1AccountsAccountIdAccountUsers = os
  .route({
    method: 'POST',
    path: '/platform/api/v1/accounts/{account_id}/account_users',
    tags: ['Account Users'],
    summary: 'Create an Account User',
    description: 'Create an Account User',
    successDescription: 'Success',
  })
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the user'),
        v.metadata({ examples: [1] }),
      ),
      role: v.pipe(
        v.string(),
        v.description('whether user is an administrator or agent'),
        v.metadata({ examples: ['administrator'] }),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        account_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the account')),
        user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the user')),
        role: v.pipe(v.string(), v.description('whether user is an administrator or agent')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlatformApiV1AccountsAccountIdAccountUsers = os
  .route({
    method: 'DELETE',
    path: '/platform/api/v1/accounts/{account_id}/account_users',
    tags: ['Account Users'],
    summary: 'Delete an Account User',
    description: 'Delete an Account User',
    successDescription: 'Success',
  })
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformApiV1AgentBots = os
  .route({
    method: 'GET',
    path: '/platform/api/v1/agent_bots',
    tags: ['AgentBots'],
    summary: 'List all AgentBots',
    description: 'List all agent bots available',
    successDescription: 'Success',
  })
  .output(v.pipe(v.array(AgentBotSchema), v.description('Array of agent bots')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlatformApiV1AgentBots = os
  .route({
    method: 'POST',
    path: '/platform/api/v1/agent_bots',
    tags: ['AgentBots'],
    summary: 'Create an Agent Bot',
    description: 'Create an agent bot',
    successDescription: 'Success',
  })
  .input(PlatformAgentBotCreateUpdatePayloadSchema)
  .output(AgentBotSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformApiV1AgentBotsId = os
  .route({
    method: 'GET',
    path: '/platform/api/v1/agent_bots/{id}',
    tags: ['AgentBots'],
    summary: 'Get an agent bot details',
    description: 'Get the details of an agent bot',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(AgentBotSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlatformApiV1AgentBotsId = os
  .route({
    method: 'DELETE',
    path: '/platform/api/v1/agent_bots/{id}',
    tags: ['AgentBots'],
    summary: 'Delete an AgentBot',
    description: 'Delete an AgentBot',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlatformApiV1AgentBotsId = os
  .route({
    method: 'PATCH',
    path: '/platform/api/v1/agent_bots/{id}',
    tags: ['AgentBots'],
    summary: 'Update an agent bot',
    description: "Update an agent bot's attributes",
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the agent bot'),
          v.metadata({ examples: ['My Agent Bot'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('The description of the agent bot'),
          v.metadata({ examples: ['This is a sample agent bot'] }),
        ),
      ),
      outgoing_url: v.optional(
        v.pipe(
          v.string(),
          v.description('The webhook URL for the bot'),
          v.metadata({ examples: ['https://example.com/webhook'] }),
        ),
      ),
      account_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The account ID to associate the agent bot with'),
          v.metadata({ examples: [1] }),
        ),
      ),
      avatar: v.optional(
        v.pipe(
          v.file(),
          v.description('Send the form data with the avatar image binary or use the avatar_url'),
        ),
      ),
      avatar_url: v.optional(
        v.pipe(
          v.string(),
          v.description('The url to a jpeg, png file for the agent bot avatar'),
          v.metadata({ examples: ['https://example.com/avatar.png'] }),
        ),
      ),
    }),
  )
  .output(AgentBotSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlatformApiV1Users = os
  .route({
    method: 'POST',
    path: '/platform/api/v1/users',
    tags: ['Users'],
    summary: 'Create a User',
    description: 'Create a User',
    successDescription: 'Success',
  })
  .input(UserCreateUpdatePayloadSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformApiV1UsersId = os
  .route({
    method: 'GET',
    path: '/platform/api/v1/users/{id}',
    tags: ['Users'],
    summary: 'Get an user details',
    description: 'Get the details of an user',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlatformApiV1UsersId = os
  .route({
    method: 'DELETE',
    path: '/platform/api/v1/users/{id}',
    tags: ['Users'],
    summary: 'Delete a User',
    description: 'Delete a User',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlatformApiV1UsersId = os
  .route({
    method: 'PATCH',
    path: '/platform/api/v1/users/{id}',
    tags: ['Users'],
    summary: 'Update a user',
    description: "Update a user's attributes",
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(
        v.pipe(v.string(), v.description('Name of the user'), v.metadata({ examples: ['Daniel'] })),
      ),
      display_name: v.optional(
        v.pipe(
          v.string(),
          v.description('Display name of the user'),
          v.metadata({ examples: ['Dan'] }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.string(),
          v.description('Email of the user'),
          v.metadata({ examples: ['daniel@acme.inc'] }),
        ),
      ),
      password: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Password must contain uppercase, lowercase letters, number and a special character',
          ),
          v.metadata({ examples: ['Password2!'] }),
        ),
      ),
      custom_attributes: v.optional(
        v.pipe(
          v.object({}),
          v.description('Custom attributes you want to associate with the user'),
          v.metadata({ examples: [{}] }),
        ),
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformApiV1UsersIdLogin = os
  .route({
    method: 'GET',
    path: '/platform/api/v1/users/{id}/login',
    tags: ['Users'],
    summary: 'Get User SSO Link',
    description: 'Get the sso link of a user',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ url: v.pipe(v.string(), v.description('SSO url to autenticate the user')) }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlatformApiV1UsersIdToken = os
  .route({
    method: 'POST',
    path: '/platform/api/v1/users/{id}/token',
    tags: ['Users'],
    summary: 'Get User Access Token',
    description: 'Get the access token of a user',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        access_token: v.pipe(v.string(), v.description('Access token of the user')),
        expiry: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Expiry timestamp'),
        ),
        user: v.partial(
          v.object({
            id: v.pipe(v.pipe(v.number(), v.integer()), v.description('User ID')),
            name: v.pipe(v.string(), v.description("User's full name")),
            display_name: v.pipe(v.string(), v.description("User's display name")),
            email: v.pipe(v.string(), v.description("User's email address")),
            pubsub_token: v.pipe(v.string(), v.description("User's pubsub token")),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
