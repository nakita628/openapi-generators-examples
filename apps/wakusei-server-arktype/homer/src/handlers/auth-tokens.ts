import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': type('string'),
      'sort?': type('string'),
      'filter[name]?': type('string'),
      'filter[active]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ tokenId: type('string') }))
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
  .input(type({ tokenId: type('string') }))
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
  .input(type({ tokenId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
