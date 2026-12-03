import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      offset: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          '20',
        ),
        v.metadata({ default: 20 }),
      ),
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
  .input(v.object({ uidOrKey: v.string() }))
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
  .input(v.object({ uidOrKey: v.string() }))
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
    v.object({
      uidOrKey: v.string(),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['This key is used to update documents in the products index'] }),
        ),
      ),
      name: v.optional(
        v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Indexing Products API key'] })),
      ),
    }),
  )
  .output(KeyViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
