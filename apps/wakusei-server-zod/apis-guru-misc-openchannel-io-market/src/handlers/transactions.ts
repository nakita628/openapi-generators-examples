import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      query: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ transactionId: z.string() }))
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
  .input(z.object({ transactionId: z.string(), customData: z.string().exactOptional() }))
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
  .input(z.object({ transactionId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
