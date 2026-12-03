import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AquiferDemandSchema,
  AquiferMaterialSchema,
  AquiferProductivitySchema,
  AquiferSubtypeSchema,
  AquiferVulnerabilitySchema,
  QualityConcernSchema,
  WaterUseSchema,
} from '../components'

export const getAquiferCodesDemand = os
  .route({
    method: 'GET',
    path: '/aquifer-codes/demand/',
    tags: ['aquifer-codes'],
    description: 'return a list of aquifer demand codes',
  })
  .input(
    v.object({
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
      results: v.array(AquiferDemandSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAquiferCodesMaterials = os
  .route({
    method: 'GET',
    path: '/aquifer-codes/materials/',
    tags: ['aquifer-codes'],
    description: 'return a list of aquifer material codes',
  })
  .input(
    v.object({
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
      results: v.array(AquiferMaterialSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAquiferCodesProductivity = os
  .route({
    method: 'GET',
    path: '/aquifer-codes/productivity/',
    tags: ['aquifer-codes'],
    description: 'return a list of aquifer productivity codes',
  })
  .input(
    v.object({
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
      results: v.array(AquiferProductivitySchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAquiferCodesQualityConcerns = os
  .route({
    method: 'GET',
    path: '/aquifer-codes/quality-concerns/',
    tags: ['aquifer-codes'],
    description: 'return a list of quality concern codes',
  })
  .input(
    v.object({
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
      results: v.array(QualityConcernSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAquiferCodesSubtypes = os
  .route({
    method: 'GET',
    path: '/aquifer-codes/subtypes/',
    tags: ['aquifer-codes'],
    description: 'return a list of aquifer subtype codes',
  })
  .input(
    v.object({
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
      results: v.array(AquiferSubtypeSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAquiferCodesVulnerability = os
  .route({
    method: 'GET',
    path: '/aquifer-codes/vulnerability/',
    tags: ['aquifer-codes'],
    description: 'return a list of aquifer vulnerability codes',
  })
  .input(
    v.object({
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
      results: v.array(AquiferVulnerabilitySchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAquiferCodesWaterUse = os
  .route({
    method: 'GET',
    path: '/aquifer-codes/water-use/',
    tags: ['aquifer-codes'],
    description: 'return a list of water use codes',
  })
  .input(
    v.object({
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
      results: v.array(WaterUseSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
