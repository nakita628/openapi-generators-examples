import { os } from '@orpc/server'

export const postOauthAccessToken = os
  .route({
    method: 'POST',
    path: '/oauth/access_token',
    tags: ['Authentication Extras\\Essentials'],
    summary: 'Exchange an authorization code for an access token',
    description: 'This method exchanges an OAuth authorization code for an OAuth access token.',
    successDescription: 'The authorization code was exchanged.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthAuthorizeClient = os
  .route({
    method: 'POST',
    path: '/oauth/authorize/client',
    tags: ['Authentication Extras\\Essentials'],
    summary: 'Authorize a client with OAuth',
    description:
      'For information on utilizing OAuth client authorization, see our\n[authentication](/api/authentication#generate-unauthenticated-tokens) documentation or the\n[Client Credentials Grant](https://tools.ietf.org/html/draft-ietf-oauth-v2-31#section-4.4) section of the\n[OAuth spec](https://tools.ietf.org/html/draft-ietf-oauth-v2-31.',
    successDescription: 'The authorization was successful.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthAuthorizeVimeoOauth1 = os
  .route({
    method: 'POST',
    path: '/oauth/authorize/vimeo_oauth1',
    tags: ['Authentication Extras\\Essentials'],
    summary: 'Convert OAuth 1 access tokens to OAuth 2 access tokens',
    description:
      'This method exchanges a legacy Advanced API OAuth 1 token for an APIv3 OAuth 2 token.',
    successDescription: 'The tokens were converted.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauthVerify = os
  .route({
    method: 'GET',
    path: '/oauth/verify',
    tags: ['Authentication Extras\\Essentials'],
    summary: 'Verify an OAuth 2 token',
    description: 'This method verifies that an OAuth 2 token exists.',
    successDescription: 'The token was verified.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
