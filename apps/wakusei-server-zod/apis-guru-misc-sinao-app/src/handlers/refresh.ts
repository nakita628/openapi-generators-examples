import { os } from '@orpc/server'
import { JsonWebTokenSchema } from '../components'

export const getRefresh = os
  .route({
    method: 'GET',
    path: '/refresh',
    tags: ['Authentication'],
    summary: 'Refresh a token',
    description: 'Refresh token without relogin',
    successDescription: 'Success',
  })
  .output(JsonWebTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
