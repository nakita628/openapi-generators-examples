import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOauthAccessToken = os
  .route({
    method: 'GET',
    path: '/oauth/access_token',
    tags: ['Public'],
    description: 'Returns an access token',
  })
  .input(
    v.object({
      oauth_consumer_key: v.string(),
      oauth_nonce: v.string(),
      oauth_timestamp: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      oauth_signature_method: v.string(),
      oauth_version: v.string(),
      oauth_signature: v.string(),
      oauth_verifier: v.string(),
      oauth_token: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauthRequestToken = os
  .route({
    method: 'GET',
    path: '/oauth/request_token',
    tags: ['Public'],
    description: 'Returns an oauth token and oauth token secret',
  })
  .input(
    v.object({
      oauth_consumer_key: v.string(),
      oauth_nonce: v.string(),
      oauth_timestamp: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      oauth_signature_method: v.string(),
      oauth_version: v.string(),
      oauth_signature: v.string(),
      oauth_callback: v.pipe(v.string(), v.regex(/^http.*$/)),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
