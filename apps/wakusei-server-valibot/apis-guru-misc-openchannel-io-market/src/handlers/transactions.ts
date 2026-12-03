import { os } from '@orpc/server'
import * as v from 'valibot'

export const getTransactions = os
  .route({
    method: 'GET',
    path: '/transactions',
    tags: ['transactions : Find payments and refunds '],
    summary: 'Returns a paginated list of transactions',
    description:
      '- Results are paginated and the default is value is 100 if no limit is provided\n',
  })
  .input(
    v.object({
      query: v.optional(v.string()),
      sort: v.optional(v.string()),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionsTransactionId = os
  .route({
    method: 'GET',
    path: '/transactions/{transactionId}',
    tags: ['transactions : Find payments and refunds '],
    summary: 'Returns a transaction',
    description:
      '- Results are returned for the market provided within the basic authentication credentials\n',
  })
  .input(v.object({ transactionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionsTransactionId = os
  .route({
    method: 'POST',
    path: '/transactions/{transactionId}',
    tags: ['transactions : Find payments and refunds '],
    summary: 'Updates a transaction',
    description:
      '- Results are returned for the market provided within the basic authentication credentials\n',
    successStatus: 201,
  })
  .input(v.object({ transactionId: v.string(), customData: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTransactionsTransactionId = os
  .route({
    method: 'DELETE',
    path: '/transactions/{transactionId}',
    tags: ['transactions : Find payments and refunds '],
    summary: 'Deleted a transaction',
    description:
      '- Results are returned for the market provided within the basic authentication credentials\n',
    successStatus: 204,
  })
  .input(v.object({ transactionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
