import { os } from '@orpc/server'
import * as v from 'valibot'
import { RGDIDListRequestSchema } from '../components'

export const getLookupGeneTypes = os
  .route({
    method: 'GET',
    path: '/lookup/geneTypes',
    tags: ['Lookup'],
    summary: 'Returns a list of gene types avialable in RGD',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLookupIdMapEnsemblGene = os
  .route({
    method: 'POST',
    path: '/lookup/id/map/EnsemblGene',
    tags: ['Lookup'],
    summary: 'Translate RGD IDs to Ensembl Gene IDs',
  })
  .input(RGDIDListRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLookupIdMapEnsemblGeneRgdId = os
  .route({
    method: 'GET',
    path: '/lookup/id/map/EnsemblGene/{rgdId}',
    tags: ['Lookup'],
    summary: 'Translate an RGD ID to an Ensembl Gene  ID',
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

export const postLookupIdMapEnsemblProtein = os
  .route({
    method: 'POST',
    path: '/lookup/id/map/EnsemblProtein',
    tags: ['Lookup'],
    summary: 'Translate RGD IDs to Ensembl Protein IDs',
  })
  .input(RGDIDListRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLookupIdMapEnsemblProteinRgdId = os
  .route({
    method: 'GET',
    path: '/lookup/id/map/EnsemblProtein/{rgdId}',
    tags: ['Lookup'],
    summary: 'Translate an RGD ID to an Ensembl Protein ID',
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

export const postLookupIdMapEnsemblTranscript = os
  .route({
    method: 'POST',
    path: '/lookup/id/map/EnsemblTranscript',
    tags: ['Lookup'],
    summary: 'Translate RGD IDs to Ensembl Transcript IDs',
  })
  .input(RGDIDListRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLookupIdMapEnsemblTranscriptRgdId = os
  .route({
    method: 'GET',
    path: '/lookup/id/map/EnsemblTranscript/{rgdId}',
    tags: ['Lookup'],
    summary: 'Translate an RGD ID to an Ensembl Transcript ID',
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

export const postLookupIdMapGTEx = os
  .route({
    method: 'POST',
    path: '/lookup/id/map/GTEx',
    tags: ['Lookup'],
    summary: 'Translate RGD IDs to GTEx IDs',
  })
  .input(RGDIDListRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLookupIdMapGTExRgdId = os
  .route({
    method: 'GET',
    path: '/lookup/id/map/GTEx/{rgdId}',
    tags: ['Lookup'],
    summary: 'Translate an RGD ID to an GTEx ID',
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

export const postLookupIdMapGenBankNucleotide = os
  .route({
    method: 'POST',
    path: '/lookup/id/map/GenBankNucleotide',
    tags: ['Lookup'],
    summary: 'Translate RGD IDs to GenBank Nucleotide IDs',
  })
  .input(RGDIDListRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLookupIdMapGenBankNucleotideRgdId = os
  .route({
    method: 'GET',
    path: '/lookup/id/map/GenBankNucleotide/{rgdId}',
    tags: ['Lookup'],
    summary: 'Translate an RGD ID to a GenBank Nucleotide ID',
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

export const postLookupIdMapGenBankProtein = os
  .route({
    method: 'POST',
    path: '/lookup/id/map/GenBankProtein',
    tags: ['Lookup'],
    summary: 'Translate RGD IDs to GenBank Protein IDs',
  })
  .input(RGDIDListRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLookupIdMapGenBankProteinRgdId = os
  .route({
    method: 'GET',
    path: '/lookup/id/map/GenBankProtein/{rgdId}',
    tags: ['Lookup'],
    summary: 'Translate an RGD ID to a GenBank Protein ID',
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

export const postLookupIdMapHGNC = os
  .route({
    method: 'POST',
    path: '/lookup/id/map/HGNC',
    tags: ['Lookup'],
    summary: 'Translate RGD IDs to HGNC IDs',
  })
  .input(RGDIDListRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLookupIdMapHGNCRgdId = os
  .route({
    method: 'GET',
    path: '/lookup/id/map/HGNC/{rgdId}',
    tags: ['Lookup'],
    summary: 'Translate an RGD ID to an HGNC ID',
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

export const postLookupIdMapMGI = os
  .route({
    method: 'POST',
    path: '/lookup/id/map/MGI',
    tags: ['Lookup'],
    summary: 'Translate RGD IDs to MGI IDs',
  })
  .input(RGDIDListRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLookupIdMapMGIRgdId = os
  .route({
    method: 'GET',
    path: '/lookup/id/map/MGI/{rgdId}',
    tags: ['Lookup'],
    summary: 'Translate an RGD ID to an MGI ID',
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

export const postLookupIdMapNCBIGene = os
  .route({
    method: 'POST',
    path: '/lookup/id/map/NCBIGene',
    tags: ['Lookup'],
    summary: 'Translate RGD IDs to NCBI Gene IDs',
  })
  .input(RGDIDListRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLookupIdMapNCBIGeneRgdId = os
  .route({
    method: 'GET',
    path: '/lookup/id/map/NCBIGene/{rgdId}',
    tags: ['Lookup'],
    summary: 'Translate an RGD ID to an NCBI Gene ID',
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

export const postLookupIdMapUniProt = os
  .route({
    method: 'POST',
    path: '/lookup/id/map/UniProt',
    tags: ['Lookup'],
    summary: 'Translate RGD IDs to UniProt IDs',
  })
  .input(RGDIDListRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLookupIdMapUniProtRgdId = os
  .route({
    method: 'GET',
    path: '/lookup/id/map/UniProt/{rgdId}',
    tags: ['Lookup'],
    summary: 'Translate an RGD ID to a UniProt ID',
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

export const getLookupMapsSpeciesTypeKey = os
  .route({
    method: 'GET',
    path: '/lookup/maps/{speciesTypeKey}',
    tags: ['Lookup'],
    summary: 'Return a list assembly maps for a species',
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

export const getLookupSpeciesTypeKeys = os
  .route({
    method: 'GET',
    path: '/lookup/speciesTypeKeys',
    tags: ['Lookup'],
    summary: 'Return a Map of species type keys available in RGD',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLookupStandardUnitAccId = os
  .route({
    method: 'GET',
    path: '/lookup/standardUnit/{accId}',
    tags: ['Lookup'],
    summary: 'Return a standardUnit for an ontology if it exists',
  })
  .input(v.object({ accId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
