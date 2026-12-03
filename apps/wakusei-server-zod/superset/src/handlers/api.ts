import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ActivityResponseSchema,
  AdvancedDataTypeConvertSchemaSchema,
  AdvancedDataTypeSchemaSchema,
  AnnotationLayerRestApiGetListSchema,
  AnnotationLayerRestApiGetSchema,
  AnnotationLayerRestApiPostSchema,
  AnnotationLayerRestApiPutSchema,
  AnnotationRestApiGetListSchema,
  AnnotationRestApiGetSchema,
  AnnotationRestApiPostSchema,
  AnnotationRestApiPutSchema,
  AvailableDomainsSchemaSchema,
  CacheInvalidationRequestSchemaSchema,
  CanvasRestApiGetListSchema,
  CanvasRestApiGetSchema,
  CanvasRestApiPostSchema,
  CatalogsResponseSchemaSchema,
  ChartCacheScreenshotResponseSchemaSchema,
  ChartCacheWarmUpRequestSchemaSchema,
  ChartCacheWarmUpResponseSchemaSchema,
  ChartDataFilterSchema,
  ChartDataQueryContextSchemaSchema,
  ChartDataResponseSchemaSchema,
  ChartDataStopSchemaSchema,
  ChartEntityResponseSchemaSchema,
  ChartGetListSchemaSchema,
  ChartGetResponseSchemaSchema,
  ChartRestApiGetListSchema,
  ChartRestApiPostSchema,
  ChartRestApiPutSchema,
  CssTemplateRestApiGetListSchema,
  CssTemplateRestApiGetSchema,
  CssTemplateRestApiPostSchema,
  CssTemplateRestApiPutSchema,
  CurrentUserPutSchemaSchema,
  DashboardCacheScreenshotResponseSchemaSchema,
  DashboardDatasetSchemaSchema,
  DashboardGetResponseSchemaSchema,
  DashboardRestApiGetListSchema,
  DashboardRestApiPostSchema,
  DashboardRestApiPutSchema,
  DatabaseCatalogsQuerySchemaSchema,
  DatabaseConnectionSchemaSchema,
  DatabaseFunctionNamesResponseSchema,
  DatabaseOAuth2TokensRestApiGetListSchema,
  DatabaseRelatedObjectsResponseSchema,
  DatabaseRestApiGetListSchema,
  DatabaseRestApiPostSchema,
  DatabaseRestApiPutSchema,
  DatabaseSSHTunnelSchema,
  DatabaseSchemaAccessForFileUploadResponseSchema,
  DatabaseSchemasQuerySchemaSchema,
  DatabaseTablesQuerySchemaSchema,
  DatabaseTablesResponseSchema,
  DatabaseTestConnectionSchemaSchema,
  DatabaseValidateParametersSchemaSchema,
  DatasetCacheWarmUpRequestSchemaSchema,
  DatasetCacheWarmUpResponseSchemaSchema,
  DatasetColumnsPutSchema,
  DatasetDuplicateSchemaSchema,
  DatasetMetricsPutSchema,
  DatasetPurgeImpactSchemaSchema,
  DatasetRelatedObjectsResponseSchema,
  DatasetRestApiGetListSchema,
  DatasetRestApiGetSchema,
  DatasetRestApiPostSchema,
  DatasetRestApiPutSchema,
  DatasourceQueryOrderSchema,
  DeleteTagsSchemaSchema,
  DistincResponseSchemaSchema,
  EmbeddedDashboardResponseSchemaSchema,
  EncryptedExtraHintsResponseSchemaSchema,
  EstimateQueryCostSchemaSchema,
  ExecutePayloadSchemaSchema,
  ExploreContextSchemaSchema,
  ExplorePermalinkStateSchemaSchema,
  FolderSchema,
  FormatQueryPayloadSchemaSchema,
  GetDeleteIdsSchemaSchema,
  GetExportIdsSchemaSchema,
  GetFavStarIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetOrCreateDatasetSchemaSchema,
  GetRecentActivitySchemaSchema,
  GetRelatedObjectsIdsSchemaSchema,
  GetRelatedSchemaSchema,
  GetSlackChannelsSchemaSchema,
  GuestTokenCreateSchema,
  LogRestApiGetListSchema,
  LogRestApiGetSchema,
  LogRestApiPostSchema,
  PasswordRecoveryRequestSchemaSchema,
  PasswordRecoveryResetSchemaSchema,
  PermissionApiGetListSchema,
  PermissionApiGetSchema,
  QueriesGetUpdatedSinceSchemaSchema,
  QueryExecutionResponseSchemaSchema,
  QueryRestApiGetListSchema,
  QueryRestApiGetSchema,
  RLSRestApiGetListSchema,
  RLSRestApiGetSchema,
  RLSRestApiPostSchema,
  RLSRestApiPutSchema,
  RecentActivityResponseSchemaSchema,
  RelatedResponseSchemaSchema,
  ReportConfigurationSchemaSchema,
  ReportExecutionLogRestApiGetListSchema,
  ReportExecutionLogRestApiGetSchema,
  ReportRecipientSchema,
  ReportScheduleRestApiGetListSchema,
  ReportScheduleRestApiGetSchema,
  ReportScheduleRestApiPostSchema,
  ReportScheduleRestApiPutSchema,
  RoleGroupPutSchemaSchema,
  RolePermissionListSchemaSchema,
  RolePermissionPostSchemaSchema,
  RoleUserPutSchemaSchema,
  RolesResponseSchemaSchema,
  SQLLabBootstrapSchemaSchema,
  SavedQueryRestApiGetListSchema,
  SavedQueryRestApiGetSchema,
  SavedQueryRestApiPostSchema,
  SavedQueryRestApiPutSchema,
  SchemasResponseSchemaSchema,
  ScreenshotQuerySchemaSchema,
  SelectStarResponseSchemaSchema,
  SemanticViewRestApiPutSchema,
  SqlLabGetResultsSchemaSchema,
  StopQuerySchemaSchema,
  SubjectRestApiGetListSchema,
  SubjectRestApiGetSchema,
  SupersetGroupApiGetListSchema,
  SupersetGroupApiGetSchema,
  SupersetPermissionViewMenuApiGetListSchema,
  SupersetPermissionViewMenuApiGetSchema,
  SupersetPermissionViewMenuApiPostSchema,
  SupersetPermissionViewMenuApiPutSchema,
  SupersetRoleApiGetListSchema,
  SupersetRoleApiGetSchema,
  SupersetRoleApiPostSchema,
  SupersetRoleApiPutSchema,
  SupersetUserApiGetListSchema,
  SupersetUserApiGetSchema,
  TableExtraMetadataResponseSchemaSchema,
  TableMetadataResponseSchemaSchema,
  TagPostBulkResponseSchemaSchema,
  TagPostBulkSchemaSchema,
  TagRestApiGetListSchema,
  TagRestApiGetSchema,
  TagRestApiPostSchema,
  TagRestApiPutSchema,
  TaggedObjectEntityResponseSchemaSchema,
  ThemeRestApiGetListSchema,
  ThemeRestApiGetSchema,
  ThemeRestApiPostSchema,
  ThemeRestApiPutSchema,
  UploadFileMetadataSchema,
  UserRegistrationsRestAPIGetListSchema,
  UserRegistrationsRestAPIGetSchema,
  UserResponseSchemaSchema,
  ValidateSQLResponseSchema,
  ValidatorConfigJSONSchema,
  VersionListItemSchemaSchema,
  ViewMenuApiGetListSchema,
  ViewMenuApiGetSchema,
  ViewMenuApiPostSchema,
  ViewMenuApiPutSchema,
  WidgetRestApiGetListSchema,
  WidgetRestApiGetSchema,
  WidgetRestApiPostSchema,
} from '../components'

