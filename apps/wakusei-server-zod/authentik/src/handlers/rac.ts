import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      device: z.uuid().exactOptional(),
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
      session__user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ connection_token_uuid: z.uuid() }))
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
    z.object({
      connection_token_uuid: z.uuid(),
      pk: z.uuid().exactOptional(),
      provider: z.int(),
      device: z.uuid(),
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
  .input(z.object({ connection_token_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRacConnectionTokensConnectionTokenUuid = os
  .route({
    method: 'PATCH',
    path: '/rac/connection_tokens/{connection_token_uuid}/',
    tags: ['rac'],
    description: 'ConnectionToken Viewset',
  })
  .input(
    z.object({
      connection_token_uuid: z.uuid(),
      pk: z.uuid().exactOptional(),
      provider: z.int().exactOptional(),
      device: z.uuid().exactOptional(),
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
  .input(z.object({ connection_token_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRacDevices = os
  .route({
    method: 'GET',
    path: '/rac/devices/',
    tags: ['rac'],
    description: 'List devices accessible through a RAC provider',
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
      provider: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      search: z.string().exactOptional(),
    }),
  )
  .output(PaginatedRACDeviceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
