import { os } from '@orpc/server'
import { type } from 'arktype'
import { EmptySchema } from '../components'

export const getBlock = os
  .route({
    method: 'GET',
    path: '/block',
    description: 'Access detailed block information',
    successDescription: '200 response',
  })
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlockId = os
  .route({
    method: 'GET',
    path: '/block/{id}',
    description: 'Get information about particular block',
    successDescription: '200 response',
  })
  .input(type({ id: type('string') }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlockIdTransaction = os
  .route({
    method: 'GET',
    path: '/block/{id}/transaction',
    description: 'Get transaction count within block',
    successDescription: '200 response',
  })
  .input(type({ id: type('string') }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlockIdTransactionIndex = os
  .route({
    method: 'GET',
    path: '/block/{id}/transaction/{index}',
    description: 'Get information about particular transaction within block',
    successDescription: '200 response',
  })
  .input(type({ index: type('string'), id: type('string') }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
