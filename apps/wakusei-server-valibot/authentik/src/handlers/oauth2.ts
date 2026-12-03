import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ExpiringBaseGrantModelSchema,
  PaginatedExpiringBaseGrantModelListSchema,
  PaginatedTokenModelListSchema,
  TokenModelSchema,
  UsedBySchema,
} from '../components'

export const getOauth2AccessTokens = os
  .route({
    method: 'GET',
    path: '/oauth2/access_tokens/',
    tags: ['oauth2'],
    description: 'AccessToken Viewset',
  })
  .input(
    v.object({
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      provider: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      user: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(PaginatedTokenModelListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2AccessTokensId = os
  .route({
    method: 'GET',
    path: '/oauth2/access_tokens/{id}/',
    tags: ['oauth2'],
    description: 'AccessToken Viewset',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(TokenModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOauth2AccessTokensId = os
  .route({
    method: 'DELETE',
    path: '/oauth2/access_tokens/{id}/',
    tags: ['oauth2'],
    description: 'AccessToken Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2AccessTokensIdUsedBy = os
  .route({
    method: 'GET',
    path: '/oauth2/access_tokens/{id}/used_by/',
    tags: ['oauth2'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2AuthorizationCodes = os
  .route({
    method: 'GET',
    path: '/oauth2/authorization_codes/',
    tags: ['oauth2'],
    description: 'AuthorizationCode Viewset',
  })
  .input(
    v.object({
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      provider: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      user: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(PaginatedExpiringBaseGrantModelListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2AuthorizationCodesId = os
  .route({
    method: 'GET',
    path: '/oauth2/authorization_codes/{id}/',
    tags: ['oauth2'],
    description: 'AuthorizationCode Viewset',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ExpiringBaseGrantModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOauth2AuthorizationCodesId = os
  .route({
    method: 'DELETE',
    path: '/oauth2/authorization_codes/{id}/',
    tags: ['oauth2'],
    description: 'AuthorizationCode Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2AuthorizationCodesIdUsedBy = os
  .route({
    method: 'GET',
    path: '/oauth2/authorization_codes/{id}/used_by/',
    tags: ['oauth2'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2RefreshTokens = os
  .route({
    method: 'GET',
    path: '/oauth2/refresh_tokens/',
    tags: ['oauth2'],
    description: 'RefreshToken Viewset',
  })
  .input(
    v.object({
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      provider: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      user: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(PaginatedTokenModelListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2RefreshTokensId = os
  .route({
    method: 'GET',
    path: '/oauth2/refresh_tokens/{id}/',
    tags: ['oauth2'],
    description: 'RefreshToken Viewset',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(TokenModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOauth2RefreshTokensId = os
  .route({
    method: 'DELETE',
    path: '/oauth2/refresh_tokens/{id}/',
    tags: ['oauth2'],
    description: 'RefreshToken Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2RefreshTokensIdUsedBy = os
  .route({
    method: 'GET',
    path: '/oauth2/refresh_tokens/{id}/used_by/',
    tags: ['oauth2'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
