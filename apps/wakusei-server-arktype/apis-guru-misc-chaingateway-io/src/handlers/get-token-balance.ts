import { os } from '@orpc/server'
import { GetTokenBalanceRequestSchema, GetTokenBalanceSchema } from '../components'

export const postGetTokenBalance = os
  .route({
    method: 'POST',
    path: '/getTokenBalance',
    tags: ['Info Requests'],
    summary: 'getTokenBalance',
    description: 'Returns the token balance of a given address.',
  })
  .input(GetTokenBalanceRequestSchema)
  .output(GetTokenBalanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
