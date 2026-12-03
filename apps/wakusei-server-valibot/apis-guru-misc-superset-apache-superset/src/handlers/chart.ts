import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ q: v.optional(GetListSchemaSchema) }))
  .output(
    v.partial(
      v.object({
        count: v.pipe(v.number(), v.description('The total record count on the backend')),
        description_columns: v.partial(
          v.object({
            column_name: v.pipe(
              v.string(),
              v.description('The description for the column name. Will be translated by babel'),
              v.metadata({ examples: ['A Nice description for the column'] }),
            ),
          }),
        ),
        ids: v.pipe(
          v.array(v.string()),
          v.description("A list of item ids, useful when you don't know the column id"),
        ),
        label_columns: v.partial(
          v.object({
            column_name: v.pipe(
              v.string(),
              v.description('The label for the column name. Will be translated by babel'),
              v.metadata({ examples: ['A Nice label for the column'] }),
            ),
          }),
        ),
        list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
        list_title: v.pipe(
          v.string(),
          v.description('A title to render. Will be translated by babel'),
          v.metadata({ examples: ['List Items'] }),
        ),
        order_columns: v.pipe(
          v.array(v.string()),
          v.description('A list of allowed columns to sort'),
        ),
        result: v.pipe(
          v.array(ChartRestApiGetListSchema),
          v.description('The result from the get list query'),
        ),
      }),
    ),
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
  .output(v.partial(v.object({ id: v.number(), result: ChartRestApiPostSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChart = os
  .route({
    method: 'DELETE',
    path: '/chart/',
    tags: ['Charts'],
    description: 'Deletes multiple Charts in a bulk operation.',
    successDescription: 'Charts bulk delete',
  })
  .input(v.object({ q: v.optional(GetDeleteIdsSchemaSchema) }))
  .output(v.partial(v.object({ message: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartInfo = os
  .route({
    method: 'GET',
    path: '/chart/_info',
    tags: ['Charts'],
    description: 'Several metadata information about chart API endpoints.',
    successDescription: 'Item from Model',
  })
  .input(v.object({ q: v.optional(GetInfoSchemaSchema) }))
  .output(
    v.partial(
      v.object({
        add_columns: v.object({}),
        edit_columns: v.object({}),
        filters: v.partial(
          v.object({
            column_name: v.array(
              v.partial(
                v.object({
                  name: v.pipe(
                    v.string(),
                    v.description('The filter name. Will be translated by babel'),
                  ),
                  operator: v.pipe(
                    v.string(),
                    v.description('The filter operation key to use on list filters'),
                  ),
                }),
              ),
            ),
          }),
        ),
        permissions: v.pipe(
          v.array(v.string()),
          v.description('The user permissions for this API resource'),
        ),
      }),
    ),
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
  .input(v.object({ cache_key: v.string() }))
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
  .input(v.object({ q: v.optional(GetExportIdsSchemaSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartFavoriteStatus = os
  .route({
    method: 'GET',
    path: '/chart/favorite_status/',
    tags: ['Charts'],
    description: 'Check favorited dashboards for current user',
    successDescription: 'None',
  })
  .input(v.object({ q: v.optional(GetFavStarIdsSchemaSchema) }))
  .output(GetFavStarIdsSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChartImport = os
  .route({
    method: 'POST',
    path: '/chart/import/',
    tags: ['Charts'],
    successDescription: 'Chart import result',
  })
  .output(v.partial(v.object({ message: v.string() })))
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
  .input(v.object({ column_name: v.string(), q: v.optional(GetRelatedSchemaSchema) }))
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
    v.object({
      pk: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.optional(GetItemSchemaSchema),
    }),
  )
  .output(
    v.partial(
      v.object({
        description_columns: v.partial(
          v.object({
            column_name: v.pipe(
              v.string(),
              v.description('The description for the column name. Will be translated by babel'),
              v.metadata({ examples: ['A Nice description for the column'] }),
            ),
          }),
        ),
        id: v.pipe(v.string(), v.description('The item id')),
        label_columns: v.partial(
          v.object({
            column_name: v.pipe(
              v.string(),
              v.description('The label for the column name. Will be translated by babel'),
              v.metadata({ examples: ['A Nice label for the column'] }),
            ),
          }),
        ),
        result: ChartRestApiGetSchema,
        show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
        show_title: v.pipe(
          v.string(),
          v.description('A title to render. Will be translated by babel'),
          v.metadata({ examples: ['Show Item Details'] }),
        ),
      }),
    ),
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
    v.object({
      pk: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cache_timeout: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description(
            'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
          ),
        ),
      ),
      dashboards: v.optional(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('A list of dashboards to include this new chart to.'),
          ),
        ),
      ),
      datasource_id: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description(
            'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_id` and `datasource_type`.',
          ),
        ),
      ),
      datasource_type: v.optional(
        v.pipe(
          v.nullable(v.picklist(['druid', 'table', 'view'])),
          v.description('The type of dataset/datasource identified on `datasource_id`.'),
        ),
      ),
      description: v.optional(
        v.pipe(v.nullable(v.string()), v.description('A description of the chart propose.')),
      ),
      owners: v.optional(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Owner are users ids allowed to delete or change this chart. If left empty you will be one of the owners of the chart.',
            ),
          ),
        ),
      ),
      params: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
          ),
        ),
      ),
      query_context: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
          ),
        ),
      ),
      slice_name: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
          v.description('The name of the chart.'),
        ),
      ),
      viz_type: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
          v.description('The type of chart visualization used.'),
          v.metadata({ examples: [['bar', 'line_multi', 'area', 'table']] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ id: v.number(), result: ChartRestApiPutSchema })))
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
    v.object({
      pk: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ message: v.string() })))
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
    v.object({
      pk: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.optional(ScreenshotQuerySchemaSchema),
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
    v.object({
      pk: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      format: v.optional(v.string()),
      type: v.optional(v.string()),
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
    v.object({
      pk: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      digest: v.string(),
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
    v.object({
      pk: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      digest: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
