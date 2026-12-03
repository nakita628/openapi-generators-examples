import { os } from '@orpc/server'
import * as z from 'zod'

export const getMartCaseObjectCategoryTaxon = os
  .route({
    method: 'GET',
    path: '/mart/case/{object_category}/{taxon}',
    tags: ['mart'],
    summary: 'Bulk download of case associations',
    description:
      'NOTE: this route has a limiter on it, you may be restricted in the number of downloads per hour. Use carefully.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      taxon: z.string(),
      object_category: z.string(),
      slim: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMartDiseaseObjectCategoryTaxon = os
  .route({
    method: 'GET',
    path: '/mart/disease/{object_category}/{taxon}',
    tags: ['mart'],
    summary: 'Bulk download of disease associations',
    description:
      'NOTE: this route has a limiter on it, you may be restricted in the number of downloads per hour. Use carefully.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      taxon: z.string(),
      object_category: z.string(),
      slim: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMartGeneObjectCategoryTaxon = os
  .route({
    method: 'GET',
    path: '/mart/gene/{object_category}/{taxon}',
    tags: ['mart'],
    summary: 'Bulk download of gene associations',
    description:
      'NOTE: this route has a limiter on it, you may be restricted in the number of downloads per hour. Use carefully.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      taxon: z.string(),
      object_category: z.string(),
      slim: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMartOrthologTaxon1Taxon2 = os
  .route({
    method: 'GET',
    path: '/mart/ortholog/{taxon1}/{taxon2}',
    tags: ['mart'],
    summary: 'Bulk download of orthologs',
    successDescription: 'Success',
  })
  .input(z.object({ taxon2: z.string(), taxon1: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMartParalogTaxon1Taxon2 = os
  .route({
    method: 'GET',
    path: '/mart/paralog/{taxon1}/{taxon2}',
    tags: ['mart'],
    summary: 'Bulk download of paralogs',
    successDescription: 'Success',
  })
  .input(z.object({ taxon2: z.string(), taxon1: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
