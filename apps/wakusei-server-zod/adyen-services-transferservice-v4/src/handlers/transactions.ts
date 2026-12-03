import { os } from '@orpc/server'
import * as z from 'zod'
import { TransactionSchema, TransactionSearchResponseSchema } from '../components'

export const getTransactions = os
  .route({
    method: 'GET',
    path: '/transactions',
    tags: ['Transactions'],
    summary: 'Get all transactions',
    description:
      '>Versions 1 and 2 of the Transfers API are deprecated. If you are just starting your implementation, use the latest version.\n\nReturns all the transactions related to a balance account, account holder, or balance platform.\n\nWhen making this request, you must include at least one of the following:\n- `balanceAccountId`\n- `accountHolderId`\n- `balancePlatform`.\n\nThis endpoint supports cursor-based pagination. The response returns the first page of results, and returns links to the next and previous pages when applicable. You can use the links to page through the results.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    z.object({
      balancePlatform: z.string().exactOptional(),
      paymentInstrumentId: z.string().exactOptional(),
      accountHolderId: z.string().exactOptional(),
      balanceAccountId: z.string().exactOptional(),
      cursor: z.string().exactOptional(),
      createdSince: z.iso.datetime({ offset: true }),
      createdUntil: z.iso.datetime({ offset: true }),
      sortOrder: z.enum(['asc', 'desc']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(TransactionSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionsId = os
  .route({
    method: 'GET',
    path: '/transactions/{id}',
    tags: ['Transactions'],
    summary: 'Get a transaction',
    description:
      '>Versions 1 and 2 of the Transfers API are deprecated. If you are just starting your implementation, use the latest version.\n\nReturns a transaction.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(z.object({ id: z.string() }))
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
