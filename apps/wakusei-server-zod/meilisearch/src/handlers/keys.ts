import { os } from '@orpc/server'
import * as z from 'zod'
import { CreateApiKeySchema, KeyViewSchema, PaginationViewKeyViewSchema } from '../components'

export const getKeys = os
  .route({
    method: 'GET',
    path: '/keys',
    tags: ['Keys'],
    summary: 'Get API Keys',
    description: 'List all API Keys',
    successStatus: 202,
    successDescription: 'List of keys',
  })
  .input(
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(20),
    }),
  )
  .output(PaginationViewKeyViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKeys = os
  .route({
    method: 'POST',
    path: '/keys',
    tags: ['Keys'],
    summary: 'Create an API Key',
    description: 'Create an API Key.',
    successStatus: 202,
    successDescription: 'Key has been created',
  })
  .input(CreateApiKeySchema)
  .output(KeyViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKeysUidOrKey = os
  .route({
    method: 'GET',
    path: '/keys/{uidOrKey}',
    tags: ['Keys'],
    summary: 'Get an API Key',
    description: 'Get an API key from its `uid` or its `key` field.',
    successDescription: 'The key is returned',
  })
  .input(z.object({ uidOrKey: z.string() }))
  .output(KeyViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKeysUidOrKey = os
  .route({
    method: 'DELETE',
    path: '/keys/{uidOrKey}',
    tags: ['Keys'],
    summary: 'Delete a key',
    description: 'Delete the specified API key.',
    successStatus: 204,
    successDescription: 'The key have been removed',
  })
  .input(z.object({ uidOrKey: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchKeysUidOrKey = os
  .route({
    method: 'PATCH',
    path: '/keys/{uidOrKey}',
    tags: ['Keys'],
    summary: 'Update a Key',
    description:
      'Update the name and description of an API key.\nUpdates to keys are partial. This means you should provide only the fields you intend to update, as any fields not present in the payload will remain unchanged.',
    successDescription: 'The key have been updated',
  })
  .input(
    z.object({
      uidOrKey: z.string(),
      description: z
        .string()
        .nullable()
        .meta({ examples: ['This key is used to update documents in the products index'] })
        .exactOptional(),
      name: z
        .string()
        .nullable()
        .meta({ examples: ['Indexing Products API key'] })
        .exactOptional(),
    }),
  )
  .output(KeyViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
