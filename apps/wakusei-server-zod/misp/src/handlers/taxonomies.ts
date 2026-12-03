import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ExtendedTaxonomyEntrySchema,
  TaxonomyDescriptionSchema,
  TaxonomyEntrySchema,
  TaxonomyIdSchema,
  TaxonomyNamespaceSchema,
  TaxonomyPredicateExportSchema,
  TaxonomySchema,
  TaxonomyValueExportSchema,
} from '../components'

export const getTaxonomies = os
  .route({
    method: 'GET',
    path: '/taxonomies',
    tags: ['Taxonomies'],
    summary: 'Get taxonomies',
    successDescription: 'Get taxonomies response',
  })
  .output(
    z.array(
      z.object({
        Taxonomy: TaxonomySchema.exactOptional(),
        total_count: z
          .int()
          .meta({ description: 'Amount of related tags to this taxonomy.' })
          .exactOptional(),
        current_count: z
          .int()
          .meta({ description: 'Amount of active related tags to this taxonomy.' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTaxonomiesViewTaxonomyId = os
  .route({
    method: 'GET',
    path: '/taxonomies/view/{taxonomyId}',
    tags: ['Taxonomies'],
    summary: 'Get a taxonomy by ID',
    successDescription: 'Get taxonomy response',
  })
  .input(z.object({ taxonomyId: TaxonomyIdSchema }))
  .output(
    z.object({
      Taxonomy: TaxonomySchema.exactOptional(),
      entries: z.array(TaxonomyEntrySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTaxonomiesEnableTaxonomyId = os
  .route({
    method: 'POST',
    path: '/taxonomies/enable/{taxonomyId}',
    tags: ['Taxonomies'],
    summary: 'Enable taxonomy',
    successDescription: 'Enable taxonomy response',
  })
  .input(z.object({ taxonomyId: TaxonomyIdSchema }))
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Taxonomy enabled'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Taxonomy enabled'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/taxonomies/enable/1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTaxonomiesDisableTaxonomyId = os
  .route({
    method: 'POST',
    path: '/taxonomies/disable/{taxonomyId}',
    tags: ['Taxonomies'],
    summary: 'Disable taxonomy',
    successDescription: 'Disable taxonomy response',
  })
  .input(z.object({ taxonomyId: TaxonomyIdSchema }))
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Taxonomy disabled'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Taxonomy disabled'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/taxonomies/disabled/1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTaxonomiesUpdate = os
  .route({
    method: 'POST',
    path: '/taxonomies/update',
    tags: ['Taxonomies'],
    summary: 'Update taxonomies',
    successDescription: 'Update taxonomies response',
  })
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Successfully updated 120 taxonomy libraries.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Successfully updated 120 taxonomy libraries.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/taxonomies/update'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTaxonomiesTaxonomyTagsTaxonomyId = os
  .route({
    method: 'GET',
    path: '/taxonomies/taxonomy_tags/{taxonomyId}',
    tags: ['Taxonomies'],
    summary: 'Get a taxonomy extended with tags used in events and attributes.',
    successDescription: 'Get taxonomy tags response',
  })
  .input(z.object({ taxonomyId: TaxonomyIdSchema }))
  .output(
    z.object({
      Taxonomy: TaxonomySchema.exactOptional(),
      entries: z.array(ExtendedTaxonomyEntrySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTaxonomiesExportTaxonomyId = os
  .route({
    method: 'GET',
    path: '/taxonomies/export/{taxonomyId}',
    tags: ['Taxonomies'],
    summary: 'Export taxonomy.',
    successDescription: 'Export taxonomy response',
  })
  .input(z.object({ taxonomyId: TaxonomyIdSchema }))
  .output(
    z.object({
      namespace: TaxonomyNamespaceSchema.exactOptional(),
      description: TaxonomyDescriptionSchema.exactOptional(),
      version: z.int().exactOptional(),
      exclusive: z.boolean().exactOptional(),
      predicates: z.array(TaxonomyPredicateExportSchema).exactOptional(),
      values: z.array(TaxonomyValueExportSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
