import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AuthTokenCreateResponseSchema,
  AuthTokenCreateSchema,
  AuthTokenListResponseSchema,
  AuthTokenResponseSchema,
  IdResponseSchema,
} from '../components'

export const getAuthTokens = os
  .route({
    method: 'GET',
    path: '/auth-tokens',
    tags: ['Tokens'],
    summary: 'List auth tokens (admin)',
    successDescription: 'Tokens',
  })
  .input(
    z.object({
      'page[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      'page[cursor]': z.string().exactOptional(),
      sort: z.string().exactOptional(),
      'filter[name]': z.string().exactOptional(),
      'filter[active]': z.stringbool().exactOptional(),
    }),
  )
  .output(AuthTokenListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthTokens = os
  .route({
    method: 'POST',
    path: '/auth-tokens',
    tags: ['Tokens'],
    summary: 'Create auth token (admin)',
    successStatus: 201,
  })
  .input(AuthTokenCreateSchema)
  .output(AuthTokenCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthTokensTokenId = os
  .route({
    method: 'GET',
    path: '/auth-tokens/{tokenId}',
    tags: ['Tokens'],
    summary: 'Get auth token (admin)',
    successDescription: 'Token',
  })
  .input(z.object({ tokenId: z.string() }))
  .output(AuthTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthTokensTokenId = os
  .route({
    method: 'PUT',
    path: '/auth-tokens/{tokenId}',
    tags: ['Tokens'],
    summary: 'Update auth token (admin)',
    successDescription: 'Updated',
  })
  .input(z.object({ tokenId: z.string() }))
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthTokensTokenId = os
  .route({
    method: 'DELETE',
    path: '/auth-tokens/{tokenId}',
    tags: ['Tokens'],
    summary: 'Delete auth token (admin)',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(z.object({ tokenId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
