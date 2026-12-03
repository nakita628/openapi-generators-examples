import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      filter: z.string().exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
      expand: z.string().exactOptional(),
    }),
  )
  .output(z.array(PayPalAccountSchema))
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .output(PayPalAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
