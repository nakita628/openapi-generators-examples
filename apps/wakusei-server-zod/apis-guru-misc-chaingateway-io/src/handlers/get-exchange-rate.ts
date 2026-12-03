import { os } from '@orpc/server'
import { GetExchangeRateRequestSchema, GetExchangeRateSchema } from '../components'

export const postGetExchangeRate = os
  .route({
    method: 'POST',
    path: '/getExchangeRate',
    tags: ['Info Requests'],
    summary: 'getExchangeRate',
    description: 'Returns the current Ethereum price in Euro or US Dollar.',
  })
  .input(GetExchangeRateRequestSchema)
  .output(GetExchangeRateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
