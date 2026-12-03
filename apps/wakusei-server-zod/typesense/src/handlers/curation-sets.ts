import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(CurationSetSchemaSchema))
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
  .input(z.object({ curationSetName: z.string() }))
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
    z.object({
      curationSetName: z.string(),
      items: z
        .array(CurationItemCreateSchemaSchema)
        .meta({ description: 'Array of curation items' }),
      description: z
        .string()
        .meta({ description: 'Optional description for the curation set' })
        .exactOptional(),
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
  .input(z.object({ curationSetName: z.string() }))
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
  .input(z.object({ curationSetName: z.string() }))
  .output(z.array(CurationItemSchemaSchema))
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
  .input(z.object({ curationSetName: z.string(), itemId: z.string() }))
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
    z.object({
      curationSetName: z.string(),
      itemId: z.string(),
      rule: CurationRuleSchema,
      includes: z
        .array(CurationIncludeSchema)
        .meta({
          description:
            'List of document `id`s that should be included in the search results with their corresponding `position`s.',
        })
        .exactOptional(),
      excludes: z
        .array(CurationExcludeSchema)
        .meta({
          description: 'List of document `id`s that should be excluded from the search results.',
        })
        .exactOptional(),
      filter_by: z
        .string()
        .meta({
          description:
            'A filter by clause that is applied to any search query that matches the curation rule.\n',
        })
        .exactOptional(),
      remove_matched_tokens: z
        .boolean()
        .meta({
          description:
            "Indicates whether search query tokens that exist in the curation's rule should be removed from the search query.\n",
        })
        .exactOptional(),
      metadata: z
        .object({})
        .meta({
          description:
            'Return a custom JSON object in the Search API response, when this rule is triggered. This can can be used to display a pre-defined message (eg: a promotion banner) on the front-end when a particular rule is triggered.\n',
        })
        .exactOptional(),
      sort_by: z
        .string()
        .meta({
          description:
            'A sort by clause that is applied to any search query that matches the curation rule.\n',
        })
        .exactOptional(),
      replace_query: z
        .string()
        .meta({
          description:
            'Replaces the current search query with this value, when the search query matches the curation rule.\n',
        })
        .exactOptional(),
      filter_curated_hits: z
        .boolean()
        .meta({
          description:
            'When set to true, the filter conditions of the query is applied to the curated records as well. Default: false.\n',
        })
        .exactOptional(),
      effective_from_ts: z
        .int()
        .meta({
          description:
            'A Unix timestamp that indicates the date/time from which the curation will be active. You can use this to create rules that start applying from a future point in time.\n',
        })
        .exactOptional(),
      effective_to_ts: z
        .int()
        .meta({
          description:
            'A Unix timestamp that indicates the date/time until which the curation will be active. You can use this to create rules that stop applying after a period of time.\n',
        })
        .exactOptional(),
      stop_processing: z
        .boolean()
        .meta({
          description:
            'When set to true, curation processing will stop at the first matching rule. When set to false curation processing will continue and multiple curation actions will be triggered in sequence. Curations are processed in the lexical sort order of their id field.\n',
        })
        .exactOptional(),
      id: z.string().meta({ description: 'ID of the curation item' }).exactOptional(),
      diversity: z
        .object({
          similarity_metric: z
            .array(
              z.object({
                field: z.string().meta({ description: 'The field to compare.' }),
                method: z
                  .enum(['equality', 'jaccard', 'vector_distance'])
                  .meta({ description: "How the field's values are compared (case-insensitive)." }),
                weight: z
                  .number()
                  .meta({
                    description: 'Weight of this measure in the combined similarity. Default: 1.',
                  })
                  .exactOptional(),
              }),
            )
            .min(1)
            .meta({
              description: 'The measures that are combined to score how similar two hits are.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Diversifies the top hits of search queries that match the curation rule, by penalising hits similar to those ranked above them. An empty object turns diversification off. The search param `diversity_lambda` tunes it.\n',
        })
        .exactOptional(),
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
  .input(z.object({ curationSetName: z.string(), itemId: z.string() }))
  .output(CurationItemDeleteSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
