import { os } from '@orpc/server'
import { TokenSchema } from '../components'

export const getToken = os
  .route({
    method: 'GET',
    path: '/token',
    tags: ['token'],
    summary: 'Get a new admin access token',
    description: 'Returns an access token and its expiration',
    successDescription: 'successful operation',
  })
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
