import { os } from '@orpc/server'
import * as z from 'zod'
import { TransactionSchema } from '../components'

export const getV3AccountsIcanTransactions = os
  .route({
    method: 'GET',
    path: '/v3/accounts/{ican}/transactions',
    tags: ['Transactions'],
    summary: 'List transactions for an account',
    description:
      'This endpoint will retrieve a list of transactions against an account. Initially, use the optional `limit`, `dateRangeFrom` and `dateRangeTo` query params to limit your query, then use the embedded `next` or `prev` links in the response to get newer or older pages. You will need to enable PERM_BUSINESS_GET_ACCOUNT_TRANSACTIONS to use this endpoint.\n',
    successDescription: 'An array of transaction objects for the account with a count (`total`).',
  })
  .input(
    z.object({
      ican: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ description: 'The ican of the account to retrieve' }),
      limit: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ description: 'The number of records to return. Defaults to 10 - max is 200.' })
        .exactOptional(),
      dateRangeFrom: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ description: 'A millisecond epoch time specifying the date range start date.' })
        .exactOptional(),
      dateRangeTo: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ description: 'A millisecond epoch time specifying the date range end date.' })
        .exactOptional(),
      startAfter: z
        .string()
        .meta({
          description:
            'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      links: z
        .array(
          z.object({
            rel: z
              .string()
              .meta({
                description:
                  'The relationship of this link to the current object - self, next, prev page.',
                examples: ['self'],
              })
              .exactOptional(),
            href: z
              .string()
              .meta({
                description: 'The URL of the linked page',
                examples: [
                  'https://api.fire.com/business/v3/accounts/1/transactions?startAfter=eyJpY2F',
                ],
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      content: z.array(TransactionSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
