import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActivityResponseSchema,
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
  DashboardExportXlsxResponseSchemaSchema,
  DashboardGetResponseSchemaSchema,
  DashboardRestApiGetListSchema,
  DashboardRestApiPostSchema,
  DashboardRestApiPutSchema,
  DatabaseConnectionSchemaSchema,
  DatabaseFunctionNamesResponseSchema,
  DatabaseOAuth2TokensRestApiGetListSchema,
  DatabaseRelatedObjectsResponseSchema,
  DatabaseRestApiGetListSchema,
  DatabaseRestApiPostSchema,
  DatabaseRestApiPutSchema,
  DatabaseSSHTunnelSchema,
  DatabaseSchemaAccessForFileUploadResponseSchema,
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
  DistincResponseSchemaSchema,
  EmbeddedDashboardResponseSchemaSchema,
  EncryptedExtraHintsResponseSchemaSchema,
  EstimateQueryCostSchemaSchema,
  ExecutePayloadSchemaSchema,
  ExploreContextSchemaSchema,
  ExplorePermalinkStateSchemaSchema,
  FolderSchema,
  FormatQueryPayloadSchemaSchema,
  GetFavStarIdsSchemaSchema,
  GetOrCreateDatasetSchemaSchema,
  GuestTokenCreateSchema,
  LogRestApiGetListSchema,
  LogRestApiGetSchema,
  LogRestApiPostSchema,
  PasswordRecoveryRequestSchemaSchema,
  PasswordRecoveryResetSchemaSchema,
  PermissionApiGetListSchema,
  PermissionApiGetSchema,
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
  SelectStarResponseSchemaSchema,
  SemanticViewRestApiPutSchema,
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1AdvancedDataTypeConvert: t.procedure.output(AdvancedDataTypeSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AdvancedDataTypeTypes: t.procedure
    .output(z.object({ result: z.array(z.string()).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayer: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AnnotationLayer: t.procedure
    .input(AnnotationLayerRestApiPostSchema)
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: AnnotationLayerRestApiPostSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AnnotationLayer: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayerInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayerRelatedColumnName: t.procedure
    .input(z.object({ column_name: z.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayerPk: t.procedure
    .input(z.object({ pk: z.int() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AnnotationLayerPk: t.procedure
    .input(
      z.object({
        pk: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AnnotationLayerPk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayerPkAnnotation: t.procedure
    .input(z.object({ pk: z.int() }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AnnotationLayerPkAnnotation: t.procedure
    .input(
      z.object({
        pk: z.int(),
        end_dttm: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The annotation end date time' }),
        json_metadata: z.string().nullable().meta({ description: 'JSON metadata' }).exactOptional(),
        long_descr: z
          .string()
          .nullable()
          .meta({ description: 'A long description' })
          .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AnnotationLayerPkAnnotation: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayerPkAnnotationAnnotationId: t.procedure
    .input(z.object({ pk: z.int(), annotation_id: z.int() }))
    .output(
      z.object({
        id: z.string().meta({ description: 'The item id' }).exactOptional(),
        result: AnnotationRestApiGetSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AnnotationLayerPkAnnotationAnnotationId: t.procedure
    .input(
      z.object({
        pk: z.int(),
        annotation_id: z.int(),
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
        result: AnnotationRestApiPutSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AnnotationLayerPkAnnotationAnnotationId: t.procedure
    .input(z.object({ pk: z.int(), annotation_id: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AssetsExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AssetsImport: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AvailableDomains: t.procedure
    .output(z.object({ result: AvailableDomainsSchemaSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CachekeyInvalidate: t.procedure
    .input(CacheInvalidationRequestSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Canvas: t.procedure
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
          .array(CanvasRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Canvas: t.procedure
    .input(CanvasRestApiPostSchema)
    .output(z.object({ id: z.number().exactOptional(), uuid: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Canvas: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CanvasInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CanvasDraft: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1CanvasDraft: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV1CanvasDraft: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1CanvasDraftCommit: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1CanvasDraftRedo: t.procedure.input(z.object({ revision: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1CanvasDraftUndo: t.procedure.input(z.object({ revision: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CanvasRelatedColumnName: t.procedure
    .input(z.object({ column_name: z.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CanvasSchema: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CanvasIdOrUuidDefinition: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CanvasIdOrUuidDefinitionChanges: t.procedure
    .input(
      z.object({
        id_or_uuid: z.string().meta({ description: 'The canvas id or UUID' }),
        since: z.int().min(0),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CanvasIdOrUuidDraft: t.procedure
    .input(z.object({ id_or_uuid: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CanvasIdOrUuidPlacementPlacementIdData: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CanvasPk: t.procedure
    .input(z.object({ pk: z.int() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CanvasPk: t.procedure
    .input(
      z.object({
        pk: z.int(),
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
        title: z
          .string()
          .min(1)
          .max(500)
          .meta({ description: "The canvas' title." })
          .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CanvasPk: t.procedure.input(z.object({ pk: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CanvasUuidStrVersions: t.procedure
    .input(z.object({ uuid_str: z.uuid() }))
    .output(
      z.object({
        count: z.int().exactOptional(),
        result: z.array(VersionListItemSchemaSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CanvasUuidStrVersionsVersionUuidStr: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CanvasUuidStrVersionsVersionUuidStrRestore: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Chart: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Chart: t.procedure
    .input(ChartRestApiPostSchema)
    .output(
      z.object({ id: z.number().exactOptional(), result: ChartRestApiPostSchema.exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Chart: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartData: t.procedure
    .input(ChartDataQueryContextSchemaSchema)
    .output(ChartDataResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartDataStop: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ChartFavoriteStatus: t.procedure.output(GetFavStarIdsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ChartImport: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartRelatedColumnName: t.procedure
    .input(z.object({ column_name: z.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ChartWarmUpCache: t.procedure
    .input(ChartCacheWarmUpRequestSchemaSchema)
    .output(ChartCacheWarmUpResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartIdOrUuid: t.procedure
    .input(z.object({ id_or_uuid: z.string() }))
    .output(z.object({ result: ChartGetResponseSchemaSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ChartPk: t.procedure
    .input(
      z.object({
        pk: z.int(),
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
          .array(
            z.int().meta({ description: 'A list of dashboards to include this new chart to.' }),
          )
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
                description:
                  'Subject IDs or explicit principal references that can alter the chart.',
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
                description:
                  'Subject IDs or explicit principal references that can view the chart.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ChartPk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartPkCacheScreenshot: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(ChartCacheScreenshotResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartPkData: t.procedure
    .input(
      z.object({
        pk: z.int(),
        format: z.string().exactOptional(),
        type: z.string().exactOptional(),
        force: z.boolean().exactOptional(),
        filters_dashboard_id: z.int().exactOptional(),
      }),
    )
    .output(ChartDataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartPkDeckLayers: t.procedure
    .input(z.object({ pk: z.int() }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartPkFavorites: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ result: z.object({}).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ChartPkFavorites: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ result: z.object({}).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartPkScreenshotDigest: t.procedure
    .input(z.object({ pk: z.int(), digest: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartPkThumbnailDigest: t.procedure
    .input(z.object({ pk: z.int(), digest: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartUuidStrActivity: t.procedure
    .input(
      z.object({
        uuid_str: z.uuid(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        include: z.enum(['self', 'related', 'all']).default('all').exactOptional(),
        q: z.string().exactOptional(),
        page: z.int().min(0).default(0).exactOptional(),
        page_size: z.int().min(1).max(200).default(25).exactOptional(),
      }),
    )
    .output(ActivityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartUuidStrVersions: t.procedure
    .input(z.object({ uuid_str: z.uuid() }))
    .output(
      z.object({
        count: z.int().exactOptional(),
        result: z.array(VersionListItemSchemaSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartUuidStrVersionsVersionUuidStr: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartUuidStrVersionsVersionUuidStrRestore: t.procedure
    .input(z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartUuidPurge: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartUuidRestore: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CssTemplate: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CssTemplate: t.procedure
    .input(CssTemplateRestApiPostSchema)
    .output(
      z.object({
        id: z.string().exactOptional(),
        result: CssTemplateRestApiPostSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CssTemplate: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CssTemplateInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CssTemplateRelatedColumnName: t.procedure
    .input(z.object({ column_name: z.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CssTemplatePk: t.procedure
    .input(z.object({ pk: z.int() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CssTemplatePk: t.procedure
    .input(
      z.object({
        pk: z.int(),
        css: z.string().nullable().exactOptional(),
        template_name: z.string().max(250).nullable().exactOptional(),
      }),
    )
    .output(z.object({ result: CssTemplateRestApiPutSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CssTemplatePk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Dashboard: t.procedure
    .output(
      z.object({
        count: z.int().exactOptional(),
        ids: z.array(z.int()).exactOptional(),
        result: z.array(DashboardRestApiGetListSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Dashboard: t.procedure
    .input(DashboardRestApiPostSchema)
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: DashboardRestApiPostSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Dashboard: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DashboardExportXlsxDownloadJobId: t.procedure
    .input(z.object({ job_id: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardExportXlsxStatusJobId: t.procedure
    .input(z.object({ job_id: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardFavoriteStatus: t.procedure.output(GetFavStarIdsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1DashboardImport: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardPermalinkKey: t.procedure
    .input(z.object({ key: z.string() }))
    .output(
      z.object({ state: z.object({}).meta({ description: 'The stored state' }).exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardRelatedColumnName: t.procedure
    .input(z.object({ column_name: z.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardIdOrSlug: t.procedure
    .input(z.object({ id_or_slug: z.string() }))
    .output(z.object({ result: DashboardGetResponseSchemaSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardIdOrSlugCharts: t.procedure
    .input(z.object({ id_or_slug: z.string() }))
    .output(z.object({ result: z.array(ChartEntityResponseSchemaSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardIdOrSlugCopy: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardIdOrSlugDatasets: t.procedure
    .input(z.object({ id_or_slug: z.string() }))
    .output(z.object({ result: z.array(DashboardDatasetSchemaSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardIdOrSlugEmbedded: t.procedure
    .input(z.object({ id_or_slug: z.string() }))
    .output(z.object({ result: EmbeddedDashboardResponseSchemaSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardIdOrSlugEmbedded: t.procedure
    .input(z.object({ id_or_slug: z.string(), allowed_domains: z.array(z.string()) }))
    .output(z.object({ result: EmbeddedDashboardResponseSchemaSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardIdOrSlugEmbedded: t.procedure
    .input(z.object({ id_or_slug: z.string(), allowed_domains: z.array(z.string()) }))
    .output(z.object({ result: EmbeddedDashboardResponseSchemaSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DashboardIdOrSlugEmbedded: t.procedure
    .input(z.object({ id_or_slug: z.string() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardIdOrSlugTabs: t.procedure
    .input(z.object({ id_or_slug: z.string() }))
    .output(z.object({ result: z.object({}).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardPk: t.procedure
    .input(
      z.object({
        pk: z.int(),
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
          .array(
            z.int().nullable().meta({ description: 'Tags to be associated with the dashboard' }),
          )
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DashboardPk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardPkCacheDashboardScreenshot: t.procedure
    .input(
      z.object({
        pk: z.int(),
        activeTabs: z
          .array(z.string())
          .meta({ description: 'A list representing active tabs.' })
          .exactOptional(),
        anchor: z
          .string()
          .meta({ description: 'A string representing the anchor.' })
          .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardPkChartCustomizations: t.procedure
    .input(
      z.object({
        pk: z.int(),
        deleted: z.array(z.string()).exactOptional(),
        modified: z.array(z.any()).exactOptional(),
        reordered: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ result: z.array(z.any()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardPkColors: t.procedure
    .input(
      z.object({
        pk: z.int(),
        mark_updated: z
          .boolean()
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardPkExportAsExample: t.procedure
    .input(
      z.object({
        pk: z.int(),
        export_data: z.boolean().default(true).exactOptional(),
        sample_rows: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardPkExportXlsx: t.procedure
    .input(
      z.object({
        pk: z.int(),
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
    .output(DashboardExportXlsxResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardPkFavorites: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ result: z.object({}).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DashboardPkFavorites: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ result: z.object({}).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardPkFilterState: t.procedure
    .input(
      z.object({
        pk: z.int(),
        tab_id: z.int().exactOptional(),
        value: z.string().meta({ description: 'Any type of JSON supported text.' }),
      }),
    )
    .output(
      z.object({
        key: z.string().meta({ description: 'The key to retrieve the value.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardPkFilterStateKey: t.procedure
    .input(z.object({ pk: z.int(), key: z.string() }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardPkFilterStateKey: t.procedure
    .input(
      z.object({
        pk: z.int(),
        key: z.string(),
        tab_id: z.int().exactOptional(),
        value: z.string().meta({ description: 'Any type of JSON supported text.' }),
      }),
    )
    .output(
      z.object({
        key: z.string().meta({ description: 'The key to retrieve the value.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DashboardPkFilterStateKey: t.procedure
    .input(z.object({ pk: z.int(), key: z.string(), tab_id: z.int().exactOptional() }))
    .output(
      z.object({
        message: z.string().meta({ description: 'The result of the operation' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardPkFilters: t.procedure
    .input(
      z.object({
        pk: z.int(),
        deleted: z.array(z.string()).exactOptional(),
        modified: z.array(z.any()).exactOptional(),
        reordered: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ result: z.array(z.any()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardPkPermalink: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardPkScreenshotDigest: t.procedure
    .input(
      z.object({
        pk: z.int(),
        digest: z.string(),
        download_format: z.enum(['png', 'pdf']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardPkThumbnailDigest: t.procedure
    .input(z.object({ pk: z.int(), digest: z.string() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardUuidStrActivity: t.procedure
    .input(
      z.object({
        uuid_str: z.uuid(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        include: z.enum(['self', 'related', 'all']).default('all').exactOptional(),
        q: z.string().exactOptional(),
        page: z.int().min(0).default(0).exactOptional(),
        page_size: z.int().min(1).max(200).default(25).exactOptional(),
      }),
    )
    .output(ActivityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardUuidStrVersions: t.procedure
    .input(z.object({ uuid_str: z.uuid() }))
    .output(
      z.object({
        count: z.int().exactOptional(),
        result: z.array(VersionListItemSchemaSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardUuidStrVersionsVersionUuidStr: t.procedure
    .input(
      z.object({
        uuid_str: z.uuid(),
        version_uuid_str: z.uuid(),
        include_restore_impact: z.boolean().default(false).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardUuidStrVersionsVersionUuidStrRestore: t.procedure
    .input(z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardUuidPurge: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardUuidRestore: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Database: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Database: t.procedure
    .input(DatabaseRestApiPostSchema)
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: DatabaseRestApiPostSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabaseInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabaseAvailable: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabaseExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1DatabaseImport: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabaseOauth2: t.procedure
    .input(
      z.object({
        state: z.string().exactOptional(),
        code: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        error: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabaseRelatedColumnName: t.procedure
    .input(z.object({ column_name: z.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabaseTestConnection: t.procedure
    .input(DatabaseTestConnectionSchemaSchema)
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabaseUploadMetadata: t.procedure
    .output(z.object({ result: UploadFileMetadataSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabaseValidateParameters: t.procedure
    .input(DatabaseValidateParametersSchemaSchema)
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DatabasePk: t.procedure
    .input(
      z.object({
        pk: z.int(),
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
      z.object({
        id: z.number().exactOptional(),
        result: DatabaseRestApiPutSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DatabasePk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkCatalogs: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(CatalogsResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkConnection: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(DatabaseConnectionSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkEncryptedExtraHints: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(EncryptedExtraHintsResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkFunctionNames: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(DatabaseFunctionNamesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkOauth2Tokens: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(
      z.object({
        count: z.int().exactOptional(),
        ids: z.array(z.int()).exactOptional(),
        result: z.array(DatabaseOAuth2TokensRestApiGetListSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabasePkOauth2TokensAll: t.procedure.input(z.object({ pk: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1DatabasePkOauth2TokensDelete: t.procedure
    .input(z.object({ pk: z.int(), token_ids: z.array(z.int().min(1)).min(1).max(100) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkRelatedObjects: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(DatabaseRelatedObjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkSchemas: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(SchemasResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkSchemasAccessForFileUpload: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(DatabaseSchemaAccessForFileUploadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkSelectStarTableName: t.procedure
    .input(z.object({ pk: z.int(), table_name: z.string(), schema_name: z.string() }))
    .output(SelectStarResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkSelectStarTableNameSchemaName: t.procedure
    .input(z.object({ pk: z.int(), table_name: z.string(), schema_name: z.string() }))
    .output(SelectStarResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabasePkSyncPermissions: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkTableTableNameSchemaName: t.procedure
    .input(z.object({ pk: z.int(), table_name: z.string(), schema_name: z.string() }))
    .output(TableMetadataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkTableExtraTableNameSchemaName: t.procedure
    .input(z.object({ pk: z.int(), table_name: z.string(), schema_name: z.string() }))
    .output(TableExtraMetadataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkTableMetadata: t.procedure
    .input(
      z.object({
        pk: z.int(),
        name: z.string(),
        schema: z.string().exactOptional(),
        catalog: z.string().exactOptional(),
      }),
    )
    .output(TableExtraMetadataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkTableMetadataExtra: t.procedure
    .input(
      z.object({
        pk: z.int(),
        name: z.string(),
        schema: z.string().exactOptional(),
        catalog: z.string().exactOptional(),
      }),
    )
    .output(TableExtraMetadataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkTables: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(
      z.object({
        count: z.int().exactOptional(),
        result: z
          .array(DatabaseTablesResponseSchema)
          .meta({ description: 'A List of tables for given database' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabasePkUpload: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabasePkValidateSql: t.procedure
    .input(
      z.object({
        pk: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Dataset: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Dataset: t.procedure
    .input(DatasetRestApiPostSchema)
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: DatasetRestApiPostSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Dataset: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetDistinctColumnName: t.procedure
    .input(z.object({ column_name: z.string() }))
    .output(DistincResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetDuplicate: t.procedure
    .input(DatasetDuplicateSchemaSchema)
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: DatasetDuplicateSchemaSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1DatasetGetOrCreate: t.procedure
    .input(GetOrCreateDatasetSchemaSchema)
    .output(z.object({ result: z.object({ table_id: z.int().exactOptional() }).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetImport: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetRelatedColumnName: t.procedure
    .input(z.object({ column_name: z.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetRelatedObjects: t.procedure
    .output(DatasetRelatedObjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DatasetWarmUpCache: t.procedure
    .input(DatasetCacheWarmUpRequestSchemaSchema)
    .output(DatasetCacheWarmUpResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetIdOrUuid: t.procedure
    .input(z.object({ id_or_uuid: z.string(), include_rendered_sql: z.boolean().exactOptional() }))
    .output(
      z.object({
        id: z.string().meta({ description: 'The item id' }).exactOptional(),
        result: DatasetRestApiGetSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetIdOrUuidRelatedObjects: t.procedure
    .input(z.object({ id_or_uuid: z.string() }))
    .output(DatasetRelatedObjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DatasetPk: t.procedure
    .input(
      z.object({
        pk: z.int(),
        override_columns: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DatasetPk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DatasetPkColumnColumnId: t.procedure
    .input(z.object({ pk: z.int(), column_id: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetPkDrillInfo: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ result: z.object({}).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DatasetPkMetricMetricId: t.procedure
    .input(z.object({ pk: z.int(), metric_id: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetPkPartitionMappingPreview: t.procedure
    .input(
      z.object({
        pk: z.int(),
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
            description:
              'One to three existing integer partition keys for explicit data validation',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DatasetPkRefresh: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetUuidStrActivity: t.procedure
    .input(
      z.object({
        uuid_str: z.uuid(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        include: z.enum(['self', 'related', 'all']).default('all').exactOptional(),
        q: z.string().exactOptional(),
        page: z.int().min(0).default(0).exactOptional(),
        page_size: z.int().min(1).max(200).default(25).exactOptional(),
      }),
    )
    .output(ActivityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetUuidStrVersions: t.procedure
    .input(z.object({ uuid_str: z.uuid() }))
    .output(
      z.object({
        count: z.int().exactOptional(),
        result: z.array(VersionListItemSchemaSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetUuidStrVersionsVersionUuidStr: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetUuidStrVersionsVersionUuidStrRestore: t.procedure
    .input(z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetUuidPurge: t.procedure
    .input(z.object({ uuid: z.uuid(), confirmed_impact_token: z.string().min(1) }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetUuidPurgeImpact: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(DatasetPurgeImpactSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetUuidRestore: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Datasource: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DatasourceDatasourceTypeDatasourceId: t.procedure
    .input(z.object({ datasource_type: z.string(), datasource_id: z.int() }))
    .output(z.object({ result: z.object({}).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasourceDatasourceTypeDatasourceIdColumnColumnNameValues: t.procedure
    .input(
      z.object({
        datasource_type: z.string(),
        datasource_id: z.int(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasourceDatasourceTypeDatasourceIdCompatible: t.procedure
    .input(
      z.object({
        datasource_type: z.string(),
        datasource_id: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasourceDatasourceTypeDatasourceIdQuery: t.procedure
    .input(
      z.object({
        datasource_type: z.string(),
        datasource_id: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasourceDatasourceTypeDatasourceIdValidateExpression: t.procedure
    .input(
      z.object({
        datasource_type: z.string(),
        datasource_id: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmbeddedDashboardUuid: t.procedure
    .input(
      z.object({
        uuid: z.string(),
        uiConfig: z.number().exactOptional(),
        show_filters: z.boolean().exactOptional(),
        expand_filters: z.boolean().exactOptional(),
        native_filters_key: z.string().exactOptional(),
        permalink_key: z.string().exactOptional(),
      }),
    )
    .output(z.object({ result: EmbeddedDashboardResponseSchemaSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Explore: t.procedure
    .input(
      z.object({
        form_data_key: z.string().exactOptional(),
        permalink_key: z.string().exactOptional(),
        slice_id: z.int().exactOptional(),
        datasource_id: z.int().exactOptional(),
        datasource_type: z.string().exactOptional(),
      }),
    )
    .output(ExploreContextSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExploreFormData: t.procedure
    .input(
      z.object({
        tab_id: z.int().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExploreFormDataKey: t.procedure
    .input(z.object({ key: z.string() }))
    .output(
      z.object({
        form_data: z.string().meta({ description: 'The stored form_data' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ExploreFormDataKey: t.procedure
    .input(
      z.object({
        key: z.string(),
        tab_id: z.int().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ExploreFormDataKey: t.procedure
    .input(z.object({ key: z.string(), tab_id: z.int().exactOptional() }))
    .output(
      z.object({
        message: z.string().meta({ description: 'The result of the operation' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExplorePermalink: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExplorePermalinkKey: t.procedure
    .input(z.object({ key: z.string() }))
    .output(
      z.object({ state: z.object({}).meta({ description: 'The stored state' }).exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Log: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Log: t.procedure
    .input(LogRestApiPostSchema)
    .output(
      z.object({ id: z.string().exactOptional(), result: LogRestApiPostSchema.exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LogRecentActivity: t.procedure
    .input(z.object({ user_id: z.int() }))
    .output(RecentActivityResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LogPk: t.procedure
    .input(z.object({ pk: z.int() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Me: t.procedure
    .output(z.object({ result: UserResponseSchemaSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1Me: t.procedure
    .input(CurrentUserPutSchemaSchema)
    .output(z.object({ result: UserResponseSchemaSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MeApiKeyScopes: t.procedure
    .output(z.object({ result: z.array(z.string()).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MeRoles: t.procedure
    .output(z.object({ result: UserResponseSchemaSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Menu: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Query: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QueryDistinctColumnName: t.procedure
    .input(z.object({ column_name: z.string() }))
    .output(DistincResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QueryRelatedColumnName: t.procedure
    .input(z.object({ column_name: z.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1QueryStop: t.procedure
    .input(StopQuerySchemaSchema)
    .output(z.object({ result: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QueryUpdatedSince: t.procedure
    .output(
      z.object({
        result: z
          .array(QueryRestApiGetSchema)
          .meta({ description: 'A List of queries that changed after last_updated_ms' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QueryPk: t.procedure
    .input(z.object({ pk: z.int() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Report: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Report: t.procedure
    .input(ReportScheduleRestApiPostSchema)
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: ReportScheduleRestApiPostSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Report: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportConfiguration: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ReportConfiguration: t.procedure
    .input(ReportConfigurationSchemaSchema)
    .output(z.object({ result: ReportConfigurationSchemaSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportRelatedColumnName: t.procedure
    .input(z.object({ column_name: z.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportSlackChannels: t.procedure
    .output(
      z.object({
        result: z
          .array(z.object({ id: z.string().exactOptional(), name: z.string().exactOptional() }))
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportSubscribe: t.procedure
    .input(ReportScheduleRestApiPostSchema)
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: ReportScheduleRestApiPostSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportTeamsDestinations: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportPk: t.procedure
    .input(z.object({ pk: z.int() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ReportPk: t.procedure
    .input(
      z.object({
        pk: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ReportPk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportPkExecute: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(
      z.object({
        execution_id: z
          .string()
          .meta({ description: 'UUID to track the execution status' })
          .exactOptional(),
        message: z.string().meta({ description: 'Success message' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportPkLog: t.procedure
    .input(z.object({ pk: z.int() }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportPkLogLogId: t.procedure
    .input(z.object({ pk: z.int(), log_id: z.int() }))
    .output(
      z.object({
        id: z.string().meta({ description: 'The log id' }).exactOptional(),
        result: ReportExecutionLogRestApiGetSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Rowlevelsecurity: t.procedure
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
          .array(RLSRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Rowlevelsecurity: t.procedure
    .input(RLSRestApiPostSchema)
    .output(
      z.object({ id: z.number().exactOptional(), result: RLSRestApiPostSchema.exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Rowlevelsecurity: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RowlevelsecurityInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RowlevelsecurityRelatedColumnName: t.procedure
    .input(z.object({ column_name: z.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RowlevelsecurityPk: t.procedure
    .input(z.object({ pk: z.int() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RowlevelsecurityPk: t.procedure
    .input(
      z.object({
        pk: z.int(),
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
    .output(
      z.object({ id: z.number().exactOptional(), result: RLSRestApiPutSchema.exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RowlevelsecurityPk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQuery: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SavedQuery: t.procedure
    .input(SavedQueryRestApiPostSchema)
    .output(
      z.object({
        id: z.string().exactOptional(),
        result: SavedQueryRestApiPostSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SavedQuery: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQueryInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQueryDistinctColumnName: t.procedure
    .input(z.object({ column_name: z.string() }))
    .output(DistincResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQueryExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SavedQueryImport: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQueryRelatedColumnName: t.procedure
    .input(z.object({ column_name: z.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQueryPk: t.procedure
    .input(z.object({ pk: z.int() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SavedQueryPk: t.procedure
    .input(
      z.object({
        pk: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SavedQueryPk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityCsrfToken: t.procedure
    .output(z.object({ result: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityGroups: t.procedure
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
          .array(SupersetGroupApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityGroups: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SecurityGroupsInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityGroupsPk: t.procedure
    .input(z.object({ pk: z.int() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityGroupsPk: t.procedure.input(z.object({ pk: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1SecurityGroupsPk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityGuestToken: t.procedure
    .input(GuestTokenCreateSchema)
    .output(z.object({ token: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityLogin: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityPasswordRecovery: t.procedure
    .input(PasswordRecoveryRequestSchemaSchema)
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityPasswordRecoveryReset: t.procedure
    .input(PasswordRecoveryResetSchemaSchema)
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissionsResources: t.procedure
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
          .array(SupersetPermissionViewMenuApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityPermissionsResources: t.procedure
    .input(SupersetPermissionViewMenuApiPostSchema)
    .output(
      z.object({
        id: z.string().exactOptional(),
        result: SupersetPermissionViewMenuApiPostSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissionsResourcesInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissionsResourcesPk: t.procedure
    .input(z.object({ pk: z.int() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityPermissionsResourcesPk: t.procedure
    .input(
      z.object({
        pk: z.int(),
        permission_id: z.any().nullable().default(null).exactOptional(),
        view_menu_id: z.any().nullable().default(null).exactOptional(),
      }),
    )
    .output(z.object({ result: SupersetPermissionViewMenuApiPutSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityPermissionsResourcesPk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissions: t.procedure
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
          .array(PermissionApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissionsInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissionsPk: t.procedure
    .input(z.object({ pk: z.int() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityRefresh: t.procedure
    .output(
      z.object({
        access_token: z
          .string()
          .meta({ description: 'A new refreshed access token' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityResources: t.procedure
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
          .array(ViewMenuApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityResources: t.procedure
    .input(ViewMenuApiPostSchema)
    .output(
      z.object({ id: z.string().exactOptional(), result: ViewMenuApiPostSchema.exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityResourcesInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityResourcesPk: t.procedure
    .input(z.object({ pk: z.int() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityResourcesPk: t.procedure
    .input(z.object({ pk: z.int(), name: z.string().max(250) }))
    .output(z.object({ result: ViewMenuApiPutSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityResourcesPk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityRoles: t.procedure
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
          .array(SupersetRoleApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityRoles: t.procedure
    .input(SupersetRoleApiPostSchema)
    .output(
      z.object({
        id: z.string().exactOptional(),
        result: SupersetRoleApiPostSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityRolesInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityRolesSearch: t.procedure
    .input(
      z.object({
        q: z
          .object({
            filters: z
              .array(
                z.object({
                  col: z.enum(['user_ids', 'permission_ids', 'name']).exactOptional(),
                  value: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            order_column: z.enum(['id', 'name']).default('id').exactOptional(),
            order_direction: z.enum(['asc', 'desc']).default('asc').exactOptional(),
            page: z.int().default(0).exactOptional(),
            page_size: z.int().default(10).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(RolesResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityRolesPk: t.procedure
    .input(z.object({ pk: z.int() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityRolesPk: t.procedure
    .input(z.object({ pk: z.int(), name: z.string().max(64) }))
    .output(z.object({ result: SupersetRoleApiPutSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityRolesPk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityRolesRoleIdGroups: t.procedure
    .input(
      z.object({
        role_id: z.int(),
        group_ids: z.array(z.int()).meta({ description: 'List of group ids' }),
      }),
    )
    .output(z.object({ result: RoleGroupPutSchemaSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityRolesRoleIdPermissions: t.procedure
    .input(
      z.object({
        role_id: z.int(),
        permission_view_menu_ids: z
          .array(z.int())
          .meta({ description: 'List of permission view menu id' }),
      }),
    )
    .output(z.object({ result: RolePermissionPostSchemaSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityRolesRoleIdPermissions: t.procedure
    .input(z.object({ role_id: z.int() }))
    .output(z.object({ result: z.array(RolePermissionListSchemaSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityRolesRoleIdUsers: t.procedure
    .input(
      z.object({
        role_id: z.int(),
        user_ids: z.array(z.int()).meta({ description: 'List of user ids' }),
      }),
    )
    .output(z.object({ result: RoleUserPutSchemaSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecuritySubject: t.procedure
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
          .array(SubjectRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecuritySubjectInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecuritySubjectPk: t.procedure
    .input(z.object({ pk: z.int() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityUserRegistrations: t.procedure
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
          .array(UserRegistrationsRestAPIGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityUserRegistrationsInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityUserRegistrationsPk: t.procedure
    .input(z.object({ pk: z.int() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityUserRegistrationsPk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityUsers: t.procedure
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
          .array(SupersetUserApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityUsers: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SecurityUsersInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityUsersPk: t.procedure
    .input(z.object({ pk: z.int() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityUsersPk: t.procedure.input(z.object({ pk: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1SecurityUsersPk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityUsersPkSessions: t.procedure.input(z.object({ pk: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SemanticLayer: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SemanticLayer: t.procedure
    .input(
      z.object({
        cache_timeout: z.int().exactOptional(),
        configuration: z.object({}).exactOptional(),
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SemanticLayerConnections: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SemanticLayerSchemaConfiguration: t.procedure
    .input(
      z.object({ configuration: z.object({}).exactOptional(), type: z.string().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SemanticLayerTypes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SemanticLayerUuid: t.procedure.input(z.object({ uuid: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1SemanticLayerUuid: t.procedure
    .input(
      z.object({
        uuid: z.string(),
        cache_timeout: z.int().exactOptional(),
        configuration: z.object({}).exactOptional(),
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SemanticLayerUuid: t.procedure.input(z.object({ uuid: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SemanticLayerUuidClearCache: t.procedure
    .input(z.object({ uuid: z.string(), body: z.strictObject({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SemanticLayerUuidSchemaRuntime: t.procedure
    .input(z.object({ uuid: z.string(), runtime_data: z.object({}).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SemanticLayerUuidViews: t.procedure
    .input(z.object({ uuid: z.string(), runtime_data: z.object({}).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SemanticView: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SemanticView: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SemanticViewPk: t.procedure
    .input(
      z.object({
        pk: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SemanticViewPk: t.procedure.input(z.object({ pk: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SemanticViewPkStructure: t.procedure.input(z.object({ pk: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Sqllab: t.procedure.output(SQLLabBootstrapSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SqllabEstimate: t.procedure
    .input(EstimateQueryCostSchemaSchema)
    .output(z.object({ result: z.object({}).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SqllabExecute: t.procedure
    .input(ExecutePayloadSchemaSchema)
    .output(QueryExecutionResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SqllabExportClientId: t.procedure.input(z.object({ client_id: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SqllabExportStreaming: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SqllabFormatSql: t.procedure
    .input(FormatQueryPayloadSchemaSchema)
    .output(z.object({ result: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SqllabPermalink: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SqllabPermalinkKey: t.procedure
    .input(z.object({ key: z.string() }))
    .output(
      z.object({ state: z.object({}).meta({ description: 'The stored state' }).exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SqllabResults: t.procedure.output(QueryExecutionResponseSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Tag: t.procedure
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
          .array(TagRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Tag: t.procedure
    .input(TagRestApiPostSchema)
    .output(
      z.object({ id: z.number().exactOptional(), result: TagRestApiPostSchema.exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Tag: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TagBulkCreate: t.procedure
    .input(TagPostBulkSchemaSchema)
    .output(TagPostBulkResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagFavoriteStatus: t.procedure.output(GetFavStarIdsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1TagGetObjects: t.procedure
    .input(
      z.object({
        tagIds: z.array(z.int()).exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        types: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ result: z.array(TaggedObjectEntityResponseSchemaSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagRelatedColumnName: t.procedure
    .input(z.object({ column_name: z.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TagObjectTypeObjectId: t.procedure
    .input(
      z.object({
        object_type: z.int(),
        object_id: z.int(),
        tags: z
          .array(z.string())
          .meta({ description: 'list of tag names to add to object' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagObjectTypeObjectIdTag: t.procedure
    .input(z.object({ tag: z.string(), object_type: z.int(), object_id: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagPk: t.procedure
    .input(z.object({ pk: z.int() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TagPk: t.procedure
    .input(
      z.object({
        pk: z.int(),
        description: z.string().nullable().exactOptional(),
        name: z.string().min(1).exactOptional(),
        objects_to_tag: z.array(z.any()).meta({ description: 'Objects to tag' }).exactOptional(),
      }),
    )
    .output(
      z.object({ id: z.number().exactOptional(), result: TagRestApiPutSchema.exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagPk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TagPkFavorites: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ result: z.object({}).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagPkFavorites: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ result: z.object({}).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Theme: t.procedure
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
          .array(ThemeRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Theme: t.procedure
    .input(ThemeRestApiPostSchema)
    .output(
      z.object({ id: z.number().exactOptional(), result: ThemeRestApiPostSchema.exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Theme: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ThemeInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ThemeExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ThemeImport: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ThemeRelatedColumnName: t.procedure
    .input(z.object({ column_name: z.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ThemeSystem: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ThemeUnsetSystemDark: t.procedure
    .output(z.object({ result: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ThemeUnsetSystemDefault: t.procedure
    .output(z.object({ result: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ThemePk: t.procedure
    .input(z.object({ pk: z.int() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ThemePk: t.procedure
    .input(
      z.object({
        pk: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ThemePk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ThemePkSetSystemDark: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ id: z.int().exactOptional(), result: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ThemePkSetSystemDefault: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ id: z.int().exactOptional(), result: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UserUserIdAvatarPng: t.procedure.input(z.object({ user_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Widget: t.procedure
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
          .array(WidgetRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Widget: t.procedure
    .input(WidgetRestApiPostSchema)
    .output(z.object({ result: WidgetRestApiGetSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WidgetInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WidgetRelatedColumnName: t.procedure
    .input(z.object({ column_name: z.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WidgetWidgetUuid: t.procedure
    .input(z.object({ widget_uuid: z.uuid() }))
    .output(z.object({ result: WidgetRestApiGetSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1WidgetWidgetUuid: t.procedure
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
            description:
              'A list of subject IDs (users, roles, or groups) that can alter the widget.',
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
            description:
              'A list of subject IDs (users, roles, or groups) that can view the widget.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ result: WidgetRestApiGetSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WidgetWidgetUuid: t.procedure
    .input(z.object({ widget_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WidgetsTypeWidgetTypeControlSchema: t.procedure
    .input(z.object({ widget_type: z.string() }))
    .output(z.object({ result: z.object({}).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WidgetsTypeWidgetTypeControlSchema: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WidgetsTypeWidgetTypeValidate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WidgetsTypes: t.procedure
    .output(z.object({ result: z.array(z.object({})).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
