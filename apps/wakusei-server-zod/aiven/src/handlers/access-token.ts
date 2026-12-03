import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AccessTokenCreateRequestBodySchema,
  AccessTokenCreateResponseSchema,
  AccessTokenListResponseSchema,
  AccessTokenRevokeResponseSchema,
  AccessTokenUpdateResponseSchema,
} from '../components'

export const getAccessToken = os
  .route({
    method: 'GET',
    path: '/access_token',
    tags: ['Users'],
    summary: 'List all valid access tokens',
    successDescription: 'Response',
  })
  .output(AccessTokenListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccessToken = os
  .route({
    method: 'POST',
    path: '/access_token',
    tags: ['Users'],
    summary: 'Create new access token',
    successDescription: 'Response',
  })
  .input(AccessTokenCreateRequestBodySchema)
  .output(AccessTokenCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccessTokenTokenPrefix = os
  .route({
    method: 'PUT',
    path: '/access_token/{token_prefix}',
    tags: ['Users'],
    summary: 'Update an existing access token',
    successDescription: 'Response',
  })
  .input(
    z.object({
      token_prefix: z.string(),
      description: z
        .string()
        .max(1000)
        .meta({ description: 'Name / description of an access token' }),
    }),
  )
  .output(AccessTokenUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccessTokenTokenPrefix = os
  .route({
    method: 'DELETE',
    path: '/access_token/{token_prefix}',
    tags: ['Users'],
    summary: 'Revoke an access token',
    successDescription: 'Response',
  })
  .input(z.object({ token_prefix: z.string() }))
  .output(AccessTokenRevokeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
