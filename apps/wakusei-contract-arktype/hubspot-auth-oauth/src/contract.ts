import { oc } from '@orpc/contract'
import { TokenInfoResponseBaseIFSchema, TokenResponseIFSchema } from './components'

export const contract = {
  postOauth202609Token: oc
    .route({
      method: 'POST',
      path: '/oauth/2026-09/token',
      tags: ['Advanced'],
      summary: 'OAuth token endpoint',
      description: 'Authenticates a client and returns access and refresh tokens.',
      successDescription: 'successful operation',
    })
    .output(TokenResponseIFSchema),
  postOauth202609TokenIntrospect: oc
    .route({
      method: 'POST',
      path: '/oauth/2026-09/token/introspect',
      tags: ['Advanced'],
      summary: 'Token introspection endpoint',
      description: 'Returns validity and metadata for access and refresh tokens.',
      successDescription: 'successful operation',
    })
    .output(TokenInfoResponseBaseIFSchema),
  postOauth202609TokenRevoke: oc.route({
    method: 'POST',
    path: '/oauth/2026-09/token/revoke',
    tags: ['Advanced'],
    summary: 'Token Revocation endpoint',
    description: 'Deletes/Revokes provided Refresh Token',
    successDescription: 'successful operation',
  }),
}
