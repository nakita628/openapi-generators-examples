import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ChartCacheScreenshotResponseSchemaSchema,
  ChartDataQueryContextSchemaSchema,
  ChartDataResponseSchemaSchema,
  ChartRestApiGetListSchema,
  ChartRestApiGetSchema,
  ChartRestApiPostSchema,
  ChartRestApiPutSchema,
  GetDeleteIdsSchemaSchema,
  GetExportIdsSchemaSchema,
  GetFavStarIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
  RelatedResponseSchemaSchema,
  ScreenshotQuerySchemaSchema,
} from '../components'

export const getChart = os
  .route({
    method: 'GET',
    path: '/chart/',
    tags: ['Charts'],
    description:
      'Get a list of charts, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
    successDescription: 'Items from Model',
  })
  .input(type({ 'q?': GetListSchemaSchema }))
  .output(
    type({
      'count?': type('number').describe('The total record count on the backend'),
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'ids?': type('string[]').describe(
        "A list of item ids, useful when you don't know the column id",
      ),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'list_columns?': type('string[]').describe('A list of columns'),
      'list_title?': type('string').describe('A title to render. Will be translated by babel'),
      'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
      'result?': type(ChartRestApiGetListSchema)
        .array()
        .describe('The result from the get list query'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChart = os
  .route({
    method: 'POST',
    path: '/chart/',
    tags: ['Charts'],
    description: 'Create a new Chart.',
    successStatus: 201,
    successDescription: 'Chart added',
  })
  .input(ChartRestApiPostSchema)
  .output(type({ 'id?': 'number', 'result?': ChartRestApiPostSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChart = os
  .route({
    method: 'DELETE',
    path: '/chart/',
    tags: ['Charts'],
    description: 'Deletes multiple Charts in a bulk operation.',
    successDescription: 'Charts bulk delete',
  })
  .input(type({ 'q?': GetDeleteIdsSchemaSchema }))
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartInfo = os
  .route({
    method: 'GET',
    path: '/chart/_info',
    tags: ['Charts'],
    description: 'Several metadata information about chart API endpoints.',
    successDescription: 'Item from Model',
  })
  .input(type({ 'q?': GetInfoSchemaSchema }))
  .output(
    type({
      'add_columns?': type({}),
      'edit_columns?': type({}),
      'filters?': type({
        'column_name?': type(
          type({
            'name?': type('string').describe('The filter name. Will be translated by babel'),
            'operator?': type('string').describe('The filter operation key to use on list filters'),
          }),
        ).array(),
      }),
      'permissions?': type('string[]').describe('The user permissions for this API resource'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChartData = os
  .route({
    method: 'POST',
    path: '/chart/data',
    tags: ['Charts'],
    description:
      'Takes a query context constructed in the client and returns payload data response for the given query.',
    successDescription: 'Query result',
  })
  .input(ChartDataQueryContextSchemaSchema)
  .output(ChartDataResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartDataCacheKey = os
  .route({
    method: 'GET',
    path: '/chart/data/{cache_key}',
    tags: ['Charts'],
    description:
      'Takes a query context cache key and returns payload data response for the given query.',
    successDescription: 'Query result',
  })
  .input(type({ cache_key: type('string') }))
  .output(ChartDataResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartExport = os
  .route({
    method: 'GET',
    path: '/chart/export/',
    tags: ['Charts'],
    description: 'Exports multiple charts and downloads them as YAML files',
    successDescription: 'A zip file with chart(s), dataset(s) and database(s) as YAML',
  })
  .input(type({ 'q?': GetExportIdsSchemaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartFavoriteStatus = os
  .route({
    method: 'GET',
    path: '/chart/favorite_status/',
    tags: ['Charts'],
    description: 'Check favorited dashboards for current user',
    successDescription: 'None',
  })
  .input(type({ 'q?': GetFavStarIdsSchemaSchema }))
  .output(GetFavStarIdsSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChartImport = os
  .route({
    method: 'POST',
    path: '/chart/import/',
    tags: ['Charts'],
    successDescription: 'Chart import result',
  })
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/chart/related/{column_name}',
    tags: ['Charts'],
    description:
      'Get a list of all possible owners for a chart. Use `owners` has the `column_name` parameter',
    successDescription: 'Related column data',
  })
  .input(type({ column_name: type('string'), 'q?': GetRelatedSchemaSchema }))
  .output(RelatedResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartPk = os
  .route({
    method: 'GET',
    path: '/chart/{pk}',
    tags: ['Charts'],
    description: 'Get a chart detail information.',
    successDescription: 'Item from Model',
  })
  .input(
    type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': GetItemSchemaSchema,
    }),
  )
  .output(
    type({
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'id?': type('string').describe('The item id'),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'result?': ChartRestApiGetSchema,
      'show_columns?': type('string[]').describe('A list of columns'),
      'show_title?': type('string').describe('A title to render. Will be translated by babel'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChartPk = os
  .route({
    method: 'PUT',
    path: '/chart/{pk}',
    tags: ['Charts'],
    description: 'Changes a Chart.',
    successDescription: 'Chart changed',
  })
  .input(
    type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cache_timeout?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe(
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
      ),
      'dashboards?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'A list of dashboards to include this new chart to.',
        ),
      ).array(),
      'datasource_id?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe(
        'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_id` and `datasource_type`.',
      ),
      'datasource_type?': type("'druid' | 'table' | 'view' | null").describe(
        'The type of dataset/datasource identified on `datasource_id`.',
      ),
      'description?': type('string | null').describe('A description of the chart propose.'),
      'owners?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Owner are users ids allowed to delete or change this chart. If left empty you will be one of the owners of the chart.',
        ),
      ).array(),
      'params?': type('string | null').describe(
        'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
      ),
      'query_context?': type('string | null').describe(
        'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
      ),
      'slice_name?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
      )
        .or('null')
        .describe('The name of the chart.'),
      'viz_type?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
      )
        .or('null')
        .describe('The type of chart visualization used.'),
    }),
  )
  .output(type({ 'id?': 'number', 'result?': ChartRestApiPutSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChartPk = os
  .route({
    method: 'DELETE',
    path: '/chart/{pk}',
    tags: ['Charts'],
    description: 'Deletes a Chart.',
    successDescription: 'Chart delete',
  })
  .input(
    type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartPkCacheScreenshot = os
  .route({
    method: 'GET',
    path: '/chart/{pk}/cache_screenshot/',
    tags: ['Charts'],
    description: 'Compute and cache a screenshot.',
    successDescription: 'Chart async result',
  })
  .input(
    type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': ScreenshotQuerySchemaSchema,
    }),
  )
  .output(ChartCacheScreenshotResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartPkData = os
  .route({
    method: 'GET',
    path: '/chart/{pk}/data/',
    tags: ['Charts'],
    description:
      'Takes a chart ID and uses the query context stored when the chart was saved to return payload data response.',
    successDescription: 'Query result',
  })
  .input(
    type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type('string'),
      'type?': type('string'),
    }),
  )
  .output(ChartDataResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartPkScreenshotDigest = os
  .route({
    method: 'GET',
    path: '/chart/{pk}/screenshot/{digest}/',
    tags: ['Charts'],
    description: 'Get a computed screenshot from cache.',
    successDescription: 'Chart thumbnail image',
  })
  .input(
    type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      digest: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartPkThumbnailDigest = os
  .route({
    method: 'GET',
    path: '/chart/{pk}/thumbnail/{digest}/',
    tags: ['Charts'],
    description: 'Compute or get already computed chart thumbnail from cache.',
    successDescription: 'Chart thumbnail image',
  })
  .input(
    type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      digest: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
