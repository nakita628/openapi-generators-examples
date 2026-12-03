import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      taxon: v.string(),
      object_category: v.string(),
      slim: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.object({
      taxon: v.string(),
      object_category: v.string(),
      slim: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.object({
      taxon: v.string(),
      object_category: v.string(),
      slim: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(v.object({ taxon2: v.string(), taxon1: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMartParalogTaxon1Taxon2 = os
  .route({
    method: 'GET',
    path: '/mart/paralog/{taxon1}/{taxon2}',
    tags: ['mart'],
    summary: 'Bulk download of paralogs',
    successDescription: 'Success',
  })
  .input(v.object({ taxon2: v.string(), taxon1: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
