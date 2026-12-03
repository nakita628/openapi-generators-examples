import { os } from '@orpc/server'
import * as v from 'valibot'
import { RightsSchema } from '../components'

export const postOauthAccessToken = os
  .route({
    method: 'POST',
    path: '/oauth/access_token',
    tags: ['all', 'oauth'],
    successDescription: 'postAccessTokenRequest',
  })
  .input(
    v.object({
      oauth_consumer_key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      oauth_signature_method: v.optional(v.string()),
      oauth_signature: v.optional(v.string()),
      oauth_timestamp: v.optional(v.string()),
      oauth_nonce: v.optional(v.string()),
      oauth_version: v.optional(v.string()),
      oauth_verifier: v.optional(v.string()),
      oauth_callback: v.optional(v.string()),
      oauth_token_secret: v.optional(v.string()),
      oauth_callback_confirmed: v.optional(v.string()),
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
    v.object({
      oauth_consumer_key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      oauth_signature_method: v.optional(v.string()),
      oauth_signature: v.optional(v.string()),
      oauth_timestamp: v.optional(v.string()),
      oauth_nonce: v.optional(v.string()),
      oauth_version: v.optional(v.string()),
      oauth_verifier: v.optional(v.string()),
      oauth_callback: v.optional(v.string()),
      oauth_token_secret: v.optional(v.string()),
      oauth_callback_confirmed: v.optional(v.string()),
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
  .input(v.object({ oauth_token: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthAuthorize = os
  .route({
    method: 'POST',
    path: '/oauth/authorize',
    tags: ['all', 'oauth'],
    successDescription: 'authorizeToken',
  })
  .input(
    v.object({
      almighty: v.optional(v.string()),
      access_organisations: v.optional(v.string()),
      manage_organisations: v.optional(v.string()),
      manage_organisations_services: v.optional(v.string()),
      manage_organisations_applications: v.optional(v.string()),
      manage_organisations_members: v.optional(v.string()),
      access_organisations_bills: v.optional(v.string()),
      access_organisations_credit_count: v.optional(v.string()),
      access_organisations_consumption_statistics: v.optional(v.string()),
      access_personal_information: v.optional(v.string()),
      manage_personal_information: v.optional(v.string()),
      manage_ssh_keys: v.optional(v.string()),
      manage_services: v.optional(v.string()),
      manage_applications: v.optional(v.string()),
      access_bills: v.optional(v.string()),
      access_credit_count: v.optional(v.string()),
      access_consumption_statistics: v.optional(v.string()),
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
    v.object({
      oauth_consumer_key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      oauth_signature_method: v.optional(v.string()),
      oauth_signature: v.optional(v.string()),
      oauth_timestamp: v.optional(v.string()),
      oauth_nonce: v.optional(v.string()),
      oauth_version: v.optional(v.string()),
      oauth_verifier: v.optional(v.string()),
      oauth_callback: v.optional(v.string()),
      oauth_token_secret: v.optional(v.string()),
      oauth_callback_confirmed: v.optional(v.string()),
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
    v.object({
      oauth_consumer_key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      oauth_signature_method: v.optional(v.string()),
      oauth_signature: v.optional(v.string()),
      oauth_timestamp: v.optional(v.string()),
      oauth_nonce: v.optional(v.string()),
      oauth_version: v.optional(v.string()),
      oauth_verifier: v.optional(v.string()),
      oauth_callback: v.optional(v.string()),
      oauth_token_secret: v.optional(v.string()),
      oauth_callback_confirmed: v.optional(v.string()),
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
