import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.array(
      v.partial(
        v.object({
          Taxonomy: TaxonomySchema,
          total_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Amount of related tags to this taxonomy.'),
          ),
          current_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Amount of active related tags to this taxonomy.'),
          ),
        }),
      ),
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
  .input(v.object({ taxonomyId: TaxonomyIdSchema }))
  .output(v.partial(v.object({ Taxonomy: TaxonomySchema, entries: v.array(TaxonomyEntrySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTaxonomiesEnableTaxonomyId = os
  .route({
    method: 'POST',
    path: '/taxonomies/enable/{taxonomyId}',
    tags: ['Taxonomies'],
    summary: 'Enable taxonomy',
    successDescription: 'Enable taxonomy response',
  })
  .input(v.object({ taxonomyId: TaxonomyIdSchema }))
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy enabled'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy enabled'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/taxonomies/enable/1234'] })),
      }),
    ),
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
  .input(v.object({ taxonomyId: TaxonomyIdSchema }))
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy disabled'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy disabled'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/taxonomies/disabled/1234'] })),
      }),
    ),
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
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(
          v.string(),
          v.metadata({ examples: ['Successfully updated 120 taxonomy libraries.'] }),
        ),
        message: v.pipe(
          v.string(),
          v.metadata({ examples: ['Successfully updated 120 taxonomy libraries.'] }),
        ),
        url: v.pipe(v.string(), v.metadata({ examples: ['/taxonomies/update'] })),
      }),
    ),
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
  .input(v.object({ taxonomyId: TaxonomyIdSchema }))
  .output(
    v.partial(
      v.object({ Taxonomy: TaxonomySchema, entries: v.array(ExtendedTaxonomyEntrySchema) }),
    ),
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
  .input(v.object({ taxonomyId: TaxonomyIdSchema }))
  .output(
    v.partial(
      v.object({
        namespace: TaxonomyNamespaceSchema,
        description: TaxonomyDescriptionSchema,
        version: v.pipe(v.number(), v.integer()),
        exclusive: v.boolean(),
        predicates: v.array(TaxonomyPredicateExportSchema),
        values: v.array(TaxonomyValueExportSchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
