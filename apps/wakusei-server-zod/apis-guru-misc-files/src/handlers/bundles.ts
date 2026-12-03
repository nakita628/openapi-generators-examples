import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(BundleEntitySchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
