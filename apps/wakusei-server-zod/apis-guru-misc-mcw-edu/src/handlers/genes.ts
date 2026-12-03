import { os } from '@orpc/server'
import * as z from 'zod'
import { AnnotatedGeneRequestSchema, OrthologRequestSchema } from '../components'

export const getGenesAffyIdAffyIdSpeciesTypeKey = os
  .route({
    method: 'GET',
    path: '/genes/affyId/{affyId}/{speciesTypeKey}',
    tags: ['Gene'],
    summary: 'Return a list of genes for an affymetrix ID',
  })
  .input(
    z.object({
      affyId: z.string(),
      speciesTypeKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      aliasSymbol: z.string(),
      speciesTypeKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      rgdId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
  .input(z.object({ accId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenesAnnotationAccIdSpeciesTypeKey = os
  .route({
    method: 'GET',
    path: '/genes/annotation/{accId}/{speciesTypeKey}',
    tags: ['Gene'],
    summary: 'Return a list of genes annotated to an ontology term',
  })
  .input(
    z.object({
      accId: z.string(),
      speciesTypeKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      keyword: z.string(),
      speciesTypeKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      mapKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      chr: z.string(),
      start: z.coerce.bigint().pipe(z.int64()),
      stop: z.coerce.bigint().pipe(z.int64()),
      mapKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      rgdId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      chr: z.string(),
      start: z.coerce.bigint().pipe(z.int64()),
      stop: z.coerce.bigint().pipe(z.int64()),
      mapKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      speciesTypeKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      chr: z.string(),
      start: z.coerce.bigint().pipe(z.int64()),
      stop: z.coerce.bigint().pipe(z.int64()),
      mapKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      rgdId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      symbol: z.string(),
      speciesTypeKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
