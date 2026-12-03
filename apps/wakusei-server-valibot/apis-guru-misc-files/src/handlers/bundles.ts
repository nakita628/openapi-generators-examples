import { os } from '@orpc/server'
import * as v from 'valibot'
import { BundleEntitySchema } from '../components'

export const getBundles = os
  .route({
    method: 'GET',
    path: '/bundles',
    tags: ['bundles'],
    summary: 'List Bundles',
    description: 'List Bundles',
    successDescription: 'A list of Bundles objects.',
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
  .output(v.array(BundleEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBundles = os
  .route({
    method: 'POST',
    path: '/bundles',
    tags: ['bundles'],
    summary: 'Create Bundle',
    description: 'Create Bundle',
    successStatus: 201,
    successDescription: 'The Bundles object.',
  })
  .output(BundleEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBundlesId = os
  .route({
    method: 'GET',
    path: '/bundles/{id}',
    tags: ['bundles'],
    summary: 'Show Bundle',
    description: 'Show Bundle',
    successDescription: 'The Bundles object.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(BundleEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBundlesId = os
  .route({
    method: 'DELETE',
    path: '/bundles/{id}',
    tags: ['bundles'],
    summary: 'Delete Bundle',
    description: 'Delete Bundle',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBundlesId = os
  .route({
    method: 'PATCH',
    path: '/bundles/{id}',
    tags: ['bundles'],
    summary: 'Update Bundle',
    description: 'Update Bundle',
    successDescription: 'The Bundles object.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(BundleEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBundlesIdShare = os
  .route({
    method: 'POST',
    path: '/bundles/{id}/share',
    tags: ['bundles'],
    summary: 'Send email(s) with a link to bundle',
    description: 'Send email(s) with a link to bundle',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
