import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApiKeyEntitySchema,
  GroupUserEntitySchema,
  PublicKeyEntitySchema,
  UserEntitySchema,
} from '../components'

export const patchUser = os
  .route({
    method: 'PATCH',
    path: '/user',
    tags: ['user'],
    summary: 'Update User',
    description: 'Update User',
    successDescription: 'The Users object.',
  })
  .output(UserEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserApiKeys = os
  .route({
    method: 'GET',
    path: '/user/api_keys',
    tags: ['user'],
    summary: 'List Api Keys',
    description: 'List Api Keys',
    successDescription: 'A list of ApiKeys objects.',
  })
  .input(
    z.object({
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
      filter: z.object({}).exactOptional(),
      filter_gt: z.object({}).exactOptional(),
      filter_gteq: z.object({}).exactOptional(),
      filter_like: z.object({}).exactOptional(),
      filter_lt: z.object({}).exactOptional(),
      filter_lteq: z.object({}).exactOptional(),
    }),
  )
  .output(z.array(ApiKeyEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserApiKeys = os
  .route({
    method: 'POST',
    path: '/user/api_keys',
    tags: ['user'],
    summary: 'Create Api Key',
    description: 'Create Api Key',
    successStatus: 201,
    successDescription: 'The ApiKeys object.',
  })
  .output(ApiKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserGroups = os
  .route({
    method: 'GET',
    path: '/user/groups',
    tags: ['user'],
    summary: 'List Group Users',
    description: 'List Group Users',
    successDescription: 'A list of GroupUsers objects.',
  })
  .input(
    z.object({
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      group_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(GroupUserEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserPublicKeys = os
  .route({
    method: 'GET',
    path: '/user/public_keys',
    tags: ['user'],
    summary: 'List Public Keys',
    description: 'List Public Keys',
    successDescription: 'A list of PublicKeys objects.',
  })
  .input(
    z.object({
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(PublicKeyEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserPublicKeys = os
  .route({
    method: 'POST',
    path: '/user/public_keys',
    tags: ['user'],
    summary: 'Create Public Key',
    description: 'Create Public Key',
    successStatus: 201,
    successDescription: 'The PublicKeys object.',
  })
  .output(PublicKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
