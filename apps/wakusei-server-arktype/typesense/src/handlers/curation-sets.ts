import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CurationExcludeSchema,
  CurationIncludeSchema,
  CurationItemCreateSchemaSchema,
  CurationItemDeleteSchemaSchema,
  CurationItemSchemaSchema,
  CurationRuleSchema,
  CurationSetDeleteSchemaSchema,
  CurationSetSchemaSchema,
} from '../components'

export const getCurationSets = os
  .route({
    method: 'GET',
    path: '/curation_sets',
    tags: ['curation_sets'],
    summary: 'List all curation sets',
    description: 'Retrieve all curation sets',
    successDescription: 'List of all curation sets',
  })
  .output(type(CurationSetSchemaSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCurationSetsCurationSetName = os
  .route({
    method: 'GET',
    path: '/curation_sets/{curationSetName}',
    tags: ['curation_sets'],
    summary: 'Retrieve a curation set',
    description: 'Retrieve a specific curation set by its name',
    successDescription: 'Curation set fetched',
  })
  .input(type({ curationSetName: type('string') }))
  .output(CurationSetSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCurationSetsCurationSetName = os
  .route({
    method: 'PUT',
    path: '/curation_sets/{curationSetName}',
    tags: ['curation_sets'],
    summary: 'Create or update a curation set',
    description: 'Create or update a curation set with the given name',
    successDescription: 'Curation set successfully created/updated',
  })
  .input(
    type({
      curationSetName: type('string'),
      items: type(CurationItemCreateSchemaSchema).array().describe('Array of curation items'),
      'description?': type('string').describe('Optional description for the curation set'),
    }),
  )
  .output(CurationSetSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCurationSetsCurationSetName = os
  .route({
    method: 'DELETE',
    path: '/curation_sets/{curationSetName}',
    tags: ['curation_sets'],
    summary: 'Delete a curation set',
    description: 'Delete a specific curation set by its name',
    successDescription: 'Curation set successfully deleted',
  })
  .input(type({ curationSetName: type('string') }))
  .output(CurationSetDeleteSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCurationSetsCurationSetNameItems = os
  .route({
    method: 'GET',
    path: '/curation_sets/{curationSetName}/items',
    tags: ['curation_sets'],
    summary: 'List items in a curation set',
    description: 'Retrieve all curation items in a set',
    successDescription: 'List of curation items',
  })
  .input(type({ curationSetName: type('string') }))
  .output(type(CurationItemSchemaSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCurationSetsCurationSetNameItemsItemId = os
  .route({
    method: 'GET',
    path: '/curation_sets/{curationSetName}/items/{itemId}',
    tags: ['curation_sets'],
    summary: 'Retrieve a curation set item',
    description: 'Retrieve a specific curation item by its id',
    successDescription: 'Curation item fetched',
  })
  .input(type({ curationSetName: type('string'), itemId: type('string') }))
  .output(CurationItemSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCurationSetsCurationSetNameItemsItemId = os
  .route({
    method: 'PUT',
    path: '/curation_sets/{curationSetName}/items/{itemId}',
    tags: ['curation_sets'],
    summary: 'Create or update a curation set item',
    description: 'Create or update a curation set item with the given id',
    successDescription: 'Curation item successfully created/updated',
  })
  .input(
    type({
      curationSetName: type('string'),
      itemId: type('string'),
      rule: CurationRuleSchema,
      'includes?': type(CurationIncludeSchema)
        .array()
        .describe(
          'List of document `id`s that should be included in the search results with their corresponding `position`s.',
        ),
      'excludes?': type(CurationExcludeSchema)
        .array()
        .describe('List of document `id`s that should be excluded from the search results.'),
      'filter_by?': type('string').describe(
        'A filter by clause that is applied to any search query that matches the curation rule.\n',
      ),
      'remove_matched_tokens?': type('boolean').describe(
        "Indicates whether search query tokens that exist in the curation's rule should be removed from the search query.\n",
      ),
      'metadata?': type({}).describe(
        'Return a custom JSON object in the Search API response, when this rule is triggered. This can can be used to display a pre-defined message (eg: a promotion banner) on the front-end when a particular rule is triggered.\n',
      ),
      'sort_by?': type('string').describe(
        'A sort by clause that is applied to any search query that matches the curation rule.\n',
      ),
      'replace_query?': type('string').describe(
        'Replaces the current search query with this value, when the search query matches the curation rule.\n',
      ),
      'filter_curated_hits?': type('boolean').describe(
        'When set to true, the filter conditions of the query is applied to the curated records as well. Default: false.\n',
      ),
      'effective_from_ts?': type('number.integer').describe(
        'A Unix timestamp that indicates the date/time from which the curation will be active. You can use this to create rules that start applying from a future point in time.\n',
      ),
      'effective_to_ts?': type('number.integer').describe(
        'A Unix timestamp that indicates the date/time until which the curation will be active. You can use this to create rules that stop applying after a period of time.\n',
      ),
      'stop_processing?': type('boolean').describe(
        'When set to true, curation processing will stop at the first matching rule. When set to false curation processing will continue and multiple curation actions will be triggered in sequence. Curations are processed in the lexical sort order of their id field.\n',
      ),
      'id?': type('string').describe('ID of the curation item'),
      'diversity?': type({
        'similarity_metric?': type(
          type(
            type({
              field: type('string').describe('The field to compare.'),
              method: type("'equality' | 'jaccard' | 'vector_distance'").describe(
                "How the field's values are compared (case-insensitive).",
              ),
              'weight?': type('number').describe(
                'Weight of this measure in the combined similarity. Default: 1.',
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .describe('The measures that are combined to score how similar two hits are.'),
      }).describe(
        'Diversifies the top hits of search queries that match the curation rule, by penalising hits similar to those ranked above them. An empty object turns diversification off. The search param `diversity_lambda` tunes it.\n',
      ),
    }),
  )
  .output(CurationItemSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCurationSetsCurationSetNameItemsItemId = os
  .route({
    method: 'DELETE',
    path: '/curation_sets/{curationSetName}/items/{itemId}',
    tags: ['curation_sets'],
    summary: 'Delete a curation set item',
    description: 'Delete a specific curation item by its id',
    successDescription: 'Curation item successfully deleted',
  })
  .input(type({ curationSetName: type('string'), itemId: type('string') }))
  .output(CurationItemDeleteSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
