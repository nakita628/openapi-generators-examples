import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
    }),
  )
  .output(type(BundleEntitySchema).array())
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
