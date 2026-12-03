import { os } from '@orpc/server'
import { JwksResponseSchema } from '../components'

export const getWellKnownJwksJson = os
  .route({
    method: 'GET',
    path: '/.well-known/jwks.json',
    tags: ['setting'],
    summary: 'get JWKS for Vault JWT authentication',
    successDescription: 'JSON Web Key Set',
  })
  .output(JwksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
