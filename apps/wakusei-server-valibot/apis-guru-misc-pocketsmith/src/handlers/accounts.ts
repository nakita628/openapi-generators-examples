import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      currency_code: v.optional(
        v.pipe(
          v.string(),
          v.description('A new currency code for the account.'),
          v.metadata({ examples: ['NZD'] }),
        ),
      ),
      is_net_worth: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the account is a net worth account.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description('A new title for the account.'),
          v.metadata({ examples: ['Savings'] }),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of the account.'),
          v.metadata({ examples: ['bank'] }),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      start_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
      updated_since: v.optional(v.string()),
      uncategorised: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      type: v.optional(v.picklist(['debit', 'credit'])),
      needs_review: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(TransactionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
