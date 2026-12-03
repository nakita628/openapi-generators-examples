import { os } from '@orpc/server'
import * as z from 'zod'
import { RightsSchema } from '../components'

export const postOauthAccessToken = os
  .route({
    method: 'POST',
    path: '/oauth/access_token',
    tags: ['all', 'oauth'],
    successDescription: 'postAccessTokenRequest',
  })
  .input(
    z.object({
      oauth_consumer_key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      oauth_signature_method: z.string().exactOptional(),
      oauth_signature: z.string().exactOptional(),
      oauth_timestamp: z.string().exactOptional(),
      oauth_nonce: z.string().exactOptional(),
      oauth_version: z.string().exactOptional(),
      oauth_verifier: z.string().exactOptional(),
      oauth_callback: z.string().exactOptional(),
      oauth_token_secret: z.string().exactOptional(),
      oauth_callback_confirmed: z.string().exactOptional(),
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
    z.object({
      oauth_consumer_key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      oauth_signature_method: z.string().exactOptional(),
      oauth_signature: z.string().exactOptional(),
      oauth_timestamp: z.string().exactOptional(),
      oauth_nonce: z.string().exactOptional(),
      oauth_version: z.string().exactOptional(),
      oauth_verifier: z.string().exactOptional(),
      oauth_callback: z.string().exactOptional(),
      oauth_token_secret: z.string().exactOptional(),
      oauth_callback_confirmed: z.string().exactOptional(),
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
  .input(z.object({ oauth_token: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthAuthorize = os
  .route({
    method: 'POST',
    path: '/oauth/authorize',
    tags: ['all', 'oauth'],
    successDescription: 'authorizeToken',
  })
  .input(
    z.object({
      almighty: z.string().exactOptional(),
      access_organisations: z.string().exactOptional(),
      manage_organisations: z.string().exactOptional(),
      manage_organisations_services: z.string().exactOptional(),
      manage_organisations_applications: z.string().exactOptional(),
      manage_organisations_members: z.string().exactOptional(),
      access_organisations_bills: z.string().exactOptional(),
      access_organisations_credit_count: z.string().exactOptional(),
      access_organisations_consumption_statistics: z.string().exactOptional(),
      access_personal_information: z.string().exactOptional(),
      manage_personal_information: z.string().exactOptional(),
      manage_ssh_keys: z.string().exactOptional(),
      manage_services: z.string().exactOptional(),
      manage_applications: z.string().exactOptional(),
      access_bills: z.string().exactOptional(),
      access_credit_count: z.string().exactOptional(),
      access_consumption_statistics: z.string().exactOptional(),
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
    z.object({
      oauth_consumer_key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      oauth_signature_method: z.string().exactOptional(),
      oauth_signature: z.string().exactOptional(),
      oauth_timestamp: z.string().exactOptional(),
      oauth_nonce: z.string().exactOptional(),
      oauth_version: z.string().exactOptional(),
      oauth_verifier: z.string().exactOptional(),
      oauth_callback: z.string().exactOptional(),
      oauth_token_secret: z.string().exactOptional(),
      oauth_callback_confirmed: z.string().exactOptional(),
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
    z.object({
      oauth_consumer_key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      oauth_signature_method: z.string().exactOptional(),
      oauth_signature: z.string().exactOptional(),
      oauth_timestamp: z.string().exactOptional(),
      oauth_nonce: z.string().exactOptional(),
      oauth_version: z.string().exactOptional(),
      oauth_verifier: z.string().exactOptional(),
      oauth_callback: z.string().exactOptional(),
      oauth_token_secret: z.string().exactOptional(),
      oauth_callback_confirmed: z.string().exactOptional(),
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
