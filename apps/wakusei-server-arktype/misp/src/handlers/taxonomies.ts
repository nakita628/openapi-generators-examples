import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type(
      type({
        'Taxonomy?': TaxonomySchema,
        'total_count?': type('number.integer').describe('Amount of related tags to this taxonomy.'),
        'current_count?': type('number.integer').describe(
          'Amount of active related tags to this taxonomy.',
        ),
      }),
    ).array(),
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
  .input(type({ taxonomyId: TaxonomyIdSchema }))
  .output(type({ 'Taxonomy?': TaxonomySchema, 'entries?': type(TaxonomyEntrySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTaxonomiesEnableTaxonomyId = os
  .route({
    method: 'POST',
    path: '/taxonomies/enable/{taxonomyId}',
    tags: ['Taxonomies'],
    summary: 'Enable taxonomy',
    successDescription: 'Enable taxonomy response',
  })
  .input(type({ taxonomyId: TaxonomyIdSchema }))
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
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
  .input(type({ taxonomyId: TaxonomyIdSchema }))
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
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
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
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
  .input(type({ taxonomyId: TaxonomyIdSchema }))
  .output(
    type({ 'Taxonomy?': TaxonomySchema, 'entries?': type(ExtendedTaxonomyEntrySchema).array() }),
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
  .input(type({ taxonomyId: TaxonomyIdSchema }))
  .output(
    type({
      'namespace?': TaxonomyNamespaceSchema,
      'description?': TaxonomyDescriptionSchema,
      'version?': 'number.integer',
      'exclusive?': 'boolean',
      'predicates?': type(TaxonomyPredicateExportSchema).array(),
      'values?': type(TaxonomyValueExportSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
