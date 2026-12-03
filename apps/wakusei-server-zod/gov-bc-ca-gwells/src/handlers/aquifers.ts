import { os } from '@orpc/server'
import * as z from 'zod'
import { AquiferSchema, AquiferSerializerBasicSchema } from '../components'

export const getAquifers = os
  .route({
    method: 'GET',
    path: '/aquifers/',
    tags: ['aquifers'],
    description: 'return a list of aquifers',
  })
  .input(
    z.object({
      aquifer_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      ordering: z.string().exactOptional(),
      search: z.string().exactOptional(),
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
      results: z.array(AquiferSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAquifersNames = os
  .route({
    method: 'GET',
    path: '/aquifers/names/',
    tags: ['aquifers'],
    description: 'List all aquifers in a simplified format',
  })
  .input(z.object({ search: z.string().exactOptional() }))
  .output(z.array(AquiferSerializerBasicSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAquifersAquiferId = os
  .route({
    method: 'GET',
    path: '/aquifers/{aquifer_id}/',
    tags: ['aquifers'],
    description: 'return details of aquifers',
  })
  .input(
    z.object({
      aquifer_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(AquiferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAquifersAquiferIdFiles = os
  .route({
    method: 'GET',
    path: '/aquifers/{aquifer_id}/files',
    tags: ['aquifers'],
    description: 'list files found for the aquifer identified in the uri',
  })
  .input(z.object({ aquifer_id: z.string() }))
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
