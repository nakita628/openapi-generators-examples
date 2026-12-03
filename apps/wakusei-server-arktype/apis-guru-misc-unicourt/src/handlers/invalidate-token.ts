import { os } from '@orpc/server'
import { InvalidateAccessTokenRequestSchema, SuccessSchema } from '../components'

export const putInvalidateToken = os
  .route({
    method: 'PUT',
    path: '/invalidateToken',
    tags: ['Authentication API'],
    summary: 'API to invalidate the access token.',
    description: 'An endpoint which allows you to invalidate a given access token.',
  })
  .input(InvalidateAccessTokenRequestSchema)
  .output(SuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
