import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'page[limit]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      'page[cursor]': v.optional(v.string()),
      sort: v.optional(v.string()),
      'filter[name]': v.optional(v.string()),
      'filter[active]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(v.object({ tokenId: v.string() }))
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
  .input(v.object({ tokenId: v.string() }))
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
  .input(v.object({ tokenId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
