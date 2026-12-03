import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
  getApiV1AdvancedDataTypeConvert: t.procedure
    .output(Schema.toStandardSchemaV1(AdvancedDataTypeSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AdvancedDataTypeTypes: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayer: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(AnnotationLayerRestApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AnnotationLayer: t.procedure
    .input(Schema.toStandardSchemaV1(AnnotationLayerRestApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(AnnotationLayerRestApiPostSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AnnotationLayer: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayerInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayerRelatedColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayerPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          result: Schema.optionalKey(AnnotationLayerRestApiGetSchema),
          show_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          show_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['Show Item Details'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AnnotationLayerPk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          descr: Schema.optionalKey(
            Schema.String.annotate({ description: 'Give a description for this annotation layer' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 250, {
                expected: 'a string of at most 250 characters',
              }),
            ).annotate({ description: 'The annotation layer name' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(AnnotationLayerRestApiPutSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AnnotationLayerPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayerPkAnnotation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of annotation ids' }),
          ),
          result: Schema.optionalKey(
            Schema.Array(AnnotationRestApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AnnotationLayerPkAnnotation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          end_dttm: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The annotation end date time' }),
          json_metadata: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'JSON metadata' }),
          ),
          long_descr: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'A long description' }),
          ),
          short_descr: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 500, {
              expected: 'a string of at most 500 characters',
            }),
          ).annotate({ description: 'A short description' }),
          start_dttm: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The annotation start date time' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(AnnotationRestApiPostSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AnnotationLayerPkAnnotation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayerPkAnnotationAnnotationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          annotation_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          result: Schema.optionalKey(AnnotationRestApiGetSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AnnotationLayerPkAnnotationAnnotationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          annotation_id: Schema.Number.check(Schema.isInt()),
          end_dttm: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The annotation end date time' }),
          ),
          json_metadata: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'JSON metadata' }),
          ),
          long_descr: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'A long description' }),
          ),
          short_descr: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({ description: 'A short description' }),
          ),
          start_dttm: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The annotation start date time' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(AnnotationRestApiPutSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AnnotationLayerPkAnnotationAnnotationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          annotation_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AssetsExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AssetsImport: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AvailableDomains: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(AvailableDomainsSchemaSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CachekeyInvalidate: t.procedure
    .input(Schema.toStandardSchemaV1(CacheInvalidationRequestSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Canvas: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(CanvasRestApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Canvas: t.procedure
    .input(Schema.toStandardSchemaV1(CanvasRestApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          uuid: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Canvas: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CanvasInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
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
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ revision: Schema.Number.check(Schema.isInt()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CanvasDraftUndo: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ revision: Schema.Number.check(Schema.isInt()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CanvasRelatedColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CanvasSchema: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CanvasIdOrUuidDefinition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_or_uuid: Schema.String.annotate({ description: 'The canvas id or UUID' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              canEdit: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the current user may apply operations to this canvas',
                }),
              ),
              childOrder: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'The children of each grid in reading order, keyed by the container node id, with the root grid under the key root. Reading order decides which widget yields to which, and placing a widget rewrites it',
                }),
              ),
              chromeRows: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'The rows each container keeps above its grid for its own chrome, for a client that previews a drop and has to grow the container the way the write will',
                }),
              ),
              crossFilterScopes: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'The node ids each cross-filter source drives; empty while cross-filters are turned off',
                }),
              ),
              customizationScopes: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description: 'The node ids each customization drives',
                }),
              ),
              definition: Schema.optionalKey(Schema.Struct({})),
              eventScopes: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    "The node ids each node's events of any other kind reach: its auto scope",
                }),
              ),
              filterScopes: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    "The node ids each filter drives, resolved from the tree and the definition's scope overrides",
                }),
              ),
              gridColumns: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description: 'The column count of each grid container',
                }),
              ),
              layoutConstraints: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    "The span limits each node's widget declares, for a client that lets the user resize",
                }),
              ),
              layouts: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'The stored layout of every node on a grid, which placement is resolved from, for a client that previews a drag before writing it',
                }),
              ),
              placements: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'Resolved grid position of every node on a grid, auto-placed nodes included',
                }),
              ),
              revision: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              titles: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'The title shown above each placement of a widget entity: its name, unless the widget labels itself',
                }),
              ),
              version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              widgetTypes: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description: 'The widget type of each resolvable node',
                }),
              ),
              widgets: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'The widgets placements hold by UUID, with their widgetType, schemaVersion, name and props',
                }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_or_uuid: Schema.String.annotate({ description: 'The canvas id or UUID' }),
          since: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CanvasIdOrUuidDraft: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id_or_uuid: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CanvasIdOrUuidPlacementPlacementIdData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_or_uuid: Schema.String.annotate({ description: 'The canvas id or UUID' }),
          placement_id: Schema.String,
          runtime_filters: Schema.optionalKey(
            Schema.Array(Schema.Union([Schema.Unknown, Schema.Unknown])),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              datasets: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    inline_data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    language: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    query: Schema.optionalKey(Schema.String),
                    row_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          result: Schema.optionalKey(CanvasRestApiGetSchema),
          show_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          show_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['Show Item Details'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CanvasPk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          certification_details: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Details of the certification.' }),
          ),
          certified_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Person or group that has certified this canvas.',
            }),
          ),
          css: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Custom CSS applied to the canvas page.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'What the canvas shows, for readers and agents.',
            }),
          ),
          editors: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Subject ids (users, roles or groups) that can edit the canvas. Defaults to the creating user.',
              }),
            ),
          ),
          external_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Where the canvas is managed when managed externally.',
            }),
          ),
          is_managed_externally: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          slug: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?!\d+$)(?!list$)[\w-]+$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({
              description:
                "Readable key for the canvas URL, e.g. /canvas/sales-overview/. Unique, not all digits, and not 'list'.",
            }),
          ),
          theme_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Theme applied to the canvas; the default theme when unset.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({ description: "The canvas' title." }),
          ),
          viewers: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Subject ids (users, roles or groups) that can view the canvas.',
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CanvasPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CanvasUuidStrVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ uuid_str: Schema.String.check(Schema.isUUID()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          result: Schema.optionalKey(Schema.Array(VersionListItemSchemaSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CanvasUuidStrVersionsVersionUuidStr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid_str: Schema.String.check(Schema.isUUID()),
          version_uuid_str: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              _version: Schema.optionalKey(VersionListItemSchemaSchema),
              rendered: Schema.optionalKey(Schema.Struct({})),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CanvasUuidStrVersionsVersionUuidStrRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid_str: Schema.String.check(Schema.isUUID()),
          version_uuid_str: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              revision: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              skippedPlacements: Schema.optionalKey(Schema.Array(Schema.String)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          result: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = ChartRestApiGetListSchema
                const M1 = Schema.Struct({
                  dashboards: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        archived: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Present when archived dashboard expansion is enabled for the request. True for archived dashboards; false for live ones.',
                          }),
                        ),
                      }),
                    ),
                  ),
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Chart: t.procedure
    .input(Schema.toStandardSchemaV1(ChartRestApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(ChartRestApiPostSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Chart: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartData: t.procedure
    .input(Schema.toStandardSchemaV1(ChartDataQueryContextSchemaSchema))
    .output(Schema.toStandardSchemaV1(ChartDataResponseSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartDataStop: t.procedure
    .input(Schema.toStandardSchemaV1(ChartDataStopSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              stopped: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the engine reported the query cancelled. False when there was no such in-flight query for this user, or the engine could not cancel it.',
                }),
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
  getApiV1ChartFavoriteStatus: t.procedure
    .output(Schema.toStandardSchemaV1(GetFavStarIdsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartImport: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartRelatedColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ChartWarmUpCache: t.procedure
    .input(Schema.toStandardSchemaV1(ChartCacheWarmUpRequestSchemaSchema))
    .output(Schema.toStandardSchemaV1(ChartCacheWarmUpResponseSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartIdOrUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id_or_uuid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(ChartGetResponseSchemaSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ChartPk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          cache_timeout: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
            }),
          ),
          certification_details: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Details of the certification' }),
          ),
          certified_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Person or group that has certified this chart',
            }),
          ),
          dashboards: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'A list of dashboards to include this new chart to.',
              }),
            ),
          ),
          datasource_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
            }),
          ),
          datasource_type: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'table',
                'dataset',
                'query',
                'saved_query',
                'view',
                'semantic_view',
              ]),
            ).annotate({
              description: 'The type of dataset/datasource identified on `datasource_id`.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'A description of the chart propose.',
            }),
          ),
          editors: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Subject ID, not a user ID.',
                }),
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                    type: Schema.Literals(['user', 'role', 'group', 'subject']),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['id', 'type'].includes(key)),
                  ),
                ),
              ]).annotate({
                description:
                  'Subject IDs or explicit principal references that can alter the chart.',
              }),
            ),
          ),
          external_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
          is_managed_externally: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          normalization_changes: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Struct({
                  control: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 256, {
                      expected: 'a string of at most 256 characters',
                    }),
                  ),
                  from_present: Schema.Boolean,
                  from_value: Schema.optionalKey(Schema.Unknown),
                  to_present: Schema.Boolean,
                  to_value: Schema.optionalKey(Schema.Unknown),
                }),
              ).check(Schema.isMaxLength(256)),
            ).annotate({
              description:
                'Optional advisory Explore hydration transitions used only to remove exact automatic normalization changes from human-readable version history. Invalid metadata is ignored.',
              writeOnly: true,
            }),
          ),
          params: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
            }),
          ),
          query_context: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
            }),
          ),
          query_context_generation: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
            }),
          ),
          slice_name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 250, {
                  expected: 'a string of at most 250 characters',
                }),
              ),
            ).annotate({ description: 'The name of the chart.' }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Tags to be associated with the chart',
              }),
            ),
          ),
          uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          viewers: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Subject ID, not a user ID.',
                }),
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                    type: Schema.Literals(['user', 'role', 'group', 'subject']),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['id', 'type'].includes(key)),
                  ),
                ),
              ]).annotate({
                description:
                  'Subject IDs or explicit principal references that can view the chart.',
              }),
            ),
          ),
          viz_type: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 250, {
                  expected: 'a string of at most 250 characters',
                }),
              ),
            ).annotate({
              description: 'The type of chart visualization used.',
              jsonSchemaExamples: [['bar', 'area', 'table']],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          new_transaction_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Continuum transaction_id of the live row after this update. Differs from old_transaction_id when the update produced a new version row.',
            }),
          ),
          new_version: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                '0-based version_number of the newly-live row after this update. Can equal old_version when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
            }),
          ),
          new_version_uuid: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
            }),
          ),
          old_transaction_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Continuum transaction_id of the live row before this update. Stable across pruning.',
            }),
          ),
          old_version: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                '0-based version_number of the live row before this update. Unstable under retention pruning — see old_transaction_id for a stable identifier.',
            }),
          ),
          old_version_uuid: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the entity has no version rows yet.',
            }),
          ),
          result: Schema.optionalKey(ChartRestApiPutSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ChartPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartPkCacheScreenshot: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ChartCacheScreenshotResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartPkData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          format: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(Schema.Boolean),
          filters_dashboard_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChartDataResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartPkDeckLayers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                datasource_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                datasource_type: Schema.optionalKey(Schema.String),
                params: Schema.optionalKey(Schema.String),
                slice_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                viz_type: Schema.optionalKey(Schema.String),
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ChartPkFavorites: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartPkScreenshotDigest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pk: Schema.Number.check(Schema.isInt()), digest: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartPkThumbnailDigest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pk: Schema.Number.check(Schema.isInt()), digest: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartUuidStrActivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid_str: Schema.String.check(Schema.isUUID()),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include: Schema.Literals(['self', 'related', 'all']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          q: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActivityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartUuidStrVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ uuid_str: Schema.String.check(Schema.isUUID()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          result: Schema.optionalKey(Schema.Array(VersionListItemSchemaSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartUuidStrVersionsVersionUuidStr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid_str: Schema.String.check(Schema.isUUID()),
          version_uuid_str: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ _version: Schema.optionalKey(VersionListItemSchemaSchema) }).annotate({
              description:
                "The chart's scalar fields at the target version (entity-specific keys), plus a `_version` block with the version-level metadata.",
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartUuidStrVersionsVersionUuidStrRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid_str: Schema.String.check(Schema.isUUID()),
          version_uuid_str: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartUuidPurge: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartUuidRestore: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CssTemplate: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(CssTemplateRestApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CssTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(CssTemplateRestApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          result: Schema.optionalKey(CssTemplateRestApiPostSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CssTemplate: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CssTemplateInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CssTemplateRelatedColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CssTemplatePk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          result: Schema.optionalKey(CssTemplateRestApiGetSchema),
          show_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          show_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['Show Item Details'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CssTemplatePk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          css: Schema.optionalKey(Schema.NullOr(Schema.String)),
          template_name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 250, {
                  expected: 'a string of at most 250 characters',
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(CssTemplateRestApiPutSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CssTemplatePk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Dashboard: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          result: Schema.optionalKey(Schema.Array(DashboardRestApiGetListSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Dashboard: t.procedure
    .input(Schema.toStandardSchemaV1(DashboardRestApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(DashboardRestApiPostSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Dashboard: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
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
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardExportXlsxStatusJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardFavoriteStatus: t.procedure
    .output(Schema.toStandardSchemaV1(GetFavStarIdsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardImport: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardPermalinkKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The stored state' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardRelatedColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardIdOrSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(DashboardGetResponseSchemaSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardIdOrSlugCharts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(Schema.Array(ChartEntityResponseSchemaSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardIdOrSlugCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_or_slug: Schema.String,
          css: Schema.optionalKey(
            Schema.String.annotate({ description: 'Override CSS for the dashboard.' }),
          ),
          dashboard_title: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 500, {
                  expected: 'a string of at most 500 characters',
                }),
              ),
            ).annotate({ description: 'A title for the dashboard.' }),
          ),
          duplicate_slices: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether or not to also copy all charts on the dashboard',
            }),
          ),
          json_metadata: Schema.String.annotate({
            description:
              'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
          }),
          replace_metadata: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "Use json_metadata as the complete copy settings instead of merging with the source dashboard's settings. Defaults to false. Chart-specific settings are pruned and remapped in both modes.",
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          last_modified_time: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardIdOrSlugDatasets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(Schema.Array(DashboardDatasetSchemaSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardIdOrSlugEmbedded: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(EmbeddedDashboardResponseSchemaSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardIdOrSlugEmbedded: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id_or_slug: Schema.String, allowed_domains: Schema.Array(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(EmbeddedDashboardResponseSchemaSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardIdOrSlugEmbedded: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id_or_slug: Schema.String, allowed_domains: Schema.Array(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(EmbeddedDashboardResponseSchemaSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DashboardIdOrSlugEmbedded: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardIdOrSlugTabs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardPk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          certification_details: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Details of the certification' }),
          ),
          certified_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Person or group that has certified this dashboard',
            }),
          ),
          css: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Override CSS for the dashboard.',
            }),
          ),
          dashboard_title: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 500, {
                  expected: 'a string of at most 500 characters',
                }),
              ),
            ).annotate({ description: 'A title for the dashboard.' }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'A description for the dashboard.',
            }),
          ),
          editors: Schema.optionalKey(
            Schema.Array(
              Schema.NullOr(
                Schema.Union([
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Subject ID, not a user ID.',
                  }),
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                      type: Schema.Literals(['user', 'role', 'group', 'subject']),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['id', 'type'].includes(key)),
                    ),
                  ),
                ]),
              ).annotate({
                description:
                  'Subject IDs or explicit principal references that can alter the dashboard.',
              }),
            ),
          ),
          external_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
          is_managed_externally: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          json_metadata: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
            }),
          ),
          position_json: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
            }),
          ),
          published: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Determines whether or not this dashboard is visible in the list of all dashboards.',
            }),
          ),
          slug: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({
              description: 'Unique identifying part for the web address of the dashboard.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Tags to be associated with the dashboard',
              }),
            ),
          ),
          theme_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Theme ID for the dashboard',
            }),
          ),
          uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          viewers: Schema.optionalKey(
            Schema.Array(
              Schema.NullOr(
                Schema.Union([
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Subject ID, not a user ID.',
                  }),
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                      type: Schema.Literals(['user', 'role', 'group', 'subject']),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['id', 'type'].includes(key)),
                    ),
                  ),
                ]),
              ).annotate({
                description:
                  'Subject IDs or explicit principal references that can view the dashboard.',
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          last_modified_time: Schema.optionalKey(Schema.Number),
          new_transaction_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Continuum transaction_id of the live row after this update. Differs from old_transaction_id when the update produced a new version row.',
            }),
          ),
          new_version: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                '0-based version_number of the newly-live row after this update. Can equal old_version when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
            }),
          ),
          new_version_uuid: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
            }),
          ),
          old_transaction_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Continuum transaction_id of the live row before this update. Stable across pruning.',
            }),
          ),
          old_version: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                '0-based version_number of the live row before this update. Unstable under retention pruning — see old_transaction_id for a stable identifier.',
            }),
          ),
          old_version_uuid: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the entity has no version rows yet.',
            }),
          ),
          result: Schema.optionalKey(DashboardRestApiPutSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DashboardPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardPkCacheDashboardScreenshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          activeTabs: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list representing active tabs.',
            }),
          ),
          anchor: Schema.optionalKey(
            Schema.String.annotate({ description: 'A string representing the anchor.' }),
          ),
          dataMask: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description: 'An object representing the data mask.',
            }),
          ),
          urlParams: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'A list of tuples, each containing two strings.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DashboardCacheScreenshotResponseSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardPkChartCustomizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          deleted: Schema.optionalKey(Schema.Array(Schema.String)),
          modified: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          reordered: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardPkColors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          mark_updated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to update the dashboard changed_on field',
            }),
          ),
          color_namespace: Schema.optionalKey(Schema.NullOr(Schema.String)),
          color_scheme: Schema.optionalKey(Schema.NullOr(Schema.String)),
          color_scheme_domain: Schema.optionalKey(Schema.Array(Schema.String)),
          label_colors: Schema.optionalKey(Schema.Struct({})),
          map_label_colors: Schema.optionalKey(Schema.Struct({})),
          shared_label_colors: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardPkExportAsExample: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          export_data: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sample_rows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardPkExportXlsx: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          active_data_mask: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Live dashboard filter state keyed by native filter id, each carrying an extraFormData object.',
            }),
          ),
          mode: Schema.Literals(['data', 'images'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('data')))
            .annotate({
              description:
                "Export mode: 'data' streams each chart's tabular result (default); 'images' embeds non-table charts as rendered images and keeps table charts tabular.",
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DashboardExportXlsxResponseSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardPkFavorites: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DashboardPkFavorites: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardPkFilterState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          tab_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          value: Schema.String.annotate({ description: 'Any type of JSON supported text.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(
            Schema.String.annotate({ description: 'The key to retrieve the value.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardPkFilterStateKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pk: Schema.Number.check(Schema.isInt()), key: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          names: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                "A map of native filter id to that filter's human-readable label, for the filter ids present in `value`. Cross-referenced from the dashboard's native filter configuration, since the cached `value` itself has no notion of a filter's label.",
            }),
          ),
          value: Schema.optionalKey(Schema.String.annotate({ description: 'The stored value' })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardPkFilterStateKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          key: Schema.String,
          tab_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          value: Schema.String.annotate({ description: 'Any type of JSON supported text.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(
            Schema.String.annotate({ description: 'The key to retrieve the value.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DashboardPkFilterStateKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          key: Schema.String,
          tab_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.annotate({ description: 'The result of the operation' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardPkFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          deleted: Schema.optionalKey(Schema.Array(Schema.String)),
          modified: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          reordered: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardPkPermalink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String,
          activeTabs: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.NullOr(Schema.String))).annotate({
              description: 'Current active dashboard tabs',
            }),
          ),
          anchor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional anchor link added to url hash',
            }),
          ),
          chartStates: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description:
                'Chart-level state for stateful tables (column order, sorting, filtering)',
            }),
          ),
          dataMask: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description: 'Data mask used for native filter state',
            }),
          ),
          urlParams: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.NullOr(Schema.Unknown).annotate({
                  description: 'URL Parameter key-value pair',
                }),
              ),
            ).annotate({ description: 'URL Parameters' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(
            Schema.String.annotate({ description: 'The key to retrieve the permanent link data.' }),
          ),
          url: Schema.optionalKey(Schema.String.annotate({ description: 'permanent link.' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardPkScreenshotDigest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          digest: Schema.String,
          download_format: Schema.optionalKey(Schema.Literals(['png', 'pdf'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardPkThumbnailDigest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pk: Schema.Number.check(Schema.isInt()), digest: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardUuidStrActivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid_str: Schema.String.check(Schema.isUUID()),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include: Schema.Literals(['self', 'related', 'all']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          q: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActivityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardUuidStrVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ uuid_str: Schema.String.check(Schema.isUUID()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          result: Schema.optionalKey(Schema.Array(VersionListItemSchemaSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardUuidStrVersionsVersionUuidStr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid_str: Schema.String.check(Schema.isUUID()),
          version_uuid_str: Schema.String.check(Schema.isUUID()),
          include_restore_impact: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              _restore_impact: Schema.optionalKey(
                Schema.Struct({
                  removed_chart_count: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                }).annotate({ description: 'Current membership impact when requested' }),
              ),
              _version: Schema.optionalKey(VersionListItemSchemaSchema),
            }).annotate({
              description:
                "The dashboard's scalar fields at the target version (entity-specific keys), plus a `_version` block with the version-level metadata.",
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardUuidStrVersionsVersionUuidStrRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid_str: Schema.String.check(Schema.isUUID()),
          version_uuid_str: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardUuidPurge: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardUuidRestore: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Database: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(DatabaseRestApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Database: t.procedure
    .input(Schema.toStandardSchemaV1(DatabaseRestApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(DatabaseRestApiPostSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabaseInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabaseAvailable: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            available_drivers: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Installed drivers for the engine',
              }),
            ),
            default_driver: Schema.optionalKey(
              Schema.String.annotate({ description: 'Default driver for the engine' }),
            ),
            engine: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of the SQLAlchemy engine' }),
            ),
            engine_information: Schema.optionalKey(
              Schema.Struct({
                disable_ssh_tunneling: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether the engine supports SSH Tunnels',
                  }),
                ),
                encrypted_extra_sensitive_fields: Schema.optionalKey(
                  Schema.Record(Schema.String, Schema.String).annotate({
                    description: 'JSONPath of each sensitive encrypted_extra field and its label',
                  }),
                ),
                supports_file_upload: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether the engine supports file uploads',
                  }),
                ),
              }).annotate({ description: 'Dict with public properties form the DB Engine' }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of the database' }),
            ),
            parameters: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description: 'JSON schema defining the needed parameters',
              }),
            ),
            preferred: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Is the database preferred?' }),
            ),
            sqlalchemy_uri_placeholder: Schema.optionalKey(
              Schema.String.annotate({ description: 'Example placeholder for the SQLAlchemy URI' }),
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
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabaseOauth2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(Schema.String),
          code: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          error: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabaseRelatedColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabaseTestConnection: t.procedure
    .input(Schema.toStandardSchemaV1(DatabaseTestConnectionSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabaseUploadMetadata: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(UploadFileMetadataSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabaseValidateParameters: t.procedure
    .input(Schema.toStandardSchemaV1(DatabaseValidateParametersSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DatabasePk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          allow_ctas: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Allow CREATE TABLE AS option in SQL Lab' }),
          ),
          allow_cvas: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Allow CREATE VIEW AS option in SQL Lab' }),
          ),
          allow_dml: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
            }),
          ),
          allow_file_upload: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
            }),
          ),
          allow_run_async: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
            }),
          ),
          cache_timeout: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
            ).annotate({
              description:
                'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
            }),
          ),
          configuration_method: Schema.Literals(['sqlalchemy_form', 'dynamic_form'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('sqlalchemy_form')))
            .annotate({
              description:
                'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
            }),
          database_name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 250, {
                  expected: 'a string of at most 250 characters',
                }),
              ),
            ).annotate({ description: 'A database name to identify this connection.' }),
          ),
          driver: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'SQLAlchemy driver to use' }),
          ),
          engine: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'SQLAlchemy engine to use' }),
          ),
          expose_in_sqllab: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Expose this database to SQLLab' }),
          ),
          external_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
          extra: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
            }),
          ),
          force_ctas_schema: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 250, {
                  expected: 'a string of at most 250 characters',
                }),
              ),
            ).annotate({
              description:
                'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
            }),
          ),
          impersonate_user: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
            }),
          ),
          is_managed_externally: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          masked_encrypted_extra: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
            }),
          ),
          parameters: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description: 'DB-specific parameters for configuration',
            }),
          ),
          server_cert: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
            }),
          ),
          sqlalchemy_uri: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description:
                '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
            }),
          ),
          ssh_tunnel: Schema.optionalKey(Schema.NullOr(DatabaseSSHTunnelSchema)),
          uuid: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(DatabaseRestApiPutSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DatabasePk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkCatalogs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(CatalogsResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkConnection: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(DatabaseConnectionSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkEncryptedExtraHints: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(EncryptedExtraHintsResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkFunctionNames: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(DatabaseFunctionNamesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkOauth2Tokens: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          result: Schema.optionalKey(Schema.Array(DatabaseOAuth2TokensRestApiGetListSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabasePkOauth2TokensAll: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabasePkOauth2TokensDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          token_ids: Schema.Array(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkRelatedObjects: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(DatabaseRelatedObjectsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkSchemas: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SchemasResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkSchemasAccessForFileUpload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(DatabaseSchemaAccessForFileUploadResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkSelectStarTableName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          table_name: Schema.String,
          schema_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SelectStarResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkSelectStarTableNameSchemaName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          table_name: Schema.String,
          schema_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SelectStarResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabasePkSyncPermissions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkTableTableNameSchemaName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          table_name: Schema.String,
          schema_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TableMetadataResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkTableExtraTableNameSchemaName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          table_name: Schema.String,
          schema_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TableExtraMetadataResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkTableMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          name: Schema.String,
          schema: Schema.optionalKey(Schema.String),
          catalog: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TableExtraMetadataResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkTableMetadataExtra: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          name: Schema.String,
          schema: Schema.optionalKey(Schema.String),
          catalog: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TableExtraMetadataResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkTables: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          result: Schema.optionalKey(
            Schema.Array(DatabaseTablesResponseSchema).annotate({
              description: 'A List of tables for given database',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabasePkUpload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabasePkValidateSql: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          catalog: Schema.optionalKey(Schema.NullOr(Schema.String)),
          schema: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sql: Schema.String.annotate({ description: 'SQL statement to validate' }),
          template_params: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Array(ValidateSQLResponseSchema).annotate({
              description: 'A List of SQL errors found on the statement',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Dataset: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(DatasetRestApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Dataset: t.procedure
    .input(Schema.toStandardSchemaV1(DatasetRestApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(DatasetRestApiPostSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Dataset: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetDistinctColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(DistincResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetDuplicate: t.procedure
    .input(Schema.toStandardSchemaV1(DatasetDuplicateSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(DatasetDuplicateSchemaSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1DatasetGetOrCreate: t.procedure
    .input(Schema.toStandardSchemaV1(GetOrCreateDatasetSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ table_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetImport: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetRelatedColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetRelatedObjects: t.procedure
    .output(Schema.toStandardSchemaV1(DatasetRelatedObjectsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DatasetWarmUpCache: t.procedure
    .input(Schema.toStandardSchemaV1(DatasetCacheWarmUpRequestSchemaSchema))
    .output(Schema.toStandardSchemaV1(DatasetCacheWarmUpResponseSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetIdOrUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_or_uuid: Schema.String,
          include_rendered_sql: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          result: Schema.optionalKey(DatasetRestApiGetSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetIdOrUuidRelatedObjects: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id_or_uuid: Schema.String })))
    .output(Schema.toStandardSchemaV1(DatasetRelatedObjectsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DatasetPk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          override_columns: Schema.optionalKey(Schema.Boolean),
          always_filter_main_dttm: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          cache_timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          catalog: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 250, {
                  expected: 'a string of at most 250 characters',
                }),
              ),
            ),
          ),
          columns: Schema.optionalKey(Schema.Array(DatasetColumnsPutSchema)),
          currency_code_column: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 250, {
                  expected: 'a string of at most 250 characters',
                }),
              ),
            ),
          ),
          database_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          default_endpoint: Schema.optionalKey(Schema.NullOr(Schema.String)),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          editors: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Subject ID, not a user ID.',
                }),
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                    type: Schema.Literals(['user', 'role', 'group', 'subject']),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['id', 'type'].includes(key)),
                  ),
                ),
              ]),
            ),
          ),
          external_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
          extra: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fetch_values_predicate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ),
          ),
          filter_select_enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          folders: Schema.optionalKey(Schema.Array(FolderSchema)),
          is_managed_externally: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          is_sqllab_view: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          main_dttm_col: Schema.optionalKey(Schema.NullOr(Schema.String)),
          metrics: Schema.optionalKey(Schema.Array(DatasetMetricsPutSchema)),
          normalize_columns: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          offset: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          partition_column: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 250, {
                  expected: 'a string of at most 250 characters',
                }),
              ),
            ),
          ),
          partition_mapped_column: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 250, {
                  expected: 'a string of at most 250 characters',
                }),
              ),
            ),
          ),
          schema: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
          sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
          table_name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 250, {
                  expected: 'a string of at most 250 characters',
                }),
              ),
            ),
          ),
          template_params: Schema.optionalKey(Schema.NullOr(Schema.String)),
          uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          new_transaction_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Continuum transaction_id of the live row after this update. When this differs from ``old_transaction_id`` the update produced a new version row (regardless of whether ``new_version`` changed).',
            }),
          ),
          new_version: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                '0-based version_number of the newly-live row after this update. Can equal ``old_version`` when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
            }),
          ),
          new_version_uuid: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
            }),
          ),
          old_transaction_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Continuum transaction_id of the live row before this update. Stable across retention pruning.',
            }),
          ),
          old_version: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                '0-based version_number of the live row before this update (null if the dataset had no prior history). Matches the ``version_number`` field of the list versions endpoint. Unstable under retention pruning — see ``old_transaction_id`` for a stable identifier.',
            }),
          ),
          old_version_uuid: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the dataset has no version rows yet.',
            }),
          ),
          result: Schema.optionalKey(DatasetRestApiPutSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DatasetPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DatasetPkColumnColumnId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          column_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetPkDrillInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DatasetPkMetricMetricId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          metric_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetPkPartitionMappingPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          is_monotonic: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether the owner has declared the transform order-preserving. Range operators only mirror when they have.',
          }),
          mapped_column: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ).annotate({ description: 'Column whose filters would be mirrored' }),
          operator: Schema.Literals(['<', '<=', '==', '>', '>=', 'IN'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('==')))
            .annotate({
              description:
                'Filter operator being mirrored. Only operators the preview can construct are accepted: TEMPORAL_RANGE is mirrored by the query path as two bounds decomposed from a since/until pair, which this request has no way to express.',
            }),
          partition_column: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 250, {
                expected: 'a string of at most 250 characters',
              }),
            ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'Candidate partition column. The editor previews a mapping before it is saved, so this overrides the stored value; omitted, the stored one is used.',
            }),
          sample_values: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 250, {
                expected: 'a string of at most 250 characters',
              }),
            ),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({
              description:
                'Values to evaluate the transform at. A comparison operator takes one; IN takes the whole list.',
            }),
          validation_partition_values: Schema.NullOr(
            Schema.Array(Schema.String.check(Schema.isPattern(/^-?[0-9]{1,19}$/))).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(3),
            ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'One to three existing integer partition keys for explicit data validation',
            }),
          value_transform: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({ description: 'SQL expression containing a :value placeholder' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              data_validation: Schema.optionalKey(
                Schema.Struct({
                  checked_rows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  examples: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        source_value: Schema.optionalKey(Schema.String),
                        stored_key: Schema.optionalKey(Schema.String),
                        transformed_value: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      }),
                    ),
                  ),
                  inconclusive_keys: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        'Partition keys whose rows could not be read, present when the status is inconclusive.',
                    }),
                  ),
                  message: Schema.optionalKey(Schema.String),
                  mismatch_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  partitions_checked: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  partitions_requested: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  skipped_rows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  status: Schema.optionalKey(
                    Schema.Literals([
                      'not_checked',
                      'matched',
                      'mismatch',
                      'inconclusive',
                      'refused',
                    ]),
                  ),
                }),
              ),
              emitted_predicate: Schema.optionalKey(Schema.String),
              error: Schema.optionalKey(Schema.String),
              reason: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description:
                    'Why predicate evaluation was declined. Absent on evaluation success. The editor branches on this to decide how to present the failure.',
                }),
              ),
              sample_input: Schema.optionalKey(Schema.String),
              valid: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Expression/predicate evaluation succeeded; not a guarantee of partition correspondence.',
                }),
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetUuidStrActivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid_str: Schema.String.check(Schema.isUUID()),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include: Schema.Literals(['self', 'related', 'all']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          q: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActivityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetUuidStrVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ uuid_str: Schema.String.check(Schema.isUUID()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          result: Schema.optionalKey(Schema.Array(VersionListItemSchemaSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetUuidStrVersionsVersionUuidStr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid_str: Schema.String.check(Schema.isUUID()),
          version_uuid_str: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ _version: Schema.optionalKey(VersionListItemSchemaSchema) }).annotate({
              description:
                "The dataset's scalar fields at the target version (entity-specific keys), plus `columns` / `metrics` as they were at that version, plus a `_version` block with the version-level metadata.",
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetUuidStrVersionsVersionUuidStrRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid_str: Schema.String.check(Schema.isUUID()),
          version_uuid_str: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetUuidPurge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.String.check(Schema.isUUID()),
          confirmed_impact_token: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetUuidPurgeImpact: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(DatasetPurgeImpactSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetUuidRestore: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Datasource: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DatasourceDatasourceTypeDatasourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasource_type: Schema.String,
          datasource_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasourceDatasourceTypeDatasourceIdColumnColumnNameValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasource_type: Schema.String,
          datasource_id: Schema.Number.check(Schema.isInt()),
          column_name: Schema.String,
          q: Schema.optionalKey(Schema.String),
          semantic_selection_version: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.String,
                Schema.Number.check(Schema.isInt()),
                Schema.Number,
                Schema.Boolean,
                Schema.Struct({}),
              ]),
            ),
          ),
          suggestions_status: Schema.optionalKey(
            Schema.Literal('unavailable_versioned_view').annotate({
              description:
                'Selection provenance is missing or stale for this versioned semantic view; reselect fields or enter values manually.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasourceDatasourceTypeDatasourceIdCompatible: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasource_type: Schema.String,
          datasource_id: Schema.Number.check(Schema.isInt()),
          selected_dimensions: Schema.optionalKey(Schema.Array(Schema.String)),
          selected_metrics: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              compatible_dimensions: Schema.optionalKey(Schema.Array(Schema.String)),
              compatible_metrics: Schema.optionalKey(Schema.Array(Schema.String)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasource_type: Schema.String,
          datasource_id: Schema.Number.check(Schema.isInt()),
          cache_timeout: Schema.NullOr(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: 'Seconds to cache for; -1 disables caching.' }),
          dimensions: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'Dimension/column names to group by.',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(ChartDataFilterSchema).annotate({
              description: 'Filters to apply, AND-ed together.',
            }),
          ),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.NullOr(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50000),
            ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: 'Rows to return. Also clamped server-side by ROW_LIMIT.' }),
          metrics: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'Saved metric names, or ad-hoc metric objects (datasets only). See ChartDataAdhocMetricSchema.',
            }),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Rows to skip, for pagination.' }),
          order: Schema.optionalKey(
            Schema.Array(DatasourceQueryOrderSchema).annotate({
              description: 'Ordering terms, applied in sequence. Each carries its own direction.',
            }),
          ),
          result_format: Schema.Literals(['csv', 'json', 'xlsx', 'arrow'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('json')))
            .annotate({ description: "'json' (default) or 'arrow' for an Arrow IPC stream." }),
          semantic_selection_version: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'Identity version from datasource metadata, after selecting its current metric and dimension IDs. Never infer legacy IDs.',
            }),
          time_column: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'Temporal column the time range applies to. Inferred from the datasource when omitted.',
            }),
          time_grain: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: "ISO 8601 duration, e.g. 'P1D' or 'PT1H'." }),
          time_range: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: "e.g. 'Last 30 days' or '2024-01-01 : 2024-12-31'." }),
          use_cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(Schema.Array(Schema.Struct({}))) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasourceDatasourceTypeDatasourceIdValidateExpression: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasource_type: Schema.String,
          datasource_id: Schema.Number.check(Schema.isInt()),
          clause: Schema.optionalKey(
            Schema.Literals(['WHERE', 'HAVING']).annotate({
              description: 'SQL clause type for filter expressions',
            }),
          ),
          expression: Schema.String.annotate({ description: 'The SQL expression to validate' }),
          expression_type: Schema.Literals(['column', 'metric', 'where', 'having'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('where')))
            .annotate({ description: 'The type of SQL expression' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                end_column: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                line_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                message: Schema.optionalKey(Schema.String),
                start_column: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ).annotate({ description: 'Empty array for success, errors for failure' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmbeddedDashboardUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.String,
          uiConfig: Schema.optionalKey(Schema.Number),
          show_filters: Schema.optionalKey(Schema.Boolean),
          expand_filters: Schema.optionalKey(Schema.Boolean),
          native_filters_key: Schema.optionalKey(Schema.String),
          permalink_key: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(EmbeddedDashboardResponseSchemaSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Explore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          form_data_key: Schema.optionalKey(Schema.String),
          permalink_key: Schema.optionalKey(Schema.String),
          slice_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          datasource_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          datasource_type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExploreContextSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExploreFormData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tab_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          chart_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'The chart ID' }),
          ),
          datasource_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The datasource ID',
          }),
          datasource_type: Schema.Literals([
            'table',
            'dataset',
            'query',
            'saved_query',
            'view',
            'semantic_view',
          ]).annotate({ description: 'The datasource type' }),
          form_data: Schema.String.annotate({ description: 'Any type of JSON supported text.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(
            Schema.String.annotate({ description: 'The key to retrieve the form_data.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExploreFormDataKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          form_data: Schema.optionalKey(
            Schema.String.annotate({ description: 'The stored form_data' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ExploreFormDataKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          tab_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          chart_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'The chart ID' }),
          ),
          datasource_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The datasource ID',
          }),
          datasource_type: Schema.Literals([
            'table',
            'dataset',
            'query',
            'saved_query',
            'view',
            'semantic_view',
          ]).annotate({ description: 'The datasource type' }),
          form_data: Schema.String.annotate({ description: 'Any type of JSON supported text.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(
            Schema.String.annotate({ description: 'The key to retrieve the form_data.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ExploreFormDataKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          tab_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.annotate({ description: 'The result of the operation' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExplorePermalink: t.procedure
    .input(Schema.toStandardSchemaV1(ExplorePermalinkStateSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(
            Schema.String.annotate({ description: 'The key to retrieve the permanent link data.' }),
          ),
          url: Schema.optionalKey(Schema.String.annotate({ description: 'permanent link.' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExplorePermalinkKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The stored state' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Log: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(LogRestApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Log: t.procedure
    .input(Schema.toStandardSchemaV1(LogRestApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          result: Schema.optionalKey(LogRestApiPostSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LogRecentActivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(RecentActivityResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LogPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          result: Schema.optionalKey(LogRestApiGetSchema),
          show_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          show_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['Show Item Details'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Me: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(UserResponseSchemaSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1Me: t.procedure
    .input(Schema.toStandardSchemaV1(CurrentUserPutSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(UserResponseSchemaSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MeApiKeyScopes: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MeRoles: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(UserResponseSchemaSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Menu: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                childs: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                icon: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Icon name to show for this menu item' }),
                ),
                label: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Pretty name for the menu item' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The internal menu item name, maps to permission_name',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The URL for the menu item' }),
                ),
              }),
            ).annotate({ description: 'Menu items in a forest like data structure' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Query: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(QueryRestApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QueryDistinctColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(DistincResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QueryRelatedColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1QueryStop: t.procedure
    .input(Schema.toStandardSchemaV1(StopQuerySchemaSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QueryUpdatedSince: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Array(QueryRestApiGetSchema).annotate({
              description: 'A List of queries that changed after last_updated_ms',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QueryPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          result: Schema.optionalKey(QueryRestApiGetSchema),
          show_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          show_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['Show Item Details'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Report: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(ReportScheduleRestApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Report: t.procedure
    .input(Schema.toStandardSchemaV1(ReportScheduleRestApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(ReportScheduleRestApiPostSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Report: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportConfiguration: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          default_executor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Fixed default execution account, visible only to admins.',
            }),
          ),
          result: Schema.optionalKey(ReportConfigurationSchemaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ReportConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(ReportConfigurationSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(ReportConfigurationSchemaSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportRelatedColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportSlackChannels: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportSubscribe: t.procedure
    .input(Schema.toStandardSchemaV1(ReportScheduleRestApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(ReportScheduleRestApiPostSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportTeamsDestinations: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                available: Schema.optionalKey(Schema.Boolean),
                key: Schema.optionalKey(Schema.String),
                label: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          result: Schema.optionalKey(ReportScheduleRestApiGetSchema),
          show_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          show_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['Show Item Details'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ReportPk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          active: Schema.optionalKey(Schema.Boolean),
          chart: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          context_markdown: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Markdown description' }),
          ),
          creation_method: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['charts', 'dashboards', 'alerts_reports'])).annotate({
              description:
                'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
            }),
          ),
          crontab: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
            }),
          ),
          custom_width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Custom width of the screenshot in pixels',
              jsonSchemaExamples: [1000],
            }),
          ),
          dashboard: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          database: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Use a nice description to give context to this Alert/Report',
              jsonSchemaExamples: ['Daily sales dashboard to marketing'],
            }),
          ),
          editors: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Subject ID, not a user ID.',
                }),
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                    type: Schema.Literals(['user', 'role', 'group', 'subject']),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['id', 'type'].includes(key)),
                  ),
                ),
              ]).annotate({
                description:
                  'Subject IDs or explicit principal references that can alter the report.',
              }),
            ),
          ),
          email_subject: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The report schedule subject line',
              jsonSchemaExamples: ['[Report]  Report name: Dashboard or chart name'],
            }),
          ),
          extra: Schema.optionalKey(Schema.Struct({})),
          force_screenshot: Schema.optionalKey(Schema.Boolean),
          grace_period: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
              jsonSchemaExamples: [14400],
            }),
          ),
          include_cta: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                "Whether to include the call-to-action link back to Superset (e.g. 'Explore in Superset') in the delivered notifications",
            }),
          ),
          log_retention: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'How long to keep the logs around for this report (in days)',
              jsonSchemaExamples: [90],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ).annotate({ description: 'The report schedule name.' }),
          ),
          recipients: Schema.optionalKey(Schema.Array(ReportRecipientSchema)),
          report_format: Schema.optionalKey(
            Schema.Literals(['PDF', 'PNG', 'CSV', 'XLSX', 'TEXT', 'NONE']).annotate({
              description:
                'Attachment format. NONE disables attachments for alerts and makes chart/dashboard optional. Omitted attachment settings are preserved on update.',
            }),
          ),
          retry_max_attempts: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10),
            ).annotate({
              description: 'Maximum number of retry attempts (1–10)',
              jsonSchemaExamples: [3],
            }),
          ),
          retry_notify_owners: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Notify report owners on each retry attempt' }),
          ),
          retry_notify_recipients: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Notify report recipients on each retry attempt',
            }),
          ),
          retry_on_failure: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable automatic retries on report failure' }),
          ),
          run_alert_query_as: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'ID of the user whose credentials are used when running the alert condition SQL query, useful when the audience of the alert does not have access to the database. Null inherits the content executor at execution time.',
            }),
          ),
          run_alert_query_as_type: Schema.optionalKey(
            Schema.NullOr(Schema.Literal('fixed_user')).annotate({
              description: 'Alert query executor type; null inherits run_as.',
            }),
          ),
          run_as: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'ID of the user whose credentials (RBAC permissions, database OAuth2 tokens) are used when rendering the content (screenshot, PDF, CSV, XLSX or text). Admins can set any active user; non-admins can only set themselves. Onlyhonored when the ALERT_REPORT_DYNAMIC_EXECUTOR feature flag is enabled. Admins can set this and run_as_type to null to use ALERT_REPORTS_EXECUTORS.',
            }),
          ),
          run_as_type: Schema.optionalKey(
            Schema.NullOr(Schema.Literal('fixed_user')).annotate({
              description: 'Explicit executor type; fixed_user requires run_as.',
            }),
          ),
          send_failed_reports: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Send the failed report to all recipients after retries are exhausted',
            }),
          ),
          sql: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
              jsonSchemaExamples: ['SELECT value FROM time_series_table'],
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description: 'A timezone string that represents the location of the timezone.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['Alert', 'Report']).annotate({
              description: 'The report schedule type',
            }),
          ),
          validator_config_json: Schema.optionalKey(ValidatorConfigJSONSchema),
          validator_type: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['not null', 'operator'])).annotate({
              description:
                'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
            }),
          ),
          working_timeout: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            ).annotate({
              description:
                "If an alert is staled at a working state, how long until it's state is reset to error",
              jsonSchemaExamples: [3600],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(ReportScheduleRestApiPutSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ReportPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportPkExecute: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'UUID to track the execution status' }),
          ),
          message: Schema.optionalKey(Schema.String.annotate({ description: 'Success message' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportPkLog: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of log ids' }),
          ),
          result: Schema.optionalKey(
            Schema.Array(ReportExecutionLogRestApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportPkLogLogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          log_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The log id' })),
          result: Schema.optionalKey(ReportExecutionLogRestApiGetSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Rowlevelsecurity: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(RLSRestApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Rowlevelsecurity: t.procedure
    .input(Schema.toStandardSchemaV1(RLSRestApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(RLSRestApiPostSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Rowlevelsecurity: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RowlevelsecurityInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RowlevelsecurityRelatedColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RowlevelsecurityPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          result: Schema.optionalKey(RLSRestApiGetSchema),
          show_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          show_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['Show Item Details'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RowlevelsecurityPk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          clause: Schema.optionalKey(Schema.String.annotate({ description: 'clause_description' })),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'description_description' }),
          ),
          filter_type: Schema.optionalKey(
            Schema.Literals(['Regular', 'Base']).annotate({
              description: 'filter_type_description',
            }),
          ),
          group_key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'group_key_description' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'name_description' }),
          ),
          subjects: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Subjects (users, roles, groups) associated with this RLS rule. For regular filters, the rule applies to these subjects. For base filters, these subjects are excluded from the filter.',
            }),
          ),
          tables: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt()))
              .check(Schema.isMinLength(1))
              .annotate({ description: 'tables_description' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(RLSRestApiPutSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RowlevelsecurityPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQuery: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(SavedQueryRestApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SavedQuery: t.procedure
    .input(Schema.toStandardSchemaV1(SavedQueryRestApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          result: Schema.optionalKey(SavedQueryRestApiPostSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SavedQuery: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQueryInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQueryDistinctColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(DistincResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQueryExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SavedQueryImport: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQueryRelatedColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQueryPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          result: Schema.optionalKey(SavedQueryRestApiGetSchema),
          show_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          show_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['Show Item Details'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SavedQueryPk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          catalog: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            ),
          ),
          db_id: Schema.NullOr(Schema.Unknown).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          extra_json: Schema.optionalKey(Schema.NullOr(Schema.String)),
          label: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            ),
          ),
          schema: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ),
          ),
          sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
          template_parameters: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(SavedQueryRestApiPutSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SavedQueryPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityCsrfToken: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityGroups: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(SupersetGroupApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityGroupsPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          result: Schema.optionalKey(SupersetGroupApiGetSchema),
          show_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          show_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['Show Item Details'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityGroupsPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityGroupsPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityGuestToken: t.procedure
    .input(Schema.toStandardSchemaV1(GuestTokenCreateSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityLogin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The password for authentication',
              jsonSchemaExamples: ['complex-password'],
            }),
          ),
          provider: Schema.optionalKey(
            Schema.Literals(['db', 'ldap']).annotate({
              description: 'Choose an authentication provider',
              jsonSchemaExamples: ['db'],
            }),
          ),
          refresh: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true a refresh token is provided also',
              jsonSchemaExamples: [true],
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The username for authentication',
              jsonSchemaExamples: ['admin'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.optionalKey(Schema.String),
          refresh_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityPasswordRecovery: t.procedure
    .input(Schema.toStandardSchemaV1(PasswordRecoveryRequestSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityPasswordRecoveryReset: t.procedure
    .input(Schema.toStandardSchemaV1(PasswordRecoveryResetSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissionsResources: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(SupersetPermissionViewMenuApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityPermissionsResources: t.procedure
    .input(Schema.toStandardSchemaV1(SupersetPermissionViewMenuApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          result: Schema.optionalKey(SupersetPermissionViewMenuApiPostSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissionsResourcesInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissionsResourcesPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          result: Schema.optionalKey(SupersetPermissionViewMenuApiGetSchema),
          show_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          show_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['Show Item Details'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityPermissionsResourcesPk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          permission_id: Schema.NullOr(Schema.Unknown).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          view_menu_id: Schema.NullOr(Schema.Unknown).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(SupersetPermissionViewMenuApiPutSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityPermissionsResourcesPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissions: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(PermissionApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissionsInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissionsPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          result: Schema.optionalKey(PermissionApiGetSchema),
          show_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          show_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['Show Item Details'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityRefresh: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.optionalKey(
            Schema.String.annotate({ description: 'A new refreshed access token' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityResources: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(ViewMenuApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityResources: t.procedure
    .input(Schema.toStandardSchemaV1(ViewMenuApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          result: Schema.optionalKey(ViewMenuApiPostSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityResourcesInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityResourcesPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          result: Schema.optionalKey(ViewMenuApiGetSchema),
          show_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          show_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['Show Item Details'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityResourcesPk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(ViewMenuApiPutSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityResourcesPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityRoles: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(SupersetRoleApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityRoles: t.procedure
    .input(Schema.toStandardSchemaV1(SupersetRoleApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          result: Schema.optionalKey(SupersetRoleApiPostSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityRolesInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityRolesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.Struct({
            filters: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  col: Schema.optionalKey(Schema.Literals(['user_ids', 'permission_ids', 'name'])),
                  value: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            order_column: Schema.Literals(['id', 'name']).pipe(
              Schema.withDecodingDefault(Effect.succeed('id')),
            ),
            order_direction: Schema.Literals(['asc', 'desc']).pipe(
              Schema.withDecodingDefault(Effect.succeed('asc')),
            ),
            page: Schema.Number.check(Schema.isInt()).pipe(
              Schema.withDecodingDefault(Effect.succeed(0)),
            ),
            page_size: Schema.Number.check(Schema.isInt()).pipe(
              Schema.withDecodingDefault(Effect.succeed(10)),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RolesResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityRolesPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          result: Schema.optionalKey(SupersetRoleApiGetSchema),
          show_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          show_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['Show Item Details'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityRolesPk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(SupersetRoleApiPutSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityRolesPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityRolesRoleIdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_id: Schema.Number.check(Schema.isInt()),
          group_ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'List of group ids',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(RoleGroupPutSchemaSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityRolesRoleIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_id: Schema.Number.check(Schema.isInt()),
          permission_view_menu_ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'List of permission view menu id',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(RolePermissionPostSchemaSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityRolesRoleIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ role_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(Schema.Array(RolePermissionListSchemaSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityRolesRoleIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_id: Schema.Number.check(Schema.isInt()),
          user_ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'List of user ids',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(RoleUserPutSchemaSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecuritySubject: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(SubjectRestApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecuritySubjectInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecuritySubjectPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          result: Schema.optionalKey(SubjectRestApiGetSchema),
          show_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          show_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['Show Item Details'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityUserRegistrations: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(UserRegistrationsRestAPIGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityUserRegistrationsInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityUserRegistrationsPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          result: Schema.optionalKey(UserRegistrationsRestAPIGetSchema),
          show_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          show_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['Show Item Details'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityUserRegistrationsPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityUsers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(SupersetUserApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityUsersPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          result: Schema.optionalKey(SupersetUserApiGetSchema),
          show_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          show_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['Show Item Details'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityUsersPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityUsersPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityUsersPkSessions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SemanticLayer: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SemanticLayer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cache_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          configuration: Schema.optionalKey(Schema.Struct({})),
          description: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configuration: Schema.optionalKey(Schema.Struct({})),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SemanticLayerTypes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SemanticLayerUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SemanticLayerUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.String,
          cache_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          configuration: Schema.optionalKey(Schema.Struct({})),
          description: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SemanticLayerUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SemanticLayerUuidClearCache: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.String,
          body: Schema.StructWithRest(Schema.Struct({}), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SemanticLayerUuidSchemaRuntime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ uuid: Schema.String, runtime_data: Schema.optionalKey(Schema.Struct({})) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SemanticLayerUuidViews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ uuid: Schema.String, runtime_data: Schema.optionalKey(Schema.Struct({})) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SemanticView: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          views: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                cache_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                configuration: Schema.optionalKey(Schema.Struct({})),
                description: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                semantic_layer_uuid: Schema.optionalKey(Schema.String),
              }),
            ).annotate({
              description:
                'At most SEMANTIC_VIEW_BULK_CREATE_MAX_VIEWS views. Views not validated within SEMANTIC_VIEW_BULK_CREATE_TIMEOUT seconds are reported with error_type TIMEOUT.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SemanticView: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SemanticViewPk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          cache_timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(SemanticViewRestApiPutSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SemanticViewPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SemanticViewPkStructure: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Sqllab: t.procedure
    .output(Schema.toStandardSchemaV1(SQLLabBootstrapSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SqllabEstimate: t.procedure
    .input(Schema.toStandardSchemaV1(EstimateQueryCostSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SqllabExecute: t.procedure
    .input(Schema.toStandardSchemaV1(ExecutePayloadSchemaSchema))
    .output(Schema.toStandardSchemaV1(QueryExecutionResponseSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SqllabExportClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.Number.check(Schema.isInt()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SqllabExportStreaming: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SqllabFormatSql: t.procedure
    .input(Schema.toStandardSchemaV1(FormatQueryPayloadSchemaSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SqllabPermalink: t.procedure
    .input(Schema.toStandardSchemaV1(ExplorePermalinkStateSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(
            Schema.String.annotate({ description: 'The key to retrieve the permanent link data.' }),
          ),
          url: Schema.optionalKey(Schema.String.annotate({ description: 'permanent link.' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SqllabPermalinkKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The stored state' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SqllabResults: t.procedure
    .output(Schema.toStandardSchemaV1(QueryExecutionResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Tag: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(TagRestApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Tag: t.procedure
    .input(Schema.toStandardSchemaV1(TagRestApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(TagRestApiPostSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Tag: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TagBulkCreate: t.procedure
    .input(Schema.toStandardSchemaV1(TagPostBulkSchemaSchema))
    .output(Schema.toStandardSchemaV1(TagPostBulkResponseSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagFavoriteStatus: t.procedure
    .output(Schema.toStandardSchemaV1(GetFavStarIdsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagGetObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(Schema.Array(TaggedObjectEntityResponseSchemaSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagRelatedColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TagObjectTypeObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_type: Schema.Number.check(Schema.isInt()),
          object_id: Schema.Number.check(Schema.isInt()),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'list of tag names to add to object',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagObjectTypeObjectIdTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tag: Schema.String,
          object_type: Schema.Number.check(Schema.isInt()),
          object_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          result: Schema.optionalKey(TagRestApiGetSchema),
          show_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          show_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['Show Item Details'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TagPk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          objects_to_tag: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ description: 'Objects to tag' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(TagRestApiPutSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TagPkFavorites: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagPkFavorites: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Theme: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(ThemeRestApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Theme: t.procedure
    .input(Schema.toStandardSchemaV1(ThemeRestApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(ThemeRestApiPostSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Theme: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ThemeInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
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
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ThemeRelatedColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ThemeSystem: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              dark: Schema.optionalKey(Schema.Struct({})),
              default: Schema.optionalKey(Schema.Struct({})),
              defaultMode: Schema.optionalKey(Schema.String),
              enableUiThemeAdministration: Schema.optionalKey(Schema.Boolean),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ThemeUnsetSystemDark: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ThemeUnsetSystemDefault: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ThemePk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          result: Schema.optionalKey(ThemeRestApiGetSchema),
          show_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          show_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['Show Item Details'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ThemePk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          editors: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'A list of subject IDs (users, roles, or groups) that are allowed to edit this theme.',
              }),
            ),
          ),
          json_data: Schema.String,
          theme_name: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(ThemeRestApiPutSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ThemePk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ThemePkSetSystemDark: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          result: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ThemePkSetSystemDefault: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          result: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UserUserIdAvatarPng: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Widget: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(WidgetRestApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Widget: t.procedure
    .input(Schema.toStandardSchemaV1(WidgetRestApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(WidgetRestApiGetSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WidgetInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WidgetRelatedColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WidgetWidgetUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ widget_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(WidgetRestApiGetSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1WidgetWidgetUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          widget_uuid: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'What the widget shows, its business meaning and any caveats. Agents read it to understand the widget without loading its full configuration.',
            }),
          ),
          editors: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'A list of subject IDs (users, roles, or groups) that can alter the widget.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 250, {
                expected: 'a string of at most 250 characters',
              }),
            ).annotate({ description: 'The display name of the widget.' }),
          ),
          props: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: "The widget's type-specific values, as a JSON object.",
            }),
          ),
          schema_version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: "The version of the widget's schema that the props conform to.",
            }),
          ),
          viewers: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'A list of subject IDs (users, roles, or groups) that can view the widget.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(WidgetRestApiGetSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WidgetWidgetUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ widget_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WidgetsTypeWidgetTypeControlSchema: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ widget_type: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WidgetsTypeWidgetTypeControlSchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          widget_type: Schema.String,
          control_values: Schema.optionalKey(Schema.Struct({})),
          paths: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'When given, return a `{path: schema}` map of just these drill-in subtrees instead of the whole schema.',
            }),
          ),
          series: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(Schema.Struct({})),
          warning: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WidgetsTypeWidgetTypeValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          widget_type: Schema.String,
          control_values: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              errors: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              values: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WidgetsTypes: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(Schema.Array(Schema.Struct({}))) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
