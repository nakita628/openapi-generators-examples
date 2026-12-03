import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateAnExternalAccountParametersSchema,
  ExternalAccountListSchema,
  ExternalAccountSchema,
} from '../components'

export const getExternalAccounts = os
  .route({
    method: 'GET',
    path: '/external_accounts',
    summary: 'List External Accounts',
    successDescription: 'External Account List',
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
      'status.in?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'active' | 'archived'").array(),
        )
        .describe(
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        ),
    }),
  )
  .output(ExternalAccountListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExternalAccounts = os
  .route({
    method: 'POST',
    path: '/external_accounts',
    summary: 'Create an External Account',
    successDescription: 'External Account',
  })
  .input(CreateAnExternalAccountParametersSchema)
  .output(ExternalAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalAccountsExternalAccountId = os
  .route({
    method: 'GET',
    path: '/external_accounts/{external_account_id}',
    summary: 'Retrieve an External Account',
    successDescription: 'External Account',
  })
  .input(
    type({
      external_account_id: type('string').describe('The identifier of the External Account.'),
    }),
  )
  .output(ExternalAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExternalAccountsExternalAccountId = os
  .route({
    method: 'PATCH',
    path: '/external_accounts/{external_account_id}',
    summary: 'Update an External Account',
    successDescription: 'External Account',
  })
  .input(
    type({
      external_account_id: type('string').describe('The external account identifier.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The description you choose to give the external account.'),
      'status?': type("'active' | 'archived'").describe('The status of the External Account.'),
    }),
  )
  .output(ExternalAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
