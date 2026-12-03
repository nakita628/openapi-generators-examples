import { os } from '@orpc/server'
import { GetTransactionsRequestSchema, GetTransactionsSchema } from '../components'

export const postGetTransactions = os
  .route({
    method: 'POST',
    path: '/getTransactions',
    tags: ['Info Requests'],
    summary: 'getTransactions',
    description:
      'Returns information like confirmations, token contract address, amount, gas price and more of a given transaction.',
  })
  .input(GetTransactionsRequestSchema)
  .output(GetTransactionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
