import { os } from '@orpc/server'
import * as z from 'zod'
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
      results: z.array(AquiferDemandSchema),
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
      results: z.array(AquiferMaterialSchema),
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
      results: z.array(AquiferProductivitySchema),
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
      results: z.array(QualityConcernSchema),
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
      results: z.array(AquiferSubtypeSchema),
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
      results: z.array(AquiferVulnerabilitySchema),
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
      results: z.array(WaterUseSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
