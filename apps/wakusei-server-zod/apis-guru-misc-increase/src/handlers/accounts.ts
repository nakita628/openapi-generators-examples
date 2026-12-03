import { os } from '@orpc/server'
import * as z from 'zod'
import { AccountListSchema, AccountSchema, CreateAnAccountParametersSchema } from '../components'

export const getAccounts = os
  .route({
    method: 'GET',
    path: '/accounts',
    summary: 'List Accounts',
    successDescription: 'Account List',
  })
  .input(
    z.object({
      cursor: z
        .string()
        .meta({ description: 'Return the page of entries after this one.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .meta({
          description:
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        })
        .exactOptional(),
      entity_id: z
        .string()
        .meta({ description: 'Filter Accounts for those belonging to the specified Entity.' })
        .exactOptional(),
      status: z
        .enum(['open', 'closed'])
        .meta({ description: 'Filter Accounts for those with the specified status.' })
        .exactOptional(),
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
    z.object({
      account_id: z.string().meta({ description: 'The identifier of the Account to retrieve.' }),
    }),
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
    z.object({
      account_id: z.string().meta({ description: 'The identifier of the Account to update.' }),
      name: z
        .string()
        .min(1)
        .max(200)
        .meta({ description: 'The new name of the Account.' })
        .exactOptional(),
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
  .input(
    z.object({
      account_id: z.string().meta({ description: 'The identifier of the Account to close.' }),
    }),
  )
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
