import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      client_id: type('string'),
      redirect_uri: type('string'),
      response_type: type("'code' | 'token' | 'code_and_token'"),
      scope: type('string'),
      'state?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
