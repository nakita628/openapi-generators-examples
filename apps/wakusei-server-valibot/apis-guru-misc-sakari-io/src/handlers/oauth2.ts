import { os } from '@orpc/server'
import { TokenRequestSchema, TokenResponseSchema } from '../components'

export const postOauth2Token = os
  .route({
    method: 'POST',
    path: '/oauth2/token',
    tags: ['authentication'],
    summary: 'Get token for accessing APIs',
    successDescription: 'successful operation',
  })
  .input(TokenRequestSchema)
  .output(TokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
