import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'provider?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2AuthorizationCodes = os
  .route({
    method: 'GET',
    path: '/oauth2/authorization_codes/',
    tags: ['oauth2'],
    description: 'AuthorizationCode Viewset',
  })
  .input(
    type({
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'provider?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2RefreshTokens = os
  .route({
    method: 'GET',
    path: '/oauth2/refresh_tokens/',
    tags: ['oauth2'],
    description: 'RefreshToken Viewset',
  })
  .input(
    type({
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'provider?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
