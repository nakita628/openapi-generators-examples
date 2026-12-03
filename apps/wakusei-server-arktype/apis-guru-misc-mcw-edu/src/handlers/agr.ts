import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAgrAffectedGenomicModelsTaxonId = os
  .route({
    method: 'GET',
    path: '/agr/affectedGenomicModels/{taxonId}',
    tags: ['AGR'],
    summary:
      'Get affected genomic models (rat strains with gene alleles) submitted by RGD to AGR by taxonId',
  })
  .input(type({ taxonId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgrAllelesTaxonId = os
  .route({
    method: 'GET',
    path: '/agr/alleles/{taxonId}',
    tags: ['AGR'],
    summary: 'Get gene allele records submitted by RGD to AGR by taxonId',
  })
  .input(type({ taxonId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgrExpressionTaxonId = os
  .route({
    method: 'GET',
    path: '/agr/expression/{taxonId}',
    tags: ['AGR'],
    summary: 'Get expression annotations submitted by RGD to AGR by taxonId',
  })
  .input(type({ taxonId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgrPhenotypesTaxonId = os
  .route({
    method: 'GET',
    path: '/agr/phenotypes/{taxonId}',
    tags: ['AGR'],
    summary: 'Get phenotype annotations submitted by RGD to AGR by taxonId',
  })
  .input(type({ taxonId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgrVariantsTaxonId = os
  .route({
    method: 'GET',
    path: '/agr/variants/{taxonId}',
    tags: ['AGR'],
    summary: 'Get basic variant records submitted by RGD to AGR by taxonId',
  })
  .input(type({ taxonId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgrTaxonId = os
  .route({
    method: 'GET',
    path: '/agr/{taxonId}',
    tags: ['AGR'],
    summary: 'Get gene records submitted by RGD to AGR by taxonId',
  })
  .input(type({ taxonId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
