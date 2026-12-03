import { os } from '@orpc/server'
import * as v from 'valibot'
import { AnnotatedGeneRequestSchema, OrthologRequestSchema } from '../components'

export const getGenesAffyIdAffyIdSpeciesTypeKey = os
  .route({
    method: 'GET',
    path: '/genes/affyId/{affyId}/{speciesTypeKey}',
    tags: ['Gene'],
    summary: 'Return a list of genes for an affymetrix ID',
  })
  .input(
    v.object({
      affyId: v.string(),
      speciesTypeKey: v.pipe(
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

export const getGenesAliasAliasSymbolSpeciesTypeKey = os
  .route({
    method: 'GET',
    path: '/genes/alias/{aliasSymbol}/{speciesTypeKey}',
    tags: ['Gene'],
    summary: 'Return a list of genes for an alias and species',
  })
  .input(
    v.object({
      aliasSymbol: v.string(),
      speciesTypeKey: v.pipe(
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

export const getGenesAlleleRgdId = os
  .route({
    method: 'GET',
    path: '/genes/allele/{rgdId}',
    tags: ['Gene'],
    summary: 'Return a list of gene alleles',
  })
  .input(
    v.object({
      rgdId: v.pipe(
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
  .input(v.object({ accId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenesAnnotationAccIdSpeciesTypeKey = os
  .route({
    method: 'GET',
    path: '/genes/annotation/{accId}/{speciesTypeKey}',
    tags: ['Gene'],
    summary: 'Return a list of genes annotated to an ontology term',
  })
  .input(
    v.object({
      accId: v.string(),
      speciesTypeKey: v.pipe(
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

export const getGenesKeywordKeywordSpeciesTypeKey = os
  .route({
    method: 'GET',
    path: '/genes/keyword/{keyword}/{speciesTypeKey}',
    tags: ['Gene'],
    summary: 'Return a list of genes by keyword and species type key',
  })
  .input(
    v.object({
      keyword: v.string(),
      speciesTypeKey: v.pipe(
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

export const getGenesMapMapKey = os
  .route({
    method: 'GET',
    path: '/genes/map/{mapKey}',
    tags: ['Gene'],
    summary: 'Return a list of all genes with position information for an assembly',
  })
  .input(
    v.object({
      mapKey: v.pipe(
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

export const getGenesMappedChrStartStopMapKey = os
  .route({
    method: 'GET',
    path: '/genes/mapped/{chr}/{start}/{stop}/{mapKey}',
    tags: ['Gene'],
    summary: 'Return a list of genes position and map key',
  })
  .input(
    v.object({
      chr: v.string(),
      start: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      stop: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      mapKey: v.pipe(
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
    v.object({
      rgdId: v.pipe(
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

export const getGenesRegionChrStartStopMapKey = os
  .route({
    method: 'GET',
    path: '/genes/region/{chr}/{start}/{stop}/{mapKey}',
    tags: ['Gene'],
    summary: 'Return a list of genes in region',
  })
  .input(
    v.object({
      chr: v.string(),
      start: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      stop: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      mapKey: v.pipe(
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

export const getGenesSpeciesSpeciesTypeKey = os
  .route({
    method: 'GET',
    path: '/genes/species/{speciesTypeKey}',
    tags: ['Gene'],
    summary: 'Return a list of all genes for a species in RGD',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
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

export const getGenesChrStartStopMapKey = os
  .route({
    method: 'GET',
    path: '/genes/{chr}/{start}/{stop}/{mapKey}',
    tags: ['Gene'],
    summary: 'Return a list of genes position and map key',
  })
  .input(
    v.object({
      chr: v.string(),
      start: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      stop: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      mapKey: v.pipe(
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

export const getGenesRgdId = os
  .route({
    method: 'GET',
    path: '/genes/{rgdId}',
    tags: ['Gene'],
    summary: 'Get a gene record by RGD ID',
  })
  .input(
    v.object({
      rgdId: v.pipe(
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

export const getGenesSymbolSpeciesTypeKey = os
  .route({
    method: 'GET',
    path: '/genes/{symbol}/{speciesTypeKey}',
    tags: ['Gene'],
    summary: 'Get a gene record by symbol and species type key',
  })
  .input(
    v.object({
      symbol: v.string(),
      speciesTypeKey: v.pipe(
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
