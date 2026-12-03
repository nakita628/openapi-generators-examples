import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AccountCreationRequestSchema,
  AccountListSchema,
  AccountSchema,
  AccountStatusSchema,
  CredentialListSchema,
  UserSchema,
} from '../components'

export const getAccounts = os
  .route({
    method: 'GET',
    path: '/accounts',
    tags: ['User Management'],
    summary: 'List user summaries. Only available to the system admin user.',
    successDescription: 'Accound summary listing',
  })
  .input(z.object({ state: z.enum(['enabled', 'disabled', 'deleting']).exactOptional() }))
  .output(AccountListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccounts = os
  .route({
    method: 'POST',
    path: '/accounts',
    tags: ['User Management'],
    summary: 'Create a new user. Only avaialble to admin user.',
    successDescription: 'Account Record',
  })
  .input(AccountCreationRequestSchema)
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountname = os
  .route({
    method: 'GET',
    path: '/accounts/{accountname}',
    tags: ['User Management'],
    summary:
      'Get info about an user. Only available to admin user. Uses the main user Id, not a username.',
    successDescription: 'Get user information',
  })
  .input(z.object({ accountname: z.string() }))
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountsAccountname = os
  .route({
    method: 'DELETE',
    path: '/accounts/{accountname}',
    tags: ['User Management'],
    summary:
      'Delete the specified account, only allowed if the account is in the disabled state. All users will be deleted along with the account and all resources will be garbage collected',
    successStatus: 204,
    successDescription: 'Successful deletion',
  })
  .input(z.object({ accountname: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsAccountnameState = os
  .route({
    method: 'PUT',
    path: '/accounts/{accountname}/state',
    tags: ['User Management'],
    summary:
      'Update the state of an account to either enabled or disabled. For deletion use the DELETE route',
    successDescription: 'Updated state of the account',
  })
  .input(
    z.object({
      accountname: z.string(),
      state: z
        .enum(['enabled', 'disabled'])
        .meta({ description: 'The status of the account' })
        .exactOptional(),
    }),
  )
  .output(AccountStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountnameUsers = os
  .route({
    method: 'GET',
    path: '/accounts/{accountname}/users',
    tags: ['User Management'],
    summary: 'List accounts for the user',
    successDescription: 'User listing',
  })
  .input(z.object({ accountname: z.string() }))
  .output(z.array(UserSchema).meta({ description: 'List of user credential records' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountnameUsers = os
  .route({
    method: 'POST',
    path: '/accounts/{accountname}/users',
    tags: ['User Management'],
    summary: 'Create a new user',
    successDescription: 'Credential summary',
  })
  .input(
    z.object({
      accountname: z.string(),
      password: z
        .string()
        .regex(/.{6,128}$/)
        .meta({
          description:
            'The initial password for the user, must be at least 6 characters, up to 128',
        }),
      username: z
        .string()
        .regex(/^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$/)
        .meta({ description: 'The username to create' }),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountnameUsersUsername = os
  .route({
    method: 'GET',
    path: '/accounts/{accountname}/users/{username}',
    tags: ['User Management'],
    summary: 'Get a specific user in the specified account',
    successDescription: 'User record',
  })
  .input(z.object({ accountname: z.string(), username: z.string() }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountsAccountnameUsersUsername = os
  .route({
    method: 'DELETE',
    path: '/accounts/{accountname}/users/{username}',
    tags: ['User Management'],
    summary:
      'Delete a specific user credential by username of the credential. Cannot be the credential used to authenticate the request.',
    successStatus: 204,
    successDescription: 'Deleted credential',
  })
  .input(z.object({ accountname: z.string(), username: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountnameUsersUsernameCredentials = os
  .route({
    method: 'GET',
    path: '/accounts/{accountname}/users/{username}/credentials',
    tags: ['User Management'],
    summary: 'Get current credential summary',
    successDescription: 'User credential listing',
  })
  .input(z.object({ accountname: z.string(), username: z.string() }))
  .output(CredentialListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountnameUsersUsernameCredentials = os
  .route({
    method: 'POST',
    path: '/accounts/{accountname}/users/{username}/credentials',
    tags: ['User Management'],
    summary: 'add/replace credential',
    successDescription: 'Add a credential, overwritting if already exists',
  })
  .input(
    z.object({
      accountname: z.string(),
      username: z.string(),
      created_at: z
        .string()
        .meta({ description: 'The timestamp of creation of the credential' })
        .exactOptional(),
      type: z.literal('password').meta({ description: 'The type of credential' }),
      value: z.string().meta({ description: 'The credential value (e.g. the password)' }),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountsAccountnameUsersUsernameCredentials = os
  .route({
    method: 'DELETE',
    path: '/accounts/{accountname}/users/{username}/credentials',
    tags: ['User Management'],
    summary: 'Delete a credential by type',
    successStatus: 204,
    successDescription: 'Successful deletion',
  })
  .input(
    z.object({
      accountname: z.string(),
      username: z.string(),
      credential_type: z.literal('password'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
