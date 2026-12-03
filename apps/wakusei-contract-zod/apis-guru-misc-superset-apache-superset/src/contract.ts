import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AnnotationLayerRestApiGetListSchema,
  AnnotationLayerRestApiGetSchema,
  AnnotationLayerRestApiPostSchema,
  AnnotationLayerRestApiPutSchema,
  AnnotationRestApiGetListSchema,
  AnnotationRestApiGetSchema,
  AnnotationRestApiPostSchema,
  AnnotationRestApiPutSchema,
  CacheInvalidationRequestSchemaSchema,
  ChartCacheScreenshotResponseSchemaSchema,
  ChartDataQueryContextSchemaSchema,
  ChartDataResponseSchemaSchema,
  ChartEntityResponseSchemaSchema,
  ChartRestApiGetListSchema,
  ChartRestApiGetSchema,
  ChartRestApiPostSchema,
  ChartRestApiPutSchema,
  CssTemplateRestApiGetListSchema,
  CssTemplateRestApiGetSchema,
  CssTemplateRestApiPostSchema,
  CssTemplateRestApiPutSchema,
  DashboardDatasetSchemaSchema,
  DashboardGetResponseSchemaSchema,
  DashboardRestApiGetListSchema,
  DashboardRestApiPostSchema,
  DashboardRestApiPutSchema,
  DatabaseFunctionNamesResponseSchema,
  DatabaseRelatedObjectsResponseSchema,
  DatabaseRestApiGetListSchema,
  DatabaseRestApiGetSchema,
  DatabaseRestApiPostSchema,
  DatabaseRestApiPutSchema,
  DatabaseSchemasQuerySchemaSchema,
  DatabaseTestConnectionSchemaSchema,
  DatabaseValidateParametersSchemaSchema,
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
  GetFavStarIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
  LogRestApiGetListSchema,
  LogRestApiGetSchema,
  LogRestApiPostSchema,
  QueryRestApiGetListSchema,
  QueryRestApiGetSchema,
  RelatedResponseSchemaSchema,
  ReportExecutionLogRestApiGetListSchema,
  ReportExecutionLogRestApiGetSchema,
  ReportRecipientSchema,
  ReportScheduleRestApiGetListSchema,
  ReportScheduleRestApiGetSchema,
  ReportScheduleRestApiPostSchema,
  ReportScheduleRestApiPutSchema,
  SavedQueryRestApiGetListSchema,
  SavedQueryRestApiGetSchema,
  SavedQueryRestApiPostSchema,
  SavedQueryRestApiPutSchema,
  SchemasResponseSchemaSchema,
  ScreenshotQuerySchemaSchema,
  SelectStarResponseSchemaSchema,
  TableMetadataResponseSchemaSchema,
  ThumbnailQuerySchemaSchema,
  ValidatorConfigJSONSchema,
} from './components'

