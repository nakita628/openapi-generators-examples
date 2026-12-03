import { os } from '@orpc/server'
import { TokenResponseSchema } from '../components'

export const postOauth2ApiV1Token = os
  .route({
    method: 'POST',
    path: '/oauth2/api/v1/token',
    tags: ['Authorization Token'],
    summary: 'Create Access Token',
    description: 'Generate OAuth 2.0 access tokens based on request parameters.',
    successDescription: 'Returns a token response.',
  })
  .output(TokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
