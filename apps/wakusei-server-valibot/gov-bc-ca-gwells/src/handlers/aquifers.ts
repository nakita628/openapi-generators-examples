import { os } from '@orpc/server'
import * as v from 'valibot'
import { AquiferSchema, AquiferSerializerBasicSchema } from '../components'

export const getAquifers = os
  .route({
    method: 'GET',
    path: '/aquifers/',
    tags: ['aquifers'],
    description: 'return a list of aquifers',
  })
  .input(
    v.object({
      aquifer_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      ordering: v.optional(v.string()),
      search: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.pipe(v.string(), v.url())),
      previous: v.optional(v.pipe(v.string(), v.url())),
      results: v.array(AquiferSchema),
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
  .input(v.object({ search: v.optional(v.string()) }))
  .output(v.array(AquiferSerializerBasicSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAquifersAquiferId = os
  .route({
    method: 'GET',
    path: '/aquifers/{aquifer_id}/',
    tags: ['aquifers'],
    description: 'return details of aquifers',
  })
  .input(
    v.object({
      aquifer_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  .input(v.object({ aquifer_id: v.string() }))
  .output(
    v.partial(
      v.object({
        private: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
        public: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
