import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string').describe('Name of the account'),
      'locale?': type('string').describe('The locale of the account'),
      'domain?': type('string').describe('The domain of the account'),
      'support_email?': type('string').describe('The support email of the account'),
      'status?': type("'active' | 'suspended'").describe('The status of the account'),
      'limits?': type({}).describe('The limits of the account'),
      'custom_attributes?': type({}).describe('The custom attributes of the account'),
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
    type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      user_id: type('number.integer').describe('The ID of the user'),
      role: type('string').describe('whether user is an administrator or agent'),
    }),
  )
  .output(
    type({
      'account_id?': type('number.integer').describe('The ID of the account'),
      'user_id?': type('number.integer').describe('The ID of the user'),
      'role?': type('string').describe('whether user is an administrator or agent'),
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
    type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .output(type(AgentBotSchema).array().describe('Array of agent bots'))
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string').describe('The name of the agent bot'),
      'description?': type('string').describe('The description of the agent bot'),
      'outgoing_url?': type('string').describe('The webhook URL for the bot'),
      'account_id?': type('number.integer').describe(
        'The account ID to associate the agent bot with',
      ),
      'avatar?': type('File').describe(
        'Send the form data with the avatar image binary or use the avatar_url',
      ),
      'avatar_url?': type('string').describe(
        'The url to a jpeg, png file for the agent bot avatar',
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string').describe('Name of the user'),
      'display_name?': type('string').describe('Display name of the user'),
      'email?': type('string').describe('Email of the user'),
      'password?': type('string').describe(
        'Password must contain uppercase, lowercase letters, number and a special character',
      ),
      'custom_attributes?': type({}).describe(
        'Custom attributes you want to associate with the user',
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'url?': type('string').describe('SSO url to autenticate the user') }))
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'access_token?': type('string').describe('Access token of the user'),
      'expiry?': type('number.integer | null').describe('Expiry timestamp'),
      'user?': type({
        'id?': type('number.integer').describe('User ID'),
        'name?': type('string').describe("User's full name"),
        'display_name?': type('string').describe("User's display name"),
        'email?': type('string').describe("User's email address"),
        'pubsub_token?': type('string').describe("User's pubsub token"),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
