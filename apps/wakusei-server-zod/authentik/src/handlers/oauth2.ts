import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      provider: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2AuthorizationCodes = os
  .route({
    method: 'GET',
    path: '/oauth2/authorization_codes/',
    tags: ['oauth2'],
    description: 'AuthorizationCode Viewset',
  })
  .input(
    z.object({
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      provider: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2RefreshTokens = os
  .route({
    method: 'GET',
    path: '/oauth2/refresh_tokens/',
    tags: ['oauth2'],
    description: 'RefreshToken Viewset',
  })
  .input(
    z.object({
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      provider: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
