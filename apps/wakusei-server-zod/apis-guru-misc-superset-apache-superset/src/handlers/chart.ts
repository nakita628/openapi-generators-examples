import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ q: GetListSchemaSchema.exactOptional() }))
  .output(
    z.object({
      count: z
        .number()
        .meta({ description: 'The total record count on the backend' })
        .exactOptional(),
      description_columns: z
        .object({
          column_name: z
            .string()
            .meta({
              description: 'The description for the column name. Will be translated by babel',
              examples: ['A Nice description for the column'],
            })
            .exactOptional(),
        })
        .exactOptional(),
      ids: z
        .array(z.string())
        .meta({ description: "A list of item ids, useful when you don't know the column id" })
        .exactOptional(),
      label_columns: z
        .object({
          column_name: z
            .string()
            .meta({
              description: 'The label for the column name. Will be translated by babel',
              examples: ['A Nice label for the column'],
            })
            .exactOptional(),
        })
        .exactOptional(),
      list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
      list_title: z
        .string()
        .meta({
          description: 'A title to render. Will be translated by babel',
          examples: ['List Items'],
        })
        .exactOptional(),
      order_columns: z
        .array(z.string())
        .meta({ description: 'A list of allowed columns to sort' })
        .exactOptional(),
      result: z
        .array(ChartRestApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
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
  .output(
    z.object({ id: z.number().exactOptional(), result: ChartRestApiPostSchema.exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChart = os
  .route({
    method: 'DELETE',
    path: '/chart/',
    tags: ['Charts'],
    description: 'Deletes multiple Charts in a bulk operation.',
    successDescription: 'Charts bulk delete',
  })
  .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartInfo = os
  .route({
    method: 'GET',
    path: '/chart/_info',
    tags: ['Charts'],
    description: 'Several metadata information about chart API endpoints.',
    successDescription: 'Item from Model',
  })
  .input(z.object({ q: GetInfoSchemaSchema.exactOptional() }))
  .output(
    z.object({
      add_columns: z.object({}).exactOptional(),
      edit_columns: z.object({}).exactOptional(),
      filters: z
        .object({
          column_name: z
            .array(
              z.object({
                name: z
                  .string()
                  .meta({ description: 'The filter name. Will be translated by babel' })
                  .exactOptional(),
                operator: z
                  .string()
                  .meta({ description: 'The filter operation key to use on list filters' })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
      permissions: z
        .array(z.string())
        .meta({ description: 'The user permissions for this API resource' })
        .exactOptional(),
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
  .input(z.object({ cache_key: z.string() }))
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
  .input(z.object({ q: GetExportIdsSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChartFavoriteStatus = os
  .route({
    method: 'GET',
    path: '/chart/favorite_status/',
    tags: ['Charts'],
    description: 'Check favorited dashboards for current user',
    successDescription: 'None',
  })
  .input(z.object({ q: GetFavStarIdsSchemaSchema.exactOptional() }))
  .output(GetFavStarIdsSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChartImport = os
  .route({
    method: 'POST',
    path: '/chart/import/',
    tags: ['Charts'],
    successDescription: 'Chart import result',
  })
  .output(z.object({ message: z.string().exactOptional() }))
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
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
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
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      q: GetItemSchemaSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      description_columns: z
        .object({
          column_name: z
            .string()
            .meta({
              description: 'The description for the column name. Will be translated by babel',
              examples: ['A Nice description for the column'],
            })
            .exactOptional(),
        })
        .exactOptional(),
      id: z.string().meta({ description: 'The item id' }).exactOptional(),
      label_columns: z
        .object({
          column_name: z
            .string()
            .meta({
              description: 'The label for the column name. Will be translated by babel',
              examples: ['A Nice label for the column'],
            })
            .exactOptional(),
        })
        .exactOptional(),
      result: ChartRestApiGetSchema.exactOptional(),
      show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
      show_title: z
        .string()
        .meta({
          description: 'A title to render. Will be translated by babel',
          examples: ['Show Item Details'],
        })
        .exactOptional(),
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
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cache_timeout: z
        .int32()
        .nullable()
        .meta({
          description:
            'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
        })
        .exactOptional(),
      dashboards: z
        .array(
          z.int32().meta({ description: 'A list of dashboards to include this new chart to.' }),
        )
        .exactOptional(),
      datasource_id: z
        .int32()
        .nullable()
        .meta({
          description:
            'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_id` and `datasource_type`.',
        })
        .exactOptional(),
      datasource_type: z
        .enum(['druid', 'table', 'view'])
        .nullable()
        .meta({ description: 'The type of dataset/datasource identified on `datasource_id`.' })
        .exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({ description: 'A description of the chart propose.' })
        .exactOptional(),
      owners: z
        .array(
          z
            .int32()
            .meta({
              description:
                'Owner are users ids allowed to delete or change this chart. If left empty you will be one of the owners of the chart.',
            }),
        )
        .exactOptional(),
      params: z
        .string()
        .nullable()
        .meta({
          description:
            'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
        })
        .exactOptional(),
      query_context: z
        .string()
        .nullable()
        .meta({
          description:
            'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
        })
        .exactOptional(),
      slice_name: z
        .string()
        .min(0)
        .max(250)
        .nullable()
        .meta({ description: 'The name of the chart.' })
        .exactOptional(),
      viz_type: z
        .string()
        .min(0)
        .max(250)
        .nullable()
        .meta({
          description: 'The type of chart visualization used.',
          examples: [['bar', 'line_multi', 'area', 'table']],
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({ id: z.number().exactOptional(), result: ChartRestApiPutSchema.exactOptional() }),
  )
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
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      q: ScreenshotQuerySchemaSchema.exactOptional(),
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
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.string().exactOptional(),
      type: z.string().exactOptional(),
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
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      digest: z.string(),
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
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      digest: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
