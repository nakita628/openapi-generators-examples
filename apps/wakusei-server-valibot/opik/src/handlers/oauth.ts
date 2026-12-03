import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AuthorizeContextSchema,
  ClientRegistrationRequestSchema,
  ClientRegistrationResponseSchema,
  ConsentRequestSchema,
  ConsentResponseSchema,
  TokenResponseSchema,
} from '../components'

export const getOauthAuthorize = os
  .route({
    method: 'GET',
    path: '/oauth/authorize',
    tags: ['MCP OAuth'],
    summary: 'OAuth Authorization Endpoint',
    description:
      'OAuth 2.1 authorization endpoint (RFC 6749 §3.1). Validates the client and PKCE parameters, then redirects to the login or consent page',
  })
  .input(
    v.object({
      client_id: v.pipe(v.string(), v.minCodePoints(1)),
      redirect_uri: v.pipe(v.string(), v.minCodePoints(1)),
      response_type: v.optional(v.string()),
      code_challenge: v.optional(v.string()),
      code_challenge_method: v.optional(v.string()),
      resource: v.optional(v.string()),
      state: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthAuthorize = os
  .route({
    method: 'POST',
    path: '/oauth/authorize',
    tags: ['MCP OAuth'],
    summary: 'Submit Authorization Consent',
    description:
      "Submit the user's consent, issue an authorization code, and return the client redirect target",
    successDescription: 'Consent response with the client redirect target',
  })
  .input(ConsentRequestSchema)
  .output(ConsentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauthAuthorizeContext = os
  .route({
    method: 'GET',
    path: '/oauth/authorize/context',
    tags: ['MCP OAuth'],
    summary: 'Get Authorization Consent Context',
    description:
      'Get the client details, eligible workspaces, and a CSRF token used to render the consent screen',
    successDescription: 'Authorization consent context',
  })
  .input(
    v.object({
      client_id: v.pipe(v.string(), v.minCodePoints(1)),
      redirect_uri: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(AuthorizeContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthRegister = os
  .route({
    method: 'POST',
    path: '/oauth/register',
    tags: ['MCP OAuth'],
    summary: 'OAuth Dynamic Client Registration Endpoint',
    description:
      'OAuth 2.0 Dynamic Client Registration (RFC 7591). Registers a public client for the MCP OAuth flow; throttled per source IP',
    successStatus: 201,
    successDescription: 'Registered client metadata',
  })
  .input(ClientRegistrationRequestSchema)
  .output(ClientRegistrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthRevoke = os
  .route({
    method: 'POST',
    path: '/oauth/revoke',
    tags: ['MCP OAuth'],
    summary: 'OAuth Token Revocation Endpoint',
    description:
      'OAuth 2.0 token revocation endpoint (RFC 7009). Always returns 200, whether the token was revoked, never existed, or was invalid',
    successDescription: 'Revocation acknowledged',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthToken = os
  .route({
    method: 'POST',
    path: '/oauth/token',
    tags: ['MCP OAuth'],
    summary: 'OAuth Token Endpoint',
    description:
      'OAuth 2.1 token endpoint (RFC 6749 §4.1.3, §6). Exchanges an authorization code with PKCE or a refresh token for an access/refresh token pair',
    successDescription: 'Token response',
  })
  .output(TokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
