import { os } from '@orpc/server'
import * as v from 'valibot'
import { AliasListResponseSchema, AliasStructSchema, IdResponseSchema } from '../components'

export const getIpaliases = os
  .route({
    method: 'GET',
    path: '/ipaliases',
    tags: ['Aliases'],
    summary: 'List IP aliases',
    successDescription: 'List of IP aliases',
  })
  .input(
    v.object({
      'page[limit]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      'filter[alias]': v.optional(v.string()),
      'filter[ip]': v.optional(v.string()),
      'filter[capture_id]': v.optional(v.string()),
    }),
  )
  .output(AliasListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpaliases = os
  .route({
    method: 'POST',
    path: '/ipaliases',
    tags: ['Aliases'],
    summary: 'Create IP alias (admin)',
    successStatus: 201,
  })
  .input(AliasStructSchema)
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpaliasesAliasId = os
  .route({
    method: 'PUT',
    path: '/ipaliases/{aliasId}',
    tags: ['Aliases'],
    summary: 'Update IP alias (admin)',
    successDescription: 'Updated',
  })
  .input(
    v.object({
      aliasId: v.string(),
      id: v.optional(v.pipe(v.number(), v.integer())),
      guid: v.optional(v.string()),
      alias: v.optional(v.string()),
      ip: v.optional(v.string()),
      port: v.optional(v.pipe(v.number(), v.integer())),
      mask: v.optional(v.pipe(v.number(), v.integer())),
      capture_id: v.optional(v.string()),
      status: v.optional(v.boolean()),
      custom_image: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional image URL shown with this alias in the UI / enriched rows'),
        ),
      ),
      tag1: v.optional(v.pipe(v.string(), v.description('Free-form tag (e.g. device type)'))),
      tag2: v.optional(v.pipe(v.string(), v.description('Free-form tag (e.g. OS)'))),
      tag3: v.optional(v.string()),
      tag4: v.optional(v.string()),
    }),
  )
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpaliasesAliasId = os
  .route({
    method: 'DELETE',
    path: '/ipaliases/{aliasId}',
    tags: ['Aliases'],
    summary: 'Delete IP alias (admin)',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(v.object({ aliasId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
