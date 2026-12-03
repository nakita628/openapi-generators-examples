import { os } from '@orpc/server'
import * as z from 'zod'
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
        .array(DatasetRestApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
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
  .output(
    z.object({ id: z.number().exactOptional(), result: DatasetRestApiPostSchema.exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataset = os
  .route({
    method: 'DELETE',
    path: '/dataset/',
    tags: ['Datasets'],
    description: 'Deletes multiple Datasets in a bulk operation.',
    successDescription: 'Dataset bulk delete',
  })
  .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetInfo = os
  .route({
    method: 'GET',
    path: '/dataset/_info',
    tags: ['Datasets'],
    description: 'Get metadata information about this API resource',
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

export const getDatasetDistinctColumnName = os
  .route({
    method: 'GET',
    path: '/dataset/distinct/{column_name}',
    tags: ['Datasets'],
    successDescription: 'Distinct field data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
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
  .input(z.object({ q: GetExportIdsSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatasetImport = os
  .route({
    method: 'POST',
    path: '/dataset/import/',
    tags: ['Datasets'],
    successDescription: 'Dataset import result',
  })
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/dataset/related/{column_name}',
    tags: ['Datasets'],
    successDescription: 'Related column data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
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
      result: DatasetRestApiGetSchema.exactOptional(),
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

export const putDatasetPk = os
  .route({
    method: 'PUT',
    path: '/dataset/{pk}',
    tags: ['Datasets'],
    description: 'Changes a Dataset',
    successDescription: 'Dataset changed',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      override_columns: z.stringbool().exactOptional(),
      cache_timeout: z.int32().nullable().exactOptional(),
      columns: z.array(DatasetColumnsPutSchema).exactOptional(),
      database_id: z.int32().exactOptional(),
      default_endpoint: z.string().nullable().exactOptional(),
      description: z.string().nullable().exactOptional(),
      extra: z.string().nullable().exactOptional(),
      fetch_values_predicate: z.string().min(0).max(1000).nullable().exactOptional(),
      filter_select_enabled: z.boolean().nullable().exactOptional(),
      is_sqllab_view: z.boolean().nullable().exactOptional(),
      main_dttm_col: z.string().nullable().exactOptional(),
      metrics: z.array(DatasetMetricsPutSchema).exactOptional(),
      offset: z.int32().nullable().exactOptional(),
      owners: z.array(z.int32()).exactOptional(),
      schema: z.string().min(0).max(255).nullable().exactOptional(),
      sql: z.string().nullable().exactOptional(),
      table_name: z.string().min(1).max(250).nullable().exactOptional(),
      template_params: z.string().nullable().exactOptional(),
    }),
  )
  .output(
    z.object({ id: z.number().exactOptional(), result: DatasetRestApiPutSchema.exactOptional() }),
  )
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
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      column_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      metric_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(DatasetRelatedObjectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
