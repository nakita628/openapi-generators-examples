import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccountNumberListSchema,
  AccountNumberSchema,
  CreateAnAccountNumberParametersSchema,
} from '../components'

export const getAccountNumbers = os
  .route({
    method: 'GET',
    path: '/account_numbers',
    summary: 'List Account Numbers',
    successDescription: 'Account Number List',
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
      'status?': type("'active' | 'disabled' | 'canceled'").describe(
        'The status to retrieve Account Numbers for.',
      ),
      'account_id?': type('string').describe(
        'Filter Account Numbers to those belonging to the specified Account.',
      ),
    }),
  )
  .output(AccountNumberListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountNumbers = os
  .route({
    method: 'POST',
    path: '/account_numbers',
    summary: 'Create an Account Number',
    successDescription: 'Account Number',
  })
  .input(CreateAnAccountNumberParametersSchema)
  .output(AccountNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountNumbersAccountNumberId = os
  .route({
    method: 'GET',
    path: '/account_numbers/{account_number_id}',
    summary: 'Retrieve an Account Number',
    successDescription: 'Account Number',
  })
  .input(
    type({
      account_number_id: type('string').describe(
        'The identifier of the Account Number to retrieve.',
      ),
    }),
  )
  .output(AccountNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountNumbersAccountNumberId = os
  .route({
    method: 'PATCH',
    path: '/account_numbers/{account_number_id}',
    summary: 'Update an Account Number',
    successDescription: 'Account Number',
  })
  .input(
    type({
      account_number_id: type('string').describe('The identifier of the Account Number.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The name you choose for the Account Number.'),
      'status?': type("'active' | 'disabled' | 'canceled'").describe(
        'This indicates if transfers can be made to the Account Number.',
      ),
    }),
  )
  .output(AccountNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
