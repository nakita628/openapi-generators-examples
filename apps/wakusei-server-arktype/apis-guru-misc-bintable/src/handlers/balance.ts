import { os } from '@orpc/server'
import { type } from 'arktype'

export const getBalance = os
  .route({
    method: 'GET',
    path: '/balance',
    tags: ['Balance'],
    summary: 'Check Balance',
    description: 'Get Account balance and expiry',
    successDescription: 'Balance reponse',
  })
  .input(type({ api_key: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
