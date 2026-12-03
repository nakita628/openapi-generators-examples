import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort_by: v.optional(v.object({})),
      filter: v.optional(v.object({})),
      filter_gt: v.optional(v.object({})),
      filter_gteq: v.optional(v.object({})),
      filter_like: v.optional(v.object({})),
      filter_lt: v.optional(v.object({})),
      filter_lteq: v.optional(v.object({})),
    }),
  )
  .output(v.array(ApiKeyEntitySchema))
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
    v.object({
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      group_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(GroupUserEntitySchema))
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
    v.object({
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(PublicKeyEntitySchema))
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
