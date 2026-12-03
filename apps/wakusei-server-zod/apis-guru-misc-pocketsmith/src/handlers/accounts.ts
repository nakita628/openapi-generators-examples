import { os } from '@orpc/server'
import * as z from 'zod'
import { AccountSchema, TransactionSchema } from '../components'

export const getAccountsId = os
  .route({
    method: 'GET',
    path: '/accounts/{id}',
    tags: ['Accounts'],
    summary: 'Get account',
    description: 'Gets an account by its ID.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsId = os
  .route({
    method: 'PUT',
    path: '/accounts/{id}',
    tags: ['Accounts'],
    summary: 'Update account',
    description: 'Updates and returns an account by its ID.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      currency_code: z
        .string()
        .meta({ description: 'A new currency code for the account.', examples: ['NZD'] })
        .exactOptional(),
      is_net_worth: z
        .boolean()
        .meta({ description: 'Whether the account is a net worth account.', examples: [false] })
        .exactOptional(),
      title: z
        .string()
        .meta({ description: 'A new title for the account.', examples: ['Savings'] })
        .exactOptional(),
      type: z
        .enum([
          'bank',
          'credits',
          'cash',
          'loans',
          'mortgage',
          'stocks',
          'vehicle',
          'property',
          'insurance',
          'other_asset',
          'other_liability',
        ])
        .meta({ description: 'The type of the account.', examples: ['bank'] })
        .exactOptional(),
    }),
  )
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountsId = os
  .route({
    method: 'DELETE',
    path: '/accounts/{id}',
    tags: ['Accounts'],
    summary: 'Delete account',
    description:
      'Deletes an account and all its data by ID, optionally merge scenarios into another account.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsIdTransactions = os
  .route({
    method: 'GET',
    path: '/accounts/{id}/transactions',
    tags: ['Transactions'],
    summary: 'List transactions in account',
    description: 'Lists transactions belonging to an account by its ID.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      updated_since: z.string().exactOptional(),
      uncategorised: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      type: z.enum(['debit', 'credit']).exactOptional(),
      needs_review: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(TransactionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
