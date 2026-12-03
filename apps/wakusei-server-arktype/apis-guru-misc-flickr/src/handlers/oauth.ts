import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOauthAccessToken = os
  .route({
    method: 'GET',
    path: '/oauth/access_token',
    tags: ['Public'],
    description: 'Returns an access token',
  })
  .input(
    type({
      oauth_consumer_key: type('string'),
      oauth_nonce: type('string'),
      oauth_timestamp: type('string').and(/^[0-9]+$/),
      oauth_signature_method: type('string'),
      oauth_version: type('string'),
      oauth_signature: type('string'),
      oauth_verifier: type('string'),
      oauth_token: type('string'),
    }),
  )
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauthRequestToken = os
  .route({
    method: 'GET',
    path: '/oauth/request_token',
    tags: ['Public'],
    description: 'Returns an oauth token and oauth token secret',
  })
  .input(
    type({
      oauth_consumer_key: type('string'),
      oauth_nonce: type('string'),
      oauth_timestamp: type('string').and(/^[0-9]+$/),
      oauth_signature_method: type('string'),
      oauth_version: type('string'),
      oauth_signature: type('string'),
      oauth_callback: type('string').and(/^http.*$/),
    }),
  )
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
