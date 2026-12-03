import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      filter: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      q: v.optional(v.string()),
      expand: v.optional(v.string()),
    }),
  )
  .output(v.array(PayPalAccountSchema))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .output(PayPalAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
