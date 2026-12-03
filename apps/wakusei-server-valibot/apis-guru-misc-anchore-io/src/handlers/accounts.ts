import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ state: v.optional(v.picklist(['enabled', 'disabled', 'deleting'])) }))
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
  .input(v.object({ accountname: v.string() }))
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
  .input(v.object({ accountname: v.string() }))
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
    v.object({
      accountname: v.string(),
      state: v.optional(
        v.pipe(v.picklist(['enabled', 'disabled']), v.description('The status of the account')),
      ),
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
  .input(v.object({ accountname: v.string() }))
  .output(v.pipe(v.array(UserSchema), v.description('List of user credential records')))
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
    v.object({
      accountname: v.string(),
      password: v.pipe(
        v.pipe(v.string(), v.regex(/.{6,128}$/)),
        v.description(
          'The initial password for the user, must be at least 6 characters, up to 128',
        ),
      ),
      username: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$/)),
        v.description('The username to create'),
      ),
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
  .input(v.object({ accountname: v.string(), username: v.string() }))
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
  .input(v.object({ accountname: v.string(), username: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountnameUsersUsernameCredentials = os
  .route({
    method: 'GET',
    path: '/accounts/{accountname}/users/{username}/credentials',
    tags: ['User Management'],
    summary: 'Get current credential summary',
    successDescription: 'User credential listing',
  })
  .input(v.object({ accountname: v.string(), username: v.string() }))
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
    v.object({
      accountname: v.string(),
      username: v.string(),
      created_at: v.optional(
        v.pipe(v.string(), v.description('The timestamp of creation of the credential')),
      ),
      type: v.pipe(v.literal('password'), v.description('The type of credential')),
      value: v.pipe(v.string(), v.description('The credential value (e.g. the password)')),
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
    v.object({
      accountname: v.string(),
      username: v.string(),
      credential_type: v.literal('password'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
