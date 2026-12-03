import { os } from '@orpc/server'
import * as z from 'zod'

export const getOauthAccessToken = os
  .route({
    method: 'GET',
    path: '/oauth/access_token',
    tags: ['Public'],
    description: 'Returns an access token',
  })
  .input(
    z.object({
      oauth_consumer_key: z.string(),
      oauth_nonce: z.string(),
      oauth_timestamp: z.string().regex(/^[0-9]+$/),
      oauth_signature_method: z.string(),
      oauth_version: z.string(),
      oauth_signature: z.string(),
      oauth_verifier: z.string(),
      oauth_token: z.string(),
    }),
  )
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauthRequestToken = os
  .route({
    method: 'GET',
    path: '/oauth/request_token',
    tags: ['Public'],
    description: 'Returns an oauth token and oauth token secret',
  })
  .input(
    z.object({
      oauth_consumer_key: z.string(),
      oauth_nonce: z.string(),
      oauth_timestamp: z.string().regex(/^[0-9]+$/),
      oauth_signature_method: z.string(),
      oauth_version: z.string(),
      oauth_signature: z.string(),
      oauth_callback: z.string().regex(/^http.*$/),
    }),
  )
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
