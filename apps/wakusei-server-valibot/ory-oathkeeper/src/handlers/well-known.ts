import { os } from '@orpc/server'
import { JsonWebKeySetSchema } from '../components'

export const getWellKnownJwksJson = os
  .route({
    method: 'GET',
    path: '/.well-known/jwks.json',
    tags: ['api'],
    summary: 'Lists Cryptographic Keys',
    description:
      'This endpoint returns cryptographic keys that are required to, for example, verify signatures of ID Tokens.',
    successDescription: 'jsonWebKeySet',
  })
  .output(JsonWebKeySetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
