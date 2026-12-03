import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
            v.array(AnnotationLayerRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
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
    .output(v.partial(v.object({ id: v.number(), result: AnnotationLayerRestApiPostSchema }))),
  deleteAnnotationLayer: oc
    .route({
      method: 'DELETE',
      path: '/annotation_layer/',
      tags: ['Annotation Layers'],
      description: 'Deletes multiple annotation layers in a bulk operation.',
      successDescription: 'CSS templates bulk delete',
    })
    .input(v.object({ q: v.optional(GetDeleteIdsSchemaSchema) }))
    .output(v.partial(v.object({ message: v.string() }))),
  getAnnotationLayerInfo: oc
    .route({
      method: 'GET',
      path: '/annotation_layer/_info',
      tags: ['Annotation Layers'],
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
    ),
  getAnnotationLayerRelatedColumnName: oc
    .route({
      method: 'GET',
      path: '/annotation_layer/related/{column_name}',
      tags: ['Annotation Layers'],
      successDescription: 'Related column data',
    })
    .input(v.object({ column_name: v.string(), q: v.optional(GetRelatedSchemaSchema) }))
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
          result: AnnotationLayerRestApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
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
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        descr: v.optional(
          v.pipe(v.string(), v.description('Give a description for this annotation layer')),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
            v.description('The annotation layer name'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.number(), result: AnnotationLayerRestApiPutSchema }))),
  deleteAnnotationLayerPk: oc
    .route({
      method: 'DELETE',
      path: '/annotation_layer/{pk}',
      tags: ['Annotation Layers'],
      description: 'Delete Annotation layer',
      successDescription: 'Item deleted',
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
    .output(v.partial(v.object({ message: v.string() }))),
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
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        q: v.optional(GetListSchemaSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.description('The total record count on the backend')),
          ids: v.pipe(v.array(v.string()), v.description('A list of annotation ids')),
          result: v.pipe(
            v.array(AnnotationRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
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
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        end_dttm: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The annotation end date time'),
          ),
        ),
        json_metadata: v.optional(v.pipe(v.nullable(v.string()), v.description('JSON metadata'))),
        long_descr: v.optional(v.pipe(v.nullable(v.string()), v.description('A long description'))),
        short_descr: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
            v.description('A short description'),
          ),
        ),
        start_dttm: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The annotation start date time'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.number(), result: AnnotationRestApiPostSchema }))),
  deleteAnnotationLayerPkAnnotation: oc
    .route({
      method: 'DELETE',
      path: '/annotation_layer/{pk}/annotation/',
      tags: ['Annotation Layers'],
      description: 'Deletes multiple annotation in a bulk operation.',
      successDescription: 'Annotations bulk delete',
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
        q: v.optional(GetDeleteIdsSchemaSchema),
      }),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  getAnnotationLayerPkAnnotationAnnotationId: oc
    .route({
      method: 'GET',
      path: '/annotation_layer/{pk}/annotation/{annotation_id}',
      tags: ['Annotation Layers'],
      description: 'Get an Annotation layer',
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
        annotation_id: v.pipe(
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
          id: v.pipe(v.string(), v.description('The item id')),
          result: AnnotationRestApiGetSchema,
        }),
      ),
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
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        annotation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        end_dttm: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The annotation end date time'),
          ),
        ),
        json_metadata: v.optional(v.pipe(v.string(), v.description('JSON metadata'))),
        long_descr: v.optional(v.pipe(v.string(), v.description('A long description'))),
        short_descr: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
            v.description('A short description'),
          ),
        ),
        start_dttm: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The annotation start date time'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.number(), result: AnnotationRestApiPutSchema }))),
  deleteAnnotationLayerPkAnnotationAnnotationId: oc
    .route({
      method: 'DELETE',
      path: '/annotation_layer/{pk}/annotation/{annotation_id}',
      tags: ['Annotation Layers'],
      description: 'Delete Annotation layer',
      successDescription: 'Item deleted',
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
        annotation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  getAsyncEvent: oc
    .route({
      method: 'GET',
      path: '/async_event/',
      tags: ['AsyncEventsRestApi'],
      description:
        "Reads off of the Redis events stream, using the user's JWT token and optional query params for last event received.",
      successDescription: 'Async event results',
    })
    .input(v.object({ last_id: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          result: v.array(
            v.partial(
              v.object({
                channel_id: v.string(),
                errors: v.array(v.object({})),
                id: v.string(),
                job_id: v.string(),
                result_url: v.string(),
                status: v.string(),
                user_id: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
        }),
      ),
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
    .output(v.partial(v.object({ id: v.number(), result: ChartRestApiPostSchema }))),
  deleteChart: oc
    .route({
      method: 'DELETE',
      path: '/chart/',
      tags: ['Charts'],
      description: 'Deletes multiple Charts in a bulk operation.',
      successDescription: 'Charts bulk delete',
    })
    .input(v.object({ q: v.optional(GetDeleteIdsSchemaSchema) }))
    .output(v.partial(v.object({ message: v.string() }))),
  getChartInfo: oc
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
    .input(v.object({ cache_key: v.string() }))
    .output(ChartDataResponseSchemaSchema),
  getChartExport: oc
    .route({
      method: 'GET',
      path: '/chart/export/',
      tags: ['Charts'],
      description: 'Exports multiple charts and downloads them as YAML files',
      successDescription: 'A zip file with chart(s), dataset(s) and database(s) as YAML',
    })
    .input(v.object({ q: v.optional(GetExportIdsSchemaSchema) })),
  getChartFavoriteStatus: oc
    .route({
      method: 'GET',
      path: '/chart/favorite_status/',
      tags: ['Charts'],
      description: 'Check favorited dashboards for current user',
      successDescription: 'None',
    })
    .input(v.object({ q: v.optional(GetFavStarIdsSchemaSchema) }))
    .output(GetFavStarIdsSchemaSchema),
  postChartImport: oc
    .route({
      method: 'POST',
      path: '/chart/import/',
      tags: ['Charts'],
      successDescription: 'Chart import result',
    })
    .output(v.partial(v.object({ message: v.string() }))),
  getChartRelatedColumnName: oc
    .route({
      method: 'GET',
      path: '/chart/related/{column_name}',
      tags: ['Charts'],
      description:
        'Get a list of all possible owners for a chart. Use `owners` has the `column_name` parameter',
      successDescription: 'Related column data',
    })
    .input(v.object({ column_name: v.string(), q: v.optional(GetRelatedSchemaSchema) }))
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
    .output(v.partial(v.object({ id: v.number(), result: ChartRestApiPutSchema }))),
  deleteChartPk: oc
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
    .output(v.partial(v.object({ message: v.string() }))),
  getChartPkCacheScreenshot: oc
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
            v.array(CssTemplateRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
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
    .output(v.partial(v.object({ id: v.string(), result: CssTemplateRestApiPostSchema }))),
  deleteCssTemplate: oc
    .route({
      method: 'DELETE',
      path: '/css_template/',
      tags: ['CSS Templates'],
      description: 'Deletes multiple css templates in a bulk operation.',
      successDescription: 'CSS templates bulk delete',
    })
    .input(v.object({ q: v.optional(GetDeleteIdsSchemaSchema) }))
    .output(v.partial(v.object({ message: v.string() }))),
  getCssTemplateInfo: oc
    .route({
      method: 'GET',
      path: '/css_template/_info',
      tags: ['CSS Templates'],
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
    ),
  getCssTemplateRelatedColumnName: oc
    .route({
      method: 'GET',
      path: '/css_template/related/{column_name}',
      tags: ['CSS Templates'],
      successDescription: 'Related column data',
    })
    .input(v.object({ column_name: v.string(), q: v.optional(GetRelatedSchemaSchema) }))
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
          result: CssTemplateRestApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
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
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        css: v.optional(v.nullable(v.string())),
        template_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(250)))),
      }),
    )
    .output(v.partial(v.object({ result: CssTemplateRestApiPutSchema }))),
  deleteCssTemplatePk: oc
    .route({
      method: 'DELETE',
      path: '/css_template/{pk}',
      tags: ['CSS Templates'],
      description: 'Delete CSS template',
      successDescription: 'Item deleted',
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
    .output(v.partial(v.object({ message: v.string() }))),
  getDashboard: oc
    .route({
      method: 'GET',
      path: '/dashboard/',
      tags: ['Dashboards'],
      description:
        'Get a list of dashboards, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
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
            v.array(DashboardRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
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
    .output(v.partial(v.object({ id: v.number(), result: DashboardRestApiPostSchema }))),
  deleteDashboard: oc
    .route({
      method: 'DELETE',
      path: '/dashboard/',
      tags: ['Dashboards'],
      description: 'Deletes multiple Dashboards in a bulk operation.',
      successDescription: 'Dashboard bulk delete',
    })
    .input(v.object({ q: v.optional(GetDeleteIdsSchemaSchema) }))
    .output(v.partial(v.object({ message: v.string() }))),
  getDashboardInfo: oc
    .route({
      method: 'GET',
      path: '/dashboard/_info',
      tags: ['Dashboards'],
      description: 'Several metadata information about dashboard API endpoints.',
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
    ),
  getDashboardExport: oc
    .route({
      method: 'GET',
      path: '/dashboard/export/',
      tags: ['Dashboards'],
      description: 'Exports multiple Dashboards and downloads them as YAML files.',
      successDescription: 'Dashboard export',
    })
    .input(v.object({ q: v.optional(GetExportIdsSchemaSchema) })),
  getDashboardFavoriteStatus: oc
    .route({
      method: 'GET',
      path: '/dashboard/favorite_status/',
      tags: ['Dashboards'],
      description: 'Check favorited dashboards for current user',
      successDescription: 'None',
    })
    .input(v.object({ q: v.optional(GetFavStarIdsSchemaSchema) }))
    .output(GetFavStarIdsSchemaSchema),
  postDashboardImport: oc
    .route({
      method: 'POST',
      path: '/dashboard/import/',
      tags: ['Dashboards'],
      successDescription: 'Dashboard import result',
    })
    .output(v.partial(v.object({ message: v.string() }))),
  getDashboardRelatedColumnName: oc
    .route({
      method: 'GET',
      path: '/dashboard/related/{column_name}',
      tags: ['Dashboards'],
      description: 'Get a list of all possible owners for a dashboard.',
      successDescription: 'Related column data',
    })
    .input(v.object({ column_name: v.string(), q: v.optional(GetRelatedSchemaSchema) }))
    .output(RelatedResponseSchemaSchema),
  getDashboardIdOrSlug: oc
    .route({
      method: 'GET',
      path: '/dashboard/{id_or_slug}',
      tags: ['Dashboards'],
      description: 'Get a dashboard detail information.',
      successDescription: 'Dashboard',
    })
    .input(v.object({ id_or_slug: v.string() }))
    .output(v.partial(v.object({ result: DashboardGetResponseSchemaSchema }))),
  getDashboardIdOrSlugCharts: oc
    .route({
      method: 'GET',
      path: '/dashboard/{id_or_slug}/charts',
      tags: ['Dashboards'],
      description: 'Get the chart definitions for a given dashboard',
      successDescription: 'Dashboard chart definitions',
    })
    .input(v.object({ id_or_slug: v.string() }))
    .output(v.partial(v.object({ result: v.array(ChartEntityResponseSchemaSchema) }))),
  getDashboardIdOrSlugDatasets: oc
    .route({
      method: 'GET',
      path: '/dashboard/{id_or_slug}/datasets',
      tags: ['Dashboards'],
      description:
        "Returns a list of a dashboard's datasets. Each dataset includes only the information necessary to render the dashboard's charts.",
      successDescription: 'Dashboard dataset definitions',
    })
    .input(v.object({ id_or_slug: v.string() }))
    .output(v.partial(v.object({ result: v.array(DashboardDatasetSchemaSchema) }))),
  putDashboardPk: oc
    .route({
      method: 'PUT',
      path: '/dashboard/{pk}',
      tags: ['Dashboards'],
      description: 'Changes a Dashboard.',
      successDescription: 'Dashboard changed',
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
        css: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Override CSS for the dashboard.')),
        ),
        dashboard_title: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
            v.description('A title for the dashboard.'),
          ),
        ),
        json_metadata: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
            ),
          ),
        ),
        owners: v.optional(
          v.array(
            v.pipe(
              v.nullable(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.description(
                'Owner are users ids allowed to delete or change this dashboard. If left empty you will be one of the owners of the dashboard.',
              ),
            ),
          ),
        ),
        position_json: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
            ),
          ),
        ),
        published: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Determines whether or not this dashboard is visible in the list of all dashboards.',
            ),
          ),
        ),
        roles: v.optional(
          v.array(
            v.pipe(
              v.nullable(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.description(
                'Roles is a list which defines access to the dashboard. These roles are always applied in addition to restrictions on dataset level access. If no roles defined then the dashboard is available to all roles.',
              ),
            ),
          ),
        ),
        slug: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
            v.description('Unique identifying part for the web address of the dashboard.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.number(), result: DashboardRestApiPutSchema }))),
  deleteDashboardPk: oc
    .route({
      method: 'DELETE',
      path: '/dashboard/{pk}',
      tags: ['Dashboards'],
      description: 'Deletes a Dashboard.',
      successDescription: 'Dashboard deleted',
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
    .output(v.partial(v.object({ message: v.string() }))),
  getDashboardPkThumbnailDigest: oc
    .route({
      method: 'GET',
      path: '/dashboard/{pk}/thumbnail/{digest}/',
      tags: ['Dashboards'],
      description: 'Compute async or get already computed dashboard thumbnail from cache.',
      successDescription: 'Dashboard thumbnail image',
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
        q: v.optional(ThumbnailQuerySchemaSchema),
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
            v.array(DatabaseRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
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
    .output(v.partial(v.object({ id: v.number(), result: DatabaseRestApiPostSchema }))),
  getDatabaseInfo: oc
    .route({
      method: 'GET',
      path: '/database/_info',
      tags: ['Database'],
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
      v.array(
        v.partial(
          v.object({
            available_drivers: v.pipe(
              v.array(v.string()),
              v.description('Installed drivers for the engine'),
            ),
            default_driver: v.pipe(v.string(), v.description('Default driver for the engine')),
            engine: v.pipe(v.string(), v.description('Name of the SQLAlchemy engine')),
            name: v.pipe(v.string(), v.description('Name of the database')),
            parameters: v.pipe(
              v.object({}),
              v.description('JSON schema defining the needed parameters'),
            ),
            preferred: v.pipe(v.boolean(), v.description('Is the database preferred?')),
            sqlalchemy_uri_placeholder: v.pipe(
              v.string(),
              v.description('Example placeholder for the SQLAlchemy URI'),
            ),
          }),
        ),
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
    .input(v.object({ q: v.optional(GetExportIdsSchemaSchema) })),
  postDatabaseImport: oc
    .route({
      method: 'POST',
      path: '/database/import/',
      tags: ['Database'],
      successDescription: 'Database import result',
    })
    .output(v.partial(v.object({ message: v.string() }))),
  postDatabaseTestConnection: oc
    .route({
      method: 'POST',
      path: '/database/test_connection',
      tags: ['Database'],
      description: 'Tests a database connection',
      successDescription: 'Database Test Connection',
    })
    .input(DatabaseTestConnectionSchemaSchema)
    .output(v.partial(v.object({ message: v.string() }))),
  postDatabaseValidateParameters: oc
    .route({
      method: 'POST',
      path: '/database/validate_parameters',
      tags: ['Database'],
      description: 'Validates parameters used to connect to a database',
      successDescription: 'Database Test Connection',
    })
    .input(DatabaseValidateParametersSchemaSchema)
    .output(v.partial(v.object({ message: v.string() }))),
  getDatabasePk: oc
    .route({
      method: 'GET',
      path: '/database/{pk}',
      tags: ['Database'],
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
          result: DatabaseRestApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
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
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        allow_csv_upload: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
            ),
          ),
        ),
        allow_ctas: v.optional(
          v.pipe(v.boolean(), v.description('Allow CREATE TABLE AS option in SQL Lab')),
        ),
        allow_cvas: v.optional(
          v.pipe(v.boolean(), v.description('Allow CREATE VIEW AS option in SQL Lab')),
        ),
        allow_dml: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
            ),
          ),
        ),
        allow_multi_schema_metadata_fetch: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allow SQL Lab to fetch a list of all tables and all views across all database schemas. For large data warehouse with thousands of tables, this can be expensive and put strain on the system.',
            ),
          ),
        ),
        allow_run_async: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Operate the database in asynchronous mode, meaning  that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
            ),
          ),
        ),
        cache_timeout: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires. Note this defaults to the global timeout if undefined.',
            ),
          ),
        ),
        configuration_method: v.optional(
          v.pipe(
            v.optional(v.any(), 'sqlalchemy_form'),
            v.description(
              'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
            ),
          ),
        ),
        database_name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
            v.description('A database name to identify this connection.'),
          ),
        ),
        encrypted_extra: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
            ),
          ),
        ),
        engine: v.optional(
          v.pipe(v.nullable(v.string()), v.description('SQLAlchemy engine to use')),
        ),
        expose_in_sqllab: v.optional(
          v.pipe(v.boolean(), v.description('Expose this database to SQLLab')),
        ),
        extra: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
            ),
          ),
        ),
        force_ctas_schema: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
            v.description(
              'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
            ),
          ),
        ),
        impersonate_user: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
            ),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description('DB-specific parameters for configuration'),
          ),
        ),
        server_cert: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
            ),
          ),
        ),
        sqlalchemy_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description(
              '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.number(), result: DatabaseRestApiPutSchema }))),
  deleteDatabasePk: oc
    .route({
      method: 'DELETE',
      path: '/database/{pk}',
      tags: ['Database'],
      description: 'Deletes a Database.',
      successDescription: 'Database deleted',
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
    .output(v.partial(v.object({ message: v.string() }))),
  getDatabasePkFunctionNames: oc
    .route({
      method: 'GET',
      path: '/database/{pk}/function_names/',
      tags: ['Database'],
      description: 'Get function names supported by a database',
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
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        q: v.optional(DatabaseSchemasQuerySchemaSchema),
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
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        table_name: v.string(),
        schema_name: v.string(),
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
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        table_name: v.string(),
        schema_name: v.string(),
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
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        table_name: v.string(),
        schema_name: v.string(),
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
    .output(v.partial(v.object({ id: v.number(), result: DatasetRestApiPostSchema }))),
  deleteDataset: oc
    .route({
      method: 'DELETE',
      path: '/dataset/',
      tags: ['Datasets'],
      description: 'Deletes multiple Datasets in a bulk operation.',
      successDescription: 'Dataset bulk delete',
    })
    .input(v.object({ q: v.optional(GetDeleteIdsSchemaSchema) }))
    .output(v.partial(v.object({ message: v.string() }))),
  getDatasetInfo: oc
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
    ),
  getDatasetDistinctColumnName: oc
    .route({
      method: 'GET',
      path: '/dataset/distinct/{column_name}',
      tags: ['Datasets'],
      successDescription: 'Distinct field data',
    })
    .input(v.object({ column_name: v.string(), q: v.optional(GetRelatedSchemaSchema) }))
    .output(DistincResponseSchemaSchema),
  getDatasetExport: oc
    .route({
      method: 'GET',
      path: '/dataset/export/',
      tags: ['Datasets'],
      description: 'Exports multiple datasets and downloads them as YAML files',
      successDescription: 'Dataset export',
    })
    .input(v.object({ q: v.optional(GetExportIdsSchemaSchema) })),
  postDatasetImport: oc
    .route({
      method: 'POST',
      path: '/dataset/import/',
      tags: ['Datasets'],
      successDescription: 'Dataset import result',
    })
    .output(v.partial(v.object({ message: v.string() }))),
  getDatasetRelatedColumnName: oc
    .route({
      method: 'GET',
      path: '/dataset/related/{column_name}',
      tags: ['Datasets'],
      successDescription: 'Related column data',
    })
    .input(v.object({ column_name: v.string(), q: v.optional(GetRelatedSchemaSchema) }))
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
        schema: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
        ),
        sql: v.optional(v.nullable(v.string())),
        table_name: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
        ),
        template_params: v.optional(v.nullable(v.string())),
      }),
    )
    .output(v.partial(v.object({ id: v.number(), result: DatasetRestApiPutSchema }))),
  deleteDatasetPk: oc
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
    .output(v.partial(v.object({ message: v.string() }))),
  deleteDatasetPkColumnColumnId: oc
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
    .output(v.partial(v.object({ message: v.string() }))),
  deleteDatasetPkMetricMetricId: oc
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
    .output(v.partial(v.object({ message: v.string() }))),
  putDatasetPkRefresh: oc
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
    .output(v.partial(v.object({ message: v.string() }))),
  getDatasetPkRelatedObjects: oc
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
    .output(DatasetRelatedObjectsResponseSchema),
  getLog: oc
    .route({
      method: 'GET',
      path: '/log/',
      tags: ['LogRestApi'],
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
            v.array(LogRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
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
    .output(v.partial(v.object({ id: v.string(), result: LogRestApiPostSchema }))),
  getLogPk: oc
    .route({
      method: 'GET',
      path: '/log/{pk}',
      tags: ['LogRestApi'],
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
          result: LogRestApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.pipe(
            v.array(
              v.partial(
                v.object({
                  childs: v.array(v.object({})),
                  icon: v.pipe(v.string(), v.description('Icon name to show for this menu item')),
                  label: v.pipe(v.string(), v.description('Pretty name for the menu item')),
                  name: v.pipe(
                    v.string(),
                    v.description('The internal menu item name, maps to permission_name'),
                  ),
                  url: v.pipe(v.string(), v.description('The URL for the menu item')),
                }),
              ),
            ),
            v.description('Menu items in a forest like data structure'),
          ),
        }),
      ),
    ),
  getOpenapiVersionOpenapi: oc
    .route({
      method: 'GET',
      path: '/openapi/{version}/_openapi',
      tags: ['OpenApi'],
      description: 'Get the OpenAPI spec for a specific API version',
      successDescription: 'The OpenAPI spec',
    })
    .input(v.object({ version: v.string() }))
    .output(v.object({})),
  getQuery: oc
    .route({
      method: 'GET',
      path: '/query/',
      tags: ['Queries'],
      description:
        'Get a list of queries, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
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
            v.array(QueryRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
    ),
  getQueryDistinctColumnName: oc
    .route({
      method: 'GET',
      path: '/query/distinct/{column_name}',
      tags: ['Queries'],
      successDescription: 'Distinct field data',
    })
    .input(v.object({ column_name: v.string(), q: v.optional(GetRelatedSchemaSchema) }))
    .output(DistincResponseSchemaSchema),
  getQueryRelatedColumnName: oc
    .route({
      method: 'GET',
      path: '/query/related/{column_name}',
      tags: ['Queries'],
      successDescription: 'Related column data',
    })
    .input(v.object({ column_name: v.string(), q: v.optional(GetRelatedSchemaSchema) }))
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
          result: QueryRestApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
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
            v.array(ReportScheduleRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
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
    .output(v.partial(v.object({ id: v.number(), result: ReportScheduleRestApiPostSchema }))),
  deleteReport: oc
    .route({
      method: 'DELETE',
      path: '/report/',
      tags: ['Report Schedules'],
      description: 'Deletes multiple report schedules in a bulk operation.',
      successDescription: 'Report Schedule bulk delete',
    })
    .input(v.object({ q: v.optional(GetDeleteIdsSchemaSchema) }))
    .output(v.partial(v.object({ message: v.string() }))),
  getReportInfo: oc
    .route({
      method: 'GET',
      path: '/report/_info',
      tags: ['Report Schedules'],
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
    ),
  getReportRelatedColumnName: oc
    .route({
      method: 'GET',
      path: '/report/related/{column_name}',
      tags: ['Report Schedules'],
      successDescription: 'Related column data',
    })
    .input(v.object({ column_name: v.string(), q: v.optional(GetRelatedSchemaSchema) }))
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
          result: ReportScheduleRestApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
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
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        active: v.optional(v.boolean()),
        chart: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        context_markdown: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Markdown description')),
        ),
        creation_method: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
            ),
          ),
        ),
        crontab: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description(
              'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
            ),
          ),
        ),
        dashboard: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        database: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Use a nice description to give context to this Alert/Report'),
            v.metadata({ examples: ['Daily sales dashboard to marketing'] }),
          ),
        ),
        grace_period: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            v.description(
              'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
            ),
            v.metadata({ examples: [14400] }),
          ),
        ),
        log_retention: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            v.description('How long to keep the logs around for this report (in days)'),
            v.metadata({ examples: [90] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
            v.description('The report schedule name.'),
          ),
        ),
        owners: v.optional(
          v.array(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'Owner are users ids allowed to delete or change this report. If left empty you will be one of the owners of the report.',
              ),
            ),
          ),
        ),
        recipients: v.optional(v.array(ReportRecipientSchema)),
        report_format: v.optional(v.picklist(['PNG', 'CSV', 'TEXT'])),
        sql: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
            ),
            v.metadata({ examples: ['SELECT value FROM time_series_table'] }),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description('A timezone string that represents the location of the timezone.'),
          ),
        ),
        type: v.optional(
          v.pipe(v.picklist(['Alert', 'Report']), v.description('The report schedule type')),
        ),
        validator_config_json: v.optional(ValidatorConfigJSONSchema),
        validator_type: v.optional(
          v.pipe(
            v.nullable(v.picklist(['not null', 'operator'])),
            v.description(
              'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
            ),
          ),
        ),
        working_timeout: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
            ),
            v.description(
              "If an alert is staled at a working state, how long until it's state is reseted to error",
            ),
            v.metadata({ examples: [3600] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.number(), result: ReportScheduleRestApiPutSchema }))),
  deleteReportPk: oc
    .route({
      method: 'DELETE',
      path: '/report/{pk}',
      tags: ['Report Schedules'],
      description: 'Delete a report schedule',
      successDescription: 'Item deleted',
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
    .output(v.partial(v.object({ message: v.string() }))),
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
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        q: v.optional(GetListSchemaSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.description('The total record count on the backend')),
          ids: v.pipe(v.array(v.string()), v.description('A list of log ids')),
          result: v.pipe(
            v.array(ReportExecutionLogRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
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
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        log_id: v.pipe(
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
          id: v.pipe(v.string(), v.description('The log id')),
          result: ReportExecutionLogRestApiGetSchema,
        }),
      ),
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
            v.array(SavedQueryRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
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
    .output(v.partial(v.object({ id: v.string(), result: SavedQueryRestApiPostSchema }))),
  deleteSavedQuery: oc
    .route({
      method: 'DELETE',
      path: '/saved_query/',
      tags: ['Queries'],
      description: 'Deletes multiple saved queries in a bulk operation.',
      successDescription: 'Saved queries bulk delete',
    })
    .input(v.object({ q: v.optional(GetDeleteIdsSchemaSchema) }))
    .output(v.partial(v.object({ message: v.string() }))),
  getSavedQueryInfo: oc
    .route({
      method: 'GET',
      path: '/saved_query/_info',
      tags: ['Queries'],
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
    ),
  getSavedQueryDistinctColumnName: oc
    .route({
      method: 'GET',
      path: '/saved_query/distinct/{column_name}',
      tags: ['Queries'],
      successDescription: 'Distinct field data',
    })
    .input(v.object({ column_name: v.string(), q: v.optional(GetRelatedSchemaSchema) }))
    .output(DistincResponseSchemaSchema),
  getSavedQueryExport: oc
    .route({
      method: 'GET',
      path: '/saved_query/export/',
      tags: ['Queries'],
      description: 'Exports multiple saved queries and downloads them as YAML files',
      successDescription: 'A zip file with saved query(ies) and database(s) as YAML',
    })
    .input(v.object({ q: v.optional(GetExportIdsSchemaSchema) })),
  postSavedQueryImport: oc
    .route({
      method: 'POST',
      path: '/saved_query/import/',
      tags: ['Queries'],
      successDescription: 'Saved Query import result',
    })
    .output(v.partial(v.object({ message: v.string() }))),
  getSavedQueryRelatedColumnName: oc
    .route({
      method: 'GET',
      path: '/saved_query/related/{column_name}',
      tags: ['Queries'],
      successDescription: 'Related column data',
    })
    .input(v.object({ column_name: v.string(), q: v.optional(GetRelatedSchemaSchema) }))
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
          result: SavedQueryRestApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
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
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        db_id: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        description: v.optional(v.nullable(v.string())),
        label: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
        schema: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(128)))),
        sql: v.optional(v.nullable(v.string())),
      }),
    )
    .output(v.partial(v.object({ result: SavedQueryRestApiPutSchema }))),
  deleteSavedQueryPk: oc
    .route({
      method: 'DELETE',
      path: '/saved_query/{pk}',
      tags: ['Queries'],
      description: 'Delete saved query',
      successDescription: 'Item deleted',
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
    .output(v.partial(v.object({ message: v.string() }))),
  getSecurityCsrfToken: oc
    .route({
      method: 'GET',
      path: '/security/csrf_token/',
      tags: ['Security'],
      description: 'Fetch the CSRF token',
      successDescription: 'Result contains the CSRF token',
    })
    .output(v.partial(v.object({ result: v.string() }))),
  postSecurityLogin: oc
    .route({
      method: 'POST',
      path: '/security/login',
      tags: ['Security'],
      description: 'Authenticate and get a JWT access and refresh token',
      successDescription: 'Authentication Successful',
    })
    .input(
      v.partial(
        v.object({
          password: v.pipe(
            v.string(),
            v.description('The password for authentication'),
            v.metadata({ examples: ['complex-password'] }),
          ),
          provider: v.pipe(
            v.picklist(['db', 'ldap']),
            v.description('Choose an authentication provider'),
            v.metadata({ examples: ['db'] }),
          ),
          refresh: v.pipe(
            v.boolean(),
            v.description('If true a refresh token is provided also'),
            v.metadata({ examples: [true] }),
          ),
          username: v.pipe(
            v.string(),
            v.description('The username for authentication'),
            v.metadata({ examples: ['admin'] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ access_token: v.string(), refresh_token: v.string() }))),
  postSecurityRefresh: oc
    .route({
      method: 'POST',
      path: '/security/refresh',
      tags: ['Security'],
      description: 'Use the refresh token to get a new JWT access token',
      successDescription: 'Refresh Successful',
    })
    .output(
      v.partial(
        v.object({
          access_token: v.pipe(v.string(), v.description('A new refreshed access token')),
        }),
      ),
    ),
}
