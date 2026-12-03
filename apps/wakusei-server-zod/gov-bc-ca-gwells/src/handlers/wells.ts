import { os } from '@orpc/server'
import * as z from 'zod'
import { WellDetailSchema, WellListSchema, WellTagSearchSchema } from '../components'

export const getWells = os
  .route({
    method: 'GET',
    path: '/wells/',
    tags: ['wells'],
    description: 'returns a list of wells',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().exactOptional(),
      previous: z.url().exactOptional(),
      results: z.array(WellListSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWellsTags = os
  .route({
    method: 'GET',
    path: '/wells/tags/',
    tags: ['wells'],
    description: 'seach for wells by tag or owner',
  })
  .input(z.object({ search: z.string().exactOptional(), ordering: z.string().exactOptional() }))
  .output(z.array(WellTagSearchSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWellsTagFiles = os
  .route({
    method: 'GET',
    path: '/wells/{tag}/files',
    tags: ['wells'],
    description: 'list files found for the well identified in the uri',
  })
  .input(z.object({ tag: z.string() }))
  .output(
    z.object({
      private: z
        .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
        .exactOptional(),
      public: z
        .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWellsWellTagNumber = os
  .route({
    method: 'GET',
    path: '/wells/{well_tag_number}',
    tags: ['wells'],
    description: 'Return well detail.\nThis view is open to all, and has no permissions.',
  })
  .input(
    z.object({
      well_tag_number: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(WellDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
