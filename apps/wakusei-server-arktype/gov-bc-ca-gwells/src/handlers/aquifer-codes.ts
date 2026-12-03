import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url',
      'previous?': 'string.url',
      results: type(AquiferDemandSchema).array(),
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url',
      'previous?': 'string.url',
      results: type(AquiferMaterialSchema).array(),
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url',
      'previous?': 'string.url',
      results: type(AquiferProductivitySchema).array(),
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url',
      'previous?': 'string.url',
      results: type(QualityConcernSchema).array(),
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url',
      'previous?': 'string.url',
      results: type(AquiferSubtypeSchema).array(),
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url',
      'previous?': 'string.url',
      results: type(AquiferVulnerabilitySchema).array(),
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url',
      'previous?': 'string.url',
      results: type(WaterUseSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
