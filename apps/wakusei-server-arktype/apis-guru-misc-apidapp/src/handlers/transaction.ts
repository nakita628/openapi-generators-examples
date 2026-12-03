import { os } from '@orpc/server'
import { type } from 'arktype'
import { EmptySchema } from '../components'

export const postTransaction = os
  .route({
    method: 'POST',
    path: '/transaction',
    description: 'Create a new transaction. Transfer Ether between accounts',
    successDescription: '200 response',
  })
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionHash = os
  .route({
    method: 'GET',
    path: '/transaction/{hash}',
    description: 'Get information about transaction by the transaction hash value',
    successDescription: '200 response',
  })
  .input(type({ hash: type('string') }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionHashReceipt = os
  .route({
    method: 'GET',
    path: '/transaction/{hash}/receipt',
    description: 'Get receipt detail information',
    successDescription: '200 response',
  })
  .input(type({ hash: type('string') }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
