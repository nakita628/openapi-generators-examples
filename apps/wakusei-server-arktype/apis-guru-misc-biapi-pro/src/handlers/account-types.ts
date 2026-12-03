import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccountTypeSchema } from '../components'

export const getAccountTypes = os
  .route({
    method: 'GET',
    path: '/account_types',
    tags: ['Banks'],
    summary: 'Get account types',
    successDescription: 'accounttypes',
  })
  .input(type({ 'expand?': type('string') }))
  .output(
    type({
      accounttypes: type(AccountTypeSchema).array(),
      'total?': type('number').describe('total number of results'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountTypesIdAccountType = os
  .route({
    method: 'GET',
    path: '/account_types/{id_account_type}',
    tags: ['Banks'],
    summary: 'Get an account type',
    successDescription: 'Successful GET on AccountType resource',
  })
  .input(
    type({
      id_account_type: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(AccountTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
