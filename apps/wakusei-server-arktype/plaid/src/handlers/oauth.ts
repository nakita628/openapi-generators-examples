import { os } from '@orpc/server'
import {
  OAuthIntrospectRequestSchema,
  OAuthIntrospectResponseSchema,
  OAuthRevokeRequestSchema,
  OAuthRevokeResponseSchema,
  OAuthTokenRequestSchema,
  OAuthTokenResponseSchema,
} from '../components'

export const postOauthToken = os
  .route({
    method: 'POST',
    path: '/oauth/token',
    tags: ['plaid'],
    summary: 'Create or refresh an OAuth access token',
    description:
      '`/oauth/token` issues an access token and refresh token depending on the `grant_type` provided. This endpoint supports `Content-Type: application/x-www-form-urlencoded` as well as JSON. The fields for the form are equivalent to the fields for JSON and conform to the OAuth 2.0 specification.',
  })
  .input(OAuthTokenRequestSchema)
  .output(OAuthTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthIntrospect = os
  .route({
    method: 'POST',
    path: '/oauth/introspect',
    tags: ['plaid'],
    summary: 'Get metadata about an OAuth token',
    description:
      '`/oauth/introspect` returns metadata about an access token or refresh token.\n\nNote: This endpoint supports `Content-Type: application/x-www-form-urlencoded` as well as JSON. The fields for the form are equivalent to the fields for JSON and conform to the OAuth 2.0 specification.',
  })
  .input(OAuthIntrospectRequestSchema)
  .output(OAuthIntrospectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthRevoke = os
  .route({
    method: 'POST',
    path: '/oauth/revoke',
    tags: ['plaid'],
    summary: 'Revoke an OAuth token',
    description:
      '`/oauth/revoke` revokes an access or refresh token, preventing any further use. If a refresh token is revoked, all access and refresh tokens derived from it are also revoked, including exchanged tokens.\n\nNote: This endpoint supports `Content-Type: application/x-www-form-urlencoded` as well as JSON. The fields for the form are equivalent to the fields for JSON and conform to the OAuth 2.0 specification.',
  })
  .input(OAuthRevokeRequestSchema)
  .output(OAuthRevokeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
