import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GlobalSearchResponseBodySchema,
  SearchApplicationPutBehavioralAnalyticsAnalyticsAcknowledgeResponseBaseSchema,
  SearchApplicationTypesAnalyticsCollectionSchema,
  SearchApplicationTypesEventTypeSchema,
  SearchApplicationTypesSearchApplicationSchema,
  SearchApplicationTypesSearchApplicationTemplateSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesIndexNameSchema,
  TypesNameSchema,
  TypesResultSchema,
} from '../components'

export const getApplicationSearchApplicationName = os
  .route({
    method: 'GET',
    path: '/_application/search_application/{name}',
    tags: ['search_application'],
    summary: 'Get search application details',
    description:
      '\n\n## Required authorization\n\n* Cluster privileges: `manage_search_application`\n',
  })
  .input(v.object({ name: TypesNameSchema }))
  .output(SearchApplicationTypesSearchApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApplicationSearchApplicationName = os
  .route({
    method: 'PUT',
    path: '/_application/search_application/{name}',
    tags: ['search_application'],
    summary: 'Create or update a search application',
    description:
      '\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage_search_application`\n',
  })
  .input(
    v.object({
      name: TypesNameSchema,
      create: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      indices: v.pipe(
        v.array(TypesIndexNameSchema),
        v.description('Indices that are part of the Search Application.'),
      ),
      analytics_collection_name: v.optional(
        v.pipe(
          TypesNameSchema,
          v.description('Analytics collection associated to the Search Application.'),
        ),
      ),
      template: v.optional(
        v.pipe(
          SearchApplicationTypesSearchApplicationTemplateSchema,
          v.description('Search template to use on search operations.'),
        ),
      ),
    }),
  )
  .output(v.object({ result: TypesResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApplicationSearchApplicationName = os
  .route({
    method: 'DELETE',
    path: '/_application/search_application/{name}',
    tags: ['search_application'],
    summary: 'Delete a search application',
    description:
      'Remove a search application and its associated alias. Indices attached to the search application are not removed.\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage_search_application`\n',
  })
  .input(v.object({ name: TypesNameSchema }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationAnalyticsName = os
  .route({
    method: 'GET',
    path: '/_application/analytics/{name}',
    tags: ['analytics'],
    summary: 'Get behavioral analytics collections',
    deprecated: true,
  })
  .input(
    v.object({
      name: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TypesNameSchema),
      ),
    }),
  )
  .output(v.record(v.string(), SearchApplicationTypesAnalyticsCollectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApplicationAnalyticsName = os
  .route({
    method: 'PUT',
    path: '/_application/analytics/{name}',
    tags: ['analytics'],
    summary: 'Create a behavioral analytics collection',
    deprecated: true,
  })
  .input(v.object({ name: TypesNameSchema }))
  .output(SearchApplicationPutBehavioralAnalyticsAnalyticsAcknowledgeResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApplicationAnalyticsName = os
  .route({
    method: 'DELETE',
    path: '/_application/analytics/{name}',
    tags: ['analytics'],
    summary: 'Delete a behavioral analytics collection',
    description: 'The associated data stream is also deleted.',
    deprecated: true,
  })
  .input(v.object({ name: TypesNameSchema }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationAnalytics = os
  .route({
    method: 'GET',
    path: '/_application/analytics',
    tags: ['analytics'],
    summary: 'Get behavioral analytics collections',
    deprecated: true,
  })
  .output(v.record(v.string(), SearchApplicationTypesAnalyticsCollectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationSearchApplication = os
  .route({
    method: 'GET',
    path: '/_application/search_application',
    tags: ['search_application'],
    summary: 'Get search applications',
    description:
      'Get information about search applications.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_application`\n',
  })
  .input(
    v.object({
      q: v.optional(v.string()),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.number(),
      results: v.array(SearchApplicationTypesSearchApplicationSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationAnalyticsCollectionNameEventEventType = os
  .route({
    method: 'POST',
    path: '/_application/analytics/{collection_name}/event/{event_type}',
    tags: ['analytics'],
    summary: 'Create a behavioral analytics collection event',
    deprecated: true,
  })
  .input(
    v.object({
      collection_name: TypesNameSchema,
      event_type: SearchApplicationTypesEventTypeSchema,
      debug: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({ accepted: v.boolean(), event: v.optional(v.object({})) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationSearchApplicationNameRenderQuery = os
  .route({
    method: 'POST',
    path: '/_application/search_application/{name}/_render_query',
    tags: ['search_application'],
    summary: 'Render a search application query',
    description:
      "Generate an Elasticsearch query using the specified query parameters and the search template associated with the search application or a default template if none is specified.\nIf a parameter used in the search template is not specified in `params`, the parameter's default value will be used.\nThe API returns the specific Elasticsearch query that would be generated and run by calling the search application search API.\n\nYou must have `read` privileges on the backing alias of the search application.",
  })
  .input(
    v.object({ name: TypesNameSchema, params: v.optional(v.record(v.string(), v.object({}))) }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationSearchApplicationNameSearch = os
  .route({
    method: 'GET',
    path: '/_application/search_application/{name}/_search',
    tags: ['search_application'],
    summary: 'Run a search application search',
    description:
      'Generate and run an Elasticsearch query that uses the specified query parameteter and the search template associated with the search application or default template.\nUnspecified template parameters are assigned their default values if applicable.',
  })
  .input(
    v.object({
      name: TypesNameSchema,
      typed_keys: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      params: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'Query parameters specific to this request, which will override any defaults specified in the template.',
          ),
        ),
      ),
    }),
  )
  .output(GlobalSearchResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationSearchApplicationNameSearch = os
  .route({
    method: 'POST',
    path: '/_application/search_application/{name}/_search',
    tags: ['search_application'],
    summary: 'Run a search application search',
    description:
      'Generate and run an Elasticsearch query that uses the specified query parameteter and the search template associated with the search application or default template.\nUnspecified template parameters are assigned their default values if applicable.',
  })
  .input(
    v.object({
      name: TypesNameSchema,
      typed_keys: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      params: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'Query parameters specific to this request, which will override any defaults specified in the template.',
          ),
        ),
      ),
    }),
  )
  .output(GlobalSearchResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
