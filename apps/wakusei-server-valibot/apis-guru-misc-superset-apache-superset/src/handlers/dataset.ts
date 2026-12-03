import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DatasetColumnsPutSchema,
  DatasetMetricsPutSchema,
  DatasetRelatedObjectsResponseSchema,
  DatasetRestApiGetListSchema,
  DatasetRestApiGetSchema,
  DatasetRestApiPostSchema,
  DatasetRestApiPutSchema,
  DistincResponseSchemaSchema,
  GetDeleteIdsSchemaSchema,
  GetExportIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
  RelatedResponseSchemaSchema,
} from '../components'

export const getDataset = os
  .route({
    method: 'GET',
    path: '/dataset/',
    tags: ['Datasets'],
    description: 'Get a list of models',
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
          v.array(DatasetRestApiGetListSchema),
          v.description('The result from the get list query'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataset = os
  .route({
    method: 'POST',
    path: '/dataset/',
    tags: ['Datasets'],
    description: 'Create a new Dataset',
    successStatus: 201,
    successDescription: 'Dataset added',
  })
  .input(DatasetRestApiPostSchema)
  .output(v.partial(v.object({ id: v.number(), result: DatasetRestApiPostSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataset = os
  .route({
    method: 'DELETE',
    path: '/dataset/',
    tags: ['Datasets'],
    description: 'Deletes multiple Datasets in a bulk operation.',
    successDescription: 'Dataset bulk delete',
  })
  .input(v.object({ q: v.optional(GetDeleteIdsSchemaSchema) }))
  .output(v.partial(v.object({ message: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetInfo = os
  .route({
    method: 'GET',
    path: '/dataset/_info',
    tags: ['Datasets'],
    description: 'Get metadata information about this API resource',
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

export const getDatasetDistinctColumnName = os
  .route({
    method: 'GET',
    path: '/dataset/distinct/{column_name}',
    tags: ['Datasets'],
    successDescription: 'Distinct field data',
  })
  .input(v.object({ column_name: v.string(), q: v.optional(GetRelatedSchemaSchema) }))
  .output(DistincResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetExport = os
  .route({
    method: 'GET',
    path: '/dataset/export/',
    tags: ['Datasets'],
    description: 'Exports multiple datasets and downloads them as YAML files',
    successDescription: 'Dataset export',
  })
  .input(v.object({ q: v.optional(GetExportIdsSchemaSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatasetImport = os
  .route({
    method: 'POST',
    path: '/dataset/import/',
    tags: ['Datasets'],
    successDescription: 'Dataset import result',
  })
  .output(v.partial(v.object({ message: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/dataset/related/{column_name}',
    tags: ['Datasets'],
    successDescription: 'Related column data',
  })
  .input(v.object({ column_name: v.string(), q: v.optional(GetRelatedSchemaSchema) }))
  .output(RelatedResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetPk = os
  .route({
    method: 'GET',
    path: '/dataset/{pk}',
    tags: ['Datasets'],
    description: 'Get an item model',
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
        result: DatasetRestApiGetSchema,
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

export const putDatasetPk = os
  .route({
    method: 'PUT',
    path: '/dataset/{pk}',
    tags: ['Datasets'],
    description: 'Changes a Dataset',
    successDescription: 'Dataset changed',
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
      override_columns: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      cache_timeout: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      columns: v.optional(v.array(DatasetColumnsPutSchema)),
      database_id: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      default_endpoint: v.optional(v.nullable(v.string())),
      description: v.optional(v.nullable(v.string())),
      extra: v.optional(v.nullable(v.string())),
      fetch_values_predicate: v.optional(
        v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
      ),
      filter_select_enabled: v.optional(v.nullable(v.boolean())),
      is_sqllab_view: v.optional(v.nullable(v.boolean())),
      main_dttm_col: v.optional(v.nullable(v.string())),
      metrics: v.optional(v.array(DatasetMetricsPutSchema)),
      offset: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      owners: v.optional(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      schema: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
      sql: v.optional(v.nullable(v.string())),
      table_name: v.optional(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
      ),
      template_params: v.optional(v.nullable(v.string())),
    }),
  )
  .output(v.partial(v.object({ id: v.number(), result: DatasetRestApiPutSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDatasetPk = os
  .route({
    method: 'DELETE',
    path: '/dataset/{pk}',
    tags: ['Datasets'],
    description: 'Deletes a Dataset',
    successDescription: 'Dataset delete',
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

export const deleteDatasetPkColumnColumnId = os
  .route({
    method: 'DELETE',
    path: '/dataset/{pk}/column/{column_id}',
    tags: ['Datasets'],
    description: 'Delete a Dataset column',
    successDescription: 'Column deleted',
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
      column_id: v.pipe(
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

export const deleteDatasetPkMetricMetricId = os
  .route({
    method: 'DELETE',
    path: '/dataset/{pk}/metric/{metric_id}',
    tags: ['Datasets'],
    description: 'Delete a Dataset metric',
    successDescription: 'Metric deleted',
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
      metric_id: v.pipe(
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

export const putDatasetPkRefresh = os
  .route({
    method: 'PUT',
    path: '/dataset/{pk}/refresh',
    tags: ['Datasets'],
    description: 'Refreshes and updates columns of a dataset',
    successDescription: 'Dataset delete',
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

export const getDatasetPkRelatedObjects = os
  .route({
    method: 'GET',
    path: '/dataset/{pk}/related_objects',
    tags: ['Datasets'],
    description: 'Get charts and dashboards count associated to a dataset',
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
    }),
  )
  .output(DatasetRelatedObjectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
