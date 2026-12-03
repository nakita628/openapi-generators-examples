import { os } from '@orpc/server'
import { type } from 'arktype'
import { AnnotatedGeneRequestSchema, OrthologRequestSchema } from '../components'

export const getGenesAffyIdAffyIdSpeciesTypeKey = os
  .route({
    method: 'GET',
    path: '/genes/affyId/{affyId}/{speciesTypeKey}',
    tags: ['Gene'],
    summary: 'Return a list of genes for an affymetrix ID',
  })
  .input(
    type({
      affyId: type('string'),
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenesAliasAliasSymbolSpeciesTypeKey = os
  .route({
    method: 'GET',
    path: '/genes/alias/{aliasSymbol}/{speciesTypeKey}',
    tags: ['Gene'],
    summary: 'Return a list of genes for an alias and species',
  })
  .input(
    type({
      aliasSymbol: type('string'),
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenesAlleleRgdId = os
  .route({
    method: 'GET',
    path: '/genes/allele/{rgdId}',
    tags: ['Gene'],
    summary: 'Return a list of gene alleles',
  })
  .input(
    type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGenesAnnotation = os
  .route({
    method: 'POST',
    path: '/genes/annotation',
    tags: ['Gene'],
    summary: 'Return a list of genes annotated to an ontology term',
  })
  .input(AnnotatedGeneRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenesAnnotationAccId = os
  .route({
    method: 'GET',
    path: '/genes/annotation/{accId}',
    tags: ['Gene'],
    summary: 'Return a list of genes annotated to an ontology term',
  })
  .input(type({ accId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenesAnnotationAccIdSpeciesTypeKey = os
  .route({
    method: 'GET',
    path: '/genes/annotation/{accId}/{speciesTypeKey}',
    tags: ['Gene'],
    summary: 'Return a list of genes annotated to an ontology term',
  })
  .input(
    type({
      accId: type('string'),
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenesKeywordKeywordSpeciesTypeKey = os
  .route({
    method: 'GET',
    path: '/genes/keyword/{keyword}/{speciesTypeKey}',
    tags: ['Gene'],
    summary: 'Return a list of genes by keyword and species type key',
  })
  .input(
    type({
      keyword: type('string'),
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenesMapMapKey = os
  .route({
    method: 'GET',
    path: '/genes/map/{mapKey}',
    tags: ['Gene'],
    summary: 'Return a list of all genes with position information for an assembly',
  })
  .input(
    type({
      mapKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenesMappedChrStartStopMapKey = os
  .route({
    method: 'GET',
    path: '/genes/mapped/{chr}/{start}/{stop}/{mapKey}',
    tags: ['Gene'],
    summary: 'Return a list of genes position and map key',
  })
  .input(
    type({
      chr: type('string'),
      start: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      stop: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      mapKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGenesOrthologs = os
  .route({
    method: 'POST',
    path: '/genes/orthologs',
    tags: ['Gene'],
    summary: 'Return a list of gene orthologs',
  })
  .input(OrthologRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenesOrthologsRgdId = os
  .route({
    method: 'GET',
    path: '/genes/orthologs/{rgdId}',
    tags: ['Gene'],
    summary: 'Return a list of gene orthologs',
  })
  .input(
    type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenesRegionChrStartStopMapKey = os
  .route({
    method: 'GET',
    path: '/genes/region/{chr}/{start}/{stop}/{mapKey}',
    tags: ['Gene'],
    summary: 'Return a list of genes in region',
  })
  .input(
    type({
      chr: type('string'),
      start: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      stop: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      mapKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenesSpeciesSpeciesTypeKey = os
  .route({
    method: 'GET',
    path: '/genes/species/{speciesTypeKey}',
    tags: ['Gene'],
    summary: 'Return a list of all genes for a species in RGD',
  })
  .input(
    type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenesChrStartStopMapKey = os
  .route({
    method: 'GET',
    path: '/genes/{chr}/{start}/{stop}/{mapKey}',
    tags: ['Gene'],
    summary: 'Return a list of genes position and map key',
  })
  .input(
    type({
      chr: type('string'),
      start: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      stop: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      mapKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenesRgdId = os
  .route({
    method: 'GET',
    path: '/genes/{rgdId}',
    tags: ['Gene'],
    summary: 'Get a gene record by RGD ID',
  })
  .input(
    type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenesSymbolSpeciesTypeKey = os
  .route({
    method: 'GET',
    path: '/genes/{symbol}/{speciesTypeKey}',
    tags: ['Gene'],
    summary: 'Get a gene record by symbol and species type key',
  })
  .input(
    type({
      symbol: type('string'),
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
