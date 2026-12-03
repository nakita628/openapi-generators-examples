import { os } from '@orpc/server'
import { type } from 'arktype'
import { RightsSchema } from '../components'

export const postOauthAccessToken = os
  .route({
    method: 'POST',
    path: '/oauth/access_token',
    tags: ['all', 'oauth'],
    successDescription: 'postAccessTokenRequest',
  })
  .input(
    type({
      'oauth_consumer_key?': type('string'),
      'oauth_token?': type('string'),
      'oauth_signature_method?': type('string'),
      'oauth_signature?': type('string'),
      'oauth_timestamp?': type('string'),
      'oauth_nonce?': type('string'),
      'oauth_version?': type('string'),
      'oauth_verifier?': type('string'),
      'oauth_callback?': type('string'),
      'oauth_token_secret?': type('string'),
      'oauth_callback_confirmed?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthAccessTokenQuery = os
  .route({
    method: 'POST',
    path: '/oauth/access_token_query',
    tags: ['all', 'oauth'],
    successDescription: 'Status 200',
  })
  .input(
    type({
      'oauth_consumer_key?': type('string'),
      'oauth_token?': type('string'),
      'oauth_signature_method?': type('string'),
      'oauth_signature?': type('string'),
      'oauth_timestamp?': type('string'),
      'oauth_nonce?': type('string'),
      'oauth_version?': type('string'),
      'oauth_verifier?': type('string'),
      'oauth_callback?': type('string'),
      'oauth_token_secret?': type('string'),
      'oauth_callback_confirmed?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauthAuthorize = os
  .route({
    method: 'GET',
    path: '/oauth/authorize',
    tags: ['all', 'oauth'],
    successDescription: 'authorizeForm',
  })
  .input(type({ 'oauth_token?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthAuthorize = os
  .route({
    method: 'POST',
    path: '/oauth/authorize',
    tags: ['all', 'oauth'],
    successDescription: 'authorizeToken',
  })
  .input(
    type({
      'almighty?': type('string'),
      'access_organisations?': type('string'),
      'manage_organisations?': type('string'),
      'manage_organisations_services?': type('string'),
      'manage_organisations_applications?': type('string'),
      'manage_organisations_members?': type('string'),
      'access_organisations_bills?': type('string'),
      'access_organisations_credit_count?': type('string'),
      'access_organisations_consumption_statistics?': type('string'),
      'access_personal_information?': type('string'),
      'manage_personal_information?': type('string'),
      'manage_ssh_keys?': type('string'),
      'manage_services?': type('string'),
      'manage_applications?': type('string'),
      'access_bills?': type('string'),
      'access_credit_count?': type('string'),
      'access_consumption_statistics?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthRequestToken = os
  .route({
    method: 'POST',
    path: '/oauth/request_token',
    tags: ['all', 'oauth'],
    successDescription: 'postReqTokenRequest',
  })
  .input(
    type({
      'oauth_consumer_key?': type('string'),
      'oauth_token?': type('string'),
      'oauth_signature_method?': type('string'),
      'oauth_signature?': type('string'),
      'oauth_timestamp?': type('string'),
      'oauth_nonce?': type('string'),
      'oauth_version?': type('string'),
      'oauth_verifier?': type('string'),
      'oauth_callback?': type('string'),
      'oauth_token_secret?': type('string'),
      'oauth_callback_confirmed?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthRequestTokenQuery = os
  .route({
    method: 'POST',
    path: '/oauth/request_token_query',
    tags: ['all', 'oauth'],
    successDescription: 'Status 200',
  })
  .input(
    type({
      'oauth_consumer_key?': type('string'),
      'oauth_token?': type('string'),
      'oauth_signature_method?': type('string'),
      'oauth_signature?': type('string'),
      'oauth_timestamp?': type('string'),
      'oauth_nonce?': type('string'),
      'oauth_version?': type('string'),
      'oauth_verifier?': type('string'),
      'oauth_callback?': type('string'),
      'oauth_token_secret?': type('string'),
      'oauth_callback_confirmed?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauthRights = os
  .route({
    method: 'GET',
    path: '/oauth/rights',
    tags: ['all', 'oauth'],
    successDescription: 'getAvailableRights',
  })
  .output(RightsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
