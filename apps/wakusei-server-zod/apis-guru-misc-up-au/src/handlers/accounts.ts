import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AccountTypeEnumSchema,
  GetAccountResponseSchema,
  ListAccountsResponseSchema,
  ListTransactionsResponseSchema,
  OwnershipTypeEnumSchema,
  TransactionStatusEnumSchema,
} from '../components'

export const getAccounts = os
  .route({
    method: 'GET',
    path: '/accounts',
    tags: ['Accounts'],
    summary: 'List accounts',
    description:
      'Retrieve a paginated list of all accounts for the currently\nauthenticated user. The returned list is paginated and can be scrolled\nby following the `prev` and `next` links where present.\n',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'filter[accountType]': AccountTypeEnumSchema.exactOptional(),
      'filter[ownershipType]': OwnershipTypeEnumSchema.exactOptional(),
    }),
  )
  .output(ListAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdTransactions = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/transactions',
    tags: ['Transactions'],
    summary: 'List transactions by account',
    description:
      'Retrieve a list of all transactions for a specific account. The returned\nlist is [paginated](#pagination) and can be scrolled by following the\n`next` and `prev` links where present. To narrow the results to a\nspecific date range pass one or both of `filter[since]` and\n`filter[until]` in the query string. These filter parameters\n**should not** be used for pagination. Results are ordered newest first\nto oldest last.\n',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      accountId: z.string(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'filter[status]': TransactionStatusEnumSchema.exactOptional(),
      'filter[since]': z.iso.datetime({ offset: true }).exactOptional(),
      'filter[until]': z.iso.datetime({ offset: true }).exactOptional(),
      'filter[category]': z.string().exactOptional(),
      'filter[tag]': z.string().exactOptional(),
    }),
  )
  .output(ListTransactionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsId = os
  .route({
    method: 'GET',
    path: '/accounts/{id}',
    tags: ['Accounts'],
    summary: 'Retrieve account',
    description: 'Retrieve a specific account by providing its unique identifier.\n',
    successDescription: 'Successful Response',
  })
  .input(z.object({ id: z.string() }))
  .output(GetAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
