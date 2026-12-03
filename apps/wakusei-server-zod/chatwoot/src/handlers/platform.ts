import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      account_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      account_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      account_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z
        .string()
        .meta({ description: 'Name of the account', examples: ['My Account'] })
        .exactOptional(),
      locale: z
        .string()
        .meta({ description: 'The locale of the account', examples: ['en'] })
        .exactOptional(),
      domain: z
        .string()
        .meta({ description: 'The domain of the account', examples: ['example.com'] })
        .exactOptional(),
      support_email: z
        .string()
        .meta({
          description: 'The support email of the account',
          examples: ['support@example.com'],
        })
        .exactOptional(),
      status: z
        .enum(['active', 'suspended'])
        .meta({ description: 'The status of the account', examples: ['active'] })
        .exactOptional(),
      limits: z
        .object({})
        .meta({ description: 'The limits of the account', examples: [{}] })
        .exactOptional(),
      custom_attributes: z
        .object({})
        .meta({ description: 'The custom attributes of the account', examples: [{}] })
        .exactOptional(),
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
    z.object({
      account_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      account_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      user_id: z.int().meta({ description: 'The ID of the user', examples: [1] }),
      role: z
        .string()
        .meta({
          description: 'whether user is an administrator or agent',
          examples: ['administrator'],
        }),
    }),
  )
  .output(
    z.object({
      account_id: z.int().meta({ description: 'The ID of the account' }).exactOptional(),
      user_id: z.int().meta({ description: 'The ID of the user' }).exactOptional(),
      role: z
        .string()
        .meta({ description: 'whether user is an administrator or agent' })
        .exactOptional(),
    }),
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
    z.object({
      account_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
  .output(z.array(AgentBotSchema).meta({ description: 'Array of agent bots' }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z
        .string()
        .meta({ description: 'The name of the agent bot', examples: ['My Agent Bot'] })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: 'The description of the agent bot',
          examples: ['This is a sample agent bot'],
        })
        .exactOptional(),
      outgoing_url: z
        .string()
        .meta({
          description: 'The webhook URL for the bot',
          examples: ['https://example.com/webhook'],
        })
        .exactOptional(),
      account_id: z
        .int()
        .meta({ description: 'The account ID to associate the agent bot with', examples: [1] })
        .exactOptional(),
      avatar: z
        .file()
        .meta({
          description: 'Send the form data with the avatar image binary or use the avatar_url',
        })
        .exactOptional(),
      avatar_url: z
        .string()
        .meta({
          description: 'The url to a jpeg, png file for the agent bot avatar',
          examples: ['https://example.com/avatar.png'],
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z
        .string()
        .meta({ description: 'Name of the user', examples: ['Daniel'] })
        .exactOptional(),
      display_name: z
        .string()
        .meta({ description: 'Display name of the user', examples: ['Dan'] })
        .exactOptional(),
      email: z
        .string()
        .meta({ description: 'Email of the user', examples: ['daniel@acme.inc'] })
        .exactOptional(),
      password: z
        .string()
        .meta({
          description:
            'Password must contain uppercase, lowercase letters, number and a special character',
          examples: ['Password2!'],
        })
        .exactOptional(),
      custom_attributes: z
        .object({})
        .meta({
          description: 'Custom attributes you want to associate with the user',
          examples: [{}],
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(
    z.object({
      url: z.string().meta({ description: 'SSO url to autenticate the user' }).exactOptional(),
    }),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(
    z.object({
      access_token: z.string().meta({ description: 'Access token of the user' }).exactOptional(),
      expiry: z.int().nullable().meta({ description: 'Expiry timestamp' }).exactOptional(),
      user: z
        .object({
          id: z.int().meta({ description: 'User ID' }).exactOptional(),
          name: z.string().meta({ description: "User's full name" }).exactOptional(),
          display_name: z.string().meta({ description: "User's display name" }).exactOptional(),
          email: z.string().meta({ description: "User's email address" }).exactOptional(),
          pubsub_token: z.string().meta({ description: "User's pubsub token" }).exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
