import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      offset: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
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
  .input(type({ uidOrKey: type('string') }))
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
  .input(type({ uidOrKey: type('string') }))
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
    type({
      uidOrKey: type('string'),
      'description?': type('string | null'),
      'name?': type('string | null'),
    }),
  )
  .output(KeyViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
