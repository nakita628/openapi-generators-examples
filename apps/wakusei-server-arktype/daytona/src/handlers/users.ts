import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccountProviderSchema, CreateLinkedAccountSchema, UserSchema } from '../components'

export const getUsersMe = os
  .route({
    method: 'GET',
    path: '/users/me',
    tags: ['users'],
    summary: 'Get authenticated user',
    successDescription: 'User details',
  })
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersAccountProviders = os
  .route({
    method: 'GET',
    path: '/users/account-providers',
    tags: ['users'],
    summary: 'Get available account providers',
    successDescription: 'Available account providers',
  })
  .output(type(AccountProviderSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersLinkedAccounts = os
  .route({
    method: 'POST',
    path: '/users/linked-accounts',
    tags: ['users'],
    summary: 'Link account',
    successStatus: 204,
    successDescription: 'Account linked successfully',
  })
  .input(CreateLinkedAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersLinkedAccountsProviderProviderUserId = os
  .route({
    method: 'DELETE',
    path: '/users/linked-accounts/{provider}/{providerUserId}',
    tags: ['users'],
    summary: 'Unlink account',
    successStatus: 204,
    successDescription: 'Account unlinked successfully',
  })
  .input(type({ provider: type('string'), providerUserId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMfaSmsEnroll = os
  .route({
    method: 'POST',
    path: '/users/mfa/sms/enroll',
    tags: ['users'],
    summary: 'Enroll in SMS MFA',
    successDescription: 'SMS MFA enrollment URL',
  })
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
