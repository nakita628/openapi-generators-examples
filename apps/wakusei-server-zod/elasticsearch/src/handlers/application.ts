import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ name: TypesNameSchema }))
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
    z.object({
      name: TypesNameSchema,
      create: z.stringbool().default(false).exactOptional(),
      indices: z
        .array(TypesIndexNameSchema)
        .meta({ description: 'Indices that are part of the Search Application.' }),
      analytics_collection_name: TypesNameSchema.meta({
        description: 'Analytics collection associated to the Search Application.',
      }).exactOptional(),
      template: SearchApplicationTypesSearchApplicationTemplateSchema.meta({
        description: 'Search template to use on search operations.',
      }).exactOptional(),
    }),
  )
  .output(z.object({ result: TypesResultSchema }))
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
  .input(z.object({ name: TypesNameSchema }))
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
    z.object({
      name: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TypesNameSchema),
        ),
      ),
    }),
  )
  .output(z.record(z.string(), SearchApplicationTypesAnalyticsCollectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApplicationAnalyticsName = os
  .route({
    method: 'PUT',
    path: '/_application/analytics/{name}',
    tags: ['analytics'],
    summary: 'Create a behavioral analytics collection',
    deprecated: true,
  })
  .input(z.object({ name: TypesNameSchema }))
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
  .input(z.object({ name: TypesNameSchema }))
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
  .output(z.record(z.string(), SearchApplicationTypesAnalyticsCollectionSchema))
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
    z.object({
      q: z.string().exactOptional(),
      from: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(0)
        .exactOptional(),
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.number(),
      results: z.array(SearchApplicationTypesSearchApplicationSchema),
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
    z.object({
      collection_name: TypesNameSchema,
      event_type: SearchApplicationTypesEventTypeSchema,
      debug: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({ accepted: z.boolean(), event: z.object({}).exactOptional() }))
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
    z.object({ name: TypesNameSchema, params: z.record(z.string(), z.object({})).exactOptional() }),
  )
  .output(z.object({}))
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
    z.object({
      name: TypesNameSchema,
      typed_keys: z.stringbool().default(false).exactOptional(),
      params: z
        .record(z.string(), z.object({}))
        .meta({
          description:
            'Query parameters specific to this request, which will override any defaults specified in the template.',
        })
        .exactOptional(),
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
    z.object({
      name: TypesNameSchema,
      typed_keys: z.stringbool().default(false).exactOptional(),
      params: z
        .record(z.string(), z.object({}))
        .meta({
          description:
            'Query parameters specific to this request, which will override any defaults specified in the template.',
        })
        .exactOptional(),
    }),
  )
  .output(GlobalSearchResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
