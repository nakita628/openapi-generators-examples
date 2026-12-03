import { os } from '@orpc/server'
import { TokenRequestSchema, TokenSchema } from '../components'

export const postToken = os
  .route({
    method: 'POST',
    path: '/token',
    tags: ['Auth'],
    summary: 'Retrieve an access token',
    description:
      'MotaWord API is using OAuth2 procedures when authenticating or authorizing your API call.\n',
    successDescription: 'Authentication response',
  })
  .input(TokenRequestSchema)
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
