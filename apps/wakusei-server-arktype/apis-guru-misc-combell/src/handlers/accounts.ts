import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccountDetailSchema,
  AccountSchema,
  AssetTypeSchema,
  CreateAccountSchema,
} from '../components'

export const getAccounts = os
  .route({
    method: 'GET',
    path: '/accounts',
    tags: ['Accounts'],
    summary: 'Overview of accounts',
    successDescription: 'Success',
  })
  .input(
    type({
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The number of items to skip in the resultset.'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
      'asset_type?': AssetTypeSchema,
      'identifier?': type('string | null').describe(
        'Return only accounts, matching the specified identifier.',
      ),
    }),
  )
  .output(type(AccountSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccounts = os
  .route({
    method: 'POST',
    path: '/accounts',
    tags: ['Accounts'],
    summary: 'Create a new account',
    description:
      'The creation of an account requires some background processing. There is no instant feedback of the creation status.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(CreateAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountId = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}',
    tags: ['Accounts'],
    summary: 'Get a specific account',
    successDescription: 'Success',
  })
  .input(
    type({
      accountId: type('string'),
      account_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The id of the account.'),
    }),
  )
  .output(AccountDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
