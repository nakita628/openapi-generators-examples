import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccountListSchema, AccountSchema, CreateAnAccountParametersSchema } from '../components'

export const getAccounts = os
  .route({
    method: 'GET',
    path: '/accounts',
    summary: 'List Accounts',
    successDescription: 'Account List',
  })
  .input(
    type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'entity_id?': type('string').describe(
        'Filter Accounts for those belonging to the specified Entity.',
      ),
      'status?': type("'open' | 'closed'").describe(
        'Filter Accounts for those with the specified status.',
      ),
    }),
  )
  .output(AccountListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccounts = os
  .route({
    method: 'POST',
    path: '/accounts',
    summary: 'Create an Account',
    successDescription: 'Account',
  })
  .input(CreateAnAccountParametersSchema)
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountId = os
  .route({
    method: 'GET',
    path: '/accounts/{account_id}',
    summary: 'Retrieve an Account',
    successDescription: 'Account',
  })
  .input(
    type({ account_id: type('string').describe('The identifier of the Account to retrieve.') }),
  )
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountsAccountId = os
  .route({
    method: 'PATCH',
    path: '/accounts/{account_id}',
    summary: 'Update an Account',
    successDescription: 'Account',
  })
  .input(
    type({
      account_id: type('string').describe('The identifier of the Account to update.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The new name of the Account.'),
    }),
  )
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdClose = os
  .route({
    method: 'POST',
    path: '/accounts/{account_id}/close',
    summary: 'Close an Account',
    successDescription: 'Account',
  })
  .input(type({ account_id: type('string').describe('The identifier of the Account to close.') }))
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
