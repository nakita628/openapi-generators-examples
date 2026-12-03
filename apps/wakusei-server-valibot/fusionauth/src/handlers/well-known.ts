import { os } from '@orpc/server'
import { JWKSResponseSchema, OpenIdConfigurationSchema } from '../components'

export const getWellKnownJwksJson = os
  .route({
    method: 'GET',
    path: '/.well-known/jwks.json',
    description:
      'Returns public keys used by FusionAuth to cryptographically verify JWTs using the JSON Web Key format.',
    successDescription: 'Success',
  })
  .output(JWKSResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWellKnownOpenidConfiguration = os
  .route({
    method: 'GET',
    path: '/.well-known/openid-configuration',
    description: 'Returns the well known OpenID Configuration JSON document',
    successDescription: 'Success',
  })
  .output(OpenIdConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