export const getApiV1AdvancedDataTypeConvert = os
  .route({
    method: 'GET',
    path: '/api/v1/advanced_data_type/convert',
    tags: ['Advanced Data Type'],
    summary: 'Return an AdvancedDataTypeResponse',
    description: 'Returns an AdvancedDataTypeResponse object populated with the passed in args.',
    successDescription: 'AdvancedDataTypeResponse object has been returned.',
  })
  .input(z.object({ q: AdvancedDataTypeConvertSchemaSchema.exactOptional() }))
  .output(AdvancedDataTypeSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AdvancedDataTypeTypes = os
  .route({
    method: 'GET',
    path: '/api/v1/advanced_data_type/types',
    tags: ['Advanced Data Type'],
    summary: 'Return a list of available advanced data types',
    successDescription: 'a successful return of the available advanced data types has taken place.',
  })
  .output(z.object({ result: z.array(z.string()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AnnotationLayer = os
  .route({
    method: 'GET',
    path: '/api/v1/annotation_layer/',
    tags: ['Annotation Layers'],
    summary: 'Get a list of annotation layers',
    description:
      'Gets a list of annotation layers, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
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
        .array(AnnotationLayerRestApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AnnotationLayer = os
  .route({
    method: 'POST',
    path: '/api/v1/annotation_layer/',
    tags: ['Annotation Layers'],
    summary: 'Create an annotation layer',
    successStatus: 201,
    successDescription: 'Annotation added',
  })
  .input(AnnotationLayerRestApiPostSchema)
  .output(
    z.object({
      id: z.number().exactOptional(),
      result: AnnotationLayerRestApiPostSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AnnotationLayer = os
  .route({
    method: 'DELETE',
    path: '/api/v1/annotation_layer/',
    tags: ['Annotation Layers'],
    summary: 'Delete multiple annotation layers in a bulk operation',
    successDescription: 'CSS templates bulk delete',
  })
  .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AnnotationLayerInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/annotation_layer/_info',
    tags: ['Annotation Layers'],
    summary: 'Get metadata information about this API resource',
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

export const getApiV1AnnotationLayerRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/api/v1/annotation_layer/related/{column_name}',
    tags: ['Annotation Layers'],
    summary: 'Get related fields data',
    successDescription: 'Related column data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
  .output(RelatedResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AnnotationLayerPk = os
  .route({
    method: 'GET',
    path: '/api/v1/annotation_layer/{pk}',
    tags: ['Annotation Layers'],
    summary: 'Get an annotation layer',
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
      result: AnnotationLayerRestApiGetSchema.exactOptional(),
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

export const putApiV1AnnotationLayerPk = os
  .route({
    method: 'PUT',
    path: '/api/v1/annotation_layer/{pk}',
    tags: ['Annotation Layers'],
    summary: 'Update an annotation layer',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AnnotationLayerPk = os
  .route({
    method: 'DELETE',
    path: '/api/v1/annotation_layer/{pk}',
    tags: ['Annotation Layers'],
    summary: 'Delete annotation layer',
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
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AnnotationLayerPkAnnotation = os
  .route({
    method: 'GET',
    path: '/api/v1/annotation_layer/{pk}/annotation/',
    tags: ['Annotation Layers'],
    summary: 'Get a list of annotation layers',
    description:
      'Gets a list of annotation layers, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AnnotationLayerPkAnnotation = os
  .route({
    method: 'POST',
    path: '/api/v1/annotation_layer/{pk}/annotation/',
    tags: ['Annotation Layers'],
    summary: 'Create an annotation layer',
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
        .meta({ description: 'The annotation end date time' }),
      json_metadata: z.string().nullable().meta({ description: 'JSON metadata' }).exactOptional(),
      long_descr: z.string().nullable().meta({ description: 'A long description' }).exactOptional(),
      short_descr: z.string().min(1).max(500).meta({ description: 'A short description' }),
      start_dttm: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The annotation start date time' }),
    }),
  )
  .output(
    z.object({
      id: z.number().exactOptional(),
      result: AnnotationRestApiPostSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AnnotationLayerPkAnnotation = os
  .route({
    method: 'DELETE',
    path: '/api/v1/annotation_layer/{pk}/annotation/',
    tags: ['Annotation Layers'],
    summary: 'Bulk delete annotation layers',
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
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AnnotationLayerPkAnnotationAnnotationId = os
  .route({
    method: 'GET',
    path: '/api/v1/annotation_layer/{pk}/annotation/{annotation_id}',
    tags: ['Annotation Layers'],
    summary: 'Get an annotation layer',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AnnotationLayerPkAnnotationAnnotationId = os
  .route({
    method: 'PUT',
    path: '/api/v1/annotation_layer/{pk}/annotation/{annotation_id}',
    tags: ['Annotation Layers'],
    summary: 'Update an annotation layer',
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
      json_metadata: z.string().nullable().meta({ description: 'JSON metadata' }).exactOptional(),
      long_descr: z.string().nullable().meta({ description: 'A long description' }).exactOptional(),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AnnotationLayerPkAnnotationAnnotationId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/annotation_layer/{pk}/annotation/{annotation_id}',
    tags: ['Annotation Layers'],
    summary: 'Delete annotation layer',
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
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AssetsExport = os
  .route({
    method: 'GET',
    path: '/api/v1/assets/export/',
    tags: ['Import/export'],
    summary: 'Export all assets',
    description:
      'Gets a ZIP file with all the Superset assets (databases, datasets, charts, dashboards, saved queries) as YAML files.',
    successDescription: 'ZIP file',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AssetsImport = os
  .route({
    method: 'POST',
    path: '/api/v1/assets/import/',
    tags: ['Import/export'],
    summary: 'Import multiple assets',
    successDescription: 'Assets import result',
  })
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AvailableDomains = os
  .route({
    method: 'GET',
    path: '/api/v1/available_domains/',
    tags: ['Available Domains'],
    summary: 'Get all available domains',
    successDescription: 'a list of available domains',
  })
  .output(z.object({ result: AvailableDomainsSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CachekeyInvalidate = os
  .route({
    method: 'POST',
    path: '/api/v1/cachekey/invalidate',
    tags: ['CacheRestApi'],
    summary: 'Invalidate cache records and remove the database records',
    description:
      'Takes a list of datasources, finds and invalidates the associated cache records and removes the database records.',
    successStatus: 201,
    successDescription: 'cache was successfully invalidated',
  })
  .input(CacheInvalidationRequestSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Canvas = os
  .route({
    method: 'GET',
    path: '/api/v1/canvas/',
    tags: ['Canvases'],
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
        .array(CanvasRestApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Canvas = os
  .route({
    method: 'POST',
    path: '/api/v1/canvas/',
    tags: ['Canvases'],
    summary: 'Create a canvas',
    successStatus: 201,
    successDescription: 'Canvas created',
  })
  .input(CanvasRestApiPostSchema)
  .output(z.object({ id: z.number().exactOptional(), uuid: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1Canvas = os
  .route({
    method: 'DELETE',
    path: '/api/v1/canvas/',
    tags: ['Canvases'],
    summary: 'Delete canvases',
    successDescription: 'Canvases deleted',
  })
  .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CanvasInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/canvas/_info',
    tags: ['Canvases'],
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

export const getApiV1CanvasDraft = os
  .route({
    method: 'GET',
    path: '/api/v1/canvas/draft',
    tags: ['Canvases'],
    summary: 'Get a canvas draft',
    successDescription: "The draft's definition, revisions and resolved layout",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CanvasDraft = os
  .route({
    method: 'DELETE',
    path: '/api/v1/canvas/draft',
    tags: ['Canvases'],
    summary: 'Delete a canvas draft',
    successDescription: 'Deleted',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1CanvasDraft = os
  .route({
    method: 'PATCH',
    path: '/api/v1/canvas/draft',
    tags: ['Canvases'],
    summary: 'Apply operations to a canvas draft',
    description:
      "Operations on the canvas definition, validated in full and applied to the draft only; the canvas changes when the draft is committed. `revision` must be the draft's current revision.",
    successDescription: 'The draft after the write',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CanvasDraftCommit = os
  .route({
    method: 'POST',
    path: '/api/v1/canvas/draft/commit',
    tags: ['Canvases'],
    summary: 'Commit a canvas draft',
    description:
      "Replays the draft's operations on the canvas and deletes the draft. Rejected with 409 for a stale draft revision, or if the canvas or a widget the draft changed was saved since the draft started. An empty draft closes without a write and returns the published revision observed by the command.",
    successDescription: 'The canvas revision after the commit',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CanvasDraftRedo = os
  .route({
    method: 'POST',
    path: '/api/v1/canvas/draft/redo',
    tags: ['Canvases'],
    summary: 'Redo the last undone change to a canvas draft',
    description:
      'Reapplies the request undo last removed. Any new change to the draft discards what was undone, so this does nothing once the draft has moved on in another direction.',
    successDescription: 'The draft after the step, as the definition response',
  })
  .input(z.object({ revision: z.int() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CanvasDraftUndo = os
  .route({
    method: 'POST',
    path: '/api/v1/canvas/draft/undo',
    tags: ['Canvases'],
    summary: 'Undo the last change to a canvas draft',
    description:
      "Takes the operations of the most recent request off the draft and rebuilds it from the rest, one request at a time. A request that changed only a widget's props is a step like any other. Does nothing when there is nothing to undo. Rejected with 409 if the draft moved on, or if the canvas has changed since the draft started, which a rebuild cannot replay against.",
    successDescription: 'The draft after the step, as the definition response',
  })
  .input(z.object({ revision: z.int() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CanvasRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/api/v1/canvas/related/{column_name}',
    tags: ['Canvases'],
    summary: 'Get related fields data',
    successDescription: 'Related column data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
  .output(RelatedResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CanvasSchema = os
  .route({
    method: 'GET',
    path: '/api/v1/canvas/schema',
    tags: ['Canvases'],
    summary: 'Get the canvas definition schema and widget behavior',
    description:
      "JSON Schemas for the definition, its operations and grid placement, plus how each registered widget takes part in a canvas: nesting, child layout and filter roles. A widget's props schema is served by the widget API.",
    successDescription: 'The canvas contract',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CanvasIdOrUuidDefinition = os
  .route({
    method: 'GET',
    path: '/api/v1/canvas/{id_or_uuid}/definition',
    tags: ['Canvases'],
    summary: "Get a canvas' definition",
    successDescription: 'The definition, its revision and resolved filter scopes',
  })
  .input(z.object({ id_or_uuid: z.string().meta({ description: 'The canvas id or UUID' }) }))
  .output(
    z.object({
      result: z
        .object({
          canEdit: z
            .boolean()
            .meta({ description: 'Whether the current user may apply operations to this canvas' })
            .exactOptional(),
          childOrder: z
            .object({})
            .meta({
              description:
                'The children of each grid in reading order, keyed by the container node id, with the root grid under the key root. Reading order decides which widget yields to which, and placing a widget rewrites it',
            })
            .exactOptional(),
          chromeRows: z
            .object({})
            .meta({
              description:
                'The rows each container keeps above its grid for its own chrome, for a client that previews a drop and has to grow the container the way the write will',
            })
            .exactOptional(),
          crossFilterScopes: z
            .object({})
            .meta({
              description:
                'The node ids each cross-filter source drives; empty while cross-filters are turned off',
            })
            .exactOptional(),
          customizationScopes: z
            .object({})
            .meta({ description: 'The node ids each customization drives' })
            .exactOptional(),
          definition: z.object({}).exactOptional(),
          eventScopes: z
            .object({})
            .meta({
              description:
                "The node ids each node's events of any other kind reach: its auto scope",
            })
            .exactOptional(),
          filterScopes: z
            .object({})
            .meta({
              description:
                "The node ids each filter drives, resolved from the tree and the definition's scope overrides",
            })
            .exactOptional(),
          gridColumns: z
            .object({})
            .meta({ description: 'The column count of each grid container' })
            .exactOptional(),
          layoutConstraints: z
            .object({})
            .meta({
              description:
                "The span limits each node's widget declares, for a client that lets the user resize",
            })
            .exactOptional(),
          layouts: z
            .object({})
            .meta({
              description:
                'The stored layout of every node on a grid, which placement is resolved from, for a client that previews a drag before writing it',
            })
            .exactOptional(),
          placements: z
            .object({})
            .meta({
              description:
                'Resolved grid position of every node on a grid, auto-placed nodes included',
            })
            .exactOptional(),
          revision: z.int().exactOptional(),
          titles: z
            .object({})
            .meta({
              description:
                'The title shown above each placement of a widget entity: its name, unless the widget labels itself',
            })
            .exactOptional(),
          version: z.int().exactOptional(),
          widgetTypes: z
            .object({})
            .meta({ description: 'The widget type of each resolvable node' })
            .exactOptional(),
          widgets: z
            .object({})
            .meta({
              description:
                'The widgets placements hold by UUID, with their widgetType, schemaVersion, name and props',
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CanvasIdOrUuidDefinitionChanges = os
  .route({
    method: 'GET',
    path: '/api/v1/canvas/{id_or_uuid}/definition/changes',
    tags: ['Canvases'],
    summary: "Get a canvas' definition changes since a revision",
    description:
      'Returns every operation applied after `since`, grouped by revision. Responds 409 with `stale` when `since` predates the retained operation log; the client should reload the whole definition.',
    successDescription: 'Operations applied since the given revision',
  })
  .input(
    z.object({
      id_or_uuid: z.string().meta({ description: 'The canvas id or UUID' }),
      since: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CanvasIdOrUuidDraft = os
  .route({
    method: 'POST',
    path: '/api/v1/canvas/{id_or_uuid}/draft',
    tags: ['Canvases'],
    summary: 'Start a private draft of a canvas',
    description:
      "Copies the canvas's current definition into a draft only the caller can see. Send the returned token in the `X-Canvas-Draft` header to read, change, commit or delete the draft; it never goes in a URL.",
    successStatus: 201,
    successDescription: "The draft's token and revisions",
  })
  .input(z.object({ id_or_uuid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CanvasIdOrUuidPlacementPlacementIdData = os
  .route({
    method: 'POST',
    path: '/api/v1/canvas/{id_or_uuid}/placement/{placement_id}/data',
    tags: ['Canvases'],
    summary: "Get a placement's data",
    description:
      "Runs the query the placement's stored `dataBinding` describes, as the caller, narrowed by `runtime_filters` on the binding's dataset. With the `X-Canvas-Draft` header, reads the placement from the caller's draft of this canvas; with `X-Canvas-Version`, from that version of it, which only its editors can read. Each dataset includes the query that ran when the caller can view queries.",
    successDescription: "The placement's datasets",
  })
  .input(
    z.object({
      id_or_uuid: z.string().meta({ description: 'The canvas id or UUID' }),
      placement_id: z.string(),
      runtime_filters: z.array(z.xor([z.any(), z.any()])).exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z
        .object({
          datasets: z
            .array(
              z.object({
                inline_data: z.array(z.object({})).exactOptional(),
                language: z.string().exactOptional(),
                name: z.string().exactOptional(),
                query: z.string().exactOptional(),
                row_count: z.int().exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CanvasPk = os
  .route({
    method: 'GET',
    path: '/api/v1/canvas/{pk}',
    tags: ['Canvases'],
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
      result: CanvasRestApiGetSchema.exactOptional(),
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

export const putApiV1CanvasPk = os
  .route({
    method: 'PUT',
    path: '/api/v1/canvas/{pk}',
    tags: ['Canvases'],
    summary: "Update a canvas' title, description and sharing",
    successDescription: 'Canvas updated',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      certification_details: z
        .string()
        .nullable()
        .meta({ description: 'Details of the certification.' })
        .exactOptional(),
      certified_by: z
        .string()
        .nullable()
        .meta({ description: 'Person or group that has certified this canvas.' })
        .exactOptional(),
      css: z
        .string()
        .nullable()
        .meta({ description: 'Custom CSS applied to the canvas page.' })
        .exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({ description: 'What the canvas shows, for readers and agents.' })
        .exactOptional(),
      editors: z
        .array(
          z
            .int()
            .meta({
              description:
                'Subject ids (users, roles or groups) that can edit the canvas. Defaults to the creating user.',
            }),
        )
        .exactOptional(),
      external_url: z
        .string()
        .nullable()
        .meta({ description: 'Where the canvas is managed when managed externally.' })
        .exactOptional(),
      is_managed_externally: z.boolean().nullable().exactOptional(),
      slug: z
        .string()
        .regex(/^(?!\d+$)(?!list$)[\w-]+$/)
        .min(1)
        .max(255)
        .nullable()
        .meta({
          description:
            "Readable key for the canvas URL, e.g. /canvas/sales-overview/. Unique, not all digits, and not 'list'.",
        })
        .exactOptional(),
      theme_id: z
        .int()
        .nullable()
        .meta({ description: 'Theme applied to the canvas; the default theme when unset.' })
        .exactOptional(),
      title: z.string().min(1).max(500).meta({ description: "The canvas' title." }).exactOptional(),
      viewers: z
        .array(
          z
            .int()
            .meta({
              description: 'Subject ids (users, roles or groups) that can view the canvas.',
            }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CanvasPk = os
  .route({
    method: 'DELETE',
    path: '/api/v1/canvas/{pk}',
    tags: ['Canvases'],
    summary: 'Delete a canvas',
    description:
      'Deletes the canvas and its operation log. The widgets it placed are separate entities and are not deleted.',
    successDescription: 'Canvas deleted',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CanvasUuidStrVersions = os
  .route({
    method: 'GET',
    path: '/api/v1/canvas/{uuid_str}/versions/',
    tags: ['Canvases'],
    summary: 'List the saved versions of a canvas',
    description:
      "Every save of the canvas (a draft commit, a metadata update or a restore) is a version. Only the canvas' editors can read them.",
    successDescription: 'Version history ordered by oldest first',
  })
  .input(z.object({ uuid_str: z.uuid() }))
  .output(
    z.object({
      count: z.int().exactOptional(),
      result: z.array(VersionListItemSchemaSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CanvasUuidStrVersionsVersionUuidStr = os
  .route({
    method: 'GET',
    path: '/api/v1/canvas/{uuid_str}/versions/{version_uuid_str}/',
    tags: ['Canvases'],
    summary: 'Read-only snapshot of a canvas at a given version',
    successDescription:
      "The canvas' fields at the version, its definition rendered like the definition route's response under `rendered`, and a `_version` block with the version's metadata. Widgets placed by UUID are rendered with their current content; placements of widgets deleted since, or that the canvas no longer places and the caller may not place, are left out and listed in `skippedPlacements`.",
  })
  .input(z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() }))
  .output(
    z.object({
      result: z
        .object({
          _version: VersionListItemSchemaSchema.exactOptional(),
          rendered: z.object({}).exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CanvasUuidStrVersionsVersionUuidStrRestore = os
  .route({
    method: 'POST',
    path: '/api/v1/canvas/{uuid_str}/versions/{version_uuid_str}/restore',
    tags: ['Canvases'],
    summary: "Make an earlier version the canvas' latest one",
    description:
      'The restore is a new save, so no history is lost. Placements of widgets deleted since the version, or that the caller may not place, are left out and listed in `skippedPlacements`. Open drafts of the canvas can no longer be committed.',
    successDescription: "The canvas' revision after the restore",
  })
  .input(z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() }))
  .output(
    z.object({
      result: z
        .object({
          revision: z.int().exactOptional(),
          skippedPlacements: z.array(z.string()).exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Chart = os
  .route({
    method: 'GET',
    path: '/api/v1/chart/',
    tags: ['Charts'],
    summary: 'Get a list of charts',
    description:
      'Gets a list of charts, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
    successDescription: 'Charts',
  })
  .input(z.object({ q: ChartGetListSchemaSchema.exactOptional() }))
  .output(
    z.object({
      count: z.int().exactOptional(),
      ids: z.array(z.int()).exactOptional(),
      result: z
        .array(
          z.intersection(
            ChartRestApiGetListSchema,
            z.object({
              dashboards: z
                .array(
                  z.object({
                    archived: z
                      .boolean()
                      .meta({
                        description:
                          'Present when archived dashboard expansion is enabled for the request. True for archived dashboards; false for live ones.',
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Chart = os
  .route({
    method: 'POST',
    path: '/api/v1/chart/',
    tags: ['Charts'],
    summary: 'Create a new chart',
    successStatus: 201,
    successDescription: 'Chart added',
  })
  .input(ChartRestApiPostSchema)
  .output(
    z.object({ id: z.number().exactOptional(), result: ChartRestApiPostSchema.exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1Chart = os
  .route({
    method: 'DELETE',
    path: '/api/v1/chart/',
    tags: ['Charts'],
    summary:
      'Bulk delete charts (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise)',
    successDescription: 'Charts bulk delete',
  })
  .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChartInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/chart/_info',
    tags: ['Charts'],
    summary: 'Get metadata information about this API resource',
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

export const postApiV1ChartData = os
  .route({
    method: 'POST',
    path: '/api/v1/chart/data',
    tags: ['Charts'],
    summary: 'Return payload data response for the given query',
    description:
      'Takes a query context constructed in the client and returns payload data response for the given query.',
    successDescription: 'Query result',
  })
  .input(ChartDataQueryContextSchemaSchema)
  .output(ChartDataResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChartDataStop = os
  .route({
    method: 'POST',
    path: '/api/v1/chart/data/stop',
    tags: ['Charts'],
    summary: 'Cancel a running chart-data query',
    description:
      "Cancels the warehouse query started by a chart-data request that carried the given `client_id`, for databases whose engine supports query cancellation. The `client_id` is resolved only within the requesting user's own in-flight queries, so it cannot be used to reach another user's query.",
    successDescription: 'Cancellation outcome',
  })
  .input(ChartDataStopSchemaSchema)
  .output(
    z.object({
      result: z
        .object({
          stopped: z
            .boolean()
            .meta({
              description:
                'Whether the engine reported the query cancelled. False when there was no such in-flight query for this user, or the engine could not cancel it.',
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChartExport = os
  .route({
    method: 'GET',
    path: '/api/v1/chart/export/',
    tags: ['Charts'],
    summary: 'Download multiple charts as YAML files',
    successDescription: 'A zip file with chart(s), dataset(s) and database(s) as YAML',
  })
  .input(z.object({ q: GetExportIdsSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChartFavoriteStatus = os
  .route({
    method: 'GET',
    path: '/api/v1/chart/favorite_status/',
    tags: ['Charts'],
    summary: 'Check favorited charts for current user',
    successDescription: 'None',
  })
  .input(z.object({ q: GetFavStarIdsSchemaSchema.exactOptional() }))
  .output(GetFavStarIdsSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChartImport = os
  .route({
    method: 'POST',
    path: '/api/v1/chart/import/',
    tags: ['Charts'],
    summary: 'Import chart(s) with associated datasets and databases',
    successDescription: 'Chart import result',
  })
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChartRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/api/v1/chart/related/{column_name}',
    tags: ['Charts'],
    summary: 'Get related fields data',
    description:
      'Get a list of all possible related entities for a chart. Use `editors` as the `column_name` parameter',
    successDescription: 'Related column data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
  .output(RelatedResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ChartWarmUpCache = os
  .route({
    method: 'PUT',
    path: '/api/v1/chart/warm_up_cache',
    tags: ['Charts'],
    summary: 'Warm up the cache for the chart',
    description:
      'Warms up the cache for the chart. Note for slices a force refresh occurs. In terms of the `extra_filters` these can be obtained from records in the JSON encoded `logs.json` column associated with the `explore` action.',
    successDescription: "Each chart's warmup status",
  })
  .input(ChartCacheWarmUpRequestSchemaSchema)
  .output(ChartCacheWarmUpResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChartIdOrUuid = os
  .route({
    method: 'GET',
    path: '/api/v1/chart/{id_or_uuid}',
    tags: ['Charts'],
    summary: 'Get a chart detail information',
    description: 'Get a chart',
    successDescription: 'Chart',
  })
  .input(z.object({ id_or_uuid: z.string() }))
  .output(z.object({ result: ChartGetResponseSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ChartPk = os
  .route({
    method: 'PUT',
    path: '/api/v1/chart/{pk}',
    tags: ['Charts'],
    summary: 'Update a chart',
    successDescription: 'Chart changed',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cache_timeout: z
        .int()
        .nullable()
        .meta({
          description:
            'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
        })
        .exactOptional(),
      certification_details: z
        .string()
        .nullable()
        .meta({ description: 'Details of the certification' })
        .exactOptional(),
      certified_by: z
        .string()
        .nullable()
        .meta({ description: 'Person or group that has certified this chart' })
        .exactOptional(),
      dashboards: z
        .array(z.int().meta({ description: 'A list of dashboards to include this new chart to.' }))
        .exactOptional(),
      datasource_id: z
        .int()
        .nullable()
        .meta({
          description:
            'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
        })
        .exactOptional(),
      datasource_type: z
        .enum(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'])
        .nullable()
        .meta({ description: 'The type of dataset/datasource identified on `datasource_id`.' })
        .exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({ description: 'A description of the chart propose.' })
        .exactOptional(),
      editors: z
        .array(
          z
            .xor([
              z.int().meta({ description: 'Subject ID, not a user ID.' }),
              z.strictObject({
                id: z.int().min(1),
                type: z.enum(['user', 'role', 'group', 'subject']),
              }),
            ])
            .meta({
              description: 'Subject IDs or explicit principal references that can alter the chart.',
            }),
        )
        .exactOptional(),
      external_url: z.string().nullable().exactOptional(),
      is_managed_externally: z.boolean().nullable().exactOptional(),
      normalization_changes: z
        .array(
          z.object({
            control: z.string().max(256),
            from_present: z.boolean(),
            from_value: z.any().exactOptional(),
            to_present: z.boolean(),
            to_value: z.any().exactOptional(),
          }),
        )
        .max(256)
        .nullable()
        .meta({
          description:
            'Optional advisory Explore hydration transitions used only to remove exact automatic normalization changes from human-readable version history. Invalid metadata is ignored.',
          writeOnly: true,
        })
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
      query_context_generation: z
        .boolean()
        .nullable()
        .meta({
          description:
            'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
        })
        .exactOptional(),
      slice_name: z
        .string()
        .min(0)
        .max(250)
        .nullable()
        .meta({ description: 'The name of the chart.' })
        .exactOptional(),
      tags: z
        .array(z.int().meta({ description: 'Tags to be associated with the chart' }))
        .exactOptional(),
      uuid: z.uuid().nullable().exactOptional(),
      viewers: z
        .array(
          z
            .xor([
              z.int().meta({ description: 'Subject ID, not a user ID.' }),
              z.strictObject({
                id: z.int().min(1),
                type: z.enum(['user', 'role', 'group', 'subject']),
              }),
            ])
            .meta({
              description: 'Subject IDs or explicit principal references that can view the chart.',
            }),
        )
        .exactOptional(),
      viz_type: z
        .string()
        .min(0)
        .max(250)
        .nullable()
        .meta({
          description: 'The type of chart visualization used.',
          examples: [['bar', 'area', 'table']],
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z.number().exactOptional(),
      new_transaction_id: z
        .int()
        .nullable()
        .meta({
          description:
            'Continuum transaction_id of the live row after this update. Differs from old_transaction_id when the update produced a new version row.',
        })
        .exactOptional(),
      new_version: z
        .int()
        .nullable()
        .meta({
          description:
            '0-based version_number of the newly-live row after this update. Can equal old_version when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
        })
        .exactOptional(),
      new_version_uuid: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
        })
        .exactOptional(),
      old_transaction_id: z
        .int()
        .nullable()
        .meta({
          description:
            'Continuum transaction_id of the live row before this update. Stable across pruning.',
        })
        .exactOptional(),
      old_version: z
        .int()
        .nullable()
        .meta({
          description:
            '0-based version_number of the live row before this update. Unstable under retention pruning — see old_transaction_id for a stable identifier.',
        })
        .exactOptional(),
      old_version_uuid: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the entity has no version rows yet.',
        })
        .exactOptional(),
      result: ChartRestApiPutSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ChartPk = os
  .route({
    method: 'DELETE',
    path: '/api/v1/chart/{pk}',
    tags: ['Charts'],
    summary:
      'Delete a chart (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise)',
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

export const getApiV1ChartPkCacheScreenshot = os
  .route({
    method: 'GET',
    path: '/api/v1/chart/{pk}/cache_screenshot/',
    tags: ['Charts'],
    summary: 'Compute and cache a screenshot',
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

export const getApiV1ChartPkData = os
  .route({
    method: 'GET',
    path: '/api/v1/chart/{pk}/data/',
    tags: ['Charts'],
    summary: 'Return payload data response for a chart',
    description:
      "Takes a chart ID and uses the query context stored when the chart was saved to return payload data response. When filters_dashboard_id is provided, the chart's compiled SQL includes in scope dashboard filter default values.",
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
      force: z.stringbool().exactOptional(),
      filters_dashboard_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(ChartDataResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChartPkDeckLayers = os
  .route({
    method: 'GET',
    path: '/api/v1/chart/{pk}/deck_layers/',
    tags: ['Charts'],
    summary: 'Get the sub-layer charts declared by a deck.gl Multiple Layers chart',
    description:
      'Multiple Layers charts (viz_type "deck_multi") reference other saved charts as layers via their `deck_slices` config, but those layer charts typically sit on no dashboard of their own, so a per-layer `GET /api/v1/chart/<id>` can 404 for a principal (e.g. an embedded guest) who is only entitled to the container. This endpoint gates on the container chart and resolves the layers it declares, mirroring the access the legacy explore_json pipeline granted server-side.',
    successDescription: "The container's declared layer charts",
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(
    z.object({
      result: z
        .array(
          z.object({
            datasource_id: z.int().exactOptional(),
            datasource_type: z.string().exactOptional(),
            params: z.string().exactOptional(),
            slice_id: z.int().exactOptional(),
            viz_type: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChartPkFavorites = os
  .route({
    method: 'POST',
    path: '/api/v1/chart/{pk}/favorites/',
    tags: ['Charts'],
    summary: 'Mark the chart as favorite for the current user',
    successDescription: 'Chart added to favorites',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ result: z.object({}).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ChartPkFavorites = os
  .route({
    method: 'DELETE',
    path: '/api/v1/chart/{pk}/favorites/',
    tags: ['Charts'],
    summary: 'Remove the chart from the user favorite list',
    successDescription: 'Chart removed from favorites',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ result: z.object({}).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChartPkScreenshotDigest = os
  .route({
    method: 'GET',
    path: '/api/v1/chart/{pk}/screenshot/{digest}/',
    tags: ['Charts'],
    summary: 'Get a computed screenshot from cache',
    successDescription: 'Chart screenshot image',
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

export const getApiV1ChartPkThumbnailDigest = os
  .route({
    method: 'GET',
    path: '/api/v1/chart/{pk}/thumbnail/{digest}/',
    tags: ['Charts'],
    summary: 'Get chart thumbnail',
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

export const getApiV1ChartUuidStrActivity = os
  .route({
    method: 'GET',
    path: '/api/v1/chart/{uuid_str}/activity/',
    tags: ['Charts'],
    summary: 'Activity stream — chart own edits + datasets the chart pointed at during association',
    successDescription: 'Activity stream ordered newest-first',
  })
  .input(
    z.object({
      uuid_str: z.uuid(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      until: z.iso.datetime({ offset: true }).exactOptional(),
      include: z.enum(['self', 'related', 'all']).default('all').exactOptional(),
      q: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(ActivityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChartUuidStrVersions = os
  .route({
    method: 'GET',
    path: '/api/v1/chart/{uuid_str}/versions/',
    tags: ['Charts'],
    summary: 'Return the version history for a chart',
    successDescription: 'Version history ordered by oldest first',
  })
  .input(z.object({ uuid_str: z.uuid() }))
  .output(
    z.object({
      count: z.int().exactOptional(),
      result: z.array(VersionListItemSchemaSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChartUuidStrVersionsVersionUuidStr = os
  .route({
    method: 'GET',
    path: '/api/v1/chart/{uuid_str}/versions/{version_uuid_str}/',
    tags: ['Charts'],
    summary: 'Read-only snapshot of the chart at a given version',
    successDescription: 'Snapshot of the chart at the target version',
  })
  .input(z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() }))
  .output(
    z.object({
      result: z
        .object({ _version: VersionListItemSchemaSchema.exactOptional() })
        .meta({
          description:
            "The chart's scalar fields at the target version (entity-specific keys), plus a `_version` block with the version-level metadata.",
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChartUuidStrVersionsVersionUuidStrRestore = os
  .route({
    method: 'POST',
    path: '/api/v1/chart/{uuid_str}/versions/{version_uuid_str}/restore',
    tags: ['Charts'],
    summary: 'Revert a chart to an earlier version (non-destructive)',
    successDescription: 'Chart was restored',
  })
  .input(z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChartUuidPurge = os
  .route({
    method: 'POST',
    path: '/api/v1/chart/{uuid}/purge',
    tags: ['Charts'],
    summary: 'Permanently delete a soft-deleted chart',
    description:
      'Irreversibly remove an archived chart and its dependents. Limited to owners and admins (same audience as restore).',
    successDescription: 'Chart permanently deleted',
  })
  .input(z.object({ uuid: z.uuid() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChartUuidRestore = os
  .route({
    method: 'POST',
    path: '/api/v1/chart/{uuid}/restore',
    tags: ['Charts'],
    summary: 'Restore a soft-deleted chart',
    successDescription: 'Chart restored',
  })
  .input(z.object({ uuid: z.uuid() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CssTemplate = os
  .route({
    method: 'GET',
    path: '/api/v1/css_template/',
    tags: ['CSS Templates'],
    summary: 'Get a list of CSS templates',
    description:
      'Gets a list of CSS templates, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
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
        .array(CssTemplateRestApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CssTemplate = os
  .route({
    method: 'POST',
    path: '/api/v1/css_template/',
    tags: ['CSS Templates'],
    summary: 'Create a CSS template',
    successStatus: 201,
    successDescription: 'Item inserted',
  })
  .input(CssTemplateRestApiPostSchema)
  .output(
    z.object({
      id: z.string().exactOptional(),
      result: CssTemplateRestApiPostSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CssTemplate = os
  .route({
    method: 'DELETE',
    path: '/api/v1/css_template/',
    tags: ['CSS Templates'],
    summary: 'Bulk delete CSS templates',
    successDescription: 'CSS templates bulk delete',
  })
  .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CssTemplateInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/css_template/_info',
    tags: ['CSS Templates'],
    summary: 'Get metadata information about this API resource',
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

export const getApiV1CssTemplateRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/api/v1/css_template/related/{column_name}',
    tags: ['CSS Templates'],
    summary: 'Get related fields data',
    successDescription: 'Related column data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
  .output(RelatedResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CssTemplatePk = os
  .route({
    method: 'GET',
    path: '/api/v1/css_template/{pk}',
    tags: ['CSS Templates'],
    summary: 'Get a CSS template',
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
      result: CssTemplateRestApiGetSchema.exactOptional(),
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

export const putApiV1CssTemplatePk = os
  .route({
    method: 'PUT',
    path: '/api/v1/css_template/{pk}',
    tags: ['CSS Templates'],
    summary: 'Update a CSS template',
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
  .output(z.object({ result: CssTemplateRestApiPutSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CssTemplatePk = os
  .route({
    method: 'DELETE',
    path: '/api/v1/css_template/{pk}',
    tags: ['CSS Templates'],
    summary: 'Delete a CSS template',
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
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Dashboard = os
  .route({
    method: 'GET',
    path: '/api/v1/dashboard/',
    tags: ['Dashboards'],
    summary: 'Get a list of dashboards',
    description:
      'Gets a list of dashboards, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
    successDescription: 'Dashboards',
  })
  .input(z.object({ q: GetListSchemaSchema.exactOptional() }))
  .output(
    z.object({
      count: z.int().exactOptional(),
      ids: z.array(z.int()).exactOptional(),
      result: z.array(DashboardRestApiGetListSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Dashboard = os
  .route({
    method: 'POST',
    path: '/api/v1/dashboard/',
    tags: ['Dashboards'],
    summary: 'Create a new dashboard',
    successStatus: 201,
    successDescription: 'Dashboard added',
  })
  .input(DashboardRestApiPostSchema)
  .output(
    z.object({
      id: z.number().exactOptional(),
      result: DashboardRestApiPostSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1Dashboard = os
  .route({
    method: 'DELETE',
    path: '/api/v1/dashboard/',
    tags: ['Dashboards'],
    summary:
      'Bulk delete dashboards (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise)',
    successDescription: 'Dashboard bulk delete',
  })
  .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DashboardInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/dashboard/_info',
    tags: ['Dashboards'],
    summary: 'Get metadata information about this API resource',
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

export const getApiV1DashboardExport = os
  .route({
    method: 'GET',
    path: '/api/v1/dashboard/export/',
    tags: ['Dashboards'],
    summary: 'Download multiple dashboards as YAML files',
    successDescription: 'Dashboard export',
  })
  .input(z.object({ q: GetExportIdsSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DashboardExportXlsxDownloadJobId = os
  .route({
    method: 'GET',
    path: '/api/v1/dashboard/export_xlsx/download/{job_id}/',
    tags: ['Dashboards'],
    summary: 'Download a completed dashboard Excel export',
    description:
      "Intentionally requires no login: the unguessable job_id, emailed only to the original requester (or handed to their own session via export_xlsx_status), is the credential. The dashboard access check already ran once, when the export was requested -- see security_manager.raise_for_access in export_xlsx. The file streams through Superset with the deployment's own storage credentials instead of redirecting to a signed storage URL, so it works for ambient identities that cannot sign (e.g. workload identity federation) and never mints a bearer URL Superset cannot observe or revoke.",
    successDescription: 'The .xlsx file as an attachment',
  })
  .input(z.object({ job_id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DashboardExportXlsxStatusJobId = os
  .route({
    method: 'GET',
    path: '/api/v1/dashboard/export_xlsx/status/{job_id}/',
    tags: ['Dashboards'],
    summary: 'Poll the status of a dashboard Excel export job',
    description:
      'For a session with no email address to be notified at (e.g. an embedded/guest session), the frontend polls this endpoint with the job_id from the export_xlsx response instead of waiting for an email. Behind the same @protect() as the export request itself, unlike the login-free download_xlsx stream (which also has to work when clicked from a plain email link, possibly with no active session at all).',
    successDescription:
      'Job status: {"status": "pending"} while queued, {"status": "running"} once a worker has started executing, {"status": "ready", "download_url": "..."} once the file is available, or {"status": "error", "message": "..."} if the export failed.',
  })
  .input(z.object({ job_id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DashboardFavoriteStatus = os
  .route({
    method: 'GET',
    path: '/api/v1/dashboard/favorite_status/',
    tags: ['Dashboards'],
    summary: 'Check favorited dashboards for current user',
    successDescription: 'None',
  })
  .input(z.object({ q: GetFavStarIdsSchemaSchema.exactOptional() }))
  .output(GetFavStarIdsSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DashboardImport = os
  .route({
    method: 'POST',
    path: '/api/v1/dashboard/import/',
    tags: ['Dashboards'],
    summary: 'Import dashboard(s) with associated charts/datasets/databases',
    successDescription: 'Dashboard import result',
  })
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DashboardPermalinkKey = os
  .route({
    method: 'GET',
    path: '/api/v1/dashboard/permalink/{key}',
    tags: ['Dashboard Permanent Link'],
    summary: "Get dashboard's permanent link state",
    successDescription: 'Returns the stored state.',
  })
  .input(z.object({ key: z.string() }))
  .output(
    z.object({ state: z.object({}).meta({ description: 'The stored state' }).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DashboardRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/api/v1/dashboard/related/{column_name}',
    tags: ['Dashboards'],
    summary: 'Get related fields data',
    description: 'Get a list of all possible related entities for a dashboard',
    successDescription: 'Related column data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
  .output(RelatedResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DashboardIdOrSlug = os
  .route({
    method: 'GET',
    path: '/api/v1/dashboard/{id_or_slug}',
    tags: ['Dashboards'],
    summary: 'Get a dashboard detail information',
    successDescription: 'Dashboard',
  })
  .input(z.object({ id_or_slug: z.string(), q: GetItemSchemaSchema.exactOptional() }))
  .output(z.object({ result: DashboardGetResponseSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DashboardIdOrSlugCharts = os
  .route({
    method: 'GET',
    path: '/api/v1/dashboard/{id_or_slug}/charts',
    tags: ['Dashboards'],
    summary: "Get a dashboard's chart definitions.",
    successDescription: 'Dashboard chart definitions',
  })
  .input(z.object({ id_or_slug: z.string() }))
  .output(z.object({ result: z.array(ChartEntityResponseSchemaSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DashboardIdOrSlugCopy = os
  .route({
    method: 'POST',
    path: '/api/v1/dashboard/{id_or_slug}/copy/',
    tags: ['Dashboards'],
    summary: 'Create a copy of an existing dashboard',
    description:
      'Settings merge with the source by default. Set replace_metadata to true to use json_metadata as complete settings, as for a version fork. Chart-specific settings are pruned and remapped in both modes.',
    successDescription: 'Id of new dashboard and last modified time',
  })
  .input(
    z.object({
      id_or_slug: z.string(),
      css: z.string().meta({ description: 'Override CSS for the dashboard.' }).exactOptional(),
      dashboard_title: z
        .string()
        .min(0)
        .max(500)
        .nullable()
        .meta({ description: 'A title for the dashboard.' })
        .exactOptional(),
      duplicate_slices: z
        .boolean()
        .meta({ description: 'Whether or not to also copy all charts on the dashboard' })
        .exactOptional(),
      json_metadata: z
        .string()
        .meta({
          description:
            'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
        }),
      replace_metadata: z
        .boolean()
        .default(false)
        .meta({
          description:
            "Use json_metadata as the complete copy settings instead of merging with the source dashboard's settings. Defaults to false. Chart-specific settings are pruned and remapped in both modes.",
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({ id: z.number().exactOptional(), last_modified_time: z.number().exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DashboardIdOrSlugDatasets = os
  .route({
    method: 'GET',
    path: '/api/v1/dashboard/{id_or_slug}/datasets',
    tags: ['Dashboards'],
    summary: "Get dashboard's datasets",
    description:
      "Returns a list of a dashboard's datasets. Each dataset includes only the information necessary to render the dashboard's charts.",
    successDescription: 'Dashboard dataset definitions',
  })
  .input(z.object({ id_or_slug: z.string() }))
  .output(z.object({ result: z.array(DashboardDatasetSchemaSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DashboardIdOrSlugEmbedded = os
  .route({
    method: 'GET',
    path: '/api/v1/dashboard/{id_or_slug}/embedded',
    tags: ['Dashboards'],
    summary: "Get the dashboard's embedded configuration",
    successDescription: 'Result contains the embedded dashboard config',
  })
  .input(z.object({ id_or_slug: z.string() }))
  .output(z.object({ result: EmbeddedDashboardResponseSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DashboardIdOrSlugEmbedded = os
  .route({
    method: 'POST',
    path: '/api/v1/dashboard/{id_or_slug}/embedded',
    tags: ['Dashboards'],
    summary: "Set a dashboard's embedded configuration",
    successDescription: 'Successfully set the configuration',
  })
  .input(z.object({ id_or_slug: z.string(), allowed_domains: z.array(z.string()) }))
  .output(z.object({ result: EmbeddedDashboardResponseSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DashboardIdOrSlugEmbedded = os
  .route({
    method: 'PUT',
    path: '/api/v1/dashboard/{id_or_slug}/embedded',
    tags: ['Dashboards'],
    description: "Sets a dashboard's embedded configuration.",
    successDescription: 'Successfully set the configuration',
  })
  .input(z.object({ id_or_slug: z.string(), allowed_domains: z.array(z.string()) }))
  .output(z.object({ result: EmbeddedDashboardResponseSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DashboardIdOrSlugEmbedded = os
  .route({
    method: 'DELETE',
    path: '/api/v1/dashboard/{id_or_slug}/embedded',
    tags: ['Dashboards'],
    summary: "Delete a dashboard's embedded configuration",
    successDescription: 'Successfully removed the configuration',
  })
  .input(z.object({ id_or_slug: z.string() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DashboardIdOrSlugTabs = os
  .route({
    method: 'GET',
    path: '/api/v1/dashboard/{id_or_slug}/tabs',
    tags: ['Dashboards'],
    summary: "Get dashboard's tabs",
    description:
      "Returns a list of a dashboard's tabs and dashboard's nested tree structure for associated tabs.",
    successDescription: 'Dashboard tabs',
  })
  .input(z.object({ id_or_slug: z.string() }))
  .output(z.object({ result: z.object({}).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DashboardPk = os
  .route({
    method: 'PUT',
    path: '/api/v1/dashboard/{pk}',
    tags: ['Dashboards'],
    summary: 'Update a dashboard',
    successDescription: 'Dashboard changed',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      certification_details: z
        .string()
        .nullable()
        .meta({ description: 'Details of the certification' })
        .exactOptional(),
      certified_by: z
        .string()
        .nullable()
        .meta({ description: 'Person or group that has certified this dashboard' })
        .exactOptional(),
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
      description: z
        .string()
        .nullable()
        .meta({ description: 'A description for the dashboard.' })
        .exactOptional(),
      editors: z
        .array(
          z
            .xor([
              z.int().meta({ description: 'Subject ID, not a user ID.' }),
              z.strictObject({
                id: z.int().min(1),
                type: z.enum(['user', 'role', 'group', 'subject']),
              }),
            ])
            .nullable()
            .meta({
              description:
                'Subject IDs or explicit principal references that can alter the dashboard.',
            }),
        )
        .exactOptional(),
      external_url: z.string().nullable().exactOptional(),
      is_managed_externally: z.boolean().nullable().exactOptional(),
      json_metadata: z
        .string()
        .nullable()
        .meta({
          description:
            'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
        })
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
      slug: z
        .string()
        .min(0)
        .max(255)
        .nullable()
        .meta({ description: 'Unique identifying part for the web address of the dashboard.' })
        .exactOptional(),
      tags: z
        .array(z.int().nullable().meta({ description: 'Tags to be associated with the dashboard' }))
        .exactOptional(),
      theme_id: z
        .int()
        .nullable()
        .meta({ description: 'Theme ID for the dashboard' })
        .exactOptional(),
      uuid: z.uuid().nullable().exactOptional(),
      viewers: z
        .array(
          z
            .xor([
              z.int().meta({ description: 'Subject ID, not a user ID.' }),
              z.strictObject({
                id: z.int().min(1),
                type: z.enum(['user', 'role', 'group', 'subject']),
              }),
            ])
            .nullable()
            .meta({
              description:
                'Subject IDs or explicit principal references that can view the dashboard.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z.number().exactOptional(),
      last_modified_time: z.number().exactOptional(),
      new_transaction_id: z
        .int()
        .nullable()
        .meta({
          description:
            'Continuum transaction_id of the live row after this update. Differs from old_transaction_id when the update produced a new version row.',
        })
        .exactOptional(),
      new_version: z
        .int()
        .nullable()
        .meta({
          description:
            '0-based version_number of the newly-live row after this update. Can equal old_version when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
        })
        .exactOptional(),
      new_version_uuid: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
        })
        .exactOptional(),
      old_transaction_id: z
        .int()
        .nullable()
        .meta({
          description:
            'Continuum transaction_id of the live row before this update. Stable across pruning.',
        })
        .exactOptional(),
      old_version: z
        .int()
        .nullable()
        .meta({
          description:
            '0-based version_number of the live row before this update. Unstable under retention pruning — see old_transaction_id for a stable identifier.',
        })
        .exactOptional(),
      old_version_uuid: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the entity has no version rows yet.',
        })
        .exactOptional(),
      result: DashboardRestApiPutSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DashboardPk = os
  .route({
    method: 'DELETE',
    path: '/api/v1/dashboard/{pk}',
    tags: ['Dashboards'],
    summary:
      'Delete a dashboard (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise)',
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
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DashboardPkCacheDashboardScreenshot = os
  .route({
    method: 'POST',
    path: '/api/v1/dashboard/{pk}/cache_dashboard_screenshot/',
    tags: ['Dashboards'],
    summary: 'Compute and cache a screenshot',
    successDescription: 'Existing dashboard screenshot task status',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      activeTabs: z
        .array(z.string())
        .meta({ description: 'A list representing active tabs.' })
        .exactOptional(),
      anchor: z.string().meta({ description: 'A string representing the anchor.' }).exactOptional(),
      dataMask: z
        .record(z.string(), z.any())
        .meta({ description: 'An object representing the data mask.' })
        .exactOptional(),
      urlParams: z
        .array(z.any())
        .meta({ description: 'A list of tuples, each containing two strings.' })
        .exactOptional(),
    }),
  )
  .output(DashboardCacheScreenshotResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DashboardPkChartCustomizations = os
  .route({
    method: 'PUT',
    path: '/api/v1/dashboard/{pk}/chart_customizations',
    tags: ['Dashboards'],
    summary: 'Update chart customizations configuration for a dashboard.',
    successDescription: 'Dashboard chart customizations updated',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      deleted: z.array(z.string()).exactOptional(),
      modified: z.array(z.any()).exactOptional(),
      reordered: z.array(z.string()).exactOptional(),
    }),
  )
  .output(z.object({ result: z.array(z.any()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DashboardPkColors = os
  .route({
    method: 'PUT',
    path: '/api/v1/dashboard/{pk}/colors',
    tags: ['Dashboards'],
    summary: 'Update colors configuration for a dashboard.',
    successDescription: 'Dashboard colors updated',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      mark_updated: z
        .stringbool()
        .meta({ description: 'Whether to update the dashboard changed_on field' })
        .exactOptional(),
      color_namespace: z.string().nullable().exactOptional(),
      color_scheme: z.string().nullable().exactOptional(),
      color_scheme_domain: z.array(z.string()).exactOptional(),
      label_colors: z.object({}).exactOptional(),
      map_label_colors: z.object({}).exactOptional(),
      shared_label_colors: z.array(z.string()).exactOptional(),
    }),
  )
  .output(z.object({ result: z.array(z.any()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DashboardPkExportAsExample = os
  .route({
    method: 'GET',
    path: '/api/v1/dashboard/{pk}/export_as_example/',
    tags: ['Dashboards'],
    summary: 'Export dashboard as example bundle',
    description:
      'Exports a dashboard with its charts and datasets in the example format used by the Superset example loading system. The export includes Parquet data files and YAML configuration files. Charts and native-filter targets that use semantic views are not supported.',
    successDescription: 'Example bundle ZIP file',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      export_data: z.stringbool().default(true).exactOptional(),
      sample_rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DashboardPkExportXlsx = os
  .route({
    method: 'POST',
    path: '/api/v1/dashboard/{pk}/export_xlsx/',
    tags: ['Dashboards'],
    summary: 'Export dashboard chart data to Excel',
    description:
      'Writes each chart to a worksheet. With export storage configured, the work is queued: the requesting user is emailed a download link when they have an address on file, and either way the returned job id can be polled at export_xlsx/status/<job_id>/ for status and, once ready, the download link. Without export storage, eligible data workbooks are returned in the response.',
    successDescription: 'The exported workbook, built during this request',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      active_data_mask: z
        .record(z.string(), z.object({}))
        .meta({
          description:
            'Live dashboard filter state keyed by native filter id, each carrying an extraFormData object.',
        })
        .exactOptional(),
      mode: z
        .enum(['data', 'images'])
        .default('data')
        .meta({
          description:
            "Export mode: 'data' streams each chart's tabular result (default); 'images' embeds non-table charts as rendered images and keeps table charts tabular.",
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DashboardPkFavorites = os
  .route({
    method: 'POST',
    path: '/api/v1/dashboard/{pk}/favorites/',
    tags: ['Dashboards'],
    summary: 'Mark the dashboard as favorite for the current user',
    successDescription: 'Dashboard added to favorites',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ result: z.object({}).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DashboardPkFavorites = os
  .route({
    method: 'DELETE',
    path: '/api/v1/dashboard/{pk}/favorites/',
    tags: ['Dashboards'],
    summary: 'Remove the dashboard from the user favorite list',
    successDescription: 'Dashboard removed from favorites',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ result: z.object({}).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DashboardPkFilterState = os
  .route({
    method: 'POST',
    path: '/api/v1/dashboard/{pk}/filter_state',
    tags: ['Dashboard Filter State'],
    summary: "Create a dashboard's filter state",
    successStatus: 201,
    successDescription: 'The value was stored successfully.',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      tab_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      value: z.string().meta({ description: 'Any type of JSON supported text.' }),
    }),
  )
  .output(
    z.object({
      key: z.string().meta({ description: 'The key to retrieve the value.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DashboardPkFilterStateKey = os
  .route({
    method: 'GET',
    path: '/api/v1/dashboard/{pk}/filter_state/{key}',
    tags: ['Dashboard Filter State'],
    summary: "Get a dashboard's filter state value",
    successDescription: 'Returns the stored value.',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      key: z.string(),
    }),
  )
  .output(
    z.object({
      names: z
        .object({})
        .meta({
          description:
            "A map of native filter id to that filter's human-readable label, for the filter ids present in `value`. Cross-referenced from the dashboard's native filter configuration, since the cached `value` itself has no notion of a filter's label.",
        })
        .exactOptional(),
      value: z.string().meta({ description: 'The stored value' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DashboardPkFilterStateKey = os
  .route({
    method: 'PUT',
    path: '/api/v1/dashboard/{pk}/filter_state/{key}',
    tags: ['Dashboard Filter State'],
    summary: "Update a dashboard's filter state value",
    successDescription: 'The value was stored successfully.',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      key: z.string(),
      tab_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      value: z.string().meta({ description: 'Any type of JSON supported text.' }),
    }),
  )
  .output(
    z.object({
      key: z.string().meta({ description: 'The key to retrieve the value.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DashboardPkFilterStateKey = os
  .route({
    method: 'DELETE',
    path: '/api/v1/dashboard/{pk}/filter_state/{key}',
    tags: ['Dashboard Filter State'],
    summary: "Delete a dashboard's filter state value",
    successDescription: 'Deleted the stored value.',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      key: z.string(),
      tab_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      message: z.string().meta({ description: 'The result of the operation' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DashboardPkFilters = os
  .route({
    method: 'PUT',
    path: '/api/v1/dashboard/{pk}/filters',
    tags: ['Dashboards'],
    summary: 'Update native filters configuration for a dashboard.',
    successDescription: 'Dashboard native filters updated',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      deleted: z.array(z.string()).exactOptional(),
      modified: z.array(z.any()).exactOptional(),
      reordered: z.array(z.string()).exactOptional(),
    }),
  )
  .output(z.object({ result: z.array(z.any()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DashboardPkPermalink = os
  .route({
    method: 'POST',
    path: '/api/v1/dashboard/{pk}/permalink',
    tags: ['Dashboard Permanent Link'],
    summary: "Create a new dashboard's permanent link",
    successStatus: 201,
    successDescription: 'The permanent link was stored successfully.',
  })
  .input(
    z.object({
      pk: z.string(),
      activeTabs: z
        .array(z.string().nullable())
        .nullable()
        .meta({ description: 'Current active dashboard tabs' })
        .exactOptional(),
      anchor: z
        .string()
        .nullable()
        .meta({ description: 'Optional anchor link added to url hash' })
        .exactOptional(),
      chartStates: z
        .object({})
        .nullable()
        .meta({
          description: 'Chart-level state for stateful tables (column order, sorting, filtering)',
        })
        .exactOptional(),
      dataMask: z
        .object({})
        .nullable()
        .meta({ description: 'Data mask used for native filter state' })
        .exactOptional(),
      urlParams: z
        .array(z.any().nullable().meta({ description: 'URL Parameter key-value pair' }))
        .nullable()
        .meta({ description: 'URL Parameters' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      key: z
        .string()
        .meta({ description: 'The key to retrieve the permanent link data.' })
        .exactOptional(),
      url: z.string().meta({ description: 'permanent link.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DashboardPkScreenshotDigest = os
  .route({
    method: 'GET',
    path: '/api/v1/dashboard/{pk}/screenshot/{digest}/',
    tags: ['Dashboards'],
    summary: 'Get a computed screenshot from cache',
    successDescription: 'Dashboard thumbnail image',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      digest: z.string(),
      download_format: z.enum(['png', 'pdf']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DashboardPkThumbnailDigest = os
  .route({
    method: 'GET',
    path: '/api/v1/dashboard/{pk}/thumbnail/{digest}/',
    tags: ['Dashboards'],
    summary: "Get dashboard's thumbnail",
    description: 'Computes async or get already computed dashboard thumbnail from cache.',
    successDescription: 'Dashboard thumbnail image',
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

export const getApiV1DashboardUuidStrActivity = os
  .route({
    method: 'GET',
    path: '/api/v1/dashboard/{uuid_str}/activity/',
    tags: ['Dashboards'],
    summary:
      'Activity stream — dashboard own edits + transitive chart-on-dashboard and dataset-via-chart edits, time-bounded by association windows',
    successDescription: 'Activity stream ordered newest-first',
  })
  .input(
    z.object({
      uuid_str: z.uuid(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      until: z.iso.datetime({ offset: true }).exactOptional(),
      include: z.enum(['self', 'related', 'all']).default('all').exactOptional(),
      q: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(ActivityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DashboardUuidStrVersions = os
  .route({
    method: 'GET',
    path: '/api/v1/dashboard/{uuid_str}/versions/',
    tags: ['Dashboards'],
    summary: 'Return the version history for a dashboard',
    successDescription: 'Version history ordered by oldest first',
  })
  .input(z.object({ uuid_str: z.uuid() }))
  .output(
    z.object({
      count: z.int().exactOptional(),
      result: z.array(VersionListItemSchemaSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DashboardUuidStrVersionsVersionUuidStr = os
  .route({
    method: 'GET',
    path: '/api/v1/dashboard/{uuid_str}/versions/{version_uuid_str}/',
    tags: ['Dashboards'],
    summary: 'Read-only snapshot of the dashboard at a given version',
    successDescription: 'Snapshot of the dashboard at the target version',
  })
  .input(
    z.object({
      uuid_str: z.uuid(),
      version_uuid_str: z.uuid(),
      include_restore_impact: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z
        .object({
          _restore_impact: z
            .object({ removed_chart_count: z.int().min(0).exactOptional() })
            .meta({ description: 'Current membership impact when requested' })
            .exactOptional(),
          _version: VersionListItemSchemaSchema.exactOptional(),
        })
        .meta({
          description:
            "The dashboard's scalar fields at the target version (entity-specific keys), plus a `_version` block with the version-level metadata.",
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DashboardUuidStrVersionsVersionUuidStrRestore = os
  .route({
    method: 'POST',
    path: '/api/v1/dashboard/{uuid_str}/versions/{version_uuid_str}/restore',
    tags: ['Dashboards'],
    summary: 'Revert a dashboard to an earlier version (non-destructive)',
    successDescription: 'Dashboard was restored',
  })
  .input(z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DashboardUuidPurge = os
  .route({
    method: 'POST',
    path: '/api/v1/dashboard/{uuid}/purge',
    tags: ['Dashboards'],
    summary: 'Permanently delete a soft-deleted dashboard',
    description:
      'Irreversibly remove an archived dashboard and its dependents. Limited to owners and admins (same audience as restore).',
    successDescription: 'Dashboard permanently deleted',
  })
  .input(z.object({ uuid: z.uuid() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DashboardUuidRestore = os
  .route({
    method: 'POST',
    path: '/api/v1/dashboard/{uuid}/restore',
    tags: ['Dashboards'],
    summary: 'Restore a soft-deleted dashboard',
    successDescription: 'Dashboard restored',
  })
  .input(z.object({ uuid: z.uuid() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Database = os
  .route({
    method: 'GET',
    path: '/api/v1/database/',
    tags: ['Database'],
    summary: 'Get a list of databases',
    description:
      'Gets a list of databases, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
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
        .array(DatabaseRestApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Database = os
  .route({
    method: 'POST',
    path: '/api/v1/database/',
    tags: ['Database'],
    summary: 'Create a new database',
    successStatus: 201,
    successDescription: 'Database added',
  })
  .input(DatabaseRestApiPostSchema)
  .output(
    z.object({ id: z.number().exactOptional(), result: DatabaseRestApiPostSchema.exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatabaseInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/database/_info',
    tags: ['Database'],
    summary: 'Get metadata information about this API resource',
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

export const getApiV1DatabaseAvailable = os
  .route({
    method: 'GET',
    path: '/api/v1/database/available/',
    tags: ['Database'],
    summary: 'Get names of databases currently available',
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
        engine_information: z
          .object({
            disable_ssh_tunneling: z
              .boolean()
              .meta({ description: 'Whether the engine supports SSH Tunnels' })
              .exactOptional(),
            encrypted_extra_sensitive_fields: z
              .record(z.string(), z.string())
              .meta({
                description: 'JSONPath of each sensitive encrypted_extra field and its label',
              })
              .exactOptional(),
            supports_file_upload: z
              .boolean()
              .meta({ description: 'Whether the engine supports file uploads' })
              .exactOptional(),
          })
          .meta({ description: 'Dict with public properties form the DB Engine' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the database' }).exactOptional(),
        parameters: z
          .object({})
          .meta({ description: 'JSON schema defining the needed parameters' })
          .exactOptional(),
        preferred: z.boolean().meta({ description: 'Is the database preferred?' }).exactOptional(),
        sqlalchemy_uri_placeholder: z
          .string()
          .meta({ description: 'Example placeholder for the SQLAlchemy URI' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatabaseExport = os
  .route({
    method: 'GET',
    path: '/api/v1/database/export/',
    tags: ['Database'],
    summary: 'Download database(s) and associated dataset(s) as a zip file',
    successDescription: 'A zip file with database(s) and dataset(s) as YAML',
  })
  .input(z.object({ q: GetExportIdsSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DatabaseImport = os
  .route({
    method: 'POST',
    path: '/api/v1/database/import/',
    tags: ['Database'],
    summary: 'Import database(s) with associated datasets',
    successDescription: 'Database import result',
  })
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatabaseOauth2 = os
  .route({
    method: 'GET',
    path: '/api/v1/database/oauth2/',
    tags: ['Database'],
    summary: 'Receive personal access tokens from OAuth2',
    description:
      '-> Receive and store personal access tokens from OAuth for user-level authorization',
    successDescription: 'A dummy self-closing HTML page',
  })
  .input(
    z.object({
      state: z.string().exactOptional(),
      code: z.string().exactOptional(),
      scope: z.string().exactOptional(),
      error: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatabaseRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/api/v1/database/related/{column_name}',
    tags: ['Database'],
    summary: 'Get related fields data',
    successDescription: 'Related column data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
  .output(RelatedResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DatabaseTestConnection = os
  .route({
    method: 'POST',
    path: '/api/v1/database/test_connection/',
    tags: ['Database'],
    summary: 'Test a database connection',
    successDescription: 'Database Test Connection',
  })
  .input(DatabaseTestConnectionSchemaSchema)
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DatabaseUploadMetadata = os
  .route({
    method: 'POST',
    path: '/api/v1/database/upload_metadata/',
    tags: ['Database'],
    summary: 'Upload a file and returns file metadata',
    successDescription: 'Upload response',
  })
  .output(z.object({ result: UploadFileMetadataSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DatabaseValidateParameters = os
  .route({
    method: 'POST',
    path: '/api/v1/database/validate_parameters/',
    tags: ['Database'],
    summary: 'Validate database connection parameters',
    successDescription: 'Database Test Connection',
  })
  .input(DatabaseValidateParametersSchemaSchema)
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatabasePk = os
  .route({
    method: 'GET',
    path: '/api/v1/database/{pk}',
    tags: ['Database'],
    summary: 'Get a database',
    successDescription: 'Database',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DatabasePk = os
  .route({
    method: 'PUT',
    path: '/api/v1/database/{pk}',
    tags: ['Database'],
    summary: 'Change a database',
    successDescription: 'Database changed',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
      allow_file_upload: z
        .boolean()
        .meta({
          description:
            'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
        })
        .exactOptional(),
      allow_run_async: z
        .boolean()
        .meta({
          description:
            'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
        })
        .exactOptional(),
      cache_timeout: z
        .int()
        .min(-1)
        .nullable()
        .meta({
          description:
            'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
        })
        .exactOptional(),
      configuration_method: z
        .enum(['sqlalchemy_form', 'dynamic_form'])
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
      driver: z
        .string()
        .nullable()
        .meta({ description: 'SQLAlchemy driver to use' })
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
      external_url: z.string().nullable().exactOptional(),
      extra: z
        .string()
        .meta({
          description:
            '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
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
      is_managed_externally: z.boolean().nullable().exactOptional(),
      masked_encrypted_extra: z
        .string()
        .nullable()
        .meta({
          description:
            '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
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
            '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
        })
        .exactOptional(),
      ssh_tunnel: DatabaseSSHTunnelSchema.nullable().exactOptional(),
      uuid: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({ id: z.number().exactOptional(), result: DatabaseRestApiPutSchema.exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DatabasePk = os
  .route({
    method: 'DELETE',
    path: '/api/v1/database/{pk}',
    tags: ['Database'],
    summary: 'Delete a database',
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
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatabasePkCatalogs = os
  .route({
    method: 'GET',
    path: '/api/v1/database/{pk}/catalogs/',
    tags: ['Database'],
    summary: 'Get all catalogs from a database',
    successDescription: 'A List of all catalogs from the database',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      q: DatabaseCatalogsQuerySchemaSchema.exactOptional(),
    }),
  )
  .output(CatalogsResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatabasePkConnection = os
  .route({
    method: 'GET',
    path: '/api/v1/database/{pk}/connection',
    tags: ['Database'],
    summary: 'Get a database connection info',
    successDescription: 'Database with connection info',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(DatabaseConnectionSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatabasePkEncryptedExtraHints = os
  .route({
    method: 'GET',
    path: '/api/v1/database/{pk}/encrypted_extra_hints/',
    tags: ['Database'],
    summary: "Get hints for the masked fields of a database's encrypted extra",
    description:
      "Returns the label and last characters of each sensitive field in the database's encrypted extra, so that a stored secret can be told apart from another one without revealing it. A JWT also gets the expiry its unverified exp claim states. The number of characters is set by `ENCRYPTED_EXTRA_HINT_CHARS`; the list is empty when it is 0 or less.",
    successDescription: 'Hints for the masked fields',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(EncryptedExtraHintsResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatabasePkFunctionNames = os
  .route({
    method: 'GET',
    path: '/api/v1/database/{pk}/function_names/',
    tags: ['Database'],
    summary: 'Get function names supported by a database',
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
  .output(DatabaseFunctionNamesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatabasePkOauth2Tokens = os
  .route({
    method: 'GET',
    path: '/api/v1/database/{pk}/oauth2_tokens/',
    tags: ['Database'],
    summary: 'List OAuth2 credential metadata for a database',
    successDescription: 'Paginated OAuth2 credential metadata',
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
      count: z.int().exactOptional(),
      ids: z.array(z.int()).exactOptional(),
      result: z.array(DatabaseOAuth2TokensRestApiGetListSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DatabasePkOauth2TokensAll = os
  .route({
    method: 'POST',
    path: '/api/v1/database/{pk}/oauth2_tokens/all/',
    tags: ['Database'],
    summary: 'Delete all OAuth2 access and refresh tokens  for a DB connection.',
    successDescription: 'All OAuth2 credentials deleted successfully',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DatabasePkOauth2TokensDelete = os
  .route({
    method: 'POST',
    path: '/api/v1/database/{pk}/oauth2_tokens/delete/',
    tags: ['Database'],
    summary: 'Delete OAuth2 access and refresh tokens for a DB connection.',
    successDescription: 'OAuth2 credentials deleted successfully',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      token_ids: z.array(z.int().min(1)).min(1).max(100),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatabasePkRelatedObjects = os
  .route({
    method: 'GET',
    path: '/api/v1/database/{pk}/related_objects/',
    tags: ['Database'],
    summary: 'Get charts and dashboards count associated to a database',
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
  .output(DatabaseRelatedObjectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatabasePkSchemas = os
  .route({
    method: 'GET',
    path: '/api/v1/database/{pk}/schemas/',
    tags: ['Database'],
    summary: 'Get all schemas from a database',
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
  .output(SchemasResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatabasePkSchemasAccessForFileUpload = os
  .route({
    method: 'GET',
    path: '/api/v1/database/{pk}/schemas_access_for_file_upload/',
    tags: ['Database'],
    summary: 'The list of the database schemas where to upload information',
    successDescription: 'The list of the database schemas where to upload information',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(DatabaseSchemaAccessForFileUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatabasePkSelectStarTableName = os
  .route({
    method: 'GET',
    path: '/api/v1/database/{pk}/select_star/{table_name}/',
    tags: ['Database'],
    summary: 'Get database select star for table',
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
  .output(SelectStarResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatabasePkSelectStarTableNameSchemaName = os
  .route({
    method: 'GET',
    path: '/api/v1/database/{pk}/select_star/{table_name}/{schema_name}/',
    tags: ['Database'],
    summary: 'Get database select star for table',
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
  .output(SelectStarResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DatabasePkSyncPermissions = os
  .route({
    method: 'POST',
    path: '/api/v1/database/{pk}/sync_permissions/',
    tags: ['Database'],
    summary: 'Re-sync all permissions for a database connection',
    successDescription: 'Task created to sync permissions.',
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

export const getApiV1DatabasePkTableTableNameSchemaName = os
  .route({
    method: 'GET',
    path: '/api/v1/database/{pk}/table/{table_name}/{schema_name}/',
    tags: ['Database'],
    summary: 'Get database table metadata',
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
  .output(TableMetadataResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatabasePkTableExtraTableNameSchemaName = os
  .route({
    method: 'GET',
    path: '/api/v1/database/{pk}/table_extra/{table_name}/{schema_name}/',
    tags: ['Database'],
    summary: 'Get table extra metadata',
    description: 'Response depends on each DB engine spec normally focused on partitions.',
    successDescription: 'Table extra metadata information',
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
  .output(TableExtraMetadataResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatabasePkTableMetadata = os
  .route({
    method: 'GET',
    path: '/api/v1/database/{pk}/table_metadata/',
    tags: ['Database'],
    summary: 'Get table metadata',
    description: 'Metadata associated with the table (columns, indexes, etc.)',
    successDescription: 'Table metadata information',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string(),
      schema: z.string().exactOptional(),
      catalog: z.string().exactOptional(),
    }),
  )
  .output(TableExtraMetadataResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatabasePkTableMetadataExtra = os
  .route({
    method: 'GET',
    path: '/api/v1/database/{pk}/table_metadata/extra/',
    tags: ['Database'],
    summary: 'Get table extra metadata',
    description: 'Extra metadata associated with the table (partitions, description, etc.)',
    successDescription: 'Table extra metadata information',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string(),
      schema: z.string().exactOptional(),
      catalog: z.string().exactOptional(),
    }),
  )
  .output(TableExtraMetadataResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatabasePkTables = os
  .route({
    method: 'GET',
    path: '/api/v1/database/{pk}/tables/',
    tags: ['Database'],
    summary: 'Get a list of tables for given database',
    successDescription: 'Tables list',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      q: DatabaseTablesQuerySchemaSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int().exactOptional(),
      result: z
        .array(DatabaseTablesResponseSchema)
        .meta({ description: 'A List of tables for given database' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DatabasePkUpload = os
  .route({
    method: 'POST',
    path: '/api/v1/database/{pk}/upload/',
    tags: ['Database'],
    summary: 'Upload a file to a database table',
    successStatus: 201,
    successDescription: 'CSV upload response',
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

export const postApiV1DatabasePkValidateSql = os
  .route({
    method: 'POST',
    path: '/api/v1/database/{pk}/validate_sql/',
    tags: ['Database'],
    summary: 'Validate arbitrary SQL',
    description: 'Validates that arbitrary SQL is acceptable for the given database.',
    successDescription: 'Validation result',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      catalog: z.string().nullable().exactOptional(),
      schema: z.string().nullable().exactOptional(),
      sql: z.string().meta({ description: 'SQL statement to validate' }),
      template_params: z.object({}).nullable().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z
        .array(ValidateSQLResponseSchema)
        .meta({ description: 'A List of SQL errors found on the statement' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Dataset = os
  .route({
    method: 'GET',
    path: '/api/v1/dataset/',
    tags: ['Datasets'],
    summary: 'Get a list of datasets',
    description:
      'Gets a list of datasets, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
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

export const postApiV1Dataset = os
  .route({
    method: 'POST',
    path: '/api/v1/dataset/',
    tags: ['Datasets'],
    summary: 'Create a new dataset',
    successStatus: 201,
    successDescription: 'Dataset added',
  })
  .input(DatasetRestApiPostSchema)
  .output(
    z.object({ id: z.number().exactOptional(), result: DatasetRestApiPostSchema.exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1Dataset = os
  .route({
    method: 'DELETE',
    path: '/api/v1/dataset/',
    tags: ['Datasets'],
    summary:
      'Bulk delete datasets (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise)',
    successDescription: 'Dataset bulk delete',
  })
  .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatasetInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/dataset/_info',
    tags: ['Datasets'],
    summary: 'Get metadata information about this API resource',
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

export const getApiV1DatasetDistinctColumnName = os
  .route({
    method: 'GET',
    path: '/api/v1/dataset/distinct/{column_name}',
    tags: ['Datasets'],
    summary: 'Get distinct values from field data',
    successDescription: 'Distinct field data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
  .output(DistincResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DatasetDuplicate = os
  .route({
    method: 'POST',
    path: '/api/v1/dataset/duplicate',
    tags: ['Datasets'],
    summary: 'Duplicate a dataset',
    successStatus: 201,
    successDescription: 'Dataset duplicated',
  })
  .input(DatasetDuplicateSchemaSchema)
  .output(
    z.object({
      id: z.number().exactOptional(),
      result: DatasetDuplicateSchemaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatasetExport = os
  .route({
    method: 'GET',
    path: '/api/v1/dataset/export/',
    tags: ['Datasets'],
    summary: 'Download multiple datasets as YAML files',
    successDescription: 'Dataset export',
  })
  .input(z.object({ q: GetExportIdsSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DatasetGetOrCreate = os
  .route({
    method: 'POST',
    path: '/api/v1/dataset/get_or_create/',
    tags: ['Datasets'],
    summary: 'Retrieve a table by name, or create it if it does not exist',
    successDescription: 'The ID of the table',
  })
  .input(GetOrCreateDatasetSchemaSchema)
  .output(z.object({ result: z.object({ table_id: z.int().exactOptional() }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DatasetImport = os
  .route({
    method: 'POST',
    path: '/api/v1/dataset/import/',
    tags: ['Datasets'],
    summary: 'Import dataset(s) with associated databases',
    successDescription: 'Dataset import result',
  })
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatasetRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/api/v1/dataset/related/{column_name}',
    tags: ['Datasets'],
    summary: 'Get related fields data',
    successDescription: 'Related column data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
  .output(RelatedResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatasetRelatedObjects = os
  .route({
    method: 'GET',
    path: '/api/v1/dataset/related_objects/',
    tags: ['Datasets'],
    summary: 'Get charts and dashboards associated to multiple datasets',
    description:
      'Aggregates the charts built on any of the requested datasets and the dashboards that depend on them, through those charts or through a native filter or display control targeting a dataset. Each chart and dashboard is listed once even if it depends on several of the datasets. Requested datasets the user cannot see are ignored; the response is 404 only when none of them are visible.',
    successDescription: 'Query result',
  })
  .input(z.object({ q: GetRelatedObjectsIdsSchemaSchema.exactOptional() }))
  .output(DatasetRelatedObjectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DatasetWarmUpCache = os
  .route({
    method: 'PUT',
    path: '/api/v1/dataset/warm_up_cache',
    tags: ['Datasets'],
    summary: 'Warm up the cache for each chart powered by the given table',
    description:
      'Warms up the cache for the table. Note for slices a force refresh occurs. In terms of the `extra_filters` these can be obtained from records in the JSON encoded `logs.json` column associated with the `explore` action.',
    successDescription: "Each chart's warmup status",
  })
  .input(DatasetCacheWarmUpRequestSchemaSchema)
  .output(DatasetCacheWarmUpResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatasetIdOrUuid = os
  .route({
    method: 'GET',
    path: '/api/v1/dataset/{id_or_uuid}',
    tags: ['Datasets'],
    summary: 'Get a dataset',
    description: 'Get a dataset by ID',
    successDescription: 'Dataset object has been returned.',
  })
  .input(
    z.object({
      id_or_uuid: z.string(),
      q: GetItemSchemaSchema.exactOptional(),
      include_rendered_sql: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z.string().meta({ description: 'The item id' }).exactOptional(),
      result: DatasetRestApiGetSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatasetIdOrUuidRelatedObjects = os
  .route({
    method: 'GET',
    path: '/api/v1/dataset/{id_or_uuid}/related_objects',
    tags: ['Datasets'],
    summary: 'Get charts and dashboards count associated to a dataset',
    successDescription: 'Query result',
  })
  .input(z.object({ id_or_uuid: z.string() }))
  .output(DatasetRelatedObjectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DatasetPk = os
  .route({
    method: 'PUT',
    path: '/api/v1/dataset/{pk}',
    tags: ['Datasets'],
    summary: 'Update a dataset',
    successDescription: 'Dataset changed',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      override_columns: z.stringbool().exactOptional(),
      always_filter_main_dttm: z.boolean().default(false).exactOptional(),
      cache_timeout: z.int().nullable().exactOptional(),
      catalog: z.string().min(0).max(250).nullable().exactOptional(),
      columns: z.array(DatasetColumnsPutSchema).exactOptional(),
      currency_code_column: z.string().min(0).max(250).nullable().exactOptional(),
      database_id: z.int().exactOptional(),
      default_endpoint: z.string().nullable().exactOptional(),
      description: z.string().nullable().exactOptional(),
      editors: z
        .array(
          z.xor([
            z.int().meta({ description: 'Subject ID, not a user ID.' }),
            z.strictObject({
              id: z.int().min(1),
              type: z.enum(['user', 'role', 'group', 'subject']),
            }),
          ]),
        )
        .exactOptional(),
      external_url: z.string().nullable().exactOptional(),
      extra: z.string().nullable().exactOptional(),
      fetch_values_predicate: z.string().min(0).max(1000).nullable().exactOptional(),
      filter_select_enabled: z.boolean().nullable().exactOptional(),
      folders: z.array(FolderSchema).exactOptional(),
      is_managed_externally: z.boolean().nullable().exactOptional(),
      is_sqllab_view: z.boolean().nullable().exactOptional(),
      main_dttm_col: z.string().nullable().exactOptional(),
      metrics: z.array(DatasetMetricsPutSchema).exactOptional(),
      normalize_columns: z.boolean().nullable().exactOptional(),
      offset: z.int().nullable().exactOptional(),
      partition_column: z.string().min(0).max(250).nullable().exactOptional(),
      partition_mapped_column: z.string().min(0).max(250).nullable().exactOptional(),
      schema: z.string().min(0).max(255).nullable().exactOptional(),
      sql: z.string().nullable().exactOptional(),
      table_name: z.string().min(1).max(250).nullable().exactOptional(),
      template_params: z.string().nullable().exactOptional(),
      uuid: z.uuid().nullable().exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z.number().exactOptional(),
      new_transaction_id: z
        .int()
        .nullable()
        .meta({
          description:
            'Continuum transaction_id of the live row after this update. When this differs from ``old_transaction_id`` the update produced a new version row (regardless of whether ``new_version`` changed).',
        })
        .exactOptional(),
      new_version: z
        .int()
        .nullable()
        .meta({
          description:
            '0-based version_number of the newly-live row after this update. Can equal ``old_version`` when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
        })
        .exactOptional(),
      new_version_uuid: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
        })
        .exactOptional(),
      old_transaction_id: z
        .int()
        .nullable()
        .meta({
          description:
            'Continuum transaction_id of the live row before this update. Stable across retention pruning.',
        })
        .exactOptional(),
      old_version: z
        .int()
        .nullable()
        .meta({
          description:
            '0-based version_number of the live row before this update (null if the dataset had no prior history). Matches the ``version_number`` field of the list versions endpoint. Unstable under retention pruning — see ``old_transaction_id`` for a stable identifier.',
        })
        .exactOptional(),
      old_version_uuid: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the dataset has no version rows yet.',
        })
        .exactOptional(),
      result: DatasetRestApiPutSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DatasetPk = os
  .route({
    method: 'DELETE',
    path: '/api/v1/dataset/{pk}',
    tags: ['Datasets'],
    summary:
      'Delete a dataset (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise)',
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

export const deleteApiV1DatasetPkColumnColumnId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/dataset/{pk}/column/{column_id}',
    tags: ['Datasets'],
    summary: 'Delete a dataset column',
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

export const getApiV1DatasetPkDrillInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/dataset/{pk}/drill_info/',
    tags: ['Datasets'],
    summary: 'Get dataset drill info',
    successDescription: 'Dataset drill info',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ result: z.object({}).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DatasetPkMetricMetricId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/dataset/{pk}/metric/{metric_id}',
    tags: ['Datasets'],
    summary: 'Delete a dataset metric',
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

export const postApiV1DatasetPkPartitionMappingPreview = os
  .route({
    method: 'POST',
    path: '/api/v1/dataset/{pk}/partition_mapping/preview/',
    tags: ['Datasets'],
    summary: 'Preview a partition filter mapping',
    description:
      'Evaluate a partition value transform at sample values and return the predicate that would be appended to queries. The predicate is built by the same code the query path uses, so the preview cannot drift from what a chart emits. Parse and denylist checks run before anything reaches the engine, so an unparseable transform costs no query.',
    successDescription: 'Preview result',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      is_monotonic: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Whether the owner has declared the transform order-preserving. Range operators only mirror when they have.',
        })
        .exactOptional(),
      mapped_column: z
        .string()
        .min(1)
        .max(250)
        .meta({ description: 'Column whose filters would be mirrored' }),
      operator: z
        .enum(['<', '<=', '==', '>', '>=', 'IN'])
        .default('==')
        .meta({
          description:
            'Filter operator being mirrored. Only operators the preview can construct are accepted: TEMPORAL_RANGE is mirrored by the query path as two bounds decomposed from a since/until pair, which this request has no way to express.',
        })
        .exactOptional(),
      partition_column: z
        .string()
        .min(1)
        .max(250)
        .nullable()
        .default(null)
        .meta({
          description:
            'Candidate partition column. The editor previews a mapping before it is saved, so this overrides the stored value; omitted, the stored one is used.',
        })
        .exactOptional(),
      sample_values: z
        .array(z.string().min(1).max(250))
        .min(1)
        .max(50)
        .meta({
          description:
            'Values to evaluate the transform at. A comparison operator takes one; IN takes the whole list.',
        }),
      validation_partition_values: z
        .array(z.string().regex(/^-?[0-9]{1,19}$/))
        .min(1)
        .max(3)
        .nullable()
        .default(null)
        .meta({
          description: 'One to three existing integer partition keys for explicit data validation',
        })
        .exactOptional(),
      value_transform: z
        .string()
        .min(1)
        .max(1024)
        .nullable()
        .meta({ description: 'SQL expression containing a :value placeholder' }),
    }),
  )
  .output(
    z.object({
      result: z
        .object({
          data_validation: z
            .object({
              checked_rows: z.int().exactOptional(),
              examples: z
                .array(
                  z.object({
                    source_value: z.string().exactOptional(),
                    stored_key: z.string().exactOptional(),
                    transformed_value: z.string().nullable().exactOptional(),
                  }),
                )
                .exactOptional(),
              inconclusive_keys: z
                .array(z.string())
                .meta({
                  description:
                    'Partition keys whose rows could not be read, present when the status is inconclusive.',
                })
                .exactOptional(),
              message: z.string().exactOptional(),
              mismatch_count: z.int().exactOptional(),
              partitions_checked: z.int().exactOptional(),
              partitions_requested: z.int().exactOptional(),
              skipped_rows: z.int().exactOptional(),
              status: z
                .enum(['not_checked', 'matched', 'mismatch', 'inconclusive', 'refused'])
                .exactOptional(),
            })
            .exactOptional(),
          emitted_predicate: z.string().exactOptional(),
          error: z.string().exactOptional(),
          reason: z
            .enum([
              'unbucketed_epoch',
              'unconfigured',
              'validation',
              'parse',
              'operator',
              'resolution',
              'offset',
              'escaping',
              'transform_escaping',
              'engine',
              'type',
            ])
            .meta({
              description:
                'Why predicate evaluation was declined. Absent on evaluation success. The editor branches on this to decide how to present the failure.',
            })
            .exactOptional(),
          sample_input: z.string().exactOptional(),
          valid: z
            .boolean()
            .meta({
              description:
                'Expression/predicate evaluation succeeded; not a guarantee of partition correspondence.',
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DatasetPkRefresh = os
  .route({
    method: 'PUT',
    path: '/api/v1/dataset/{pk}/refresh',
    tags: ['Datasets'],
    summary: 'Refresh and update columns of a dataset',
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

export const getApiV1DatasetUuidStrActivity = os
  .route({
    method: 'GET',
    path: '/api/v1/dataset/{uuid_str}/activity/',
    tags: ['Datasets'],
    summary: "Get a dataset's activity stream",
    description:
      "A dataset's own edits only. Datasets have no transitive layer in V2 — chart and dashboard edits that touch this dataset do NOT appear here. ``?include=self`` and ``?include=all`` return the dataset's own edits; ``?include=related`` returns an empty stream (a dataset has no related entities to fan out to).",
    successDescription: 'Activity stream ordered newest-first',
  })
  .input(
    z.object({
      uuid_str: z.uuid(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      until: z.iso.datetime({ offset: true }).exactOptional(),
      include: z.enum(['self', 'related', 'all']).default('all').exactOptional(),
      q: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(ActivityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatasetUuidStrVersions = os
  .route({
    method: 'GET',
    path: '/api/v1/dataset/{uuid_str}/versions/',
    tags: ['Datasets'],
    summary: 'Return the version history for a dataset',
    successDescription: 'Version history ordered by oldest first',
  })
  .input(z.object({ uuid_str: z.uuid() }))
  .output(
    z.object({
      count: z.int().exactOptional(),
      result: z.array(VersionListItemSchemaSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatasetUuidStrVersionsVersionUuidStr = os
  .route({
    method: 'GET',
    path: '/api/v1/dataset/{uuid_str}/versions/{version_uuid_str}/',
    tags: ['Datasets'],
    summary: 'Read-only snapshot of the dataset at a given version',
    description:
      "Returns the dataset's scalar fields plus reconstructed ``columns`` and ``metrics`` lists as they were at the target version. Does not modify live state.",
    successDescription: 'Snapshot of the dataset at the target version',
  })
  .input(z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() }))
  .output(
    z.object({
      result: z
        .object({ _version: VersionListItemSchemaSchema.exactOptional() })
        .meta({
          description:
            "The dataset's scalar fields at the target version (entity-specific keys), plus `columns` / `metrics` as they were at that version, plus a `_version` block with the version-level metadata.",
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DatasetUuidStrVersionsVersionUuidStrRestore = os
  .route({
    method: 'POST',
    path: '/api/v1/dataset/{uuid_str}/versions/{version_uuid_str}/restore',
    tags: ['Datasets'],
    summary: 'Revert a dataset to an earlier version (non-destructive)',
    successDescription: 'Dataset was restored',
  })
  .input(z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DatasetUuidPurge = os
  .route({
    method: 'POST',
    path: '/api/v1/dataset/{uuid}/purge',
    tags: ['Datasets'],
    summary: 'Permanently delete a soft-deleted dataset',
    description:
      'Irreversibly remove an archived dataset and its dependents. Limited to owners and admins (same audience as restore).',
    successDescription: 'Dataset permanently deleted',
  })
  .input(z.object({ uuid: z.uuid(), confirmed_impact_token: z.string().min(1) }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatasetUuidPurgeImpact = os
  .route({
    method: 'GET',
    path: '/api/v1/dataset/{uuid}/purge-impact',
    tags: ['Datasets'],
    summary: 'Preview the dependency impact of purging an archived dataset',
    description:
      'Report the charts and dashboards that depend on an archived dataset, with an impact token that must be echoed back on the purge request. Limited to owners and admins (same audience as restore).',
    successDescription: 'Dependency impact of purging the dataset',
  })
  .input(z.object({ uuid: z.uuid() }))
  .output(DatasetPurgeImpactSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DatasetUuidRestore = os
  .route({
    method: 'POST',
    path: '/api/v1/dataset/{uuid}/restore',
    tags: ['Datasets'],
    summary: 'Restore a soft-deleted dataset',
    successDescription: 'Dataset restored',
  })
  .input(z.object({ uuid: z.uuid() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Datasource = os
  .route({
    method: 'GET',
    path: '/api/v1/datasource/',
    tags: ['Datasources'],
    summary: 'List datasets and semantic views combined',
    successDescription: 'Combined list of datasets and semantic views',
  })
  .input(z.object({ q: GetListSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatasourceDatasourceTypeDatasourceId = os
  .route({
    method: 'GET',
    path: '/api/v1/datasource/{datasource_type}/{datasource_id}',
    tags: ['Datasources'],
    summary: 'Get datasource metadata and capabilities',
    successDescription: 'Datasource metadata plus a capabilities block',
  })
  .input(
    z.object({
      datasource_type: z.string(),
      datasource_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ result: z.object({}).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DatasourceDatasourceTypeDatasourceIdColumnColumnNameValues = os
  .route({
    method: 'GET',
    path: '/api/v1/datasource/{datasource_type}/{datasource_id}/column/{column_name}/values/',
    tags: ['Datasources'],
    summary: 'Get possible values for a datasource column',
    successDescription: 'A List of distinct values for the column',
  })
  .input(
    z.object({
      datasource_type: z.string(),
      datasource_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      column_name: z.string(),
      q: z.string().exactOptional(),
      semantic_selection_version: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z
        .array(z.xor([z.string(), z.int(), z.number(), z.boolean(), z.object({})]))
        .exactOptional(),
      suggestions_status: z
        .literal('unavailable_versioned_view')
        .meta({
          description:
            'Selection provenance is missing or stale for this versioned semantic view; reselect fields or enter values manually.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DatasourceDatasourceTypeDatasourceIdCompatible = os
  .route({
    method: 'POST',
    path: '/api/v1/datasource/{datasource_type}/{datasource_id}/compatible',
    tags: ['Datasources'],
    summary: 'Get compatible metrics and dimensions',
    successDescription: 'Compatible metrics and dimensions',
  })
  .input(
    z.object({
      datasource_type: z.string(),
      datasource_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      selected_dimensions: z.array(z.string()).exactOptional(),
      selected_metrics: z.array(z.string()).exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z
        .object({
          compatible_dimensions: z.array(z.string()).exactOptional(),
          compatible_metrics: z.array(z.string()).exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DatasourceDatasourceTypeDatasourceIdQuery = os
  .route({
    method: 'POST',
    path: '/api/v1/datasource/{datasource_type}/{datasource_id}/query',
    tags: ['Datasources'],
    summary: 'Query a datasource by its semantic definitions',
    successDescription: 'Query result',
  })
  .input(
    z.object({
      datasource_type: z.string(),
      datasource_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cache_timeout: z
        .int()
        .min(-1)
        .nullable()
        .default(null)
        .meta({ description: 'Seconds to cache for; -1 disables caching.' })
        .exactOptional(),
      dimensions: z
        .array(z.any())
        .meta({ description: 'Dimension/column names to group by.' })
        .exactOptional(),
      filters: z
        .array(ChartDataFilterSchema)
        .meta({ description: 'Filters to apply, AND-ed together.' })
        .exactOptional(),
      force: z.boolean().default(false).exactOptional(),
      limit: z
        .int()
        .min(1)
        .max(50000)
        .nullable()
        .default(null)
        .meta({ description: 'Rows to return. Also clamped server-side by ROW_LIMIT.' })
        .exactOptional(),
      metrics: z
        .array(z.any())
        .meta({
          description:
            'Saved metric names, or ad-hoc metric objects (datasets only). See ChartDataAdhocMetricSchema.',
        })
        .exactOptional(),
      offset: z
        .int()
        .min(0)
        .default(0)
        .meta({ description: 'Rows to skip, for pagination.' })
        .exactOptional(),
      order: z
        .array(DatasourceQueryOrderSchema)
        .meta({
          description: 'Ordering terms, applied in sequence. Each carries its own direction.',
        })
        .exactOptional(),
      result_format: z
        .enum(['csv', 'json', 'xlsx', 'arrow'])
        .default('json')
        .meta({ description: "'json' (default) or 'arrow' for an Arrow IPC stream." })
        .exactOptional(),
      semantic_selection_version: z
        .string()
        .nullable()
        .default(null)
        .meta({
          description:
            'Identity version from datasource metadata, after selecting its current metric and dimension IDs. Never infer legacy IDs.',
        })
        .exactOptional(),
      time_column: z
        .string()
        .nullable()
        .default(null)
        .meta({
          description:
            'Temporal column the time range applies to. Inferred from the datasource when omitted.',
        })
        .exactOptional(),
      time_grain: z
        .string()
        .nullable()
        .default(null)
        .meta({ description: "ISO 8601 duration, e.g. 'P1D' or 'PT1H'." })
        .exactOptional(),
      time_range: z
        .string()
        .nullable()
        .default(null)
        .meta({ description: "e.g. 'Last 30 days' or '2024-01-01 : 2024-12-31'." })
        .exactOptional(),
      use_cache: z.boolean().default(true).exactOptional(),
    }),
  )
  .output(z.object({ result: z.array(z.object({})).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DatasourceDatasourceTypeDatasourceIdValidateExpression = os
  .route({
    method: 'POST',
    path: '/api/v1/datasource/{datasource_type}/{datasource_id}/validate_expression/',
    tags: ['Datasources'],
    summary: 'Validate a SQL expression against a datasource',
    successDescription: 'Validation result',
  })
  .input(
    z.object({
      datasource_type: z.string(),
      datasource_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      clause: z
        .enum(['WHERE', 'HAVING'])
        .meta({ description: 'SQL clause type for filter expressions' })
        .exactOptional(),
      expression: z.string().meta({ description: 'The SQL expression to validate' }),
      expression_type: z
        .enum(['column', 'metric', 'where', 'having'])
        .default('where')
        .meta({ description: 'The type of SQL expression' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z
        .array(
          z.object({
            end_column: z.int().exactOptional(),
            line_number: z.int().exactOptional(),
            message: z.string().exactOptional(),
            start_column: z.int().exactOptional(),
          }),
        )
        .meta({ description: 'Empty array for success, errors for failure' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EmbeddedDashboardUuid = os
  .route({
    method: 'GET',
    path: '/api/v1/embedded_dashboard/{uuid}',
    tags: ['Embedded Dashboard'],
    summary: 'Get a report schedule log',
    successDescription: 'Result contains the embedded dashboard configuration',
  })
  .input(
    z.object({
      uuid: z.string(),
      uiConfig: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      show_filters: z.stringbool().exactOptional(),
      expand_filters: z.stringbool().exactOptional(),
      native_filters_key: z.string().exactOptional(),
      permalink_key: z.string().exactOptional(),
    }),
  )
  .output(z.object({ result: EmbeddedDashboardResponseSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Explore = os
  .route({
    method: 'GET',
    path: '/api/v1/explore/',
    tags: ['Explore'],
    summary: 'Assemble Explore related information in a single endpoint',
    description:
      'Assembles Explore related information (form_data, slice, dataset) in a single endpoint.<br/><br/> The information can be assembled from:<br/> - The cache using a form_data_key<br/> - The metadata database using a permalink_key<br/> - Build from scratch using dataset or slice identifiers.',
    successDescription: 'Returns the initial context.',
  })
  .input(
    z.object({
      form_data_key: z.string().exactOptional(),
      permalink_key: z.string().exactOptional(),
      slice_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      datasource_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      datasource_type: z.string().exactOptional(),
    }),
  )
  .output(ExploreContextSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ExploreFormData = os
  .route({
    method: 'POST',
    path: '/api/v1/explore/form_data',
    tags: ['Explore Form Data'],
    summary: 'Create a new form_data',
    successStatus: 201,
    successDescription: 'The form_data was stored successfully.',
  })
  .input(
    z.object({
      tab_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      chart_id: z.int().meta({ description: 'The chart ID' }).exactOptional(),
      datasource_id: z.int().meta({ description: 'The datasource ID' }),
      datasource_type: z
        .enum(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'])
        .meta({ description: 'The datasource type' }),
      form_data: z.string().meta({ description: 'Any type of JSON supported text.' }),
    }),
  )
  .output(
    z.object({
      key: z.string().meta({ description: 'The key to retrieve the form_data.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ExploreFormDataKey = os
  .route({
    method: 'GET',
    path: '/api/v1/explore/form_data/{key}',
    tags: ['Explore Form Data'],
    summary: 'Get a form_data',
    successDescription: 'Returns the stored form_data.',
  })
  .input(z.object({ key: z.string() }))
  .output(
    z.object({
      form_data: z.string().meta({ description: 'The stored form_data' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ExploreFormDataKey = os
  .route({
    method: 'PUT',
    path: '/api/v1/explore/form_data/{key}',
    tags: ['Explore Form Data'],
    summary: 'Update an existing form_data',
    successDescription: 'The form_data was stored successfully.',
  })
  .input(
    z.object({
      key: z.string(),
      tab_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      chart_id: z.int().meta({ description: 'The chart ID' }).exactOptional(),
      datasource_id: z.int().meta({ description: 'The datasource ID' }),
      datasource_type: z
        .enum(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view'])
        .meta({ description: 'The datasource type' }),
      form_data: z.string().meta({ description: 'Any type of JSON supported text.' }),
    }),
  )
  .output(
    z.object({
      key: z.string().meta({ description: 'The key to retrieve the form_data.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ExploreFormDataKey = os
  .route({
    method: 'DELETE',
    path: '/api/v1/explore/form_data/{key}',
    tags: ['Explore Form Data'],
    summary: 'Delete a form_data',
    successDescription: 'Deleted the stored form_data.',
  })
  .input(
    z.object({
      key: z.string(),
      tab_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      message: z.string().meta({ description: 'The result of the operation' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ExplorePermalink = os
  .route({
    method: 'POST',
    path: '/api/v1/explore/permalink',
    tags: ['Explore Permanent Link'],
    summary: 'Create a new permanent link',
    successStatus: 201,
    successDescription: 'The permanent link was stored successfully.',
  })
  .input(ExplorePermalinkStateSchemaSchema)
  .output(
    z.object({
      key: z
        .string()
        .meta({ description: 'The key to retrieve the permanent link data.' })
        .exactOptional(),
      url: z.string().meta({ description: 'permanent link.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ExplorePermalinkKey = os
  .route({
    method: 'GET',
    path: '/api/v1/explore/permalink/{key}',
    tags: ['Explore Permanent Link'],
    summary: "Get chart's permanent link state",
    successDescription: 'Returns the stored form_data.',
  })
  .input(z.object({ key: z.string() }))
  .output(
    z.object({ state: z.object({}).meta({ description: 'The stored state' }).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Log = os
  .route({
    method: 'GET',
    path: '/api/v1/log/',
    tags: ['LogRestApi'],
    summary: 'Get a list of logs',
    description:
      'Gets a list of logs, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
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
        .array(LogRestApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Log = os
  .route({
    method: 'POST',
    path: '/api/v1/log/',
    tags: ['LogRestApi'],
    successStatus: 201,
    successDescription: 'Item inserted',
  })
  .input(LogRestApiPostSchema)
  .output(
    z.object({ id: z.string().exactOptional(), result: LogRestApiPostSchema.exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LogRecentActivity = os
  .route({
    method: 'GET',
    path: '/api/v1/log/recent_activity/',
    tags: ['LogRestApi'],
    summary: 'Get recent activity data for a user',
    successDescription: 'A List of recent activity objects',
  })
  .input(
    z.object({
      user_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      q: GetRecentActivitySchemaSchema.exactOptional(),
    }),
  )
  .output(RecentActivityResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LogPk = os
  .route({
    method: 'GET',
    path: '/api/v1/log/{pk}',
    tags: ['LogRestApi'],
    summary: 'Get a log detail information',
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

export const getApiV1Me = os
  .route({
    method: 'GET',
    path: '/api/v1/me/',
    tags: ['Current User'],
    summary: 'Get the user object',
    description:
      'Gets the user object corresponding to the agent making the request, or returns a 401 error if the user is unauthenticated.',
    successDescription: 'The current user',
  })
  .output(z.object({ result: UserResponseSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1Me = os
  .route({
    method: 'PUT',
    path: '/api/v1/me/',
    tags: ['Current User'],
    summary: 'Update the current user',
    description: "Updates the current user's first name, last name, or password.",
    successDescription: 'User updated successfully',
  })
  .input(CurrentUserPutSchemaSchema)
  .output(z.object({ result: UserResponseSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MeApiKeyScopes = os
  .route({
    method: 'GET',
    path: '/api/v1/me/api_key_scopes/',
    tags: ['Current User'],
    summary: 'Get the self-issuable API-key scopes',
    description:
      "Lists the ``superset:<resource>:<action>`` API-key scopes the current user is allowed to put on a new API key, i.e. the subset of the scope catalog that does not exceed the user's own permissions. Returns a 401 error if the user is unauthenticated.",
    successDescription: 'The allowed scopes',
  })
  .output(z.object({ result: z.array(z.string()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MeRoles = os
  .route({
    method: 'GET',
    path: '/api/v1/me/roles/',
    tags: ['Current User'],
    summary: 'Get the user roles',
    description:
      'Gets the user roles corresponding to the agent making the request, or returns a 401 error if the user is unauthenticated.',
    successDescription: 'The current user',
  })
  .output(z.object({ result: UserResponseSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Menu = os
  .route({
    method: 'GET',
    path: '/api/v1/menu/',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Query = os
  .route({
    method: 'GET',
    path: '/api/v1/query/',
    tags: ['Queries'],
    summary: 'Get a list of queries',
    description:
      'Gets a list of queries, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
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
        .array(QueryRestApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1QueryDistinctColumnName = os
  .route({
    method: 'GET',
    path: '/api/v1/query/distinct/{column_name}',
    tags: ['Queries'],
    summary: 'Get distinct values from field data',
    successDescription: 'Distinct field data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
  .output(DistincResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1QueryRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/api/v1/query/related/{column_name}',
    tags: ['Queries'],
    summary: 'Get related fields data',
    successDescription: 'Related column data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
  .output(RelatedResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1QueryStop = os
  .route({
    method: 'POST',
    path: '/api/v1/query/stop',
    tags: ['Queries'],
    summary: 'Manually stop a query with client_id',
    successDescription: 'Query stopped',
  })
  .input(StopQuerySchemaSchema)
  .output(z.object({ result: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1QueryUpdatedSince = os
  .route({
    method: 'GET',
    path: '/api/v1/query/updated_since',
    tags: ['Queries'],
    summary: 'Get a list of queries that changed after last_updated_ms',
    successDescription: 'Queries list',
  })
  .input(z.object({ q: QueriesGetUpdatedSinceSchemaSchema.exactOptional() }))
  .output(
    z.object({
      result: z
        .array(QueryRestApiGetSchema)
        .meta({ description: 'A List of queries that changed after last_updated_ms' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1QueryPk = os
  .route({
    method: 'GET',
    path: '/api/v1/query/{pk}',
    tags: ['Queries'],
    summary: 'Get query detail information',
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
      result: QueryRestApiGetSchema.exactOptional(),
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

export const getApiV1Report = os
  .route({
    method: 'GET',
    path: '/api/v1/report/',
    tags: ['Report Schedules'],
    summary: 'Get a list of report schedules',
    description:
      'Gets a list of report schedules, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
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
        .array(ReportScheduleRestApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Report = os
  .route({
    method: 'POST',
    path: '/api/v1/report/',
    tags: ['Report Schedules'],
    summary: 'Create a report schedule',
    successStatus: 201,
    successDescription: 'Report schedule added',
  })
  .input(ReportScheduleRestApiPostSchema)
  .output(
    z.object({
      id: z.number().exactOptional(),
      result: ReportScheduleRestApiPostSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1Report = os
  .route({
    method: 'DELETE',
    path: '/api/v1/report/',
    tags: ['Report Schedules'],
    summary: 'Bulk delete report schedules',
    successDescription: 'Report Schedule bulk delete',
  })
  .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReportInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/report/_info',
    tags: ['Report Schedules'],
    summary: 'Get metadata information about this API resource',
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

export const getApiV1ReportConfiguration = os
  .route({
    method: 'GET',
    path: '/api/v1/report/configuration/',
    tags: ['Report Schedules'],
    summary: 'Get the global Alerts & Reports configuration',
    description:
      'Returns the values in effect for every setting: the stored value when an admin saved one, otherwise the legacy application config or feature flag fallback.',
    successDescription: 'Alerts & Reports configuration',
  })
  .output(
    z.object({
      default_executor: z
        .string()
        .nullable()
        .meta({ description: 'Fixed default execution account, visible only to admins.' })
        .exactOptional(),
      result: ReportConfigurationSchemaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ReportConfiguration = os
  .route({
    method: 'PUT',
    path: '/api/v1/report/configuration/',
    tags: ['Report Schedules'],
    summary: 'Update the global Alerts & Reports configuration',
    description:
      'Admin only. Absent fields keep their value and ``null`` clears a field without restoring its legacy fallback. Recipient restrictions and minimum intervals are validated against existing alerts/reports. When any conflicts, the configuration is not saved and the impacted schedules are returned.',
    successDescription: 'Configuration updated',
  })
  .input(ReportConfigurationSchemaSchema)
  .output(z.object({ result: ReportConfigurationSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReportRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/api/v1/report/related/{column_name}',
    tags: ['Report Schedules'],
    summary: 'Get related fields data',
    successDescription: 'Related column data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
  .output(RelatedResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReportSlackChannels = os
  .route({
    method: 'GET',
    path: '/api/v1/report/slack_channels/',
    tags: ['Report Schedules'],
    summary: 'Get slack channels',
    description: 'Get slack channels',
    successDescription: 'Slack channels',
  })
  .input(z.object({ q: GetSlackChannelsSchemaSchema.exactOptional() }))
  .output(
    z.object({
      result: z
        .array(z.object({ id: z.string().exactOptional(), name: z.string().exactOptional() }))
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportSubscribe = os
  .route({
    method: 'POST',
    path: '/api/v1/report/subscribe',
    tags: ['Report Schedules'],
    summary: 'Subscribe to a chart or dashboard report',
    description:
      "Creates a report schedule locked to the authenticated user's email. ``creation_method`` is derived server-side from the payload (chart → charts, dashboard → dashboards). ``recipients`` are not accepted and are always set to the requesting user's email address.",
    successStatus: 201,
    successDescription: 'Report schedule subscription created',
  })
  .input(ReportScheduleRestApiPostSchema)
  .output(
    z.object({
      id: z.number().exactOptional(),
      result: ReportScheduleRestApiPostSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReportTeamsDestinations = os
  .route({
    method: 'GET',
    path: '/api/v1/report/teams_destinations/',
    tags: ['Report Schedules'],
    summary: 'List approved Teams alert destinations',
    successDescription: 'Approved destinations and installation availability',
  })
  .output(
    z.object({
      result: z
        .array(
          z.object({
            available: z.boolean().exactOptional(),
            key: z.string().exactOptional(),
            label: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReportPk = os
  .route({
    method: 'GET',
    path: '/api/v1/report/{pk}',
    tags: ['Report Schedules'],
    summary: 'Get a report schedule',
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
      result: ReportScheduleRestApiGetSchema.exactOptional(),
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

export const putApiV1ReportPk = os
  .route({
    method: 'PUT',
    path: '/api/v1/report/{pk}',
    tags: ['Report Schedules'],
    summary: 'Update a report schedule',
    successDescription: 'Report Schedule changed',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      active: z.boolean().exactOptional(),
      chart: z.int().nullable().exactOptional(),
      context_markdown: z
        .string()
        .nullable()
        .meta({ description: 'Markdown description' })
        .exactOptional(),
      creation_method: z
        .enum(['charts', 'dashboards', 'alerts_reports'])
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
      custom_width: z
        .int()
        .nullable()
        .meta({ description: 'Custom width of the screenshot in pixels', examples: [1000] })
        .exactOptional(),
      dashboard: z.int().nullable().exactOptional(),
      database: z.int().nullable().exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({
          description: 'Use a nice description to give context to this Alert/Report',
          examples: ['Daily sales dashboard to marketing'],
        })
        .exactOptional(),
      editors: z
        .array(
          z
            .xor([
              z.int().meta({ description: 'Subject ID, not a user ID.' }),
              z.strictObject({
                id: z.int().min(1),
                type: z.enum(['user', 'role', 'group', 'subject']),
              }),
            ])
            .meta({
              description:
                'Subject IDs or explicit principal references that can alter the report.',
            }),
        )
        .exactOptional(),
      email_subject: z
        .string()
        .nullable()
        .meta({
          description: 'The report schedule subject line',
          examples: ['[Report]  Report name: Dashboard or chart name'],
        })
        .exactOptional(),
      extra: z.object({}).exactOptional(),
      force_screenshot: z.boolean().exactOptional(),
      grace_period: z
        .int()
        .min(1)
        .meta({
          description:
            'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
          examples: [14400],
        })
        .exactOptional(),
      include_cta: z
        .boolean()
        .nullable()
        .meta({
          description:
            "Whether to include the call-to-action link back to Superset (e.g. 'Explore in Superset') in the delivered notifications",
        })
        .exactOptional(),
      log_retention: z
        .int()
        .min(0)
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
      recipients: z.array(ReportRecipientSchema).exactOptional(),
      report_format: z
        .enum(['PDF', 'PNG', 'CSV', 'XLSX', 'TEXT', 'NONE'])
        .meta({
          description:
            'Attachment format. NONE disables attachments for alerts and makes chart/dashboard optional. Omitted attachment settings are preserved on update.',
        })
        .exactOptional(),
      retry_max_attempts: z
        .int()
        .min(1)
        .max(10)
        .meta({ description: 'Maximum number of retry attempts (1–10)', examples: [3] })
        .exactOptional(),
      retry_notify_owners: z
        .boolean()
        .meta({ description: 'Notify report owners on each retry attempt' })
        .exactOptional(),
      retry_notify_recipients: z
        .boolean()
        .meta({ description: 'Notify report recipients on each retry attempt' })
        .exactOptional(),
      retry_on_failure: z
        .boolean()
        .meta({ description: 'Enable automatic retries on report failure' })
        .exactOptional(),
      run_alert_query_as: z
        .int()
        .nullable()
        .meta({
          description:
            'ID of the user whose credentials are used when running the alert condition SQL query, useful when the audience of the alert does not have access to the database. Null inherits the content executor at execution time.',
        })
        .exactOptional(),
      run_alert_query_as_type: z
        .literal('fixed_user')
        .nullable()
        .meta({ description: 'Alert query executor type; null inherits run_as.' })
        .exactOptional(),
      run_as: z
        .int()
        .nullable()
        .meta({
          description:
            'ID of the user whose credentials (RBAC permissions, database OAuth2 tokens) are used when rendering the content (screenshot, PDF, CSV, XLSX or text). Admins can set any active user; non-admins can only set themselves. Onlyhonored when the ALERT_REPORT_DYNAMIC_EXECUTOR feature flag is enabled. Admins can set this and run_as_type to null to use ALERT_REPORTS_EXECUTORS.',
        })
        .exactOptional(),
      run_as_type: z
        .literal('fixed_user')
        .nullable()
        .meta({ description: 'Explicit executor type; fixed_user requires run_as.' })
        .exactOptional(),
      send_failed_reports: z
        .boolean()
        .meta({
          description: 'Send the failed report to all recipients after retries are exhausted',
        })
        .exactOptional(),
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
        .enum([
          'Africa/Abidjan',
          'Africa/Accra',
          'Africa/Addis_Ababa',
          'Africa/Algiers',
          'Africa/Asmara',
          'Africa/Asmera',
          'Africa/Bamako',
          'Africa/Bangui',
          'Africa/Banjul',
          'Africa/Bissau',
          'Africa/Blantyre',
          'Africa/Brazzaville',
          'Africa/Bujumbura',
          'Africa/Cairo',
          'Africa/Casablanca',
          'Africa/Ceuta',
          'Africa/Conakry',
          'Africa/Dakar',
          'Africa/Dar_es_Salaam',
          'Africa/Djibouti',
          'Africa/Douala',
          'Africa/El_Aaiun',
          'Africa/Freetown',
          'Africa/Gaborone',
          'Africa/Harare',
          'Africa/Johannesburg',
          'Africa/Juba',
          'Africa/Kampala',
          'Africa/Khartoum',
          'Africa/Kigali',
          'Africa/Kinshasa',
          'Africa/Lagos',
          'Africa/Libreville',
          'Africa/Lome',
          'Africa/Luanda',
          'Africa/Lubumbashi',
          'Africa/Lusaka',
          'Africa/Malabo',
          'Africa/Maputo',
          'Africa/Maseru',
          'Africa/Mbabane',
          'Africa/Mogadishu',
          'Africa/Monrovia',
          'Africa/Nairobi',
          'Africa/Ndjamena',
          'Africa/Niamey',
          'Africa/Nouakchott',
          'Africa/Ouagadougou',
          'Africa/Porto-Novo',
          'Africa/Sao_Tome',
          'Africa/Timbuktu',
          'Africa/Tripoli',
          'Africa/Tunis',
          'Africa/Windhoek',
          'America/Adak',
          'America/Anchorage',
          'America/Anguilla',
          'America/Antigua',
          'America/Araguaina',
          'America/Argentina/Buenos_Aires',
          'America/Argentina/Catamarca',
          'America/Argentina/ComodRivadavia',
          'America/Argentina/Cordoba',
          'America/Argentina/Jujuy',
          'America/Argentina/La_Rioja',
          'America/Argentina/Mendoza',
          'America/Argentina/Rio_Gallegos',
          'America/Argentina/Salta',
          'America/Argentina/San_Juan',
          'America/Argentina/San_Luis',
          'America/Argentina/Tucuman',
          'America/Argentina/Ushuaia',
          'America/Aruba',
          'America/Asuncion',
          'America/Atikokan',
          'America/Atka',
          'America/Bahia',
          'America/Bahia_Banderas',
          'America/Barbados',
          'America/Belem',
          'America/Belize',
          'America/Blanc-Sablon',
          'America/Boa_Vista',
          'America/Bogota',
          'America/Boise',
          'America/Buenos_Aires',
          'America/Cambridge_Bay',
          'America/Campo_Grande',
          'America/Cancun',
          'America/Caracas',
          'America/Catamarca',
          'America/Cayenne',
          'America/Cayman',
          'America/Chicago',
          'America/Chihuahua',
          'America/Ciudad_Juarez',
          'America/Coral_Harbour',
          'America/Cordoba',
          'America/Costa_Rica',
          'America/Coyhaique',
          'America/Creston',
          'America/Cuiaba',
          'America/Curacao',
          'America/Danmarkshavn',
          'America/Dawson',
          'America/Dawson_Creek',
          'America/Denver',
          'America/Detroit',
          'America/Dominica',
          'America/Edmonton',
          'America/Eirunepe',
          'America/El_Salvador',
          'America/Ensenada',
          'America/Fort_Nelson',
          'America/Fort_Wayne',
          'America/Fortaleza',
          'America/Glace_Bay',
          'America/Godthab',
          'America/Goose_Bay',
          'America/Grand_Turk',
          'America/Grenada',
          'America/Guadeloupe',
          'America/Guatemala',
          'America/Guayaquil',
          'America/Guyana',
          'America/Halifax',
          'America/Havana',
          'America/Hermosillo',
          'America/Indiana/Indianapolis',
          'America/Indiana/Knox',
          'America/Indiana/Marengo',
          'America/Indiana/Petersburg',
          'America/Indiana/Tell_City',
          'America/Indiana/Vevay',
          'America/Indiana/Vincennes',
          'America/Indiana/Winamac',
          'America/Indianapolis',
          'America/Inuvik',
          'America/Iqaluit',
          'America/Jamaica',
          'America/Jujuy',
          'America/Juneau',
          'America/Kentucky/Louisville',
          'America/Kentucky/Monticello',
          'America/Knox_IN',
          'America/Kralendijk',
          'America/La_Paz',
          'America/Lima',
          'America/Los_Angeles',
          'America/Louisville',
          'America/Lower_Princes',
          'America/Maceio',
          'America/Managua',
          'America/Manaus',
          'America/Marigot',
          'America/Martinique',
          'America/Matamoros',
          'America/Mazatlan',
          'America/Mendoza',
          'America/Menominee',
          'America/Merida',
          'America/Metlakatla',
          'America/Mexico_City',
          'America/Miquelon',
          'America/Moncton',
          'America/Monterrey',
          'America/Montevideo',
          'America/Montreal',
          'America/Montserrat',
          'America/Nassau',
          'America/New_York',
          'America/Nipigon',
          'America/Nome',
          'America/Noronha',
          'America/North_Dakota/Beulah',
          'America/North_Dakota/Center',
          'America/North_Dakota/New_Salem',
          'America/Nuuk',
          'America/Ojinaga',
          'America/Panama',
          'America/Pangnirtung',
          'America/Paramaribo',
          'America/Phoenix',
          'America/Port-au-Prince',
          'America/Port_of_Spain',
          'America/Porto_Acre',
          'America/Porto_Velho',
          'America/Puerto_Rico',
          'America/Punta_Arenas',
          'America/Rainy_River',
          'America/Rankin_Inlet',
          'America/Recife',
          'America/Regina',
          'America/Resolute',
          'America/Rio_Branco',
          'America/Rosario',
          'America/Santa_Isabel',
          'America/Santarem',
          'America/Santiago',
          'America/Santo_Domingo',
          'America/Sao_Paulo',
          'America/Scoresbysund',
          'America/Shiprock',
          'America/Sitka',
          'America/St_Barthelemy',
          'America/St_Johns',
          'America/St_Kitts',
          'America/St_Lucia',
          'America/St_Thomas',
          'America/St_Vincent',
          'America/Swift_Current',
          'America/Tegucigalpa',
          'America/Thule',
          'America/Thunder_Bay',
          'America/Tijuana',
          'America/Toronto',
          'America/Tortola',
          'America/Vancouver',
          'America/Virgin',
          'America/Whitehorse',
          'America/Winnipeg',
          'America/Yakutat',
          'America/Yellowknife',
          'Antarctica/Casey',
          'Antarctica/Davis',
          'Antarctica/DumontDUrville',
          'Antarctica/Macquarie',
          'Antarctica/Mawson',
          'Antarctica/McMurdo',
          'Antarctica/Palmer',
          'Antarctica/Rothera',
          'Antarctica/South_Pole',
          'Antarctica/Syowa',
          'Antarctica/Troll',
          'Antarctica/Vostok',
          'Arctic/Longyearbyen',
          'Asia/Aden',
          'Asia/Almaty',
          'Asia/Amman',
          'Asia/Anadyr',
          'Asia/Aqtau',
          'Asia/Aqtobe',
          'Asia/Ashgabat',
          'Asia/Ashkhabad',
          'Asia/Atyrau',
          'Asia/Baghdad',
          'Asia/Bahrain',
          'Asia/Baku',
          'Asia/Bangkok',
          'Asia/Barnaul',
          'Asia/Beirut',
          'Asia/Bishkek',
          'Asia/Brunei',
          'Asia/Calcutta',
          'Asia/Chita',
          'Asia/Choibalsan',
          'Asia/Chongqing',
          'Asia/Chungking',
          'Asia/Colombo',
          'Asia/Dacca',
          'Asia/Damascus',
          'Asia/Dhaka',
          'Asia/Dili',
          'Asia/Dubai',
          'Asia/Dushanbe',
          'Asia/Famagusta',
          'Asia/Gaza',
          'Asia/Harbin',
          'Asia/Hebron',
          'Asia/Ho_Chi_Minh',
          'Asia/Hong_Kong',
          'Asia/Hovd',
          'Asia/Irkutsk',
          'Asia/Istanbul',
          'Asia/Jakarta',
          'Asia/Jayapura',
          'Asia/Jerusalem',
          'Asia/Kabul',
          'Asia/Kamchatka',
          'Asia/Karachi',
          'Asia/Kashgar',
          'Asia/Kathmandu',
          'Asia/Katmandu',
          'Asia/Khandyga',
          'Asia/Kolkata',
          'Asia/Krasnoyarsk',
          'Asia/Kuala_Lumpur',
          'Asia/Kuching',
          'Asia/Kuwait',
          'Asia/Macao',
          'Asia/Macau',
          'Asia/Magadan',
          'Asia/Makassar',
          'Asia/Manila',
          'Asia/Muscat',
          'Asia/Nicosia',
          'Asia/Novokuznetsk',
          'Asia/Novosibirsk',
          'Asia/Omsk',
          'Asia/Oral',
          'Asia/Phnom_Penh',
          'Asia/Pontianak',
          'Asia/Pyongyang',
          'Asia/Qatar',
          'Asia/Qostanay',
          'Asia/Qyzylorda',
          'Asia/Rangoon',
          'Asia/Riyadh',
          'Asia/Saigon',
          'Asia/Sakhalin',
          'Asia/Samarkand',
          'Asia/Seoul',
          'Asia/Shanghai',
          'Asia/Singapore',
          'Asia/Srednekolymsk',
          'Asia/Taipei',
          'Asia/Tashkent',
          'Asia/Tbilisi',
          'Asia/Tehran',
          'Asia/Tel_Aviv',
          'Asia/Thimbu',
          'Asia/Thimphu',
          'Asia/Tokyo',
          'Asia/Tomsk',
          'Asia/Ujung_Pandang',
          'Asia/Ulaanbaatar',
          'Asia/Ulan_Bator',
          'Asia/Urumqi',
          'Asia/Ust-Nera',
          'Asia/Vientiane',
          'Asia/Vladivostok',
          'Asia/Yakutsk',
          'Asia/Yangon',
          'Asia/Yekaterinburg',
          'Asia/Yerevan',
          'Atlantic/Azores',
          'Atlantic/Bermuda',
          'Atlantic/Canary',
          'Atlantic/Cape_Verde',
          'Atlantic/Faeroe',
          'Atlantic/Faroe',
          'Atlantic/Jan_Mayen',
          'Atlantic/Madeira',
          'Atlantic/Reykjavik',
          'Atlantic/South_Georgia',
          'Atlantic/St_Helena',
          'Atlantic/Stanley',
          'Australia/ACT',
          'Australia/Adelaide',
          'Australia/Brisbane',
          'Australia/Broken_Hill',
          'Australia/Canberra',
          'Australia/Currie',
          'Australia/Darwin',
          'Australia/Eucla',
          'Australia/Hobart',
          'Australia/LHI',
          'Australia/Lindeman',
          'Australia/Lord_Howe',
          'Australia/Melbourne',
          'Australia/NSW',
          'Australia/North',
          'Australia/Perth',
          'Australia/Queensland',
          'Australia/South',
          'Australia/Sydney',
          'Australia/Tasmania',
          'Australia/Victoria',
          'Australia/West',
          'Australia/Yancowinna',
          'Brazil/Acre',
          'Brazil/DeNoronha',
          'Brazil/East',
          'Brazil/West',
          'CET',
          'CST6CDT',
          'Canada/Atlantic',
          'Canada/Central',
          'Canada/Eastern',
          'Canada/Mountain',
          'Canada/Newfoundland',
          'Canada/Pacific',
          'Canada/Saskatchewan',
          'Canada/Yukon',
          'Chile/Continental',
          'Chile/EasterIsland',
          'Cuba',
          'EET',
          'EST',
          'EST5EDT',
          'Egypt',
          'Eire',
          'Etc/GMT',
          'Etc/GMT+0',
          'Etc/GMT+1',
          'Etc/GMT+10',
          'Etc/GMT+11',
          'Etc/GMT+12',
          'Etc/GMT+2',
          'Etc/GMT+3',
          'Etc/GMT+4',
          'Etc/GMT+5',
          'Etc/GMT+6',
          'Etc/GMT+7',
          'Etc/GMT+8',
          'Etc/GMT+9',
          'Etc/GMT-0',
          'Etc/GMT-1',
          'Etc/GMT-10',
          'Etc/GMT-11',
          'Etc/GMT-12',
          'Etc/GMT-13',
          'Etc/GMT-14',
          'Etc/GMT-2',
          'Etc/GMT-3',
          'Etc/GMT-4',
          'Etc/GMT-5',
          'Etc/GMT-6',
          'Etc/GMT-7',
          'Etc/GMT-8',
          'Etc/GMT-9',
          'Etc/GMT0',
          'Etc/Greenwich',
          'Etc/UCT',
          'Etc/UTC',
          'Etc/Universal',
          'Etc/Zulu',
          'Europe/Amsterdam',
          'Europe/Andorra',
          'Europe/Astrakhan',
          'Europe/Athens',
          'Europe/Belfast',
          'Europe/Belgrade',
          'Europe/Berlin',
          'Europe/Bratislava',
          'Europe/Brussels',
          'Europe/Bucharest',
          'Europe/Budapest',
          'Europe/Busingen',
          'Europe/Chisinau',
          'Europe/Copenhagen',
          'Europe/Dublin',
          'Europe/Gibraltar',
          'Europe/Guernsey',
          'Europe/Helsinki',
          'Europe/Isle_of_Man',
          'Europe/Istanbul',
          'Europe/Jersey',
          'Europe/Kaliningrad',
          'Europe/Kiev',
          'Europe/Kirov',
          'Europe/Kyiv',
          'Europe/Lisbon',
          'Europe/Ljubljana',
          'Europe/London',
          'Europe/Luxembourg',
          'Europe/Madrid',
          'Europe/Malta',
          'Europe/Mariehamn',
          'Europe/Minsk',
          'Europe/Monaco',
          'Europe/Moscow',
          'Europe/Nicosia',
          'Europe/Oslo',
          'Europe/Paris',
          'Europe/Podgorica',
          'Europe/Prague',
          'Europe/Riga',
          'Europe/Rome',
          'Europe/Samara',
          'Europe/San_Marino',
          'Europe/Sarajevo',
          'Europe/Saratov',
          'Europe/Simferopol',
          'Europe/Skopje',
          'Europe/Sofia',
          'Europe/Stockholm',
          'Europe/Tallinn',
          'Europe/Tirane',
          'Europe/Tiraspol',
          'Europe/Ulyanovsk',
          'Europe/Uzhgorod',
          'Europe/Vaduz',
          'Europe/Vatican',
          'Europe/Vienna',
          'Europe/Vilnius',
          'Europe/Volgograd',
          'Europe/Warsaw',
          'Europe/Zagreb',
          'Europe/Zaporozhye',
          'Europe/Zurich',
          'GB',
          'GB-Eire',
          'GMT',
          'GMT+0',
          'GMT-0',
          'GMT0',
          'Greenwich',
          'HST',
          'Hongkong',
          'Iceland',
          'Indian/Antananarivo',
          'Indian/Chagos',
          'Indian/Christmas',
          'Indian/Cocos',
          'Indian/Comoro',
          'Indian/Kerguelen',
          'Indian/Mahe',
          'Indian/Maldives',
          'Indian/Mauritius',
          'Indian/Mayotte',
          'Indian/Reunion',
          'Iran',
          'Israel',
          'Jamaica',
          'Japan',
          'Kwajalein',
          'Libya',
          'MET',
          'MST',
          'MST7MDT',
          'Mexico/BajaNorte',
          'Mexico/BajaSur',
          'Mexico/General',
          'NZ',
          'NZ-CHAT',
          'Navajo',
          'PRC',
          'PST8PDT',
          'Pacific/Apia',
          'Pacific/Auckland',
          'Pacific/Bougainville',
          'Pacific/Chatham',
          'Pacific/Chuuk',
          'Pacific/Easter',
          'Pacific/Efate',
          'Pacific/Enderbury',
          'Pacific/Fakaofo',
          'Pacific/Fiji',
          'Pacific/Funafuti',
          'Pacific/Galapagos',
          'Pacific/Gambier',
          'Pacific/Guadalcanal',
          'Pacific/Guam',
          'Pacific/Honolulu',
          'Pacific/Johnston',
          'Pacific/Kanton',
          'Pacific/Kiritimati',
          'Pacific/Kosrae',
          'Pacific/Kwajalein',
          'Pacific/Majuro',
          'Pacific/Marquesas',
          'Pacific/Midway',
          'Pacific/Nauru',
          'Pacific/Niue',
          'Pacific/Norfolk',
          'Pacific/Noumea',
          'Pacific/Pago_Pago',
          'Pacific/Palau',
          'Pacific/Pitcairn',
          'Pacific/Pohnpei',
          'Pacific/Ponape',
          'Pacific/Port_Moresby',
          'Pacific/Rarotonga',
          'Pacific/Saipan',
          'Pacific/Samoa',
          'Pacific/Tahiti',
          'Pacific/Tarawa',
          'Pacific/Tongatapu',
          'Pacific/Truk',
          'Pacific/Wake',
          'Pacific/Wallis',
          'Pacific/Yap',
          'Poland',
          'Portugal',
          'ROC',
          'ROK',
          'Singapore',
          'Turkey',
          'UCT',
          'US/Alaska',
          'US/Aleutian',
          'US/Arizona',
          'US/Central',
          'US/East-Indiana',
          'US/Eastern',
          'US/Hawaii',
          'US/Indiana-Starke',
          'US/Michigan',
          'US/Mountain',
          'US/Pacific',
          'US/Samoa',
          'UTC',
          'Universal',
          'W-SU',
          'WET',
          'Zulu',
        ])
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
        .int()
        .min(1)
        .nullable()
        .meta({
          description:
            "If an alert is staled at a working state, how long until it's state is reset to error",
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ReportPk = os
  .route({
    method: 'DELETE',
    path: '/api/v1/report/{pk}',
    tags: ['Report Schedules'],
    summary: 'Delete a report schedule',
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
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportPkExecute = os
  .route({
    method: 'POST',
    path: '/api/v1/report/{pk}/execute',
    tags: ['Report Schedules'],
    summary: 'Execute a report schedule immediately',
    successDescription: 'Report schedule execution started',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(
    z.object({
      execution_id: z
        .string()
        .meta({ description: 'UUID to track the execution status' })
        .exactOptional(),
      message: z.string().meta({ description: 'Success message' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReportPkLog = os
  .route({
    method: 'GET',
    path: '/api/v1/report/{pk}/log/',
    tags: ['Report Schedules'],
    summary: 'Get a list of report schedule logs',
    description:
      'Gets a list of report schedule logs, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReportPkLogLogId = os
  .route({
    method: 'GET',
    path: '/api/v1/report/{pk}/log/{log_id}',
    tags: ['Report Schedules'],
    summary: 'Get a report schedule log',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Rowlevelsecurity = os
  .route({
    method: 'GET',
    path: '/api/v1/rowlevelsecurity/',
    tags: ['Row Level Security'],
    summary: 'Get a list of RLS',
    description:
      'Gets a list of RLS, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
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
        .array(RLSRestApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Rowlevelsecurity = os
  .route({
    method: 'POST',
    path: '/api/v1/rowlevelsecurity/',
    tags: ['Row Level Security'],
    summary: 'Create a new RLS rule',
    successStatus: 201,
    successDescription: 'RLS Rule added',
  })
  .input(RLSRestApiPostSchema)
  .output(
    z.object({ id: z.number().exactOptional(), result: RLSRestApiPostSchema.exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1Rowlevelsecurity = os
  .route({
    method: 'DELETE',
    path: '/api/v1/rowlevelsecurity/',
    tags: ['Row Level Security'],
    summary: 'Bulk delete RLS rules',
    successDescription: 'RLS Rule bulk delete',
  })
  .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RowlevelsecurityInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/rowlevelsecurity/_info',
    tags: ['Row Level Security'],
    summary: 'Get metadata information about this API resource',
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

export const getApiV1RowlevelsecurityRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/api/v1/rowlevelsecurity/related/{column_name}',
    tags: ['Row Level Security'],
    summary: 'Get related fields data',
    successDescription: 'Related column data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
  .output(RelatedResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RowlevelsecurityPk = os
  .route({
    method: 'GET',
    path: '/api/v1/rowlevelsecurity/{pk}',
    tags: ['Row Level Security'],
    summary: 'Get an RLS',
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
      result: RLSRestApiGetSchema.exactOptional(),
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

export const putApiV1RowlevelsecurityPk = os
  .route({
    method: 'PUT',
    path: '/api/v1/rowlevelsecurity/{pk}',
    tags: ['Row Level Security'],
    summary: 'Update an RLS rule',
    successDescription: 'Rule changed',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      clause: z.string().meta({ description: 'clause_description' }).exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({ description: 'description_description' })
        .exactOptional(),
      filter_type: z
        .enum(['Regular', 'Base'])
        .meta({ description: 'filter_type_description' })
        .exactOptional(),
      group_key: z
        .string()
        .nullable()
        .meta({ description: 'group_key_description' })
        .exactOptional(),
      name: z.string().min(1).max(255).meta({ description: 'name_description' }).exactOptional(),
      subjects: z
        .array(z.int())
        .meta({
          description:
            'Subjects (users, roles, groups) associated with this RLS rule. For regular filters, the rule applies to these subjects. For base filters, these subjects are excluded from the filter.',
        })
        .exactOptional(),
      tables: z.array(z.int()).min(1).meta({ description: 'tables_description' }).exactOptional(),
    }),
  )
  .output(z.object({ id: z.number().exactOptional(), result: RLSRestApiPutSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1RowlevelsecurityPk = os
  .route({
    method: 'DELETE',
    path: '/api/v1/rowlevelsecurity/{pk}',
    tags: ['Row Level Security'],
    summary: 'Delete an RLS',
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
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SavedQuery = os
  .route({
    method: 'GET',
    path: '/api/v1/saved_query/',
    tags: ['Queries'],
    summary: 'Get a list of saved queries',
    description:
      'Gets a list of saved queries, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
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
        .array(SavedQueryRestApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SavedQuery = os
  .route({
    method: 'POST',
    path: '/api/v1/saved_query/',
    tags: ['Queries'],
    summary: 'Create a saved query',
    successStatus: 201,
    successDescription: 'Item inserted',
  })
  .input(SavedQueryRestApiPostSchema)
  .output(
    z.object({
      id: z.string().exactOptional(),
      result: SavedQueryRestApiPostSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SavedQuery = os
  .route({
    method: 'DELETE',
    path: '/api/v1/saved_query/',
    tags: ['Queries'],
    summary: 'Bulk delete saved queries',
    successDescription: 'Saved queries bulk delete',
  })
  .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SavedQueryInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/saved_query/_info',
    tags: ['Queries'],
    summary: 'Get metadata information about this API resource',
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

export const getApiV1SavedQueryDistinctColumnName = os
  .route({
    method: 'GET',
    path: '/api/v1/saved_query/distinct/{column_name}',
    tags: ['Queries'],
    summary: 'Get distinct values from field data',
    successDescription: 'Distinct field data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
  .output(DistincResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SavedQueryExport = os
  .route({
    method: 'GET',
    path: '/api/v1/saved_query/export/',
    tags: ['Queries'],
    summary: 'Download multiple saved queries as YAML files',
    successDescription: 'A zip file with saved query(ies) and database(s) as YAML',
  })
  .input(z.object({ q: GetExportIdsSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SavedQueryImport = os
  .route({
    method: 'POST',
    path: '/api/v1/saved_query/import/',
    tags: ['Queries'],
    summary: 'Import saved queries with associated databases',
    successDescription: 'Saved Query import result',
  })
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SavedQueryRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/api/v1/saved_query/related/{column_name}',
    tags: ['Queries'],
    summary: 'Get related fields data',
    successDescription: 'Related column data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
  .output(RelatedResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SavedQueryPk = os
  .route({
    method: 'GET',
    path: '/api/v1/saved_query/{pk}',
    tags: ['Queries'],
    summary: 'Get a saved query',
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
      result: SavedQueryRestApiGetSchema.exactOptional(),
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

export const putApiV1SavedQueryPk = os
  .route({
    method: 'PUT',
    path: '/api/v1/saved_query/{pk}',
    tags: ['Queries'],
    summary: 'Update a saved query',
    successDescription: 'Item changed',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      catalog: z.string().max(256).nullable().exactOptional(),
      db_id: z.any().nullable().default(null).exactOptional(),
      description: z.string().nullable().exactOptional(),
      extra_json: z.string().nullable().exactOptional(),
      label: z.string().max(256).nullable().exactOptional(),
      schema: z.string().max(128).nullable().exactOptional(),
      sql: z.string().nullable().exactOptional(),
      template_parameters: z.string().nullable().exactOptional(),
    }),
  )
  .output(z.object({ result: SavedQueryRestApiPutSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SavedQueryPk = os
  .route({
    method: 'DELETE',
    path: '/api/v1/saved_query/{pk}',
    tags: ['Queries'],
    summary: 'Delete a saved query',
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
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SecurityCsrfToken = os
  .route({
    method: 'GET',
    path: '/api/v1/security/csrf_token/',
    tags: ['Security'],
    summary: 'Get the CSRF token',
    successDescription: 'Result contains the CSRF token',
  })
  .output(z.object({ result: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SecurityGroups = os
  .route({
    method: 'GET',
    path: '/api/v1/security/groups/',
    tags: ['Security Groups'],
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
        .array(SupersetGroupApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SecurityGroups = os
  .route({
    method: 'POST',
    path: '/api/v1/security/groups/',
    tags: ['Security Groups'],
    successStatus: 201,
    successDescription: 'Group created',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SecurityGroupsInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/security/groups/_info',
    tags: ['Security Groups'],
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

export const getApiV1SecurityGroupsPk = os
  .route({
    method: 'GET',
    path: '/api/v1/security/groups/{pk}',
    tags: ['Security Groups'],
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
      result: SupersetGroupApiGetSchema.exactOptional(),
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

export const putApiV1SecurityGroupsPk = os
  .route({
    method: 'PUT',
    path: '/api/v1/security/groups/{pk}',
    tags: ['Security Groups'],
    successDescription: 'Group updated',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SecurityGroupsPk = os
  .route({
    method: 'DELETE',
    path: '/api/v1/security/groups/{pk}',
    tags: ['Security Groups'],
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
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SecurityGuestToken = os
  .route({
    method: 'POST',
    path: '/api/v1/security/guest_token/',
    tags: ['Security'],
    summary: 'Get a guest token',
    successDescription: 'Result contains the guest token',
  })
  .input(GuestTokenCreateSchema)
  .output(z.object({ token: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SecurityLogin = os
  .route({
    method: 'POST',
    path: '/api/v1/security/login',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SecurityPasswordRecovery = os
  .route({
    method: 'POST',
    path: '/api/v1/security/password_recovery/',
    tags: ['Security'],
    summary: 'Request a password reset link',
    description:
      'Emails a single-use password reset link if the address belongs to an active account with a local password. The response is the same whether or not it does.',
    successDescription: 'Request accepted',
  })
  .input(PasswordRecoveryRequestSchemaSchema)
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SecurityPasswordRecoveryReset = os
  .route({
    method: 'POST',
    path: '/api/v1/security/password_recovery/reset/',
    tags: ['Security'],
    summary: 'Reset a password with a recovery token',
    description:
      "Consumes the single-use token from a password reset link and sets the account's new password. Every existing browser session for the account is signed out.",
    successDescription: 'Password reset',
  })
  .input(PasswordRecoveryResetSchemaSchema)
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SecurityPermissionsResources = os
  .route({
    method: 'GET',
    path: '/api/v1/security/permissions-resources/',
    tags: ['Security Permissions on Resources (View Menus)'],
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
        .array(SupersetPermissionViewMenuApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SecurityPermissionsResources = os
  .route({
    method: 'POST',
    path: '/api/v1/security/permissions-resources/',
    tags: ['Security Permissions on Resources (View Menus)'],
    successStatus: 201,
    successDescription: 'Item inserted',
  })
  .input(SupersetPermissionViewMenuApiPostSchema)
  .output(
    z.object({
      id: z.string().exactOptional(),
      result: SupersetPermissionViewMenuApiPostSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SecurityPermissionsResourcesInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/security/permissions-resources/_info',
    tags: ['Security Permissions on Resources (View Menus)'],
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

export const getApiV1SecurityPermissionsResourcesPk = os
  .route({
    method: 'GET',
    path: '/api/v1/security/permissions-resources/{pk}',
    tags: ['Security Permissions on Resources (View Menus)'],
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
      result: SupersetPermissionViewMenuApiGetSchema.exactOptional(),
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

export const putApiV1SecurityPermissionsResourcesPk = os
  .route({
    method: 'PUT',
    path: '/api/v1/security/permissions-resources/{pk}',
    tags: ['Security Permissions on Resources (View Menus)'],
    successDescription: 'Item changed',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      permission_id: z.any().nullable().default(null).exactOptional(),
      view_menu_id: z.any().nullable().default(null).exactOptional(),
    }),
  )
  .output(z.object({ result: SupersetPermissionViewMenuApiPutSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SecurityPermissionsResourcesPk = os
  .route({
    method: 'DELETE',
    path: '/api/v1/security/permissions-resources/{pk}',
    tags: ['Security Permissions on Resources (View Menus)'],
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
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SecurityPermissions = os
  .route({
    method: 'GET',
    path: '/api/v1/security/permissions/',
    tags: ['Security Permissions'],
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
        .array(PermissionApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SecurityPermissionsInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/security/permissions/_info',
    tags: ['Security Permissions'],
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

export const getApiV1SecurityPermissionsPk = os
  .route({
    method: 'GET',
    path: '/api/v1/security/permissions/{pk}',
    tags: ['Security Permissions'],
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
      result: PermissionApiGetSchema.exactOptional(),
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

export const postApiV1SecurityRefresh = os
  .route({
    method: 'POST',
    path: '/api/v1/security/refresh',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SecurityResources = os
  .route({
    method: 'GET',
    path: '/api/v1/security/resources/',
    tags: ['Security Resources (View Menus)'],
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
        .array(ViewMenuApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SecurityResources = os
  .route({
    method: 'POST',
    path: '/api/v1/security/resources/',
    tags: ['Security Resources (View Menus)'],
    successStatus: 201,
    successDescription: 'Item inserted',
  })
  .input(ViewMenuApiPostSchema)
  .output(
    z.object({ id: z.string().exactOptional(), result: ViewMenuApiPostSchema.exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SecurityResourcesInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/security/resources/_info',
    tags: ['Security Resources (View Menus)'],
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

export const getApiV1SecurityResourcesPk = os
  .route({
    method: 'GET',
    path: '/api/v1/security/resources/{pk}',
    tags: ['Security Resources (View Menus)'],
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
      result: ViewMenuApiGetSchema.exactOptional(),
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

export const putApiV1SecurityResourcesPk = os
  .route({
    method: 'PUT',
    path: '/api/v1/security/resources/{pk}',
    tags: ['Security Resources (View Menus)'],
    successDescription: 'Item changed',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().max(250),
    }),
  )
  .output(z.object({ result: ViewMenuApiPutSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SecurityResourcesPk = os
  .route({
    method: 'DELETE',
    path: '/api/v1/security/resources/{pk}',
    tags: ['Security Resources (View Menus)'],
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
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SecurityRoles = os
  .route({
    method: 'GET',
    path: '/api/v1/security/roles/',
    tags: ['Security Roles'],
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
        .array(SupersetRoleApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SecurityRoles = os
  .route({
    method: 'POST',
    path: '/api/v1/security/roles/',
    tags: ['Security Roles'],
    successStatus: 201,
    successDescription: 'Item inserted',
  })
  .input(SupersetRoleApiPostSchema)
  .output(
    z.object({ id: z.string().exactOptional(), result: SupersetRoleApiPostSchema.exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SecurityRolesInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/security/roles/_info',
    tags: ['Security Roles'],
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

export const getApiV1SecurityRolesSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/security/roles/search/',
    tags: ['Security Roles'],
    summary: 'List roles',
    description: 'Fetch a paginated list of roles with user and permission IDs.',
    successDescription: 'Successfully retrieved roles',
  })
  .input(
    z.object({
      q: z
        .object({
          filters: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  col: z.enum(['user_ids', 'permission_ids', 'name']).exactOptional(),
                  value: z.string().exactOptional(),
                }),
              ),
            )
            .exactOptional(),
          order_column: z.enum(['id', 'name']).default('id').exactOptional(),
          order_direction: z.enum(['asc', 'desc']).default('asc').exactOptional(),
          page: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .default(0)
            .exactOptional(),
          page_size: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .default(10)
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(RolesResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SecurityRolesPk = os
  .route({
    method: 'GET',
    path: '/api/v1/security/roles/{pk}',
    tags: ['Security Roles'],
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
      result: SupersetRoleApiGetSchema.exactOptional(),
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

export const putApiV1SecurityRolesPk = os
  .route({
    method: 'PUT',
    path: '/api/v1/security/roles/{pk}',
    tags: ['Security Roles'],
    successDescription: 'Item changed',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().max(64),
    }),
  )
  .output(z.object({ result: SupersetRoleApiPutSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SecurityRolesPk = os
  .route({
    method: 'DELETE',
    path: '/api/v1/security/roles/{pk}',
    tags: ['Security Roles'],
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
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SecurityRolesRoleIdGroups = os
  .route({
    method: 'PUT',
    path: '/api/v1/security/roles/{role_id}/groups',
    tags: ['Security Roles'],
    successDescription: 'Role groups updated',
  })
  .input(
    z.object({
      role_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      group_ids: z.array(z.int()).meta({ description: 'List of group ids' }),
    }),
  )
  .output(z.object({ result: RoleGroupPutSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SecurityRolesRoleIdPermissions = os
  .route({
    method: 'POST',
    path: '/api/v1/security/roles/{role_id}/permissions',
    tags: ['Security Roles'],
    successDescription: 'Permissions added',
  })
  .input(
    z.object({
      role_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      permission_view_menu_ids: z
        .array(z.int())
        .meta({ description: 'List of permission view menu id' }),
    }),
  )
  .output(z.object({ result: RolePermissionPostSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SecurityRolesRoleIdPermissions = os
  .route({
    method: 'GET',
    path: '/api/v1/security/roles/{role_id}/permissions/',
    tags: ['Security Roles'],
    successDescription: 'List of permissions',
  })
  .input(
    z.object({
      role_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ result: z.array(RolePermissionListSchemaSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SecurityRolesRoleIdUsers = os
  .route({
    method: 'PUT',
    path: '/api/v1/security/roles/{role_id}/users',
    tags: ['Security Roles'],
    successDescription: 'Role users updated',
  })
  .input(
    z.object({
      role_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      user_ids: z.array(z.int()).meta({ description: 'List of user ids' }),
    }),
  )
  .output(z.object({ result: RoleUserPutSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SecuritySubject = os
  .route({
    method: 'GET',
    path: '/api/v1/security/subject/',
    tags: ['Security Subjects'],
    summary: 'Get a list of Subjects',
    description:
      'Gets a list of Subjects, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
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
        .array(SubjectRestApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SecuritySubjectInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/security/subject/_info',
    tags: ['Security Subjects'],
    summary: 'Get metadata information about this API resource',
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

export const getApiV1SecuritySubjectPk = os
  .route({
    method: 'GET',
    path: '/api/v1/security/subject/{pk}',
    tags: ['Security Subjects'],
    summary: 'Get a Subject',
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
      result: SubjectRestApiGetSchema.exactOptional(),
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

export const getApiV1SecurityUserRegistrations = os
  .route({
    method: 'GET',
    path: '/api/v1/security/user_registrations/',
    tags: ['UserRegistrationsRestAPI'],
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
        .array(UserRegistrationsRestAPIGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SecurityUserRegistrationsInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/security/user_registrations/_info',
    tags: ['UserRegistrationsRestAPI'],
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

export const getApiV1SecurityUserRegistrationsPk = os
  .route({
    method: 'GET',
    path: '/api/v1/security/user_registrations/{pk}',
    tags: ['UserRegistrationsRestAPI'],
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
      result: UserRegistrationsRestAPIGetSchema.exactOptional(),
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

export const deleteApiV1SecurityUserRegistrationsPk = os
  .route({
    method: 'DELETE',
    path: '/api/v1/security/user_registrations/{pk}',
    tags: ['UserRegistrationsRestAPI'],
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
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SecurityUsers = os
  .route({
    method: 'GET',
    path: '/api/v1/security/users/',
    tags: ['Security Users'],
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
        .array(SupersetUserApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SecurityUsers = os
  .route({
    method: 'POST',
    path: '/api/v1/security/users/',
    tags: ['Security Users'],
    successStatus: 201,
    successDescription: 'User created',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SecurityUsersInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/security/users/_info',
    tags: ['Security Users'],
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

export const getApiV1SecurityUsersPk = os
  .route({
    method: 'GET',
    path: '/api/v1/security/users/{pk}',
    tags: ['Security Users'],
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
      result: SupersetUserApiGetSchema.exactOptional(),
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

export const putApiV1SecurityUsersPk = os
  .route({
    method: 'PUT',
    path: '/api/v1/security/users/{pk}',
    tags: ['Security Users'],
    successDescription: 'User updated',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SecurityUsersPk = os
  .route({
    method: 'DELETE',
    path: '/api/v1/security/users/{pk}',
    tags: ['Security Users'],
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
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SecurityUsersPkSessions = os
  .route({
    method: 'DELETE',
    path: '/api/v1/security/users/{pk}/sessions',
    tags: ['Security Users'],
    successDescription: 'Sessions terminated',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SemanticLayer = os
  .route({
    method: 'GET',
    path: '/api/v1/semantic_layer/',
    tags: ['Semantic Layers'],
    summary: 'List all semantic layers',
    successDescription: 'A list of semantic layers',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SemanticLayer = os
  .route({
    method: 'POST',
    path: '/api/v1/semantic_layer/',
    tags: ['Semantic Layers'],
    summary: 'Create a semantic layer',
    successStatus: 201,
    successDescription: 'Semantic layer created',
  })
  .input(
    z.object({
      cache_timeout: z.int().exactOptional(),
      configuration: z.object({}).exactOptional(),
      description: z.string().exactOptional(),
      name: z.string().exactOptional(),
      type: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SemanticLayerConnections = os
  .route({
    method: 'GET',
    path: '/api/v1/semantic_layer/connections/',
    tags: ['Semantic Layers'],
    summary: 'List databases and semantic layers combined',
    successDescription: 'Combined list of databases and semantic layers',
  })
  .input(z.object({ q: GetListSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SemanticLayerSchemaConfiguration = os
  .route({
    method: 'POST',
    path: '/api/v1/semantic_layer/schema/configuration',
    tags: ['Semantic Layers'],
    summary: 'Get configuration schema for a semantic layer type',
    successDescription: 'Configuration JSON Schema',
  })
  .input(
    z.object({ configuration: z.object({}).exactOptional(), type: z.string().exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SemanticLayerTypes = os
  .route({
    method: 'GET',
    path: '/api/v1/semantic_layer/types',
    tags: ['Semantic Layers'],
    summary: 'List available semantic layer types',
    successDescription: 'A list of semantic layer types',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SemanticLayerUuid = os
  .route({
    method: 'GET',
    path: '/api/v1/semantic_layer/{uuid}',
    tags: ['Semantic Layers'],
    summary: 'Get a semantic layer by UUID',
    successDescription: 'A semantic layer',
  })
  .input(z.object({ uuid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SemanticLayerUuid = os
  .route({
    method: 'PUT',
    path: '/api/v1/semantic_layer/{uuid}',
    tags: ['Semantic Layers'],
    summary: 'Update a semantic layer',
    successDescription: 'Semantic layer updated',
  })
  .input(
    z.object({
      uuid: z.string(),
      cache_timeout: z.int().exactOptional(),
      configuration: z.object({}).exactOptional(),
      description: z.string().exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SemanticLayerUuid = os
  .route({
    method: 'DELETE',
    path: '/api/v1/semantic_layer/{uuid}',
    tags: ['Semantic Layers'],
    summary: 'Delete a semantic layer',
    successDescription: 'Semantic layer deleted',
  })
  .input(z.object({ uuid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SemanticLayerUuidClearCache = os
  .route({
    method: 'POST',
    path: '/api/v1/semantic_layer/{uuid}/clear_cache',
    tags: ['Semantic Layers'],
    summary: "Clear a semantic layer's cache",
    successDescription: 'Cache cleared; reload to fetch metadata',
  })
  .input(z.object({ uuid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SemanticLayerUuidSchemaRuntime = os
  .route({
    method: 'POST',
    path: '/api/v1/semantic_layer/{uuid}/schema/runtime',
    tags: ['Semantic Layers'],
    summary: 'Get runtime schema for a semantic layer',
    successDescription: 'Runtime JSON Schema',
  })
  .input(z.object({ uuid: z.string(), runtime_data: z.object({}).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SemanticLayerUuidViews = os
  .route({
    method: 'POST',
    path: '/api/v1/semantic_layer/{uuid}/views',
    tags: ['Semantic Layers'],
    summary: 'List available views from a semantic layer',
    successDescription: 'Available views',
  })
  .input(z.object({ uuid: z.string(), runtime_data: z.object({}).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SemanticView = os
  .route({
    method: 'POST',
    path: '/api/v1/semantic_view/',
    tags: ['SemanticViewRestApi'],
    summary: 'Create semantic views',
    successStatus: 201,
    successDescription: 'Semantic views created',
  })
  .input(
    z.object({
      views: z
        .array(
          z.object({
            cache_timeout: z.int().exactOptional(),
            configuration: z.object({}).exactOptional(),
            description: z.string().exactOptional(),
            name: z.string().exactOptional(),
            semantic_layer_uuid: z.string().exactOptional(),
          }),
        )
        .meta({
          description:
            'At most SEMANTIC_VIEW_BULK_CREATE_MAX_VIEWS views. Views not validated within SEMANTIC_VIEW_BULK_CREATE_TIMEOUT seconds are reported with error_type TIMEOUT.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SemanticView = os
  .route({
    method: 'DELETE',
    path: '/api/v1/semantic_view/',
    tags: ['SemanticViewRestApi'],
    summary: 'Bulk delete semantic views',
    successDescription: 'Semantic views deleted',
  })
  .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SemanticViewPk = os
  .route({
    method: 'PUT',
    path: '/api/v1/semantic_view/{pk}',
    tags: ['SemanticViewRestApi'],
    summary: 'Update a semantic view',
    successDescription: 'Semantic view changed',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cache_timeout: z.int().nullable().exactOptional(),
      description: z.string().nullable().exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z.number().exactOptional(),
      result: SemanticViewRestApiPutSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SemanticViewPk = os
  .route({
    method: 'DELETE',
    path: '/api/v1/semantic_view/{pk}',
    tags: ['SemanticViewRestApi'],
    summary: 'Delete a semantic view',
    successDescription: 'Semantic view deleted',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SemanticViewPkStructure = os
  .route({
    method: 'GET',
    path: '/api/v1/semantic_view/{pk}/structure',
    tags: ['SemanticViewRestApi'],
    summary: 'Get semantic view structure',
    successDescription: 'Semantic view structure',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Sqllab = os
  .route({
    method: 'GET',
    path: '/api/v1/sqllab/',
    tags: ['SQL Lab'],
    summary: 'Get the bootstrap data for SqlLab page',
    description:
      "Assembles SQLLab bootstrap data (active_tab, databases, queries, tab_state_ids) in a single endpoint. The data can be assembled from the current user's id.",
    successDescription: 'Returns the initial bootstrap data for SqlLab',
  })
  .output(SQLLabBootstrapSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SqllabEstimate = os
  .route({
    method: 'POST',
    path: '/api/v1/sqllab/estimate/',
    tags: ['SQL Lab'],
    summary: 'Estimate the SQL query execution cost',
    successDescription: 'Query estimation result',
  })
  .input(EstimateQueryCostSchemaSchema)
  .output(z.object({ result: z.object({}).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SqllabExecute = os
  .route({
    method: 'POST',
    path: '/api/v1/sqllab/execute/',
    tags: ['SQL Lab'],
    summary: 'Execute a SQL query',
    successDescription: 'Query execution result',
  })
  .input(ExecutePayloadSchemaSchema)
  .output(QueryExecutionResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SqllabExportClientId = os
  .route({
    method: 'GET',
    path: '/api/v1/sqllab/export/{client_id}/',
    tags: ['SQL Lab'],
    summary: 'Export the SQL query results to a CSV',
    successDescription: 'SQL query results',
  })
  .input(
    z.object({
      client_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SqllabExportStreaming = os
  .route({
    method: 'POST',
    path: '/api/v1/sqllab/export_streaming/',
    tags: ['SQL Lab'],
    summary: 'Export SQL query results to CSV with streaming',
    successDescription: 'Streaming CSV export',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SqllabFormatSql = os
  .route({
    method: 'POST',
    path: '/api/v1/sqllab/format_sql/',
    tags: ['SQL Lab'],
    summary: 'Format SQL code',
    successDescription: 'Format SQL result',
  })
  .input(FormatQueryPayloadSchemaSchema)
  .output(z.object({ result: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SqllabPermalink = os
  .route({
    method: 'POST',
    path: '/api/v1/sqllab/permalink',
    tags: ['SQL Lab Permanent Link'],
    summary: 'Create a new permanent link',
    successStatus: 201,
    successDescription: 'The permanent link was stored successfully.',
  })
  .input(ExplorePermalinkStateSchemaSchema)
  .output(
    z.object({
      key: z
        .string()
        .meta({ description: 'The key to retrieve the permanent link data.' })
        .exactOptional(),
      url: z.string().meta({ description: 'permanent link.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SqllabPermalinkKey = os
  .route({
    method: 'GET',
    path: '/api/v1/sqllab/permalink/{key}',
    tags: ['SQL Lab Permanent Link'],
    summary: 'Get permanent link state for SQLLab editor.',
    successDescription: 'Returns the stored form_data.',
  })
  .input(z.object({ key: z.string() }))
  .output(
    z.object({ state: z.object({}).meta({ description: 'The stored state' }).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SqllabResults = os
  .route({
    method: 'GET',
    path: '/api/v1/sqllab/results/',
    tags: ['SQL Lab'],
    summary: 'Get the result of a SQL query execution',
    successDescription: 'SQL query execution result',
  })
  .input(z.object({ q: SqlLabGetResultsSchemaSchema.exactOptional() }))
  .output(QueryExecutionResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Tag = os
  .route({
    method: 'GET',
    path: '/api/v1/tag/',
    tags: ['Tags'],
    summary: 'Get a list of tags',
    description:
      'Get a list of tags, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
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
        .array(TagRestApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Tag = os
  .route({
    method: 'POST',
    path: '/api/v1/tag/',
    tags: ['Tags'],
    summary: 'Create a tag',
    description: 'Create a new Tag',
    successStatus: 201,
    successDescription: 'Tag added',
  })
  .input(TagRestApiPostSchema)
  .output(
    z.object({ id: z.number().exactOptional(), result: TagRestApiPostSchema.exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1Tag = os
  .route({
    method: 'DELETE',
    path: '/api/v1/tag/',
    tags: ['Tags'],
    summary: 'Bulk delete tags',
    description: 'Bulk deletes tags. This will remove all tagged objects with this tag.',
    successDescription: 'Deletes multiple Tags',
  })
  .input(z.object({ q: DeleteTagsSchemaSchema.exactOptional() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TagInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/tag/_info',
    tags: ['Tags'],
    summary: 'Get metadata information about tag API endpoints',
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

export const postApiV1TagBulkCreate = os
  .route({
    method: 'POST',
    path: '/api/v1/tag/bulk_create',
    tags: ['Tags'],
    summary: 'Bulk create tags and tagged objects',
    successDescription: 'Bulk created tags and tagged objects',
  })
  .input(TagPostBulkSchemaSchema)
  .output(TagPostBulkResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TagFavoriteStatus = os
  .route({
    method: 'GET',
    path: '/api/v1/tag/favorite_status/',
    tags: ['Tags'],
    description: 'Get favorited tags for current user',
    successDescription: 'None',
  })
  .input(z.object({ q: GetFavStarIdsSchemaSchema.exactOptional() }))
  .output(GetFavStarIdsSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TagGetObjects = os
  .route({
    method: 'GET',
    path: '/api/v1/tag/get_objects/',
    tags: ['Tags'],
    summary: 'Get all objects associated with a tag',
    description: 'Get all objects associated with a tag. If tagIds is set, tags will be ignored.',
    successDescription: 'List of tagged objects associated with a Tag',
  })
  .input(
    z.object({
      tagIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ result: z.array(TaggedObjectEntityResponseSchemaSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TagRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/api/v1/tag/related/{column_name}',
    tags: ['Tags'],
    summary: 'Get related fields data',
    successDescription: 'Related column data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
  .output(RelatedResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TagObjectTypeObjectId = os
  .route({
    method: 'POST',
    path: '/api/v1/tag/{object_type}/{object_id}/',
    tags: ['Tags'],
    summary: 'Add tags to an object',
    description: 'Adds tags to an object. Creates new tags if they do not already exist.',
    successStatus: 201,
    successDescription: 'Tag added',
  })
  .input(
    z.object({
      object_type: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      object_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      tags: z
        .array(z.string())
        .meta({ description: 'list of tag names to add to object' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TagObjectTypeObjectIdTag = os
  .route({
    method: 'DELETE',
    path: '/api/v1/tag/{object_type}/{object_id}/{tag}/',
    tags: ['Tags'],
    summary: 'Delete a tagged object',
    successDescription: 'Chart delete',
  })
  .input(
    z.object({
      tag: z.string(),
      object_type: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      object_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TagPk = os
  .route({
    method: 'GET',
    path: '/api/v1/tag/{pk}',
    tags: ['Tags'],
    summary: 'Get a tag detail information',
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
      result: TagRestApiGetSchema.exactOptional(),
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

export const putApiV1TagPk = os
  .route({
    method: 'PUT',
    path: '/api/v1/tag/{pk}',
    tags: ['Tags'],
    summary: 'Update a tag',
    description: 'Changes a Tag.',
    successDescription: 'Tag changed',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      description: z.string().nullable().exactOptional(),
      name: z.string().min(1).exactOptional(),
      objects_to_tag: z.array(z.any()).meta({ description: 'Objects to tag' }).exactOptional(),
    }),
  )
  .output(z.object({ id: z.number().exactOptional(), result: TagRestApiPutSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TagPk = os
  .route({
    method: 'DELETE',
    path: '/api/v1/tag/{pk}',
    tags: ['Tags'],
    summary: 'Delete a tag',
    description: 'Delete a Tag by id. This will remove all tagged objects with this tag.',
    successDescription: 'Tag deleted',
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

export const postApiV1TagPkFavorites = os
  .route({
    method: 'POST',
    path: '/api/v1/tag/{pk}/favorites/',
    tags: ['Tags'],
    description: 'Marks the tag as favorite for the current user',
    successDescription: 'Tag added to favorites',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ result: z.object({}).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TagPkFavorites = os
  .route({
    method: 'DELETE',
    path: '/api/v1/tag/{pk}/favorites/',
    tags: ['Tags'],
    description: 'Remove the tag from the user favorite list',
    successDescription: 'Tag removed from favorites',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ result: z.object({}).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Theme = os
  .route({
    method: 'GET',
    path: '/api/v1/theme/',
    tags: ['Themes'],
    summary: 'Get a list of themes',
    description:
      'Gets a list of themes, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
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
        .array(ThemeRestApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Theme = os
  .route({
    method: 'POST',
    path: '/api/v1/theme/',
    tags: ['Themes'],
    summary: 'Create a theme',
    successStatus: 201,
    successDescription: 'Theme created',
  })
  .input(ThemeRestApiPostSchema)
  .output(
    z.object({ id: z.number().exactOptional(), result: ThemeRestApiPostSchema.exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1Theme = os
  .route({
    method: 'DELETE',
    path: '/api/v1/theme/',
    tags: ['Themes'],
    summary: 'Bulk delete themes',
    successDescription: 'Themes bulk delete',
  })
  .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ThemeInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/theme/_info',
    tags: ['Themes'],
    summary: 'Get metadata information about this API resource',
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

export const getApiV1ThemeExport = os
  .route({
    method: 'GET',
    path: '/api/v1/theme/export/',
    tags: ['Themes'],
    summary: 'Download multiple themes as YAML files',
    successDescription: 'Theme export',
  })
  .input(z.object({ q: GetExportIdsSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ThemeImport = os
  .route({
    method: 'POST',
    path: '/api/v1/theme/import/',
    tags: ['Themes'],
    summary: 'Import themes from a ZIP file',
    successDescription: 'Theme imported',
  })
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ThemeRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/api/v1/theme/related/{column_name}',
    tags: ['Themes'],
    summary: 'Get related fields data',
    successDescription: 'Related column data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
  .output(RelatedResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ThemeSystem = os
  .route({
    method: 'GET',
    path: '/api/v1/theme/system',
    tags: ['Themes'],
    summary: 'Get the resolved system default and dark themes',
    description:
      'Returns the same processed theme payload embedded in the page bootstrap: the resolved system default and dark themes, the default mode, and the UI theme administration flag. The client uses this to apply system theme changes live without a full page reload, keeping the result identical to what a reload would render.',
    successDescription: 'Resolved system theme slice',
  })
  .output(
    z.object({
      result: z
        .object({
          dark: z.object({}).exactOptional(),
          default: z.object({}).exactOptional(),
          defaultMode: z.string().exactOptional(),
          enableUiThemeAdministration: z.boolean().exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ThemeUnsetSystemDark = os
  .route({
    method: 'DELETE',
    path: '/api/v1/theme/unset_system_dark',
    tags: ['Themes'],
    summary: 'Clear the system dark theme',
    successDescription: 'System dark theme cleared',
  })
  .output(z.object({ result: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ThemeUnsetSystemDefault = os
  .route({
    method: 'DELETE',
    path: '/api/v1/theme/unset_system_default',
    tags: ['Themes'],
    summary: 'Clear the system default theme',
    successDescription: 'System default theme cleared',
  })
  .output(z.object({ result: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ThemePk = os
  .route({
    method: 'GET',
    path: '/api/v1/theme/{pk}',
    tags: ['Themes'],
    summary: 'Get a theme',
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
      result: ThemeRestApiGetSchema.exactOptional(),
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

export const putApiV1ThemePk = os
  .route({
    method: 'PUT',
    path: '/api/v1/theme/{pk}',
    tags: ['Themes'],
    summary: 'Update a theme',
    successDescription: 'Theme updated',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      editors: z
        .array(
          z
            .int()
            .meta({
              description:
                'A list of subject IDs (users, roles, or groups) that are allowed to edit this theme.',
            }),
        )
        .exactOptional(),
      json_data: z.string(),
      theme_name: z.string(),
    }),
  )
  .output(
    z.object({ id: z.number().exactOptional(), result: ThemeRestApiPutSchema.exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ThemePk = os
  .route({
    method: 'DELETE',
    path: '/api/v1/theme/{pk}',
    tags: ['Themes'],
    summary: 'Delete a theme',
    successDescription: 'Theme deleted',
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

export const putApiV1ThemePkSetSystemDark = os
  .route({
    method: 'PUT',
    path: '/api/v1/theme/{pk}/set_system_dark',
    tags: ['Themes'],
    summary: 'Set a theme as the system dark theme',
    successDescription: 'Theme successfully set as system dark',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ id: z.int().exactOptional(), result: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ThemePkSetSystemDefault = os
  .route({
    method: 'PUT',
    path: '/api/v1/theme/{pk}/set_system_default',
    tags: ['Themes'],
    summary: 'Set a theme as the system default theme',
    successDescription: 'Theme successfully set as system default',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ id: z.int().exactOptional(), result: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UserUserIdAvatarPng = os
  .route({
    method: 'GET',
    path: '/api/v1/user/{user_id}/avatar.png',
    tags: ['User'],
    summary: 'Get the user avatar',
    description:
      'Gets the avatar URL for the user with the given ID, or returns a 401 error if the user is unauthenticated.',
  })
  .input(z.object({ user_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Widget = os
  .route({
    method: 'GET',
    path: '/api/v1/widget/',
    tags: ['Widgets'],
    summary: 'Get a list of widgets',
    description:
      'Gets a list of saved widgets, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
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
        .array(WidgetRestApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Widget = os
  .route({
    method: 'POST',
    path: '/api/v1/widget/',
    tags: ['Widgets'],
    summary: 'Create a widget',
    successStatus: 201,
    successDescription: 'Widget created, with its revision as the ETag',
  })
  .input(WidgetRestApiPostSchema)
  .output(z.object({ result: WidgetRestApiGetSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WidgetInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/widget/_info',
    tags: ['Widgets'],
    summary: 'Get metadata information about this API resource',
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

export const getApiV1WidgetRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/api/v1/widget/related/{column_name}',
    tags: ['Widgets'],
    summary: 'Get related fields data',
    successDescription: 'Related column data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
  .output(RelatedResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WidgetWidgetUuid = os
  .route({
    method: 'GET',
    path: '/api/v1/widget/{widget_uuid}',
    tags: ['Widgets'],
    summary: 'Get a widget',
    successDescription: 'Widget detail, with its revision as the ETag',
  })
  .input(z.object({ widget_uuid: z.uuid() }))
  .output(z.object({ result: WidgetRestApiGetSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1WidgetWidgetUuid = os
  .route({
    method: 'PUT',
    path: '/api/v1/widget/{widget_uuid}',
    tags: ['Widgets'],
    summary: 'Update a widget',
    description:
      'Send the revision the change is based on in the If-Match header; a stale revision is rejected with 409 and the current revision.',
    successDescription: 'Widget updated, with its new revision as the ETag',
  })
  .input(
    z.object({
      widget_uuid: z.uuid(),
      description: z
        .string()
        .nullable()
        .meta({
          description:
            'What the widget shows, its business meaning and any caveats. Agents read it to understand the widget without loading its full configuration.',
        })
        .exactOptional(),
      editors: z
        .array(z.int())
        .meta({
          description: 'A list of subject IDs (users, roles, or groups) that can alter the widget.',
        })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(250)
        .meta({ description: 'The display name of the widget.' })
        .exactOptional(),
      props: z
        .object({})
        .meta({ description: "The widget's type-specific values, as a JSON object." })
        .exactOptional(),
      schema_version: z
        .int()
        .min(1)
        .meta({ description: "The version of the widget's schema that the props conform to." })
        .exactOptional(),
      viewers: z
        .array(z.int())
        .meta({
          description: 'A list of subject IDs (users, roles, or groups) that can view the widget.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ result: WidgetRestApiGetSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1WidgetWidgetUuid = os
  .route({
    method: 'DELETE',
    path: '/api/v1/widget/{widget_uuid}',
    tags: ['Widgets'],
    summary: 'Delete a widget',
    successDescription: 'Widget deleted',
  })
  .input(z.object({ widget_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WidgetsTypeWidgetTypeControlSchema = os
  .route({
    method: 'GET',
    path: '/api/v1/widgets/type/{widget_type}/control-schema',
    tags: ['Dashboard Controls (experimental)'],
    summary: 'Get the base control schema for a widget type',
    successDescription: 'Control JSON Schema',
  })
  .input(z.object({ widget_type: z.string() }))
  .output(z.object({ result: z.object({}).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1WidgetsTypeWidgetTypeControlSchema = os
  .route({
    method: 'POST',
    path: '/api/v1/widgets/type/{widget_type}/control-schema',
    tags: ['Dashboard Controls (experimental)'],
    summary: 'Get the enriched control schema (or requested subtrees)',
    successDescription: 'Control JSON Schema, or a map of path to schema',
  })
  .input(
    z.object({
      widget_type: z.string(),
      control_values: z.object({}).exactOptional(),
      paths: z
        .array(z.string())
        .meta({
          description:
            'When given, return a `{path: schema}` map of just these drill-in subtrees instead of the whole schema.',
        })
        .exactOptional(),
      series: z.array(z.string()).exactOptional(),
    }),
  )
  .output(z.object({ result: z.object({}).exactOptional(), warning: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1WidgetsTypeWidgetTypeValidate = os
  .route({
    method: 'POST',
    path: '/api/v1/widgets/type/{widget_type}/validate',
    tags: ['Dashboard Controls (experimental)'],
    summary: 'Validate control values for a widget type',
    successDescription: 'Validation result',
  })
  .input(z.object({ widget_type: z.string(), control_values: z.object({}).exactOptional() }))
  .output(
    z.object({
      result: z
        .object({
          errors: z.array(z.object({})).exactOptional(),
          values: z.object({}).nullable().exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WidgetsTypes = os
  .route({
    method: 'GET',
    path: '/api/v1/widgets/types',
    tags: ['Dashboard Controls (experimental)'],
    summary: 'List widget types that have a schema-driven control panel',
    successDescription: 'A list of widget types',
  })
  .output(z.object({ result: z.array(z.object({})).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
