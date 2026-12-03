import { os } from '@orpc/server'
import { type } from 'arktype'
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
      'result?': type(DatasetRestApiGetListSchema)
        .array()
        .describe('The result from the get list query'),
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
  .output(type({ 'id?': 'number', 'result?': DatasetRestApiPostSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataset = os
  .route({
    method: 'DELETE',
    path: '/dataset/',
    tags: ['Datasets'],
    description: 'Deletes multiple Datasets in a bulk operation.',
    successDescription: 'Dataset bulk delete',
  })
  .input(type({ 'q?': GetDeleteIdsSchemaSchema }))
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetInfo = os
  .route({
    method: 'GET',
    path: '/dataset/_info',
    tags: ['Datasets'],
    description: 'Get metadata information about this API resource',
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

export const getDatasetDistinctColumnName = os
  .route({
    method: 'GET',
    path: '/dataset/distinct/{column_name}',
    tags: ['Datasets'],
    successDescription: 'Distinct field data',
  })
  .input(type({ column_name: type('string'), 'q?': GetRelatedSchemaSchema }))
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
  .input(type({ 'q?': GetExportIdsSchemaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatasetImport = os
  .route({
    method: 'POST',
    path: '/dataset/import/',
    tags: ['Datasets'],
    successDescription: 'Dataset import result',
  })
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/dataset/related/{column_name}',
    tags: ['Datasets'],
    successDescription: 'Related column data',
  })
  .input(type({ column_name: type('string'), 'q?': GetRelatedSchemaSchema }))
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
      'result?': DatasetRestApiGetSchema,
      'show_columns?': type('string[]').describe('A list of columns'),
      'show_title?': type('string').describe('A title to render. Will be translated by babel'),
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
    type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'override_columns?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cache_timeout?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
      'columns?': type(DatasetColumnsPutSchema).array(),
      'database_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'default_endpoint?': type('string | null'),
      'description?': type('string | null'),
      'extra?': type('string | null'),
      'fetch_values_predicate?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      ).or('null'),
      'filter_select_enabled?': type('boolean | null'),
      'is_sqllab_view?': type('boolean | null'),
      'main_dttm_col?': type('string | null'),
      'metrics?': type(DatasetMetricsPutSchema).array(),
      'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
      'owners?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
      'schema?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      ).or('null'),
      'sql?': type('string | null'),
      'table_name?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
      ).or('null'),
      'template_params?': type('string | null'),
    }),
  )
  .output(type({ 'id?': 'number', 'result?': DatasetRestApiPutSchema }))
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
    type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'message?': 'string' }))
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
    type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      column_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'message?': 'string' }))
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
    type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      metric_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'message?': 'string' }))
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
    type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'message?': 'string' }))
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
    type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(DatasetRelatedObjectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
