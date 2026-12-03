import { os } from '@orpc/server'
import { JsonWebKeySetSchema, OidcConfigurationSchema } from '../components'

export const getWellKnownJwksJson = os
  .route({
    method: 'GET',
    path: '/.well-known/jwks.json',
    tags: ['wellknown'],
    summary: 'Discover Well-Known JSON Web Keys',
    description:
      'This endpoint returns JSON Web Keys required to verifying OpenID Connect ID Tokens and,\nif enabled, OAuth 2.0 JWT Access Tokens. This endpoint can be used with client libraries like\n[node-jwks-rsa](https://github.com/auth0/node-jwks-rsa) among others.\n\nAdding custom keys requires first creating a keyset via the createJsonWebKeySet operation,\nand then configuring the webfinger.jwks.broadcast_keys configuration value to include the keyset name.',
    successDescription: 'jsonWebKeySet',
  })
  .output(JsonWebKeySetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWellKnownOpenidConfiguration = os
  .route({
    method: 'GET',
    path: '/.well-known/openid-configuration',
    tags: ['oidc'],
    summary: 'OpenID Connect Discovery',
    description:
      "A mechanism for an OpenID Connect Relying Party to discover the End-User's OpenID Provider and obtain information needed to interact with it, including its OAuth 2.0 endpoint locations.\n\nPopular libraries for OpenID Connect clients include oidc-client-js (JavaScript), go-oidc (Golang), and others.\nFor a full list of clients go here: https://openid.net/developers/certified/",
    successDescription: 'oidcConfiguration',
  })
  .output(OidcConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
