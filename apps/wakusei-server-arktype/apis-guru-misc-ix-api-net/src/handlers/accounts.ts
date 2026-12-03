import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccountRequestSchema, AccountSchema } from '../components'

export const getAccounts = os
  .route({
    method: 'GET',
    path: '/accounts',
    tags: ['accounts'],
    description:
      'Retrieve a list of `Account`s.\n\nThis includes all accounts the currently authorized account\nis managing and the current account itself.',
    successDescription: 'List of: Account',
  })
  .input(
    type({
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'state?': type('string'),
      'state__is_not?': type('string'),
      'managing_account?': type('string'),
      'billable?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'external_ref?': type('string'),
      'name?': type('string'),
    }),
  )
  .output(type(AccountSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccounts = os
  .route({
    method: 'POST',
    path: '/accounts',
    tags: ['accounts'],
    description: 'Create a new account.',
    successStatus: 201,
    successDescription: 'Account',
  })
  .input(AccountRequestSchema)
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsId = os
  .route({
    method: 'GET',
    path: '/accounts/{id}',
    tags: ['accounts'],
    description: 'Get a single account.',
    successDescription: 'Account',
  })
  .input(type({ id: type('string').describe('') }))
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsId = os
  .route({
    method: 'PUT',
    path: '/accounts/{id}',
    tags: ['accounts'],
    description: 'Update the entire account.',
    successStatus: 202,
    successDescription: 'Account',
  })
  .input(type({ id: type('string').describe('') }))
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountsId = os
  .route({
    method: 'DELETE',
    path: '/accounts/{id}',
    tags: ['accounts'],
    description:
      'Accounts can be deleted, when all services and configs\nare decommissioned or the account is not longer referenced\ne.g. as a `managing_account` or `billing_account`.\n\nDeleting an account will cascade to `contacts` and\n`role-assignments`.\n\nThe request will immediately fail, if the above preconditions\nare not met.',
    successDescription: 'Account',
  })
  .input(type({ id: type('string').describe('') }))
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountsId = os
  .route({
    method: 'PATCH',
    path: '/accounts/{id}',
    tags: ['accounts'],
    description: 'Update parts of an account.',
    successStatus: 202,
    successDescription: 'Account',
  })
  .input(type({ id: type('string').describe('') }))
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
