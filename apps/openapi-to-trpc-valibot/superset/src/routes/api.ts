import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .output(v.partial(v.object({ result: v.array(v.string()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayer: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AnnotationLayer: t.procedure
    .input(AnnotationLayerRestApiPostSchema)
    .output(v.partial(v.object({ id: v.number(), result: AnnotationLayerRestApiPostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AnnotationLayer: t.procedure
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayerInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayerRelatedColumnName: t.procedure
    .input(v.object({ column_name: v.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayerPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AnnotationLayerPk: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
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
    .output(v.partial(v.object({ id: v.number(), result: AnnotationLayerRestApiPutSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AnnotationLayerPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayerPkAnnotation: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AnnotationLayerPkAnnotation: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        end_dttm: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The annotation end date time'),
        ),
        json_metadata: v.optional(v.pipe(v.nullable(v.string()), v.description('JSON metadata'))),
        long_descr: v.optional(v.pipe(v.nullable(v.string()), v.description('A long description'))),
        short_descr: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description('A short description'),
        ),
        start_dttm: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The annotation start date time'),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.number(), result: AnnotationRestApiPostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AnnotationLayerPkAnnotation: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayerPkAnnotationAnnotationId: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        annotation_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('The item id')),
          result: AnnotationRestApiGetSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AnnotationLayerPkAnnotationAnnotationId: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        annotation_id: v.pipe(v.number(), v.integer()),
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
    .output(v.partial(v.object({ id: v.number(), result: AnnotationRestApiPutSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AnnotationLayerPkAnnotationAnnotationId: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        annotation_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AssetsExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AssetsImport: t.procedure
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AvailableDomains: t.procedure
    .output(v.partial(v.object({ result: AvailableDomainsSchemaSchema })))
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
            v.array(CanvasRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Canvas: t.procedure
    .input(CanvasRestApiPostSchema)
    .output(v.partial(v.object({ id: v.number(), uuid: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Canvas: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CanvasInfo: t.procedure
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
  postApiV1CanvasDraftRedo: t.procedure
    .input(v.object({ revision: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CanvasDraftUndo: t.procedure
    .input(v.object({ revision: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CanvasRelatedColumnName: t.procedure
    .input(v.object({ column_name: v.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CanvasSchema: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CanvasIdOrUuidDefinition: t.procedure
    .input(v.object({ id_or_uuid: v.pipe(v.string(), v.description('The canvas id or UUID')) }))
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              canEdit: v.pipe(
                v.boolean(),
                v.description('Whether the current user may apply operations to this canvas'),
              ),
              childOrder: v.pipe(
                v.object({}),
                v.description(
                  'The children of each grid in reading order, keyed by the container node id, with the root grid under the key root. Reading order decides which widget yields to which, and placing a widget rewrites it',
                ),
              ),
              chromeRows: v.pipe(
                v.object({}),
                v.description(
                  'The rows each container keeps above its grid for its own chrome, for a client that previews a drop and has to grow the container the way the write will',
                ),
              ),
              crossFilterScopes: v.pipe(
                v.object({}),
                v.description(
                  'The node ids each cross-filter source drives; empty while cross-filters are turned off',
                ),
              ),
              customizationScopes: v.pipe(
                v.object({}),
                v.description('The node ids each customization drives'),
              ),
              definition: v.object({}),
              eventScopes: v.pipe(
                v.object({}),
                v.description(
                  "The node ids each node's events of any other kind reach: its auto scope",
                ),
              ),
              filterScopes: v.pipe(
                v.object({}),
                v.description(
                  "The node ids each filter drives, resolved from the tree and the definition's scope overrides",
                ),
              ),
              gridColumns: v.pipe(
                v.object({}),
                v.description('The column count of each grid container'),
              ),
              layoutConstraints: v.pipe(
                v.object({}),
                v.description(
                  "The span limits each node's widget declares, for a client that lets the user resize",
                ),
              ),
              layouts: v.pipe(
                v.object({}),
                v.description(
                  'The stored layout of every node on a grid, which placement is resolved from, for a client that previews a drag before writing it',
                ),
              ),
              placements: v.pipe(
                v.object({}),
                v.description(
                  'Resolved grid position of every node on a grid, auto-placed nodes included',
                ),
              ),
              revision: v.pipe(v.number(), v.integer()),
              titles: v.pipe(
                v.object({}),
                v.description(
                  'The title shown above each placement of a widget entity: its name, unless the widget labels itself',
                ),
              ),
              version: v.pipe(v.number(), v.integer()),
              widgetTypes: v.pipe(
                v.object({}),
                v.description('The widget type of each resolvable node'),
              ),
              widgets: v.pipe(
                v.object({}),
                v.description(
                  'The widgets placements hold by UUID, with their widgetType, schemaVersion, name and props',
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CanvasIdOrUuidDefinitionChanges: t.procedure
    .input(
      v.object({
        id_or_uuid: v.pipe(v.string(), v.description('The canvas id or UUID')),
        since: v.pipe(v.number(), v.integer(), v.minValue(0)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CanvasIdOrUuidDraft: t.procedure
    .input(v.object({ id_or_uuid: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CanvasIdOrUuidPlacementPlacementIdData: t.procedure
    .input(
      v.object({
        id_or_uuid: v.pipe(v.string(), v.description('The canvas id or UUID')),
        placement_id: v.string(),
        runtime_filters: v.optional(v.array(v.union([v.any(), v.any()]))),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              datasets: v.array(
                v.partial(
                  v.object({
                    inline_data: v.array(v.object({})),
                    language: v.string(),
                    name: v.string(),
                    query: v.string(),
                    row_count: v.pipe(v.number(), v.integer()),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CanvasPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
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
          result: CanvasRestApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CanvasPk: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        certification_details: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Details of the certification.')),
        ),
        certified_by: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Person or group that has certified this canvas.'),
          ),
        ),
        css: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Custom CSS applied to the canvas page.')),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('What the canvas shows, for readers and agents.'),
          ),
        ),
        editors: v.optional(
          v.array(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Subject ids (users, roles or groups) that can edit the canvas. Defaults to the creating user.',
              ),
            ),
          ),
        ),
        external_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Where the canvas is managed when managed externally.'),
          ),
        ),
        is_managed_externally: v.optional(v.nullable(v.boolean())),
        slug: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?!\d+$)(?!list$)[\w-]+$/),
                v.minCodePoints(1),
                v.maxCodePoints(255),
              ),
            ),
            v.description(
              "Readable key for the canvas URL, e.g. /canvas/sales-overview/. Unique, not all digits, and not 'list'.",
            ),
          ),
        ),
        theme_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Theme applied to the canvas; the default theme when unset.'),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
            v.description("The canvas' title."),
          ),
        ),
        viewers: v.optional(
          v.array(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Subject ids (users, roles or groups) that can view the canvas.'),
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CanvasPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CanvasUuidStrVersions: t.procedure
    .input(
      v.object({
        uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.integer()),
          result: v.array(VersionListItemSchemaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CanvasUuidStrVersionsVersionUuidStr: t.procedure
    .input(
      v.object({
        uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        version_uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({ _version: VersionListItemSchemaSchema, rendered: v.object({}) }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CanvasUuidStrVersionsVersionUuidStrRestore: t.procedure
    .input(
      v.object({
        uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        version_uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              revision: v.pipe(v.number(), v.integer()),
              skippedPlacements: v.array(v.string()),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Chart: t.procedure
    .output(
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.integer()),
          ids: v.array(v.pipe(v.number(), v.integer())),
          result: v.array(
            v.intersect([
              ChartRestApiGetListSchema,
              v.partial(
                v.object({
                  dashboards: v.array(
                    v.partial(
                      v.object({
                        archived: v.pipe(
                          v.boolean(),
                          v.description(
                            'Present when archived dashboard expansion is enabled for the request. True for archived dashboards; false for live ones.',
                          ),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
            ]),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Chart: t.procedure
    .input(ChartRestApiPostSchema)
    .output(v.partial(v.object({ id: v.number(), result: ChartRestApiPostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Chart: t.procedure
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartInfo: t.procedure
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
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              stopped: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the engine reported the query cancelled. False when there was no such in-flight query for this user, or the engine could not cancel it.',
                ),
              ),
            }),
          ),
        }),
      ),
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
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartRelatedColumnName: t.procedure
    .input(v.object({ column_name: v.string() }))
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
    .input(v.object({ id_or_uuid: v.string() }))
    .output(v.partial(v.object({ result: ChartGetResponseSchemaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ChartPk: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        cache_timeout: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
            ),
          ),
        ),
        certification_details: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Details of the certification')),
        ),
        certified_by: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Person or group that has certified this chart'),
          ),
        ),
        dashboards: v.optional(
          v.array(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('A list of dashboards to include this new chart to.'),
            ),
          ),
        ),
        datasource_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
            ),
          ),
        ),
        datasource_type: v.optional(
          v.pipe(
            v.nullable(
              v.picklist(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view']),
            ),
            v.description('The type of dataset/datasource identified on `datasource_id`.'),
          ),
        ),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('A description of the chart propose.')),
        ),
        editors: v.optional(
          v.array(
            v.pipe(
              v.union([
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Subject ID, not a user ID.'),
                ),
                v.strictObject({
                  id: v.pipe(v.number(), v.integer(), v.minValue(1)),
                  type: v.picklist(['user', 'role', 'group', 'subject']),
                }),
              ]),
              v.description(
                'Subject IDs or explicit principal references that can alter the chart.',
              ),
            ),
          ),
        ),
        external_url: v.optional(v.nullable(v.string())),
        is_managed_externally: v.optional(v.nullable(v.boolean())),
        normalization_changes: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(
                  v.object({
                    control: v.pipe(v.string(), v.maxCodePoints(256)),
                    from_present: v.boolean(),
                    from_value: v.optional(v.any()),
                    to_present: v.boolean(),
                    to_value: v.optional(v.any()),
                  }),
                ),
                v.maxLength(256),
              ),
            ),
            v.description(
              'Optional advisory Explore hydration transitions used only to remove exact automatic normalization changes from human-readable version history. Invalid metadata is ignored.',
            ),
            v.metadata({ writeOnly: true }),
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
        query_context_generation: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
            ),
          ),
        ),
        slice_name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
            v.description('The name of the chart.'),
          ),
        ),
        tags: v.optional(
          v.array(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Tags to be associated with the chart'),
            ),
          ),
        ),
        uuid: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        viewers: v.optional(
          v.array(
            v.pipe(
              v.union([
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Subject ID, not a user ID.'),
                ),
                v.strictObject({
                  id: v.pipe(v.number(), v.integer(), v.minValue(1)),
                  type: v.picklist(['user', 'role', 'group', 'subject']),
                }),
              ]),
              v.description(
                'Subject IDs or explicit principal references that can view the chart.',
              ),
            ),
          ),
        ),
        viz_type: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
            v.description('The type of chart visualization used.'),
            v.metadata({ examples: [['bar', 'area', 'table']] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          id: v.number(),
          new_transaction_id: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Continuum transaction_id of the live row after this update. Differs from old_transaction_id when the update produced a new version row.',
            ),
          ),
          new_version: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              '0-based version_number of the newly-live row after this update. Can equal old_version when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
            ),
          ),
          new_version_uuid: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
            ),
          ),
          old_transaction_id: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Continuum transaction_id of the live row before this update. Stable across pruning.',
            ),
          ),
          old_version: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              '0-based version_number of the live row before this update. Unstable under retention pruning — see old_transaction_id for a stable identifier.',
            ),
          ),
          old_version_uuid: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the entity has no version rows yet.',
            ),
          ),
          result: ChartRestApiPutSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ChartPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartPkCacheScreenshot: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(ChartCacheScreenshotResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartPkData: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        format: v.optional(v.string()),
        type: v.optional(v.string()),
        force: v.optional(v.boolean()),
        filters_dashboard_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ChartDataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartPkDeckLayers: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(
      v.partial(
        v.object({
          result: v.array(
            v.partial(
              v.object({
                datasource_id: v.pipe(v.number(), v.integer()),
                datasource_type: v.string(),
                params: v.string(),
                slice_id: v.pipe(v.number(), v.integer()),
                viz_type: v.string(),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartPkFavorites: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ result: v.object({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ChartPkFavorites: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ result: v.object({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartPkScreenshotDigest: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()), digest: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartPkThumbnailDigest: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()), digest: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartUuidStrActivity: t.procedure
    .input(
      v.object({
        uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include: v.optional(v.picklist(['self', 'related', 'all']), 'all'),
        q: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 25),
      }),
    )
    .output(ActivityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartUuidStrVersions: t.procedure
    .input(
      v.object({
        uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.integer()),
          result: v.array(VersionListItemSchemaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartUuidStrVersionsVersionUuidStr: t.procedure
    .input(
      v.object({
        uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        version_uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.pipe(
            v.partial(v.object({ _version: VersionListItemSchemaSchema })),
            v.description(
              "The chart's scalar fields at the target version (entity-specific keys), plus a `_version` block with the version-level metadata.",
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartUuidStrVersionsVersionUuidStrRestore: t.procedure
    .input(
      v.object({
        uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        version_uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartUuidPurge: t.procedure
    .input(
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartUuidRestore: t.procedure
    .input(
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CssTemplate: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CssTemplate: t.procedure
    .input(CssTemplateRestApiPostSchema)
    .output(v.partial(v.object({ id: v.string(), result: CssTemplateRestApiPostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CssTemplate: t.procedure
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CssTemplateInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CssTemplateRelatedColumnName: t.procedure
    .input(v.object({ column_name: v.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CssTemplatePk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CssTemplatePk: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        css: v.optional(v.nullable(v.string())),
        template_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(250)))),
      }),
    )
    .output(v.partial(v.object({ result: CssTemplateRestApiPutSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CssTemplatePk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Dashboard: t.procedure
    .output(
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.integer()),
          ids: v.array(v.pipe(v.number(), v.integer())),
          result: v.array(DashboardRestApiGetListSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Dashboard: t.procedure
    .input(DashboardRestApiPostSchema)
    .output(v.partial(v.object({ id: v.number(), result: DashboardRestApiPostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Dashboard: t.procedure
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DashboardExportXlsxDownloadJobId: t.procedure
    .input(
      v.object({
        job_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardExportXlsxStatusJobId: t.procedure
    .input(
      v.object({
        job_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardFavoriteStatus: t.procedure.output(GetFavStarIdsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1DashboardImport: t.procedure
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardPermalinkKey: t.procedure
    .input(v.object({ key: v.string() }))
    .output(v.partial(v.object({ state: v.pipe(v.object({}), v.description('The stored state')) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardRelatedColumnName: t.procedure
    .input(v.object({ column_name: v.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardIdOrSlug: t.procedure
    .input(v.object({ id_or_slug: v.string() }))
    .output(v.partial(v.object({ result: DashboardGetResponseSchemaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardIdOrSlugCharts: t.procedure
    .input(v.object({ id_or_slug: v.string() }))
    .output(v.partial(v.object({ result: v.array(ChartEntityResponseSchemaSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardIdOrSlugCopy: t.procedure
    .input(
      v.object({
        id_or_slug: v.string(),
        css: v.optional(v.pipe(v.string(), v.description('Override CSS for the dashboard.'))),
        dashboard_title: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
            v.description('A title for the dashboard.'),
          ),
        ),
        duplicate_slices: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether or not to also copy all charts on the dashboard'),
          ),
        ),
        json_metadata: v.pipe(
          v.string(),
          v.description(
            'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
          ),
        ),
        replace_metadata: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Use json_metadata as the complete copy settings instead of merging with the source dashboard's settings. Defaults to false. Chart-specific settings are pruned and remapped in both modes.",
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.number(), last_modified_time: v.number() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardIdOrSlugDatasets: t.procedure
    .input(v.object({ id_or_slug: v.string() }))
    .output(v.partial(v.object({ result: v.array(DashboardDatasetSchemaSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardIdOrSlugEmbedded: t.procedure
    .input(v.object({ id_or_slug: v.string() }))
    .output(v.partial(v.object({ result: EmbeddedDashboardResponseSchemaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardIdOrSlugEmbedded: t.procedure
    .input(v.object({ id_or_slug: v.string(), allowed_domains: v.array(v.string()) }))
    .output(v.partial(v.object({ result: EmbeddedDashboardResponseSchemaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardIdOrSlugEmbedded: t.procedure
    .input(v.object({ id_or_slug: v.string(), allowed_domains: v.array(v.string()) }))
    .output(v.partial(v.object({ result: EmbeddedDashboardResponseSchemaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DashboardIdOrSlugEmbedded: t.procedure
    .input(v.object({ id_or_slug: v.string() }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardIdOrSlugTabs: t.procedure
    .input(v.object({ id_or_slug: v.string() }))
    .output(v.partial(v.object({ result: v.object({}) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardPk: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        certification_details: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Details of the certification')),
        ),
        certified_by: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Person or group that has certified this dashboard'),
          ),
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
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('A description for the dashboard.')),
        ),
        editors: v.optional(
          v.array(
            v.pipe(
              v.nullable(
                v.union([
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Subject ID, not a user ID.'),
                  ),
                  v.strictObject({
                    id: v.pipe(v.number(), v.integer(), v.minValue(1)),
                    type: v.picklist(['user', 'role', 'group', 'subject']),
                  }),
                ]),
              ),
              v.description(
                'Subject IDs or explicit principal references that can alter the dashboard.',
              ),
            ),
          ),
        ),
        external_url: v.optional(v.nullable(v.string())),
        is_managed_externally: v.optional(v.nullable(v.boolean())),
        json_metadata: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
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
        slug: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
            v.description('Unique identifying part for the web address of the dashboard.'),
          ),
        ),
        tags: v.optional(
          v.array(
            v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('Tags to be associated with the dashboard'),
            ),
          ),
        ),
        theme_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Theme ID for the dashboard'),
          ),
        ),
        uuid: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        viewers: v.optional(
          v.array(
            v.pipe(
              v.nullable(
                v.union([
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Subject ID, not a user ID.'),
                  ),
                  v.strictObject({
                    id: v.pipe(v.number(), v.integer(), v.minValue(1)),
                    type: v.picklist(['user', 'role', 'group', 'subject']),
                  }),
                ]),
              ),
              v.description(
                'Subject IDs or explicit principal references that can view the dashboard.',
              ),
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          id: v.number(),
          last_modified_time: v.number(),
          new_transaction_id: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Continuum transaction_id of the live row after this update. Differs from old_transaction_id when the update produced a new version row.',
            ),
          ),
          new_version: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              '0-based version_number of the newly-live row after this update. Can equal old_version when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
            ),
          ),
          new_version_uuid: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
            ),
          ),
          old_transaction_id: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Continuum transaction_id of the live row before this update. Stable across pruning.',
            ),
          ),
          old_version: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              '0-based version_number of the live row before this update. Unstable under retention pruning — see old_transaction_id for a stable identifier.',
            ),
          ),
          old_version_uuid: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the entity has no version rows yet.',
            ),
          ),
          result: DashboardRestApiPutSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DashboardPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardPkCacheDashboardScreenshot: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        activeTabs: v.optional(
          v.pipe(v.array(v.string()), v.description('A list representing active tabs.')),
        ),
        anchor: v.optional(v.pipe(v.string(), v.description('A string representing the anchor.'))),
        dataMask: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description('An object representing the data mask.'),
          ),
        ),
        urlParams: v.optional(
          v.pipe(v.array(v.any()), v.description('A list of tuples, each containing two strings.')),
        ),
      }),
    )
    .output(DashboardCacheScreenshotResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardPkChartCustomizations: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        deleted: v.optional(v.array(v.string())),
        modified: v.optional(v.array(v.any())),
        reordered: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ result: v.array(v.any()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardPkColors: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        mark_updated: v.optional(
          v.pipe(v.boolean(), v.description('Whether to update the dashboard changed_on field')),
        ),
        color_namespace: v.optional(v.nullable(v.string())),
        color_scheme: v.optional(v.nullable(v.string())),
        color_scheme_domain: v.optional(v.array(v.string())),
        label_colors: v.optional(v.object({})),
        map_label_colors: v.optional(v.object({})),
        shared_label_colors: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ result: v.array(v.any()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardPkExportAsExample: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        export_data: v.optional(v.boolean(), true),
        sample_rows: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardPkExportXlsx: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        active_data_mask: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Live dashboard filter state keyed by native filter id, each carrying an extraFormData object.',
            ),
          ),
        ),
        mode: v.pipe(
          v.optional(v.picklist(['data', 'images']), 'data'),
          v.description(
            "Export mode: 'data' streams each chart's tabular result (default); 'images' embeds non-table charts as rendered images and keeps table charts tabular.",
          ),
        ),
      }),
    )
    .output(DashboardExportXlsxResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardPkFavorites: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ result: v.object({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DashboardPkFavorites: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ result: v.object({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardPkFilterState: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        tab_id: v.optional(v.pipe(v.number(), v.integer())),
        value: v.pipe(v.string(), v.description('Any type of JSON supported text.')),
      }),
    )
    .output(
      v.partial(
        v.object({ key: v.pipe(v.string(), v.description('The key to retrieve the value.')) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardPkFilterStateKey: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()), key: v.string() }))
    .output(
      v.partial(
        v.object({
          names: v.pipe(
            v.object({}),
            v.description(
              "A map of native filter id to that filter's human-readable label, for the filter ids present in `value`. Cross-referenced from the dashboard's native filter configuration, since the cached `value` itself has no notion of a filter's label.",
            ),
          ),
          value: v.pipe(v.string(), v.description('The stored value')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardPkFilterStateKey: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        key: v.string(),
        tab_id: v.optional(v.pipe(v.number(), v.integer())),
        value: v.pipe(v.string(), v.description('Any type of JSON supported text.')),
      }),
    )
    .output(
      v.partial(
        v.object({ key: v.pipe(v.string(), v.description('The key to retrieve the value.')) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DashboardPkFilterStateKey: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        key: v.string(),
        tab_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.partial(
        v.object({ message: v.pipe(v.string(), v.description('The result of the operation')) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardPkFilters: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        deleted: v.optional(v.array(v.string())),
        modified: v.optional(v.array(v.any())),
        reordered: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ result: v.array(v.any()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardPkPermalink: t.procedure
    .input(
      v.object({
        pk: v.string(),
        activeTabs: v.optional(
          v.pipe(
            v.nullable(v.array(v.nullable(v.string()))),
            v.description('Current active dashboard tabs'),
          ),
        ),
        anchor: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional anchor link added to url hash')),
        ),
        chartStates: v.optional(
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'Chart-level state for stateful tables (column order, sorting, filtering)',
            ),
          ),
        ),
        dataMask: v.optional(
          v.pipe(v.nullable(v.object({})), v.description('Data mask used for native filter state')),
        ),
        urlParams: v.optional(
          v.pipe(
            v.nullable(
              v.array(v.pipe(v.nullable(v.any()), v.description('URL Parameter key-value pair'))),
            ),
            v.description('URL Parameters'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          key: v.pipe(v.string(), v.description('The key to retrieve the permanent link data.')),
          url: v.pipe(v.string(), v.description('permanent link.')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardPkScreenshotDigest: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        digest: v.string(),
        download_format: v.optional(v.picklist(['png', 'pdf'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardPkThumbnailDigest: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()), digest: v.string() }))
    .output(v.partial(v.object({ message: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardUuidStrActivity: t.procedure
    .input(
      v.object({
        uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include: v.optional(v.picklist(['self', 'related', 'all']), 'all'),
        q: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 25),
      }),
    )
    .output(ActivityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardUuidStrVersions: t.procedure
    .input(
      v.object({
        uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.integer()),
          result: v.array(VersionListItemSchemaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardUuidStrVersionsVersionUuidStr: t.procedure
    .input(
      v.object({
        uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        version_uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        include_restore_impact: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.pipe(
            v.partial(
              v.object({
                _restore_impact: v.pipe(
                  v.partial(
                    v.object({
                      removed_chart_count: v.pipe(v.number(), v.integer(), v.minValue(0)),
                    }),
                  ),
                  v.description('Current membership impact when requested'),
                ),
                _version: VersionListItemSchemaSchema,
              }),
            ),
            v.description(
              "The dashboard's scalar fields at the target version (entity-specific keys), plus a `_version` block with the version-level metadata.",
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardUuidStrVersionsVersionUuidStrRestore: t.procedure
    .input(
      v.object({
        uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        version_uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardUuidPurge: t.procedure
    .input(
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardUuidRestore: t.procedure
    .input(
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Database: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Database: t.procedure
    .input(DatabaseRestApiPostSchema)
    .output(v.partial(v.object({ id: v.number(), result: DatabaseRestApiPostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabaseInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabaseAvailable: t.procedure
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
            engine_information: v.pipe(
              v.partial(
                v.object({
                  disable_ssh_tunneling: v.pipe(
                    v.boolean(),
                    v.description('Whether the engine supports SSH Tunnels'),
                  ),
                  encrypted_extra_sensitive_fields: v.pipe(
                    v.record(v.string(), v.string()),
                    v.description('JSONPath of each sensitive encrypted_extra field and its label'),
                  ),
                  supports_file_upload: v.pipe(
                    v.boolean(),
                    v.description('Whether the engine supports file uploads'),
                  ),
                }),
              ),
              v.description('Dict with public properties form the DB Engine'),
            ),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabaseExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1DatabaseImport: t.procedure
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabaseOauth2: t.procedure
    .input(
      v.partial(
        v.object({ state: v.string(), code: v.string(), scope: v.string(), error: v.string() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabaseRelatedColumnName: t.procedure
    .input(v.object({ column_name: v.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabaseTestConnection: t.procedure
    .input(DatabaseTestConnectionSchemaSchema)
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabaseUploadMetadata: t.procedure
    .output(v.partial(v.object({ result: UploadFileMetadataSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabaseValidateParameters: t.procedure
    .input(DatabaseValidateParametersSchemaSchema)
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DatabasePk: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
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
        allow_file_upload: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
            ),
          ),
        ),
        allow_run_async: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
            ),
          ),
        ),
        cache_timeout: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-1))),
            v.description(
              'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
            ),
          ),
        ),
        configuration_method: v.pipe(
          v.optional(v.picklist(['sqlalchemy_form', 'dynamic_form']), 'sqlalchemy_form'),
          v.description(
            'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
          ),
        ),
        database_name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
            v.description('A database name to identify this connection.'),
          ),
        ),
        driver: v.optional(
          v.pipe(v.nullable(v.string()), v.description('SQLAlchemy driver to use')),
        ),
        engine: v.optional(
          v.pipe(v.nullable(v.string()), v.description('SQLAlchemy engine to use')),
        ),
        expose_in_sqllab: v.optional(
          v.pipe(v.boolean(), v.description('Expose this database to SQLLab')),
        ),
        external_url: v.optional(v.nullable(v.string())),
        extra: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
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
        is_managed_externally: v.optional(v.nullable(v.boolean())),
        masked_encrypted_extra: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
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
              '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
            ),
          ),
        ),
        ssh_tunnel: v.optional(v.nullable(DatabaseSSHTunnelSchema)),
        uuid: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ id: v.number(), result: DatabaseRestApiPutSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DatabasePk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkCatalogs: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(CatalogsResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkConnection: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(DatabaseConnectionSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkEncryptedExtraHints: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(EncryptedExtraHintsResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkFunctionNames: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(DatabaseFunctionNamesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkOauth2Tokens: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.integer()),
          ids: v.array(v.pipe(v.number(), v.integer())),
          result: v.array(DatabaseOAuth2TokensRestApiGetListSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabasePkOauth2TokensAll: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabasePkOauth2TokensDelete: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        token_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.minLength(1),
          v.maxLength(100),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkRelatedObjects: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(DatabaseRelatedObjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkSchemas: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(SchemasResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkSchemasAccessForFileUpload: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(DatabaseSchemaAccessForFileUploadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkSelectStarTableName: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        table_name: v.string(),
        schema_name: v.string(),
      }),
    )
    .output(SelectStarResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkSelectStarTableNameSchemaName: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        table_name: v.string(),
        schema_name: v.string(),
      }),
    )
    .output(SelectStarResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabasePkSyncPermissions: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkTableTableNameSchemaName: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        table_name: v.string(),
        schema_name: v.string(),
      }),
    )
    .output(TableMetadataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkTableExtraTableNameSchemaName: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        table_name: v.string(),
        schema_name: v.string(),
      }),
    )
    .output(TableExtraMetadataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkTableMetadata: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        name: v.string(),
        schema: v.optional(v.string()),
        catalog: v.optional(v.string()),
      }),
    )
    .output(TableExtraMetadataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkTableMetadataExtra: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        name: v.string(),
        schema: v.optional(v.string()),
        catalog: v.optional(v.string()),
      }),
    )
    .output(TableExtraMetadataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkTables: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.integer()),
          result: v.pipe(
            v.array(DatabaseTablesResponseSchema),
            v.description('A List of tables for given database'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabasePkUpload: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabasePkValidateSql: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        catalog: v.optional(v.nullable(v.string())),
        schema: v.optional(v.nullable(v.string())),
        sql: v.pipe(v.string(), v.description('SQL statement to validate')),
        template_params: v.optional(v.nullable(v.object({}))),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.pipe(
            v.array(ValidateSQLResponseSchema),
            v.description('A List of SQL errors found on the statement'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Dataset: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Dataset: t.procedure
    .input(DatasetRestApiPostSchema)
    .output(v.partial(v.object({ id: v.number(), result: DatasetRestApiPostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Dataset: t.procedure
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetDistinctColumnName: t.procedure
    .input(v.object({ column_name: v.string() }))
    .output(DistincResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetDuplicate: t.procedure
    .input(DatasetDuplicateSchemaSchema)
    .output(v.partial(v.object({ id: v.number(), result: DatasetDuplicateSchemaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1DatasetGetOrCreate: t.procedure
    .input(GetOrCreateDatasetSchemaSchema)
    .output(
      v.partial(
        v.object({ result: v.partial(v.object({ table_id: v.pipe(v.number(), v.integer()) })) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetImport: t.procedure
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetRelatedColumnName: t.procedure
    .input(v.object({ column_name: v.string() }))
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
    .input(v.object({ id_or_uuid: v.string(), include_rendered_sql: v.optional(v.boolean()) }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('The item id')),
          result: DatasetRestApiGetSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetIdOrUuidRelatedObjects: t.procedure
    .input(v.object({ id_or_uuid: v.string() }))
    .output(DatasetRelatedObjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DatasetPk: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        override_columns: v.optional(v.boolean()),
        always_filter_main_dttm: v.optional(v.boolean(), false),
        cache_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        catalog: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
        ),
        columns: v.optional(v.array(DatasetColumnsPutSchema)),
        currency_code_column: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
        ),
        database_id: v.optional(v.pipe(v.number(), v.integer())),
        default_endpoint: v.optional(v.nullable(v.string())),
        description: v.optional(v.nullable(v.string())),
        editors: v.optional(
          v.array(
            v.union([
              v.pipe(v.pipe(v.number(), v.integer()), v.description('Subject ID, not a user ID.')),
              v.strictObject({
                id: v.pipe(v.number(), v.integer(), v.minValue(1)),
                type: v.picklist(['user', 'role', 'group', 'subject']),
              }),
            ]),
          ),
        ),
        external_url: v.optional(v.nullable(v.string())),
        extra: v.optional(v.nullable(v.string())),
        fetch_values_predicate: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
        ),
        filter_select_enabled: v.optional(v.nullable(v.boolean())),
        folders: v.optional(v.array(FolderSchema)),
        is_managed_externally: v.optional(v.nullable(v.boolean())),
        is_sqllab_view: v.optional(v.nullable(v.boolean())),
        main_dttm_col: v.optional(v.nullable(v.string())),
        metrics: v.optional(v.array(DatasetMetricsPutSchema)),
        normalize_columns: v.optional(v.nullable(v.boolean())),
        offset: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        partition_column: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
        ),
        partition_mapped_column: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
        ),
        schema: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
        ),
        sql: v.optional(v.nullable(v.string())),
        table_name: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
        ),
        template_params: v.optional(v.nullable(v.string())),
        uuid: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          id: v.number(),
          new_transaction_id: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Continuum transaction_id of the live row after this update. When this differs from ``old_transaction_id`` the update produced a new version row (regardless of whether ``new_version`` changed).',
            ),
          ),
          new_version: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              '0-based version_number of the newly-live row after this update. Can equal ``old_version`` when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
            ),
          ),
          new_version_uuid: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
            ),
          ),
          old_transaction_id: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Continuum transaction_id of the live row before this update. Stable across retention pruning.',
            ),
          ),
          old_version: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              '0-based version_number of the live row before this update (null if the dataset had no prior history). Matches the ``version_number`` field of the list versions endpoint. Unstable under retention pruning — see ``old_transaction_id`` for a stable identifier.',
            ),
          ),
          old_version_uuid: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the dataset has no version rows yet.',
            ),
          ),
          result: DatasetRestApiPutSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DatasetPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DatasetPkColumnColumnId: t.procedure
    .input(
      v.object({ pk: v.pipe(v.number(), v.integer()), column_id: v.pipe(v.number(), v.integer()) }),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetPkDrillInfo: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ result: v.object({}) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DatasetPkMetricMetricId: t.procedure
    .input(
      v.object({ pk: v.pipe(v.number(), v.integer()), metric_id: v.pipe(v.number(), v.integer()) }),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetPkPartitionMappingPreview: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        is_monotonic: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the owner has declared the transform order-preserving. Range operators only mirror when they have.',
          ),
        ),
        mapped_column: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
          v.description('Column whose filters would be mirrored'),
        ),
        operator: v.pipe(
          v.optional(v.picklist(['<', '<=', '==', '>', '>=', 'IN']), '=='),
          v.description(
            'Filter operator being mirrored. Only operators the preview can construct are accepted: TEMPORAL_RANGE is mirrored by the query path as two bounds decomposed from a since/until pair, which this request has no way to express.',
          ),
        ),
        partition_column: v.pipe(
          v.optional(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
            null,
          ),
          v.description(
            'Candidate partition column. The editor previews a mapping before it is saved, so this overrides the stored value; omitted, the stored one is used.',
          ),
        ),
        sample_values: v.pipe(
          v.pipe(
            v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
            v.minLength(1),
            v.maxLength(50),
          ),
          v.description(
            'Values to evaluate the transform at. A comparison operator takes one; IN takes the whole list.',
          ),
        ),
        validation_partition_values: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.array(v.pipe(v.string(), v.regex(/^-?[0-9]{1,19}$/))),
                v.minLength(1),
                v.maxLength(3),
              ),
            ),
            null,
          ),
          v.description(
            'One to three existing integer partition keys for explicit data validation',
          ),
        ),
        value_transform: v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
          v.description('SQL expression containing a :value placeholder'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              data_validation: v.partial(
                v.object({
                  checked_rows: v.pipe(v.number(), v.integer()),
                  examples: v.array(
                    v.partial(
                      v.object({
                        source_value: v.string(),
                        stored_key: v.string(),
                        transformed_value: v.nullable(v.string()),
                      }),
                    ),
                  ),
                  inconclusive_keys: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Partition keys whose rows could not be read, present when the status is inconclusive.',
                    ),
                  ),
                  message: v.string(),
                  mismatch_count: v.pipe(v.number(), v.integer()),
                  partitions_checked: v.pipe(v.number(), v.integer()),
                  partitions_requested: v.pipe(v.number(), v.integer()),
                  skipped_rows: v.pipe(v.number(), v.integer()),
                  status: v.picklist([
                    'not_checked',
                    'matched',
                    'mismatch',
                    'inconclusive',
                    'refused',
                  ]),
                }),
              ),
              emitted_predicate: v.string(),
              error: v.string(),
              reason: v.pipe(
                v.picklist([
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
                ]),
                v.description(
                  'Why predicate evaluation was declined. Absent on evaluation success. The editor branches on this to decide how to present the failure.',
                ),
              ),
              sample_input: v.string(),
              valid: v.pipe(
                v.boolean(),
                v.description(
                  'Expression/predicate evaluation succeeded; not a guarantee of partition correspondence.',
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DatasetPkRefresh: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetUuidStrActivity: t.procedure
    .input(
      v.object({
        uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include: v.optional(v.picklist(['self', 'related', 'all']), 'all'),
        q: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 25),
      }),
    )
    .output(ActivityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetUuidStrVersions: t.procedure
    .input(
      v.object({
        uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.integer()),
          result: v.array(VersionListItemSchemaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetUuidStrVersionsVersionUuidStr: t.procedure
    .input(
      v.object({
        uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        version_uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.pipe(
            v.partial(v.object({ _version: VersionListItemSchemaSchema })),
            v.description(
              "The dataset's scalar fields at the target version (entity-specific keys), plus `columns` / `metrics` as they were at that version, plus a `_version` block with the version-level metadata.",
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetUuidStrVersionsVersionUuidStrRestore: t.procedure
    .input(
      v.object({
        uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        version_uuid_str: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetUuidPurge: t.procedure
    .input(
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        confirmed_impact_token: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetUuidPurgeImpact: t.procedure
    .input(
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DatasetPurgeImpactSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetUuidRestore: t.procedure
    .input(
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Datasource: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DatasourceDatasourceTypeDatasourceId: t.procedure
    .input(
      v.object({ datasource_type: v.string(), datasource_id: v.pipe(v.number(), v.integer()) }),
    )
    .output(v.partial(v.object({ result: v.object({}) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasourceDatasourceTypeDatasourceIdColumnColumnNameValues: t.procedure
    .input(
      v.object({
        datasource_type: v.string(),
        datasource_id: v.pipe(v.number(), v.integer()),
        column_name: v.string(),
        q: v.optional(v.string()),
        semantic_selection_version: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.array(
            v.union([
              v.string(),
              v.pipe(v.number(), v.integer()),
              v.number(),
              v.boolean(),
              v.object({}),
            ]),
          ),
          suggestions_status: v.pipe(
            v.literal('unavailable_versioned_view'),
            v.description(
              'Selection provenance is missing or stale for this versioned semantic view; reselect fields or enter values manually.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasourceDatasourceTypeDatasourceIdCompatible: t.procedure
    .input(
      v.object({
        datasource_type: v.string(),
        datasource_id: v.pipe(v.number(), v.integer()),
        selected_dimensions: v.optional(v.array(v.string())),
        selected_metrics: v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              compatible_dimensions: v.array(v.string()),
              compatible_metrics: v.array(v.string()),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasourceDatasourceTypeDatasourceIdQuery: t.procedure
    .input(
      v.object({
        datasource_type: v.string(),
        datasource_id: v.pipe(v.number(), v.integer()),
        cache_timeout: v.pipe(
          v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-1))), null),
          v.description('Seconds to cache for; -1 disables caching.'),
        ),
        dimensions: v.optional(
          v.pipe(v.array(v.any()), v.description('Dimension/column names to group by.')),
        ),
        filters: v.optional(
          v.pipe(
            v.array(ChartDataFilterSchema),
            v.description('Filters to apply, AND-ed together.'),
          ),
        ),
        force: v.optional(v.boolean(), false),
        limit: v.pipe(
          v.optional(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50000))),
            null,
          ),
          v.description('Rows to return. Also clamped server-side by ROW_LIMIT.'),
        ),
        metrics: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              'Saved metric names, or ad-hoc metric objects (datasets only). See ChartDataAdhocMetricSchema.',
            ),
          ),
        ),
        offset: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
          v.description('Rows to skip, for pagination.'),
        ),
        order: v.optional(
          v.pipe(
            v.array(DatasourceQueryOrderSchema),
            v.description('Ordering terms, applied in sequence. Each carries its own direction.'),
          ),
        ),
        result_format: v.pipe(
          v.optional(v.picklist(['csv', 'json', 'xlsx', 'arrow']), 'json'),
          v.description("'json' (default) or 'arrow' for an Arrow IPC stream."),
        ),
        semantic_selection_version: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description(
            'Identity version from datasource metadata, after selecting its current metric and dimension IDs. Never infer legacy IDs.',
          ),
        ),
        time_column: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description(
            'Temporal column the time range applies to. Inferred from the datasource when omitted.',
          ),
        ),
        time_grain: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description("ISO 8601 duration, e.g. 'P1D' or 'PT1H'."),
        ),
        time_range: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description("e.g. 'Last 30 days' or '2024-01-01 : 2024-12-31'."),
        ),
        use_cache: v.optional(v.boolean(), true),
      }),
    )
    .output(v.partial(v.object({ result: v.array(v.object({})) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasourceDatasourceTypeDatasourceIdValidateExpression: t.procedure
    .input(
      v.object({
        datasource_type: v.string(),
        datasource_id: v.pipe(v.number(), v.integer()),
        clause: v.optional(
          v.pipe(
            v.picklist(['WHERE', 'HAVING']),
            v.description('SQL clause type for filter expressions'),
          ),
        ),
        expression: v.pipe(v.string(), v.description('The SQL expression to validate')),
        expression_type: v.pipe(
          v.optional(v.picklist(['column', 'metric', 'where', 'having']), 'where'),
          v.description('The type of SQL expression'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.pipe(
            v.array(
              v.partial(
                v.object({
                  end_column: v.pipe(v.number(), v.integer()),
                  line_number: v.pipe(v.number(), v.integer()),
                  message: v.string(),
                  start_column: v.pipe(v.number(), v.integer()),
                }),
              ),
            ),
            v.description('Empty array for success, errors for failure'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmbeddedDashboardUuid: t.procedure
    .input(
      v.object({
        uuid: v.string(),
        uiConfig: v.optional(v.number()),
        show_filters: v.optional(v.boolean()),
        expand_filters: v.optional(v.boolean()),
        native_filters_key: v.optional(v.string()),
        permalink_key: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ result: EmbeddedDashboardResponseSchemaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Explore: t.procedure
    .input(
      v.partial(
        v.object({
          form_data_key: v.string(),
          permalink_key: v.string(),
          slice_id: v.pipe(v.number(), v.integer()),
          datasource_id: v.pipe(v.number(), v.integer()),
          datasource_type: v.string(),
        }),
      ),
    )
    .output(ExploreContextSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExploreFormData: t.procedure
    .input(
      v.object({
        tab_id: v.optional(v.pipe(v.number(), v.integer())),
        chart_id: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('The chart ID')),
        ),
        datasource_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The datasource ID')),
        datasource_type: v.pipe(
          v.picklist(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view']),
          v.description('The datasource type'),
        ),
        form_data: v.pipe(v.string(), v.description('Any type of JSON supported text.')),
      }),
    )
    .output(
      v.partial(
        v.object({ key: v.pipe(v.string(), v.description('The key to retrieve the form_data.')) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExploreFormDataKey: t.procedure
    .input(v.object({ key: v.string() }))
    .output(
      v.partial(v.object({ form_data: v.pipe(v.string(), v.description('The stored form_data')) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ExploreFormDataKey: t.procedure
    .input(
      v.object({
        key: v.string(),
        tab_id: v.optional(v.pipe(v.number(), v.integer())),
        chart_id: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('The chart ID')),
        ),
        datasource_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The datasource ID')),
        datasource_type: v.pipe(
          v.picklist(['table', 'dataset', 'query', 'saved_query', 'view', 'semantic_view']),
          v.description('The datasource type'),
        ),
        form_data: v.pipe(v.string(), v.description('Any type of JSON supported text.')),
      }),
    )
    .output(
      v.partial(
        v.object({ key: v.pipe(v.string(), v.description('The key to retrieve the form_data.')) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ExploreFormDataKey: t.procedure
    .input(v.object({ key: v.string(), tab_id: v.optional(v.pipe(v.number(), v.integer())) }))
    .output(
      v.partial(
        v.object({ message: v.pipe(v.string(), v.description('The result of the operation')) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExplorePermalink: t.procedure
    .input(ExplorePermalinkStateSchemaSchema)
    .output(
      v.partial(
        v.object({
          key: v.pipe(v.string(), v.description('The key to retrieve the permanent link data.')),
          url: v.pipe(v.string(), v.description('permanent link.')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExplorePermalinkKey: t.procedure
    .input(v.object({ key: v.string() }))
    .output(v.partial(v.object({ state: v.pipe(v.object({}), v.description('The stored state')) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Log: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Log: t.procedure
    .input(LogRestApiPostSchema)
    .output(v.partial(v.object({ id: v.string(), result: LogRestApiPostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LogRecentActivity: t.procedure
    .input(v.object({ user_id: v.pipe(v.number(), v.integer()) }))
    .output(RecentActivityResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LogPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Me: t.procedure
    .output(v.partial(v.object({ result: UserResponseSchemaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1Me: t.procedure
    .input(CurrentUserPutSchemaSchema)
    .output(v.partial(v.object({ result: UserResponseSchemaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MeApiKeyScopes: t.procedure
    .output(v.partial(v.object({ result: v.array(v.string()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MeRoles: t.procedure
    .output(v.partial(v.object({ result: UserResponseSchemaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Menu: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Query: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QueryDistinctColumnName: t.procedure
    .input(v.object({ column_name: v.string() }))
    .output(DistincResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QueryRelatedColumnName: t.procedure
    .input(v.object({ column_name: v.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1QueryStop: t.procedure
    .input(StopQuerySchemaSchema)
    .output(v.partial(v.object({ result: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QueryUpdatedSince: t.procedure
    .output(
      v.partial(
        v.object({
          result: v.pipe(
            v.array(QueryRestApiGetSchema),
            v.description('A List of queries that changed after last_updated_ms'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QueryPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Report: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Report: t.procedure
    .input(ReportScheduleRestApiPostSchema)
    .output(v.partial(v.object({ id: v.number(), result: ReportScheduleRestApiPostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Report: t.procedure
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportConfiguration: t.procedure
    .output(
      v.partial(
        v.object({
          default_executor: v.pipe(
            v.nullable(v.string()),
            v.description('Fixed default execution account, visible only to admins.'),
          ),
          result: ReportConfigurationSchemaSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ReportConfiguration: t.procedure
    .input(ReportConfigurationSchemaSchema)
    .output(v.partial(v.object({ result: ReportConfigurationSchemaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportRelatedColumnName: t.procedure
    .input(v.object({ column_name: v.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportSlackChannels: t.procedure
    .output(
      v.partial(
        v.object({ result: v.array(v.partial(v.object({ id: v.string(), name: v.string() }))) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportSubscribe: t.procedure
    .input(ReportScheduleRestApiPostSchema)
    .output(v.partial(v.object({ id: v.number(), result: ReportScheduleRestApiPostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportTeamsDestinations: t.procedure
    .output(
      v.partial(
        v.object({
          result: v.array(
            v.partial(v.object({ available: v.boolean(), key: v.string(), label: v.string() })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ReportPk: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        active: v.optional(v.boolean()),
        chart: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        context_markdown: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Markdown description')),
        ),
        creation_method: v.optional(
          v.pipe(
            v.nullable(v.picklist(['charts', 'dashboards', 'alerts_reports'])),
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
        custom_width: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Custom width of the screenshot in pixels'),
            v.metadata({ examples: [1000] }),
          ),
        ),
        dashboard: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        database: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Use a nice description to give context to this Alert/Report'),
            v.metadata({ examples: ['Daily sales dashboard to marketing'] }),
          ),
        ),
        editors: v.optional(
          v.array(
            v.pipe(
              v.union([
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Subject ID, not a user ID.'),
                ),
                v.strictObject({
                  id: v.pipe(v.number(), v.integer(), v.minValue(1)),
                  type: v.picklist(['user', 'role', 'group', 'subject']),
                }),
              ]),
              v.description(
                'Subject IDs or explicit principal references that can alter the report.',
              ),
            ),
          ),
        ),
        email_subject: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The report schedule subject line'),
            v.metadata({ examples: ['[Report]  Report name: Dashboard or chart name'] }),
          ),
        ),
        extra: v.optional(v.object({})),
        force_screenshot: v.optional(v.boolean()),
        grace_period: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
            ),
            v.metadata({ examples: [14400] }),
          ),
        ),
        include_cta: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              "Whether to include the call-to-action link back to Superset (e.g. 'Explore in Superset') in the delivered notifications",
            ),
          ),
        ),
        log_retention: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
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
        recipients: v.optional(v.array(ReportRecipientSchema)),
        report_format: v.optional(
          v.pipe(
            v.picklist(['PDF', 'PNG', 'CSV', 'XLSX', 'TEXT', 'NONE']),
            v.description(
              'Attachment format. NONE disables attachments for alerts and makes chart/dashboard optional. Omitted attachment settings are preserved on update.',
            ),
          ),
        ),
        retry_max_attempts: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
            v.description('Maximum number of retry attempts (1–10)'),
            v.metadata({ examples: [3] }),
          ),
        ),
        retry_notify_owners: v.optional(
          v.pipe(v.boolean(), v.description('Notify report owners on each retry attempt')),
        ),
        retry_notify_recipients: v.optional(
          v.pipe(v.boolean(), v.description('Notify report recipients on each retry attempt')),
        ),
        retry_on_failure: v.optional(
          v.pipe(v.boolean(), v.description('Enable automatic retries on report failure')),
        ),
        run_alert_query_as: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'ID of the user whose credentials are used when running the alert condition SQL query, useful when the audience of the alert does not have access to the database. Null inherits the content executor at execution time.',
            ),
          ),
        ),
        run_alert_query_as_type: v.optional(
          v.pipe(
            v.nullable(v.literal('fixed_user')),
            v.description('Alert query executor type; null inherits run_as.'),
          ),
        ),
        run_as: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'ID of the user whose credentials (RBAC permissions, database OAuth2 tokens) are used when rendering the content (screenshot, PDF, CSV, XLSX or text). Admins can set any active user; non-admins can only set themselves. Onlyhonored when the ALERT_REPORT_DYNAMIC_EXECUTOR feature flag is enabled. Admins can set this and run_as_type to null to use ALERT_REPORTS_EXECUTORS.',
            ),
          ),
        ),
        run_as_type: v.optional(
          v.pipe(
            v.nullable(v.literal('fixed_user')),
            v.description('Explicit executor type; fixed_user requires run_as.'),
          ),
        ),
        send_failed_reports: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Send the failed report to all recipients after retries are exhausted'),
          ),
        ),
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
            v.picklist([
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
            ]),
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
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
            v.description(
              "If an alert is staled at a working state, how long until it's state is reset to error",
            ),
            v.metadata({ examples: [3600] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.number(), result: ReportScheduleRestApiPutSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ReportPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportPkExecute: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(
      v.partial(
        v.object({
          execution_id: v.pipe(v.string(), v.description('UUID to track the execution status')),
          message: v.pipe(v.string(), v.description('Success message')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportPkLog: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportPkLogLogId: t.procedure
    .input(
      v.object({ pk: v.pipe(v.number(), v.integer()), log_id: v.pipe(v.number(), v.integer()) }),
    )
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('The log id')),
          result: ReportExecutionLogRestApiGetSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Rowlevelsecurity: t.procedure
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
            v.array(RLSRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Rowlevelsecurity: t.procedure
    .input(RLSRestApiPostSchema)
    .output(v.partial(v.object({ id: v.number(), result: RLSRestApiPostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Rowlevelsecurity: t.procedure
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RowlevelsecurityInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RowlevelsecurityRelatedColumnName: t.procedure
    .input(v.object({ column_name: v.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RowlevelsecurityPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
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
          result: RLSRestApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RowlevelsecurityPk: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        clause: v.optional(v.pipe(v.string(), v.description('clause_description'))),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('description_description')),
        ),
        filter_type: v.optional(
          v.pipe(v.picklist(['Regular', 'Base']), v.description('filter_type_description')),
        ),
        group_key: v.optional(
          v.pipe(v.nullable(v.string()), v.description('group_key_description')),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('name_description'),
          ),
        ),
        subjects: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description(
              'Subjects (users, roles, groups) associated with this RLS rule. For regular filters, the rule applies to these subjects. For base filters, these subjects are excluded from the filter.',
            ),
          ),
        ),
        tables: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.number(), v.integer())), v.minLength(1)),
            v.description('tables_description'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.number(), result: RLSRestApiPutSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RowlevelsecurityPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQuery: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SavedQuery: t.procedure
    .input(SavedQueryRestApiPostSchema)
    .output(v.partial(v.object({ id: v.string(), result: SavedQueryRestApiPostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SavedQuery: t.procedure
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQueryInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQueryDistinctColumnName: t.procedure
    .input(v.object({ column_name: v.string() }))
    .output(DistincResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQueryExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SavedQueryImport: t.procedure
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQueryRelatedColumnName: t.procedure
    .input(v.object({ column_name: v.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQueryPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SavedQueryPk: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        catalog: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
        db_id: v.optional(v.nullable(v.any()), null),
        description: v.optional(v.nullable(v.string())),
        extra_json: v.optional(v.nullable(v.string())),
        label: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
        schema: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(128)))),
        sql: v.optional(v.nullable(v.string())),
        template_parameters: v.optional(v.nullable(v.string())),
      }),
    )
    .output(v.partial(v.object({ result: SavedQueryRestApiPutSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SavedQueryPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityCsrfToken: t.procedure
    .output(v.partial(v.object({ result: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityGroups: t.procedure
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
            v.array(SupersetGroupApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityGroups: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SecurityGroupsInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityGroupsPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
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
          result: SupersetGroupApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityGroupsPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityGroupsPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityGuestToken: t.procedure
    .input(GuestTokenCreateSchema)
    .output(v.partial(v.object({ token: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityLogin: t.procedure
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
    .output(v.partial(v.object({ access_token: v.string(), refresh_token: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityPasswordRecovery: t.procedure
    .input(PasswordRecoveryRequestSchemaSchema)
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityPasswordRecoveryReset: t.procedure
    .input(PasswordRecoveryResetSchemaSchema)
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissionsResources: t.procedure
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
            v.array(SupersetPermissionViewMenuApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityPermissionsResources: t.procedure
    .input(SupersetPermissionViewMenuApiPostSchema)
    .output(
      v.partial(v.object({ id: v.string(), result: SupersetPermissionViewMenuApiPostSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissionsResourcesInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissionsResourcesPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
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
          result: SupersetPermissionViewMenuApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityPermissionsResourcesPk: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        permission_id: v.optional(v.nullable(v.any()), null),
        view_menu_id: v.optional(v.nullable(v.any()), null),
      }),
    )
    .output(v.partial(v.object({ result: SupersetPermissionViewMenuApiPutSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityPermissionsResourcesPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissions: t.procedure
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
            v.array(PermissionApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissionsInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissionsPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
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
          result: PermissionApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityRefresh: t.procedure
    .output(
      v.partial(
        v.object({
          access_token: v.pipe(v.string(), v.description('A new refreshed access token')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityResources: t.procedure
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
            v.array(ViewMenuApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityResources: t.procedure
    .input(ViewMenuApiPostSchema)
    .output(v.partial(v.object({ id: v.string(), result: ViewMenuApiPostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityResourcesInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityResourcesPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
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
          result: ViewMenuApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityResourcesPk: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.maxCodePoints(250)),
      }),
    )
    .output(v.partial(v.object({ result: ViewMenuApiPutSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityResourcesPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityRoles: t.procedure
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
            v.array(SupersetRoleApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityRoles: t.procedure
    .input(SupersetRoleApiPostSchema)
    .output(v.partial(v.object({ id: v.string(), result: SupersetRoleApiPostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityRolesInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityRolesSearch: t.procedure
    .input(
      v.partial(
        v.object({
          q: v.object({
            filters: v.optional(
              v.array(
                v.partial(
                  v.object({
                    col: v.picklist(['user_ids', 'permission_ids', 'name']),
                    value: v.string(),
                  }),
                ),
              ),
            ),
            order_column: v.optional(v.picklist(['id', 'name']), 'id'),
            order_direction: v.optional(v.picklist(['asc', 'desc']), 'asc'),
            page: v.optional(v.pipe(v.number(), v.integer()), 0),
            page_size: v.optional(v.pipe(v.number(), v.integer()), 10),
          }),
        }),
      ),
    )
    .output(RolesResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityRolesPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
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
          result: SupersetRoleApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityRolesPk: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.maxCodePoints(64)),
      }),
    )
    .output(v.partial(v.object({ result: SupersetRoleApiPutSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityRolesPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityRolesRoleIdGroups: t.procedure
    .input(
      v.object({
        role_id: v.pipe(v.number(), v.integer()),
        group_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('List of group ids'),
        ),
      }),
    )
    .output(v.partial(v.object({ result: RoleGroupPutSchemaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityRolesRoleIdPermissions: t.procedure
    .input(
      v.object({
        role_id: v.pipe(v.number(), v.integer()),
        permission_view_menu_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('List of permission view menu id'),
        ),
      }),
    )
    .output(v.partial(v.object({ result: RolePermissionPostSchemaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityRolesRoleIdPermissions: t.procedure
    .input(v.object({ role_id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ result: v.array(RolePermissionListSchemaSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityRolesRoleIdUsers: t.procedure
    .input(
      v.object({
        role_id: v.pipe(v.number(), v.integer()),
        user_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('List of user ids'),
        ),
      }),
    )
    .output(v.partial(v.object({ result: RoleUserPutSchemaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecuritySubject: t.procedure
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
            v.array(SubjectRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecuritySubjectInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecuritySubjectPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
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
          result: SubjectRestApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityUserRegistrations: t.procedure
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
            v.array(UserRegistrationsRestAPIGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityUserRegistrationsInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityUserRegistrationsPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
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
          result: UserRegistrationsRestAPIGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityUserRegistrationsPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityUsers: t.procedure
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
            v.array(SupersetUserApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityUsers: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SecurityUsersInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityUsersPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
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
          result: SupersetUserApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityUsersPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityUsersPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityUsersPkSessions: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SemanticLayer: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SemanticLayer: t.procedure
    .input(
      v.partial(
        v.object({
          cache_timeout: v.pipe(v.number(), v.integer()),
          configuration: v.object({}),
          description: v.string(),
          name: v.string(),
          type: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SemanticLayerConnections: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SemanticLayerSchemaConfiguration: t.procedure
    .input(v.partial(v.object({ configuration: v.object({}), type: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SemanticLayerTypes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SemanticLayerUuid: t.procedure.input(v.object({ uuid: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1SemanticLayerUuid: t.procedure
    .input(
      v.object({
        uuid: v.string(),
        cache_timeout: v.optional(v.pipe(v.number(), v.integer())),
        configuration: v.optional(v.object({})),
        description: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SemanticLayerUuid: t.procedure.input(v.object({ uuid: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SemanticLayerUuidClearCache: t.procedure
    .input(v.object({ uuid: v.string(), body: v.partial(v.strictObject({})) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SemanticLayerUuidSchemaRuntime: t.procedure
    .input(v.object({ uuid: v.string(), runtime_data: v.optional(v.object({})) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SemanticLayerUuidViews: t.procedure
    .input(v.object({ uuid: v.string(), runtime_data: v.optional(v.object({})) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SemanticView: t.procedure
    .input(
      v.partial(
        v.object({
          views: v.pipe(
            v.array(
              v.partial(
                v.object({
                  cache_timeout: v.pipe(v.number(), v.integer()),
                  configuration: v.object({}),
                  description: v.string(),
                  name: v.string(),
                  semantic_layer_uuid: v.string(),
                }),
              ),
            ),
            v.description(
              'At most SEMANTIC_VIEW_BULK_CREATE_MAX_VIEWS views. Views not validated within SEMANTIC_VIEW_BULK_CREATE_TIMEOUT seconds are reported with error_type TIMEOUT.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SemanticView: t.procedure
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SemanticViewPk: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        cache_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        description: v.optional(v.nullable(v.string())),
      }),
    )
    .output(v.partial(v.object({ id: v.number(), result: SemanticViewRestApiPutSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SemanticViewPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SemanticViewPkStructure: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Sqllab: t.procedure.output(SQLLabBootstrapSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SqllabEstimate: t.procedure
    .input(EstimateQueryCostSchemaSchema)
    .output(v.partial(v.object({ result: v.object({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SqllabExecute: t.procedure
    .input(ExecutePayloadSchemaSchema)
    .output(QueryExecutionResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SqllabExportClientId: t.procedure
    .input(v.object({ client_id: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SqllabExportStreaming: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SqllabFormatSql: t.procedure
    .input(FormatQueryPayloadSchemaSchema)
    .output(v.partial(v.object({ result: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SqllabPermalink: t.procedure
    .input(ExplorePermalinkStateSchemaSchema)
    .output(
      v.partial(
        v.object({
          key: v.pipe(v.string(), v.description('The key to retrieve the permanent link data.')),
          url: v.pipe(v.string(), v.description('permanent link.')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SqllabPermalinkKey: t.procedure
    .input(v.object({ key: v.string() }))
    .output(v.partial(v.object({ state: v.pipe(v.object({}), v.description('The stored state')) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SqllabResults: t.procedure.output(QueryExecutionResponseSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Tag: t.procedure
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
            v.array(TagRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Tag: t.procedure
    .input(TagRestApiPostSchema)
    .output(v.partial(v.object({ id: v.number(), result: TagRestApiPostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Tag: t.procedure.output(v.partial(v.object({ message: v.string() }))).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1TagInfo: t.procedure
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
      v.partial(
        v.object({
          tagIds: v.array(v.pipe(v.number(), v.integer())),
          tags: v.array(v.string()),
          types: v.array(v.string()),
        }),
      ),
    )
    .output(v.partial(v.object({ result: v.array(TaggedObjectEntityResponseSchemaSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagRelatedColumnName: t.procedure
    .input(v.object({ column_name: v.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TagObjectTypeObjectId: t.procedure
    .input(
      v.object({
        object_type: v.pipe(v.number(), v.integer()),
        object_id: v.pipe(v.number(), v.integer()),
        tags: v.optional(
          v.pipe(v.array(v.string()), v.description('list of tag names to add to object')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagObjectTypeObjectIdTag: t.procedure
    .input(
      v.object({
        tag: v.string(),
        object_type: v.pipe(v.number(), v.integer()),
        object_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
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
          result: TagRestApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TagPk: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        description: v.optional(v.nullable(v.string())),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        objects_to_tag: v.optional(v.pipe(v.array(v.any()), v.description('Objects to tag'))),
      }),
    )
    .output(v.partial(v.object({ id: v.number(), result: TagRestApiPutSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TagPkFavorites: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ result: v.object({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagPkFavorites: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ result: v.object({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Theme: t.procedure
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
            v.array(ThemeRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Theme: t.procedure
    .input(ThemeRestApiPostSchema)
    .output(v.partial(v.object({ id: v.number(), result: ThemeRestApiPostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Theme: t.procedure
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ThemeInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ThemeExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ThemeImport: t.procedure
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ThemeRelatedColumnName: t.procedure
    .input(v.object({ column_name: v.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ThemeSystem: t.procedure
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              dark: v.object({}),
              default: v.object({}),
              defaultMode: v.string(),
              enableUiThemeAdministration: v.boolean(),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ThemeUnsetSystemDark: t.procedure
    .output(v.partial(v.object({ result: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ThemeUnsetSystemDefault: t.procedure
    .output(v.partial(v.object({ result: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ThemePk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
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
          result: ThemeRestApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ThemePk: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        editors: v.optional(
          v.array(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'A list of subject IDs (users, roles, or groups) that are allowed to edit this theme.',
              ),
            ),
          ),
        ),
        json_data: v.string(),
        theme_name: v.string(),
      }),
    )
    .output(v.partial(v.object({ id: v.number(), result: ThemeRestApiPutSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ThemePk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ThemePkSetSystemDark: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ id: v.pipe(v.number(), v.integer()), result: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ThemePkSetSystemDefault: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ id: v.pipe(v.number(), v.integer()), result: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UserUserIdAvatarPng: t.procedure.input(v.object({ user_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Widget: t.procedure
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
            v.array(WidgetRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Widget: t.procedure
    .input(WidgetRestApiPostSchema)
    .output(v.partial(v.object({ result: WidgetRestApiGetSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WidgetInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WidgetRelatedColumnName: t.procedure
    .input(v.object({ column_name: v.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WidgetWidgetUuid: t.procedure
    .input(
      v.object({
        widget_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ result: WidgetRestApiGetSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1WidgetWidgetUuid: t.procedure
    .input(
      v.object({
        widget_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'What the widget shows, its business meaning and any caveats. Agents read it to understand the widget without loading its full configuration.',
            ),
          ),
        ),
        editors: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description(
              'A list of subject IDs (users, roles, or groups) that can alter the widget.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
            v.description('The display name of the widget.'),
          ),
        ),
        props: v.optional(
          v.pipe(
            v.object({}),
            v.description("The widget's type-specific values, as a JSON object."),
          ),
        ),
        schema_version: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description("The version of the widget's schema that the props conform to."),
          ),
        ),
        viewers: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description(
              'A list of subject IDs (users, roles, or groups) that can view the widget.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ result: WidgetRestApiGetSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WidgetWidgetUuid: t.procedure
    .input(
      v.object({
        widget_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WidgetsTypeWidgetTypeControlSchema: t.procedure
    .input(v.object({ widget_type: v.string() }))
    .output(v.partial(v.object({ result: v.object({}) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WidgetsTypeWidgetTypeControlSchema: t.procedure
    .input(
      v.object({
        widget_type: v.string(),
        control_values: v.optional(v.object({})),
        paths: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'When given, return a `{path: schema}` map of just these drill-in subtrees instead of the whole schema.',
            ),
          ),
        ),
        series: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ result: v.object({}), warning: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WidgetsTypeWidgetTypeValidate: t.procedure
    .input(v.object({ widget_type: v.string(), control_values: v.optional(v.object({})) }))
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({ errors: v.array(v.object({})), values: v.nullable(v.object({})) }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WidgetsTypes: t.procedure
    .output(v.partial(v.object({ result: v.array(v.object({})) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
