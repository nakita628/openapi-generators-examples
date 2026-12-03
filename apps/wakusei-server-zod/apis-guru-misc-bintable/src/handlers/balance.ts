import { os } from '@orpc/server'
import * as z from 'zod'

export const getBalance = os
  .route({
    method: 'GET',
    path: '/balance',
    tags: ['Balance'],
    summary: 'Check Balance',
    description: 'Get Account balance and expiry',
    successDescription: 'Balance reponse',
  })
  .input(z.object({ api_key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
