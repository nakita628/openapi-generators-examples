import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ name: TypesNameSchema }))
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
    type({
      name: TypesNameSchema,
      'create?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      indices: type(TypesIndexNameSchema)
        .array()
        .describe('Indices that are part of the Search Application.'),
      'analytics_collection_name?': TypesNameSchema.describe(
        'Analytics collection associated to the Search Application.',
      ),
      'template?': SearchApplicationTypesSearchApplicationTemplateSchema.describe(
        'Search template to use on search operations.',
      ),
    }),
  )
  .output(type({ result: TypesResultSchema }))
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
  .input(type({ name: TypesNameSchema }))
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
    type({
      name: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TypesNameSchema).array(),
        ),
      ),
    }),
  )
  .output(type({ '[string]': SearchApplicationTypesAnalyticsCollectionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApplicationAnalyticsName = os
  .route({
    method: 'PUT',
    path: '/_application/analytics/{name}',
    tags: ['analytics'],
    summary: 'Create a behavioral analytics collection',
    deprecated: true,
  })
  .input(type({ name: TypesNameSchema }))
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
  .input(type({ name: TypesNameSchema }))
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
  .output(type({ '[string]': SearchApplicationTypesAnalyticsCollectionSchema }))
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
    type({
      'q?': type('string'),
      'from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({ count: 'number', results: type(SearchApplicationTypesSearchApplicationSchema).array() }),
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
    type({
      collection_name: TypesNameSchema,
      event_type: SearchApplicationTypesEventTypeSchema,
      'debug?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ accepted: 'boolean', 'event?': type({}) }))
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
  .input(type({ name: TypesNameSchema, 'params?': type({ '[string]': type({}) }) }))
  .output(type({}))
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
    type({
      name: TypesNameSchema,
      'typed_keys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'params?': type({ '[string]': type({}) }).describe(
        'Query parameters specific to this request, which will override any defaults specified in the template.',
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
    type({
      name: TypesNameSchema,
      'typed_keys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'params?': type({ '[string]': type({}) }).describe(
        'Query parameters specific to this request, which will override any defaults specified in the template.',
      ),
    }),
  )
  .output(GlobalSearchResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
