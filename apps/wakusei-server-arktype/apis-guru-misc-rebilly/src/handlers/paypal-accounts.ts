import { os } from '@orpc/server'
import { type } from 'arktype'
import { PayPalAccountSchema } from '../components'

export const getPaypalAccounts = os
  .route({
    method: 'GET',
    path: '/paypal-accounts',
    tags: ['PayPal Accounts'],
    summary: 'Retrieve a list of PayPal accounts',
    description: 'Retrieve a list of PayPal Accounts.\n',
    successDescription: 'A list of PayPal Accounts was retrieved successfully.',
  })
  .input(
    type({
      'filter?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'q?': type('string'),
      'expand?': type('string'),
    }),
  )
  .output(type(PayPalAccountSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaypalAccounts = os
  .route({
    method: 'POST',
    path: '/paypal-accounts',
    tags: ['PayPal Accounts'],
    summary: 'Create a PayPal Account',
    description: 'Create a PayPal Account.\n',
    successStatus: 201,
    successDescription: 'PayPal Account was created.',
  })
  .input(PayPalAccountSchema)
  .output(PayPalAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaypalAccountsId = os
  .route({
    method: 'GET',
    path: '/paypal-accounts/{id}',
    tags: ['PayPal Accounts'],
    summary: 'Retrieve a PayPal Account',
    description: 'Retrieve a PayPal Account with specified identifier string.\n',
    successDescription: 'PayPal Account was retrieved successfully.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(PayPalAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPaypalAccountsId = os
  .route({
    method: 'PUT',
    path: '/paypal-accounts/{id}',
    tags: ['PayPal Accounts'],
    summary: 'Create a PayPal account with predefined ID',
    successStatus: 201,
    successDescription: 'PayPal Account was created.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(PayPalAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaypalAccountsIdDeactivation = os
  .route({
    method: 'POST',
    path: '/paypal-accounts/{id}/deactivation',
    tags: ['PayPal Accounts'],
    summary: 'Deactivate a PayPal Account',
    description: 'Deactivate a PayPal Account.\n',
    successStatus: 201,
    successDescription: 'PayPal Account was deactivated.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(PayPalAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
