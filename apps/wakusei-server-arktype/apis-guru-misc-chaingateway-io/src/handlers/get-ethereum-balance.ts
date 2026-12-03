import { os } from '@orpc/server'
import { GetEthereumBalanceRequestSchema, GetEthereumBalanceSchema } from '../components'

export const postGetEthereumBalance = os
  .route({
    method: 'POST',
    path: '/getEthereumBalance',
    tags: ['Info Requests'],
    summary: 'getEthereumBalance',
    description: 'Returns the ethereum balance of a given address.',
  })
  .input(GetEthereumBalanceRequestSchema)
  .output(GetEthereumBalanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
