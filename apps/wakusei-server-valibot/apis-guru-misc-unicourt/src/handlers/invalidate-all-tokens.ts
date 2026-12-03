import { os } from '@orpc/server'
import { AccessTokenRequestSchema, SuccessSchema } from '../components'

export const putInvalidateAllTokens = os
  .route({
    method: 'PUT',
    path: '/invalidateAllTokens',
    tags: ['Authentication API'],
    summary: 'API to invalidate all access tokens.',
    description:
      'An endpoint which allows you to invalidate all existing access tokens associated with your UniCourt account.',
  })
  .input(AccessTokenRequestSchema)
  .output(SuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
