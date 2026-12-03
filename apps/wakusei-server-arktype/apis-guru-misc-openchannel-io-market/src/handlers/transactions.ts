import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'query?': type('string'),
      'sort?': type('string'),
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ transactionId: type('string') }))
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
  .input(type({ transactionId: type('string'), 'customData?': type('string') }))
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
  .input(type({ transactionId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
