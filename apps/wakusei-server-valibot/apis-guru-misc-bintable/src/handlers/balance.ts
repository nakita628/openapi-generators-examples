import { os } from '@orpc/server'
import * as v from 'valibot'

export const getBalance = os
  .route({
    method: 'GET',
    path: '/balance',
    tags: ['Balance'],
    summary: 'Check Balance',
    description: 'Get Account balance and expiry',
    successDescription: 'Balance reponse',
  })
  .input(v.object({ api_key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
