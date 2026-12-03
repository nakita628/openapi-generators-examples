import { os } from '@orpc/server'
import { AuthorizationServerMetadataSchema } from '../components'

export const getWellKnownOauthAuthorizationServer = os
  .route({
    method: 'GET',
    path: '/.well-known/oauth-authorization-server',
    tags: ['MCP OAuth'],
    summary: 'Get OAuth Authorization Server Metadata',
    description: 'Get OAuth 2.1 Authorization Server Metadata (RFC 8414)',
    successDescription: 'Authorization Server Metadata',
  })
  .output(AuthorizationServerMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
