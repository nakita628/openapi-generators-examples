import { os } from '@orpc/server'
import * as z from 'zod'

export const getConnect = os
  .route({
    method: 'GET',
    path: '/connect',
    tags: ['oauth'],
    summary:
      'The OAuth2 authorization endpoint. Your app redirects a user to this endpoint, allowing them to delegate access to their account.',
    description:
      '<h3>Security Advice</h3>\n* Using the [implicit OAuth authorization flow](https://tools.ietf.org/html/draft-ietf-oauth-security-topics-16#section-2.1.2) (`response_type=token`)  is **not recommended**. It can suffer from access token leakage and access token replay attacks. Use `response_type=code` instead.\n* Use the `state` parameter for [CSRF protection](https://tools.ietf.org/html/draft-ietf-oauth-security-topics-16#section-4.7). Pass a sufficient  random nonce here and verify this nonce again after retrieving the token.\n',
  })
  .input(
    z.object({
      client_id: z.string(),
      redirect_uri: z.string(),
      response_type: z.enum(['code', 'token', 'code_and_token']),
      scope: z.string(),
      state: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
