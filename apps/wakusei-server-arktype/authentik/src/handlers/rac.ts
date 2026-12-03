import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ConnectionTokenSchema,
  PaginatedConnectionTokenListSchema,
  PaginatedRACDeviceListSchema,
  UsedBySchema,
} from '../components'

export const getRacConnectionTokens = os
  .route({
    method: 'GET',
    path: '/rac/connection_tokens/',
    tags: ['rac'],
    description: 'ConnectionToken Viewset',
  })
  .input(
    type({
      'device?': type('string.uuid'),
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
      'session__user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PaginatedConnectionTokenListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRacConnectionTokensConnectionTokenUuid = os
  .route({
    method: 'GET',
    path: '/rac/connection_tokens/{connection_token_uuid}/',
    tags: ['rac'],
    description: 'ConnectionToken Viewset',
  })
  .input(type({ connection_token_uuid: type('string.uuid') }))
  .output(ConnectionTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRacConnectionTokensConnectionTokenUuid = os
  .route({
    method: 'PUT',
    path: '/rac/connection_tokens/{connection_token_uuid}/',
    tags: ['rac'],
    description: 'ConnectionToken Viewset',
  })
  .input(
    type({
      connection_token_uuid: type('string.uuid'),
      'pk?': type('string.uuid'),
      provider: type('number.integer'),
      device: type('string.uuid'),
    }),
  )
  .output(ConnectionTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRacConnectionTokensConnectionTokenUuid = os
  .route({
    method: 'DELETE',
    path: '/rac/connection_tokens/{connection_token_uuid}/',
    tags: ['rac'],
    description: 'ConnectionToken Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ connection_token_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRacConnectionTokensConnectionTokenUuid = os
  .route({
    method: 'PATCH',
    path: '/rac/connection_tokens/{connection_token_uuid}/',
    tags: ['rac'],
    description: 'ConnectionToken Viewset',
  })
  .input(
    type({
      connection_token_uuid: type('string.uuid'),
      'pk?': type('string.uuid'),
      'provider?': type('number.integer'),
      'device?': type('string.uuid'),
    }),
  )
  .output(ConnectionTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRacConnectionTokensConnectionTokenUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/rac/connection_tokens/{connection_token_uuid}/used_by/',
    tags: ['rac'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ connection_token_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRacDevices = os
  .route({
    method: 'GET',
    path: '/rac/devices/',
    tags: ['rac'],
    description: 'List devices accessible through a RAC provider',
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
      provider: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedRACDeviceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
