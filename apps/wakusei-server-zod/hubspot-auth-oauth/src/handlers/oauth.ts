import { os } from '@orpc/server'
import { TokenInfoResponseBaseIFSchema, TokenResponseIFSchema } from '../components'

export const postOauth202609Token = os
  .route({
    method: 'POST',
    path: '/oauth/2026-09/token',
    tags: ['Advanced'],
    summary: 'OAuth token endpoint',
    description: 'Authenticates a client and returns access and refresh tokens.',
    successDescription: 'successful operation',
  })
  .output(TokenResponseIFSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth202609TokenIntrospect = os
  .route({
    method: 'POST',
    path: '/oauth/2026-09/token/introspect',
    tags: ['Advanced'],
    summary: 'Token introspection endpoint',
    description: 'Returns validity and metadata for access and refresh tokens.',
    successDescription: 'successful operation',
  })
  .output(TokenInfoResponseBaseIFSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth202609TokenRevoke = os
  .route({
    method: 'POST',
    path: '/oauth/2026-09/token/revoke',
    tags: ['Advanced'],
    summary: 'Token Revocation endpoint',
    description: 'Deletes/Revokes provided Refresh Token',
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
