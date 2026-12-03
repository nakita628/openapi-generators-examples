import { os } from '@orpc/server'
import { GetTokenRequestSchema, GetTokenSchema } from '../components'

export const postGetToken = os
  .route({
    method: 'POST',
    path: '/getToken',
    tags: ['Info Requests'],
    summary: 'getToken',
    description:
      'Returns information about a specific ERC20 token like name, symbol, decimal places and total supply.',
  })
  .input(GetTokenRequestSchema)
  .output(GetTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
