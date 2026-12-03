import { os } from '@orpc/server'
import { AccessTokenIdListResponseSchema, AccessTokenRequestSchema } from '../components'

export const putListAllTokenIds = os
  .route({
    method: 'PUT',
    path: '/listAllTokenIds',
    tags: ['Authentication API'],
    summary: 'API to list all the access tokens Id.',
    description:
      'An endpoint which allows you to view all active access tokens associated with your Client ID and Client Secret ID.',
  })
  .input(AccessTokenRequestSchema)
  .output(AccessTokenIdListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