export const contract = {
  getAnnotationLayer: oc
    .route({
      method: 'GET',
      path: '/annotation_layer/',
      tags: ['Annotation Layers'],
      description:
        'Get a list of Annotation layers, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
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
        list_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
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
          .array(AnnotationLayerRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    ),
  postAnnotationLayer: oc
    .route({
      method: 'POST',
      path: '/annotation_layer/',
      tags: ['Annotation Layers'],
      description: 'Create an Annotation layer',
      successStatus: 201,
      successDescription: 'Annotation added',
    })
    .input(AnnotationLayerRestApiPostSchema)
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: AnnotationLayerRestApiPostSchema.exactOptional(),
      }),
    ),
  deleteAnnotationLayer: oc
    .route({
      method: 'DELETE',
      path: '/annotation_layer/',
      tags: ['Annotation Layers'],
      description: 'Deletes multiple annotation layers in a bulk operation.',
      successDescription: 'CSS templates bulk delete',
    })
    .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
    .output(z.object({ message: z.string().exactOptional() })),
  getAnnotationLayerInfo: oc
    .route({
      method: 'GET',
      path: '/annotation_layer/_info',
      tags: ['Annotation Layers'],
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
    ),
  getAnnotationLayerRelatedColumnName: oc
    .route({
      method: 'GET',
      path: '/annotation_layer/related/{column_name}',
      tags: ['Annotation Layers'],
      successDescription: 'Related column data',
    })
    .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
    .output(RelatedResponseSchemaSchema),
  getAnnotationLayerPk: oc
    .route({
      method: 'GET',
      path: '/annotation_layer/{pk}',
      tags: ['Annotation Layers'],
      description: 'Get an Annotation layer',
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
        result: AnnotationLayerRestApiGetSchema.exactOptional(),
        show_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
        show_title: z
          .string()
          .meta({
            description: 'A title to render. Will be translated by babel',
            examples: ['Show Item Details'],
          })
          .exactOptional(),
      }),
    ),
  putAnnotationLayerPk: oc
    .route({
      method: 'PUT',
      path: '/annotation_layer/{pk}',
      tags: ['Annotation Layers'],
      description: 'Update an Annotation layer',
      successDescription: 'Annotation changed',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        descr: z
          .string()
          .meta({ description: 'Give a description for this annotation layer' })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(250)
          .meta({ description: 'The annotation layer name' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: AnnotationLayerRestApiPutSchema.exactOptional(),
      }),
    ),
  deleteAnnotationLayerPk: oc
    .route({
      method: 'DELETE',
      path: '/annotation_layer/{pk}',
      tags: ['Annotation Layers'],
      description: 'Delete Annotation layer',
      successDescription: 'Item deleted',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ message: z.string().exactOptional() })),
  getAnnotationLayerPkAnnotation: oc
    .route({
      method: 'GET',
      path: '/annotation_layer/{pk}/annotation/',
      tags: ['Annotation Layers'],
      description:
        'Get a list of Annotation layers, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      successDescription: 'Items from Annotations',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        q: GetListSchemaSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .number()
          .meta({ description: 'The total record count on the backend' })
          .exactOptional(),
        ids: z.array(z.string()).meta({ description: 'A list of annotation ids' }).exactOptional(),
        result: z
          .array(AnnotationRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    ),
  postAnnotationLayerPkAnnotation: oc
    .route({
      method: 'POST',
      path: '/annotation_layer/{pk}/annotation/',
      tags: ['Annotation Layers'],
      description: 'Create an Annotation layer',
      successStatus: 201,
      successDescription: 'Annotation added',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        end_dttm: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The annotation end date time' })
          .exactOptional(),
        json_metadata: z.string().nullable().meta({ description: 'JSON metadata' }).exactOptional(),
        long_descr: z
          .string()
          .nullable()
          .meta({ description: 'A long description' })
          .exactOptional(),
        short_descr: z
          .string()
          .min(1)
          .max(500)
          .meta({ description: 'A short description' })
          .exactOptional(),
        start_dttm: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The annotation start date time' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: AnnotationRestApiPostSchema.exactOptional(),
      }),
    ),
  deleteAnnotationLayerPkAnnotation: oc
    .route({
      method: 'DELETE',
      path: '/annotation_layer/{pk}/annotation/',
      tags: ['Annotation Layers'],
      description: 'Deletes multiple annotation in a bulk operation.',
      successDescription: 'Annotations bulk delete',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        q: GetDeleteIdsSchemaSchema.exactOptional(),
      }),
    )
    .output(z.object({ message: z.string().exactOptional() })),
  getAnnotationLayerPkAnnotationAnnotationId: oc
    .route({
      method: 'GET',
      path: '/annotation_layer/{pk}/annotation/{annotation_id}',
      tags: ['Annotation Layers'],
      description: 'Get an Annotation layer',
      successDescription: 'Item from Model',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        annotation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        q: GetItemSchemaSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.string().meta({ description: 'The item id' }).exactOptional(),
        result: AnnotationRestApiGetSchema.exactOptional(),
      }),
    ),
  putAnnotationLayerPkAnnotationAnnotationId: oc
    .route({
      method: 'PUT',
      path: '/annotation_layer/{pk}/annotation/{annotation_id}',
      tags: ['Annotation Layers'],
      description: 'Update an Annotation layer',
      successDescription: 'Annotation changed',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        annotation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        end_dttm: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The annotation end date time' })
          .exactOptional(),
        json_metadata: z.string().meta({ description: 'JSON metadata' }).exactOptional(),
        long_descr: z.string().meta({ description: 'A long description' }).exactOptional(),
        short_descr: z
          .string()
          .min(1)
          .max(500)
          .meta({ description: 'A short description' })
          .exactOptional(),
        start_dttm: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The annotation start date time' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: AnnotationRestApiPutSchema.exactOptional(),
      }),
    ),
  deleteAnnotationLayerPkAnnotationAnnotationId: oc
    .route({
      method: 'DELETE',
      path: '/annotation_layer/{pk}/annotation/{annotation_id}',
      tags: ['Annotation Layers'],
      description: 'Delete Annotation layer',
      successDescription: 'Item deleted',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        annotation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ message: z.string().exactOptional() })),
  getAsyncEvent: oc
    .route({
      method: 'GET',
      path: '/async_event/',
      tags: ['AsyncEventsRestApi'],
      description:
        "Reads off of the Redis events stream, using the user's JWT token and optional query params for last event received.",
      successDescription: 'Async event results',
    })
    .input(z.object({ last_id: z.string().exactOptional() }))
    .output(
      z.object({
        result: z
          .array(
            z.object({
              channel_id: z.string().exactOptional(),
              errors: z.array(z.object({})).exactOptional(),
              id: z.string().exactOptional(),
              job_id: z.string().exactOptional(),
              result_url: z.string().exactOptional(),
              status: z.string().exactOptional(),
              user_id: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  postCachekeyInvalidate: oc
    .route({
      method: 'POST',
      path: '/cachekey/invalidate',
      tags: ['CacheRestApi'],
      description:
        'Takes a list of datasources, finds the associated cache records and invalidates them and removes the database records',
      successStatus: 201,
      successDescription: 'cache was successfully invalidated',
    })
    .input(CacheInvalidationRequestSchemaSchema),
  getChart: oc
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
        list_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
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
    ),
  postChart: oc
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
    ),
  deleteChart: oc
    .route({
      method: 'DELETE',
      path: '/chart/',
      tags: ['Charts'],
      description: 'Deletes multiple Charts in a bulk operation.',
      successDescription: 'Charts bulk delete',
    })
    .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
    .output(z.object({ message: z.string().exactOptional() })),
  getChartInfo: oc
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
    ),
  postChartData: oc
    .route({
      method: 'POST',
      path: '/chart/data',
      tags: ['Charts'],
      description:
        'Takes a query context constructed in the client and returns payload data response for the given query.',
      successDescription: 'Query result',
    })
    .input(ChartDataQueryContextSchemaSchema)
    .output(ChartDataResponseSchemaSchema),
  getChartDataCacheKey: oc
    .route({
      method: 'GET',
      path: '/chart/data/{cache_key}',
      tags: ['Charts'],
      description:
        'Takes a query context cache key and returns payload data response for the given query.',
      successDescription: 'Query result',
    })
    .input(z.object({ cache_key: z.string() }))
    .output(ChartDataResponseSchemaSchema),
  getChartExport: oc
    .route({
      method: 'GET',
      path: '/chart/export/',
      tags: ['Charts'],
      description: 'Exports multiple charts and downloads them as YAML files',
      successDescription: 'A zip file with chart(s), dataset(s) and database(s) as YAML',
    })
    .input(z.object({ q: GetExportIdsSchemaSchema.exactOptional() })),
  getChartFavoriteStatus: oc
    .route({
      method: 'GET',
      path: '/chart/favorite_status/',
      tags: ['Charts'],
      description: 'Check favorited dashboards for current user',
      successDescription: 'None',
    })
    .input(z.object({ q: GetFavStarIdsSchemaSchema.exactOptional() }))
    .output(GetFavStarIdsSchemaSchema),
  postChartImport: oc
    .route({
      method: 'POST',
      path: '/chart/import/',
      tags: ['Charts'],
      successDescription: 'Chart import result',
    })
    .output(z.object({ message: z.string().exactOptional() })),
  getChartRelatedColumnName: oc
    .route({
      method: 'GET',
      path: '/chart/related/{column_name}',
      tags: ['Charts'],
      description:
        'Get a list of all possible owners for a chart. Use `owners` has the `column_name` parameter',
      successDescription: 'Related column data',
    })
    .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
    .output(RelatedResponseSchemaSchema),
  getChartPk: oc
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
        show_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
        show_title: z
          .string()
          .meta({
            description: 'A title to render. Will be translated by babel',
            examples: ['Show Item Details'],
          })
          .exactOptional(),
      }),
    ),
  putChartPk: oc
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
    ),
  deleteChartPk: oc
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
    .output(z.object({ message: z.string().exactOptional() })),
  getChartPkCacheScreenshot: oc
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
    .output(ChartCacheScreenshotResponseSchemaSchema),
  getChartPkData: oc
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
    .output(ChartDataResponseSchemaSchema),
  getChartPkScreenshotDigest: oc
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
    ),
  getChartPkThumbnailDigest: oc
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
    ),
  getCssTemplate: oc
    .route({
      method: 'GET',
      path: '/css_template/',
      tags: ['CSS Templates'],
      description:
        'Get a list of CSS templates, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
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
        list_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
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
          .array(CssTemplateRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    ),
  postCssTemplate: oc
    .route({
      method: 'POST',
      path: '/css_template/',
      tags: ['CSS Templates'],
      description: 'Create a CSS template',
      successStatus: 201,
      successDescription: 'Item inserted',
    })
    .input(CssTemplateRestApiPostSchema)
    .output(
      z.object({
        id: z.string().exactOptional(),
        result: CssTemplateRestApiPostSchema.exactOptional(),
      }),
    ),
  deleteCssTemplate: oc
    .route({
      method: 'DELETE',
      path: '/css_template/',
      tags: ['CSS Templates'],
      description: 'Deletes multiple css templates in a bulk operation.',
      successDescription: 'CSS templates bulk delete',
    })
    .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
    .output(z.object({ message: z.string().exactOptional() })),
  getCssTemplateInfo: oc
    .route({
      method: 'GET',
      path: '/css_template/_info',
      tags: ['CSS Templates'],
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
    ),
  getCssTemplateRelatedColumnName: oc
    .route({
      method: 'GET',
      path: '/css_template/related/{column_name}',
      tags: ['CSS Templates'],
      successDescription: 'Related column data',
    })
    .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
    .output(RelatedResponseSchemaSchema),
  getCssTemplatePk: oc
    .route({
      method: 'GET',
      path: '/css_template/{pk}',
      tags: ['CSS Templates'],
      description: 'Get a CSS template',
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
        result: CssTemplateRestApiGetSchema.exactOptional(),
        show_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
        show_title: z
          .string()
          .meta({
            description: 'A title to render. Will be translated by babel',
            examples: ['Show Item Details'],
          })
          .exactOptional(),
      }),
    ),
  putCssTemplatePk: oc
    .route({
      method: 'PUT',
      path: '/css_template/{pk}',
      tags: ['CSS Templates'],
      description: 'Update a CSS template',
      successDescription: 'Item changed',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        css: z.string().nullable().exactOptional(),
        template_name: z.string().max(250).nullable().exactOptional(),
      }),
    )
    .output(z.object({ result: CssTemplateRestApiPutSchema.exactOptional() })),
  deleteCssTemplatePk: oc
    .route({
      method: 'DELETE',
      path: '/css_template/{pk}',
      tags: ['CSS Templates'],
      description: 'Delete CSS template',
      successDescription: 'Item deleted',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ message: z.string().exactOptional() })),
  getDashboard: oc
    .route({
      method: 'GET',
      path: '/dashboard/',
      tags: ['Dashboards'],
      description:
        'Get a list of dashboards, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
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
        list_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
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
          .array(DashboardRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    ),
  postDashboard: oc
    .route({
      method: 'POST',
      path: '/dashboard/',
      tags: ['Dashboards'],
      description: 'Create a new Dashboard.',
      successStatus: 201,
      successDescription: 'Dashboard added',
    })
    .input(DashboardRestApiPostSchema)
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: DashboardRestApiPostSchema.exactOptional(),
      }),
    ),
  deleteDashboard: oc
    .route({
      method: 'DELETE',
      path: '/dashboard/',
      tags: ['Dashboards'],
      description: 'Deletes multiple Dashboards in a bulk operation.',
      successDescription: 'Dashboard bulk delete',
    })
    .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
    .output(z.object({ message: z.string().exactOptional() })),
  getDashboardInfo: oc
    .route({
      method: 'GET',
      path: '/dashboard/_info',
      tags: ['Dashboards'],
      description: 'Several metadata information about dashboard API endpoints.',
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
    ),
  getDashboardExport: oc
    .route({
      method: 'GET',
      path: '/dashboard/export/',
      tags: ['Dashboards'],
      description: 'Exports multiple Dashboards and downloads them as YAML files.',
      successDescription: 'Dashboard export',
    })
    .input(z.object({ q: GetExportIdsSchemaSchema.exactOptional() })),
  getDashboardFavoriteStatus: oc
    .route({
      method: 'GET',
      path: '/dashboard/favorite_status/',
      tags: ['Dashboards'],
      description: 'Check favorited dashboards for current user',
      successDescription: 'None',
    })
    .input(z.object({ q: GetFavStarIdsSchemaSchema.exactOptional() }))
    .output(GetFavStarIdsSchemaSchema),
  postDashboardImport: oc
    .route({
      method: 'POST',
      path: '/dashboard/import/',
      tags: ['Dashboards'],
      successDescription: 'Dashboard import result',
    })
    .output(z.object({ message: z.string().exactOptional() })),
  getDashboardRelatedColumnName: oc
    .route({
      method: 'GET',
      path: '/dashboard/related/{column_name}',
      tags: ['Dashboards'],
      description: 'Get a list of all possible owners for a dashboard.',
      successDescription: 'Related column data',
    })
    .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
    .output(RelatedResponseSchemaSchema),
  getDashboardIdOrSlug: oc
    .route({
      method: 'GET',
      path: '/dashboard/{id_or_slug}',
      tags: ['Dashboards'],
      description: 'Get a dashboard detail information.',
      successDescription: 'Dashboard',
    })
    .input(z.object({ id_or_slug: z.string() }))
    .output(z.object({ result: DashboardGetResponseSchemaSchema.exactOptional() })),
  getDashboardIdOrSlugCharts: oc
    .route({
      method: 'GET',
      path: '/dashboard/{id_or_slug}/charts',
      tags: ['Dashboards'],
      description: 'Get the chart definitions for a given dashboard',
      successDescription: 'Dashboard chart definitions',
    })
    .input(z.object({ id_or_slug: z.string() }))
    .output(z.object({ result: z.array(ChartEntityResponseSchemaSchema).exactOptional() })),
  getDashboardIdOrSlugDatasets: oc
    .route({
      method: 'GET',
      path: '/dashboard/{id_or_slug}/datasets',
      tags: ['Dashboards'],
      description:
        "Returns a list of a dashboard's datasets. Each dataset includes only the information necessary to render the dashboard's charts.",
      successDescription: 'Dashboard dataset definitions',
    })
    .input(z.object({ id_or_slug: z.string() }))
    .output(z.object({ result: z.array(DashboardDatasetSchemaSchema).exactOptional() })),
  putDashboardPk: oc
    .route({
      method: 'PUT',
      path: '/dashboard/{pk}',
      tags: ['Dashboards'],
      description: 'Changes a Dashboard.',
      successDescription: 'Dashboard changed',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        css: z
          .string()
          .nullable()
          .meta({ description: 'Override CSS for the dashboard.' })
          .exactOptional(),
        dashboard_title: z
          .string()
          .min(0)
          .max(500)
          .nullable()
          .meta({ description: 'A title for the dashboard.' })
          .exactOptional(),
        json_metadata: z
          .string()
          .nullable()
          .meta({
            description:
              'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
          })
          .exactOptional(),
        owners: z
          .array(
            z
              .int32()
              .nullable()
              .meta({
                description:
                  'Owner are users ids allowed to delete or change this dashboard. If left empty you will be one of the owners of the dashboard.',
              }),
          )
          .exactOptional(),
        position_json: z
          .string()
          .nullable()
          .meta({
            description:
              'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
          })
          .exactOptional(),
        published: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Determines whether or not this dashboard is visible in the list of all dashboards.',
          })
          .exactOptional(),
        roles: z
          .array(
            z
              .int32()
              .nullable()
              .meta({
                description:
                  'Roles is a list which defines access to the dashboard. These roles are always applied in addition to restrictions on dataset level access. If no roles defined then the dashboard is available to all roles.',
              }),
          )
          .exactOptional(),
        slug: z
          .string()
          .min(0)
          .max(255)
          .nullable()
          .meta({ description: 'Unique identifying part for the web address of the dashboard.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: DashboardRestApiPutSchema.exactOptional(),
      }),
    ),
  deleteDashboardPk: oc
    .route({
      method: 'DELETE',
      path: '/dashboard/{pk}',
      tags: ['Dashboards'],
      description: 'Deletes a Dashboard.',
      successDescription: 'Dashboard deleted',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ message: z.string().exactOptional() })),
  getDashboardPkThumbnailDigest: oc
    .route({
      method: 'GET',
      path: '/dashboard/{pk}/thumbnail/{digest}/',
      tags: ['Dashboards'],
      description: 'Compute async or get already computed dashboard thumbnail from cache.',
      successDescription: 'Dashboard thumbnail image',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        digest: z.string(),
        q: ThumbnailQuerySchemaSchema.exactOptional(),
      }),
    ),
  getDatabase: oc
    .route({
      method: 'GET',
      path: '/database/',
      tags: ['Database'],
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
        list_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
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
          .array(DatabaseRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    ),
  postDatabase: oc
    .route({
      method: 'POST',
      path: '/database/',
      tags: ['Database'],
      description: 'Create a new Database.',
      successStatus: 201,
      successDescription: 'Database added',
    })
    .input(DatabaseRestApiPostSchema)
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: DatabaseRestApiPostSchema.exactOptional(),
      }),
    ),
  getDatabaseInfo: oc
    .route({
      method: 'GET',
      path: '/database/_info',
      tags: ['Database'],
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
    ),
  getDatabaseAvailable: oc
    .route({
      method: 'GET',
      path: '/database/available/',
      tags: ['Database'],
      description: 'Get names of databases currently available',
      successDescription: 'Database names',
    })
    .output(
      z.array(
        z.object({
          available_drivers: z
            .array(z.string())
            .meta({ description: 'Installed drivers for the engine' })
            .exactOptional(),
          default_driver: z
            .string()
            .meta({ description: 'Default driver for the engine' })
            .exactOptional(),
          engine: z.string().meta({ description: 'Name of the SQLAlchemy engine' }).exactOptional(),
          name: z.string().meta({ description: 'Name of the database' }).exactOptional(),
          parameters: z
            .object({})
            .meta({ description: 'JSON schema defining the needed parameters' })
            .exactOptional(),
          preferred: z
            .boolean()
            .meta({ description: 'Is the database preferred?' })
            .exactOptional(),
          sqlalchemy_uri_placeholder: z
            .string()
            .meta({ description: 'Example placeholder for the SQLAlchemy URI' })
            .exactOptional(),
        }),
      ),
    ),
  getDatabaseExport: oc
    .route({
      method: 'GET',
      path: '/database/export/',
      tags: ['Database'],
      description: 'Download database(s) and associated dataset(s) as a zip file',
      successDescription: 'A zip file with database(s) and dataset(s) as YAML',
    })
    .input(z.object({ q: GetExportIdsSchemaSchema.exactOptional() })),
  postDatabaseImport: oc
    .route({
      method: 'POST',
      path: '/database/import/',
      tags: ['Database'],
      successDescription: 'Database import result',
    })
    .output(z.object({ message: z.string().exactOptional() })),
  postDatabaseTestConnection: oc
    .route({
      method: 'POST',
      path: '/database/test_connection',
      tags: ['Database'],
      description: 'Tests a database connection',
      successDescription: 'Database Test Connection',
    })
    .input(DatabaseTestConnectionSchemaSchema)
    .output(z.object({ message: z.string().exactOptional() })),
  postDatabaseValidateParameters: oc
    .route({
      method: 'POST',
      path: '/database/validate_parameters',
      tags: ['Database'],
      description: 'Validates parameters used to connect to a database',
      successDescription: 'Database Test Connection',
    })
    .input(DatabaseValidateParametersSchemaSchema)
    .output(z.object({ message: z.string().exactOptional() })),
  getDatabasePk: oc
    .route({
      method: 'GET',
      path: '/database/{pk}',
      tags: ['Database'],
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
        result: DatabaseRestApiGetSchema.exactOptional(),
        show_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
        show_title: z
          .string()
          .meta({
            description: 'A title to render. Will be translated by babel',
            examples: ['Show Item Details'],
          })
          .exactOptional(),
      }),
    ),
  putDatabasePk: oc
    .route({
      method: 'PUT',
      path: '/database/{pk}',
      tags: ['Database'],
      description: 'Changes a Database.',
      successDescription: 'Database changed',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        allow_csv_upload: z
          .boolean()
          .meta({
            description:
              'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
          })
          .exactOptional(),
        allow_ctas: z
          .boolean()
          .meta({ description: 'Allow CREATE TABLE AS option in SQL Lab' })
          .exactOptional(),
        allow_cvas: z
          .boolean()
          .meta({ description: 'Allow CREATE VIEW AS option in SQL Lab' })
          .exactOptional(),
        allow_dml: z
          .boolean()
          .meta({
            description:
              'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
          })
          .exactOptional(),
        allow_multi_schema_metadata_fetch: z
          .boolean()
          .meta({
            description:
              'Allow SQL Lab to fetch a list of all tables and all views across all database schemas. For large data warehouse with thousands of tables, this can be expensive and put strain on the system.',
          })
          .exactOptional(),
        allow_run_async: z
          .boolean()
          .meta({
            description:
              'Operate the database in asynchronous mode, meaning  that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
          })
          .exactOptional(),
        cache_timeout: z
          .int32()
          .nullable()
          .meta({
            description:
              'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires. Note this defaults to the global timeout if undefined.',
          })
          .exactOptional(),
        configuration_method: z
          .any()
          .default('sqlalchemy_form')
          .meta({
            description:
              'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
          })
          .exactOptional(),
        database_name: z
          .string()
          .min(1)
          .max(250)
          .nullable()
          .meta({ description: 'A database name to identify this connection.' })
          .exactOptional(),
        encrypted_extra: z
          .string()
          .nullable()
          .meta({
            description:
              '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
          })
          .exactOptional(),
        engine: z
          .string()
          .nullable()
          .meta({ description: 'SQLAlchemy engine to use' })
          .exactOptional(),
        expose_in_sqllab: z
          .boolean()
          .meta({ description: 'Expose this database to SQLLab' })
          .exactOptional(),
        extra: z
          .string()
          .meta({
            description:
              '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
          })
          .exactOptional(),
        force_ctas_schema: z
          .string()
          .min(0)
          .max(250)
          .nullable()
          .meta({
            description:
              'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
          })
          .exactOptional(),
        impersonate_user: z
          .boolean()
          .meta({
            description:
              'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
          })
          .exactOptional(),
        parameters: z
          .record(z.string(), z.any())
          .meta({ description: 'DB-specific parameters for configuration' })
          .exactOptional(),
        server_cert: z
          .string()
          .nullable()
          .meta({
            description:
              '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
          })
          .exactOptional(),
        sqlalchemy_uri: z
          .string()
          .min(0)
          .max(1024)
          .meta({
            description:
              '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: DatabaseRestApiPutSchema.exactOptional(),
      }),
    ),
  deleteDatabasePk: oc
    .route({
      method: 'DELETE',
      path: '/database/{pk}',
      tags: ['Database'],
      description: 'Deletes a Database.',
      successDescription: 'Database deleted',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ message: z.string().exactOptional() })),
  getDatabasePkFunctionNames: oc
    .route({
      method: 'GET',
      path: '/database/{pk}/function_names/',
      tags: ['Database'],
      description: 'Get function names supported by a database',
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
    .output(DatabaseFunctionNamesResponseSchema),
  getDatabasePkRelatedObjects: oc
    .route({
      method: 'GET',
      path: '/database/{pk}/related_objects/',
      tags: ['Database'],
      description: 'Get charts and dashboards count associated to a database',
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
    .output(DatabaseRelatedObjectsResponseSchema),
  getDatabasePkSchemas: oc
    .route({
      method: 'GET',
      path: '/database/{pk}/schemas/',
      tags: ['Database'],
      description: 'Get all schemas from a database',
      successDescription: 'A List of all schemas from the database',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        q: DatabaseSchemasQuerySchemaSchema.exactOptional(),
      }),
    )
    .output(SchemasResponseSchemaSchema),
  getDatabasePkSelectStarTableName: oc
    .route({
      method: 'GET',
      path: '/database/{pk}/select_star/{table_name}/',
      tags: ['Database'],
      description: 'Get database select star for table',
      successDescription: 'SQL statement for a select star for table',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        table_name: z.string(),
        schema_name: z.string(),
      }),
    )
    .output(SelectStarResponseSchemaSchema),
  getDatabasePkSelectStarTableNameSchemaName: oc
    .route({
      method: 'GET',
      path: '/database/{pk}/select_star/{table_name}/{schema_name}/',
      tags: ['Database'],
      description: 'Get database select star for table',
      successDescription: 'SQL statement for a select star for table',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        table_name: z.string(),
        schema_name: z.string(),
      }),
    )
    .output(SelectStarResponseSchemaSchema),
  getDatabasePkTableTableNameSchemaName: oc
    .route({
      method: 'GET',
      path: '/database/{pk}/table/{table_name}/{schema_name}/',
      tags: ['Database'],
      description: 'Get database table metadata',
      successDescription: 'Table metadata information',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        table_name: z.string(),
        schema_name: z.string(),
      }),
    )
    .output(TableMetadataResponseSchemaSchema),
  getDataset: oc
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
        list_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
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
    ),
  postDataset: oc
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
      z.object({
        id: z.number().exactOptional(),
        result: DatasetRestApiPostSchema.exactOptional(),
      }),
    ),
  deleteDataset: oc
    .route({
      method: 'DELETE',
      path: '/dataset/',
      tags: ['Datasets'],
      description: 'Deletes multiple Datasets in a bulk operation.',
      successDescription: 'Dataset bulk delete',
    })
    .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
    .output(z.object({ message: z.string().exactOptional() })),
  getDatasetInfo: oc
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
    ),
  getDatasetDistinctColumnName: oc
    .route({
      method: 'GET',
      path: '/dataset/distinct/{column_name}',
      tags: ['Datasets'],
      successDescription: 'Distinct field data',
    })
    .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
    .output(DistincResponseSchemaSchema),
  getDatasetExport: oc
    .route({
      method: 'GET',
      path: '/dataset/export/',
      tags: ['Datasets'],
      description: 'Exports multiple datasets and downloads them as YAML files',
      successDescription: 'Dataset export',
    })
    .input(z.object({ q: GetExportIdsSchemaSchema.exactOptional() })),
  postDatasetImport: oc
    .route({
      method: 'POST',
      path: '/dataset/import/',
      tags: ['Datasets'],
      successDescription: 'Dataset import result',
    })
    .output(z.object({ message: z.string().exactOptional() })),
  getDatasetRelatedColumnName: oc
    .route({
      method: 'GET',
      path: '/dataset/related/{column_name}',
      tags: ['Datasets'],
      successDescription: 'Related column data',
    })
    .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
    .output(RelatedResponseSchemaSchema),
  getDatasetPk: oc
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
        show_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
        show_title: z
          .string()
          .meta({
            description: 'A title to render. Will be translated by babel',
            examples: ['Show Item Details'],
          })
          .exactOptional(),
      }),
    ),
  putDatasetPk: oc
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
    ),
  deleteDatasetPk: oc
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
    .output(z.object({ message: z.string().exactOptional() })),
  deleteDatasetPkColumnColumnId: oc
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
    .output(z.object({ message: z.string().exactOptional() })),
  deleteDatasetPkMetricMetricId: oc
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
    .output(z.object({ message: z.string().exactOptional() })),
  putDatasetPkRefresh: oc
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
    .output(z.object({ message: z.string().exactOptional() })),
  getDatasetPkRelatedObjects: oc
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
    .output(DatasetRelatedObjectsResponseSchema),
  getLog: oc
    .route({
      method: 'GET',
      path: '/log/',
      tags: ['LogRestApi'],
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
        list_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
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
          .array(LogRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    ),
  postLog: oc
    .route({
      method: 'POST',
      path: '/log/',
      tags: ['LogRestApi'],
      successStatus: 201,
      successDescription: 'Item inserted',
    })
    .input(LogRestApiPostSchema)
    .output(
      z.object({ id: z.string().exactOptional(), result: LogRestApiPostSchema.exactOptional() }),
    ),
  getLogPk: oc
    .route({
      method: 'GET',
      path: '/log/{pk}',
      tags: ['LogRestApi'],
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
        result: LogRestApiGetSchema.exactOptional(),
        show_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
        show_title: z
          .string()
          .meta({
            description: 'A title to render. Will be translated by babel',
            examples: ['Show Item Details'],
          })
          .exactOptional(),
      }),
    ),
  getMenu: oc
    .route({
      method: 'GET',
      path: '/menu/',
      tags: ['Menu'],
      description:
        'Get the menu data structure. Returns a forest like structure with the menu the user has access to',
      successDescription: 'Get menu data',
    })
    .output(
      z.object({
        result: z
          .array(
            z.object({
              childs: z.array(z.object({})).exactOptional(),
              icon: z
                .string()
                .meta({ description: 'Icon name to show for this menu item' })
                .exactOptional(),
              label: z
                .string()
                .meta({ description: 'Pretty name for the menu item' })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The internal menu item name, maps to permission_name' })
                .exactOptional(),
              url: z.string().meta({ description: 'The URL for the menu item' }).exactOptional(),
            }),
          )
          .meta({ description: 'Menu items in a forest like data structure' })
          .exactOptional(),
      }),
    ),
  getOpenapiVersionOpenapi: oc
    .route({
      method: 'GET',
      path: '/openapi/{version}/_openapi',
      tags: ['OpenApi'],
      description: 'Get the OpenAPI spec for a specific API version',
      successDescription: 'The OpenAPI spec',
    })
    .input(z.object({ version: z.string() }))
    .output(z.object({})),
  getQuery: oc
    .route({
      method: 'GET',
      path: '/query/',
      tags: ['Queries'],
      description:
        'Get a list of queries, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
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
        list_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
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
          .array(QueryRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    ),
  getQueryDistinctColumnName: oc
    .route({
      method: 'GET',
      path: '/query/distinct/{column_name}',
      tags: ['Queries'],
      successDescription: 'Distinct field data',
    })
    .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
    .output(DistincResponseSchemaSchema),
  getQueryRelatedColumnName: oc
    .route({
      method: 'GET',
      path: '/query/related/{column_name}',
      tags: ['Queries'],
      successDescription: 'Related column data',
    })
    .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
    .output(RelatedResponseSchemaSchema),
  getQueryPk: oc
    .route({
      method: 'GET',
      path: '/query/{pk}',
      tags: ['Queries'],
      description: 'Get query detail information.',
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
        result: QueryRestApiGetSchema.exactOptional(),
        show_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
        show_title: z
          .string()
          .meta({
            description: 'A title to render. Will be translated by babel',
            examples: ['Show Item Details'],
          })
          .exactOptional(),
      }),
    ),
  getReport: oc
    .route({
      method: 'GET',
      path: '/report/',
      tags: ['Report Schedules'],
      description:
        'Get a list of report schedules, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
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
        list_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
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
          .array(ReportScheduleRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    ),
  postReport: oc
    .route({
      method: 'POST',
      path: '/report/',
      tags: ['Report Schedules'],
      description: 'Create a report schedule',
      successStatus: 201,
      successDescription: 'Report schedule added',
    })
    .input(ReportScheduleRestApiPostSchema)
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: ReportScheduleRestApiPostSchema.exactOptional(),
      }),
    ),
  deleteReport: oc
    .route({
      method: 'DELETE',
      path: '/report/',
      tags: ['Report Schedules'],
      description: 'Deletes multiple report schedules in a bulk operation.',
      successDescription: 'Report Schedule bulk delete',
    })
    .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
    .output(z.object({ message: z.string().exactOptional() })),
  getReportInfo: oc
    .route({
      method: 'GET',
      path: '/report/_info',
      tags: ['Report Schedules'],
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
    ),
  getReportRelatedColumnName: oc
    .route({
      method: 'GET',
      path: '/report/related/{column_name}',
      tags: ['Report Schedules'],
      successDescription: 'Related column data',
    })
    .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
    .output(RelatedResponseSchemaSchema),
  getReportPk: oc
    .route({
      method: 'GET',
      path: '/report/{pk}',
      tags: ['Report Schedules'],
      description: 'Get a report schedule',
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
        result: ReportScheduleRestApiGetSchema.exactOptional(),
        show_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
        show_title: z
          .string()
          .meta({
            description: 'A title to render. Will be translated by babel',
            examples: ['Show Item Details'],
          })
          .exactOptional(),
      }),
    ),
  putReportPk: oc
    .route({
      method: 'PUT',
      path: '/report/{pk}',
      tags: ['Report Schedules'],
      description: 'Update a report schedule',
      successDescription: 'Report Schedule changed',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        active: z.boolean().exactOptional(),
        chart: z.int32().nullable().exactOptional(),
        context_markdown: z
          .string()
          .nullable()
          .meta({ description: 'Markdown description' })
          .exactOptional(),
        creation_method: z
          .any()
          .nullable()
          .meta({
            description:
              'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
          })
          .exactOptional(),
        crontab: z
          .string()
          .min(1)
          .max(1000)
          .meta({
            description:
              'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
          })
          .exactOptional(),
        dashboard: z.int32().nullable().exactOptional(),
        database: z.int32().exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'Use a nice description to give context to this Alert/Report',
            examples: ['Daily sales dashboard to marketing'],
          })
          .exactOptional(),
        grace_period: z
          .int32()
          .min(1)
          .meta({
            description:
              'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
            examples: [14400],
          })
          .exactOptional(),
        log_retention: z
          .int32()
          .min(1)
          .meta({
            description: 'How long to keep the logs around for this report (in days)',
            examples: [90],
          })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(150)
          .meta({ description: 'The report schedule name.' })
          .exactOptional(),
        owners: z
          .array(
            z
              .int32()
              .meta({
                description:
                  'Owner are users ids allowed to delete or change this report. If left empty you will be one of the owners of the report.',
              }),
          )
          .exactOptional(),
        recipients: z.array(ReportRecipientSchema).exactOptional(),
        report_format: z.enum(['PNG', 'CSV', 'TEXT']).exactOptional(),
        sql: z
          .string()
          .nullable()
          .meta({
            description:
              'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
            examples: ['SELECT value FROM time_series_table'],
          })
          .exactOptional(),
        timezone: z
          .string()
          .meta({ description: 'A timezone string that represents the location of the timezone.' })
          .exactOptional(),
        type: z
          .enum(['Alert', 'Report'])
          .meta({ description: 'The report schedule type' })
          .exactOptional(),
        validator_config_json: ValidatorConfigJSONSchema.exactOptional(),
        validator_type: z
          .enum(['not null', 'operator'])
          .nullable()
          .meta({
            description:
              'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
          })
          .exactOptional(),
        working_timeout: z
          .int32()
          .min(1)
          .nullable()
          .meta({
            description:
              "If an alert is staled at a working state, how long until it's state is reseted to error",
            examples: [3600],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: ReportScheduleRestApiPutSchema.exactOptional(),
      }),
    ),
  deleteReportPk: oc
    .route({
      method: 'DELETE',
      path: '/report/{pk}',
      tags: ['Report Schedules'],
      description: 'Delete a report schedule',
      successDescription: 'Item deleted',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ message: z.string().exactOptional() })),
  getReportPkLog: oc
    .route({
      method: 'GET',
      path: '/report/{pk}/log/',
      tags: ['Report Schedules'],
      description:
        'Get a list of report schedule logs, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      successDescription: 'Items from logs',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        q: GetListSchemaSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .number()
          .meta({ description: 'The total record count on the backend' })
          .exactOptional(),
        ids: z.array(z.string()).meta({ description: 'A list of log ids' }).exactOptional(),
        result: z
          .array(ReportExecutionLogRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    ),
  getReportPkLogLogId: oc
    .route({
      method: 'GET',
      path: '/report/{pk}/log/{log_id}',
      tags: ['Report Schedules'],
      description: 'Get a report schedule log',
      successDescription: 'Item log',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        log_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        q: GetItemSchemaSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.string().meta({ description: 'The log id' }).exactOptional(),
        result: ReportExecutionLogRestApiGetSchema.exactOptional(),
      }),
    ),
  getSavedQuery: oc
    .route({
      method: 'GET',
      path: '/saved_query/',
      tags: ['Queries'],
      description:
        'Get a list of saved queries, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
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
        list_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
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
          .array(SavedQueryRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    ),
  postSavedQuery: oc
    .route({
      method: 'POST',
      path: '/saved_query/',
      tags: ['Queries'],
      description: 'Create a saved query',
      successStatus: 201,
      successDescription: 'Item inserted',
    })
    .input(SavedQueryRestApiPostSchema)
    .output(
      z.object({
        id: z.string().exactOptional(),
        result: SavedQueryRestApiPostSchema.exactOptional(),
      }),
    ),
  deleteSavedQuery: oc
    .route({
      method: 'DELETE',
      path: '/saved_query/',
      tags: ['Queries'],
      description: 'Deletes multiple saved queries in a bulk operation.',
      successDescription: 'Saved queries bulk delete',
    })
    .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
    .output(z.object({ message: z.string().exactOptional() })),
  getSavedQueryInfo: oc
    .route({
      method: 'GET',
      path: '/saved_query/_info',
      tags: ['Queries'],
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
    ),
  getSavedQueryDistinctColumnName: oc
    .route({
      method: 'GET',
      path: '/saved_query/distinct/{column_name}',
      tags: ['Queries'],
      successDescription: 'Distinct field data',
    })
    .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
    .output(DistincResponseSchemaSchema),
  getSavedQueryExport: oc
    .route({
      method: 'GET',
      path: '/saved_query/export/',
      tags: ['Queries'],
      description: 'Exports multiple saved queries and downloads them as YAML files',
      successDescription: 'A zip file with saved query(ies) and database(s) as YAML',
    })
    .input(z.object({ q: GetExportIdsSchemaSchema.exactOptional() })),
  postSavedQueryImport: oc
    .route({
      method: 'POST',
      path: '/saved_query/import/',
      tags: ['Queries'],
      successDescription: 'Saved Query import result',
    })
    .output(z.object({ message: z.string().exactOptional() })),
  getSavedQueryRelatedColumnName: oc
    .route({
      method: 'GET',
      path: '/saved_query/related/{column_name}',
      tags: ['Queries'],
      successDescription: 'Related column data',
    })
    .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
    .output(RelatedResponseSchemaSchema),
  getSavedQueryPk: oc
    .route({
      method: 'GET',
      path: '/saved_query/{pk}',
      tags: ['Queries'],
      description: 'Get a saved query',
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
        result: SavedQueryRestApiGetSchema.exactOptional(),
        show_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
        show_title: z
          .string()
          .meta({
            description: 'A title to render. Will be translated by babel',
            examples: ['Show Item Details'],
          })
          .exactOptional(),
      }),
    ),
  putSavedQueryPk: oc
    .route({
      method: 'PUT',
      path: '/saved_query/{pk}',
      tags: ['Queries'],
      description: 'Update a saved query',
      successDescription: 'Item changed',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        db_id: z.int32().nullable().exactOptional(),
        description: z.string().nullable().exactOptional(),
        label: z.string().max(256).nullable().exactOptional(),
        schema: z.string().max(128).nullable().exactOptional(),
        sql: z.string().nullable().exactOptional(),
      }),
    )
    .output(z.object({ result: SavedQueryRestApiPutSchema.exactOptional() })),
  deleteSavedQueryPk: oc
    .route({
      method: 'DELETE',
      path: '/saved_query/{pk}',
      tags: ['Queries'],
      description: 'Delete saved query',
      successDescription: 'Item deleted',
    })
    .input(
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ message: z.string().exactOptional() })),
  getSecurityCsrfToken: oc
    .route({
      method: 'GET',
      path: '/security/csrf_token/',
      tags: ['Security'],
      description: 'Fetch the CSRF token',
      successDescription: 'Result contains the CSRF token',
    })
    .output(z.object({ result: z.string().exactOptional() })),
  postSecurityLogin: oc
    .route({
      method: 'POST',
      path: '/security/login',
      tags: ['Security'],
      description: 'Authenticate and get a JWT access and refresh token',
      successDescription: 'Authentication Successful',
    })
    .input(
      z.object({
        password: z
          .string()
          .meta({ description: 'The password for authentication', examples: ['complex-password'] })
          .exactOptional(),
        provider: z
          .enum(['db', 'ldap'])
          .meta({ description: 'Choose an authentication provider', examples: ['db'] })
          .exactOptional(),
        refresh: z
          .boolean()
          .meta({ description: 'If true a refresh token is provided also', examples: [true] })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: 'The username for authentication', examples: ['admin'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        access_token: z.string().exactOptional(),
        refresh_token: z.string().exactOptional(),
      }),
    ),
  postSecurityRefresh: oc
    .route({
      method: 'POST',
      path: '/security/refresh',
      tags: ['Security'],
      description: 'Use the refresh token to get a new JWT access token',
      successDescription: 'Refresh Successful',
    })
    .output(
      z.object({
        access_token: z
          .string()
          .meta({ description: 'A new refreshed access token' })
          .exactOptional(),
      }),
    ),
}
