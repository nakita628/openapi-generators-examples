import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ApiInfoResourceSchema,
  AppProfileResourceSchema,
  ApplicationBulkResourceSchema,
  ApplicationResourceSchema,
  ApplicationSyncLevelSchema,
  AuthenticationRequiredTypeSchema,
  AuthenticationTypeSchema,
  BackupResourceSchema,
  CertificateValidationTypeSchema,
  CommandResourceSchema,
  CustomFilterResourceSchema,
  DevelopmentConfigResourceSchema,
  DownloadClientBulkResourceSchema,
  DownloadClientCategorySchema,
  DownloadClientConfigResourceSchema,
  DownloadClientResourceSchema,
  DownloadProtocolSchema,
  FieldSchema,
  HealthResourceSchema,
  HistoryEventTypeSchema,
  HistoryResourcePagingResourceSchema,
  HistoryResourceSchema,
  HostConfigResourceSchema,
  IndexerBulkResourceSchema,
  IndexerCapabilityResourceSchema,
  IndexerCategorySchema,
  IndexerPrivacySchema,
  IndexerProxyResourceSchema,
  IndexerResourceSchema,
  IndexerStatsResourceSchema,
  IndexerStatusResourceSchema,
  LocalizationOptionSchema,
  LogFileResourceSchema,
  LogResourcePagingResourceSchema,
  NotificationResourceSchema,
  ProviderMessageSchema,
  ProxyTypeSchema,
  ReleaseResourceSchema,
  SortDirectionSchema,
  SystemResourceSchema,
  TagDetailsResourceSchema,
  TagResourceSchema,
  TaskResourceSchema,
  UiConfigResourceSchema,
  UpdateMechanismSchema,
  UpdateResourceSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApi: t.procedure.output(Schema.toStandardSchemaV1(ApiInfoResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ApplicationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ApplicationResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApplicationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(ApplicationResourceSchema))),
          syncLevel: Schema.optionalKey(ApplicationSyncLevelSchema),
          testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApplicationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Applications: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ApplicationResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Applications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(ApplicationResourceSchema))),
          syncLevel: Schema.optionalKey(ApplicationSyncLevelSchema),
          testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApplicationsBulk: t.procedure
    .input(Schema.toStandardSchemaV1(ApplicationBulkResourceSchema))
    .output(Schema.toStandardSchemaV1(ApplicationResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApplicationsBulk: t.procedure
    .input(Schema.toStandardSchemaV1(ApplicationBulkResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApplicationsSchema: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ApplicationResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApplicationsTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceTest: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(ApplicationResourceSchema))),
          syncLevel: Schema.optionalKey(ApplicationSyncLevelSchema),
          testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApplicationsTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ApplicationsActionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(ApplicationResourceSchema))),
          syncLevel: Schema.optionalKey(ApplicationSyncLevelSchema),
          testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Appprofile: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AppProfileResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Appprofile: t.procedure
    .input(Schema.toStandardSchemaV1(AppProfileResourceSchema))
    .output(Schema.toStandardSchemaV1(AppProfileResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppprofileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(AppProfileResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppprofileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          enableRss: Schema.optionalKey(Schema.Boolean),
          enableAutomaticSearch: Schema.optionalKey(Schema.Boolean),
          enableInteractiveSearch: Schema.optionalKey(Schema.Boolean),
          minimumSeeders: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppProfileResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppprofileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppprofileSchema: t.procedure
    .output(Schema.toStandardSchemaV1(AppProfileResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemBackup: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(BackupResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SystemBackupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SystemBackupRestoreId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SystemBackupRestoreUpload: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CommandId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(CommandResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CommandId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Command: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CommandResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Command: t.procedure
    .input(Schema.toStandardSchemaV1(CommandResourceSchema))
    .output(Schema.toStandardSchemaV1(CommandResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomfilterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(CustomFilterResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomfilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          label: Schema.optionalKey(Schema.NullOr(Schema.String)),
          filters: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Record(Schema.String, Schema.Unknown))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomFilterResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CustomfilterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Customfilter: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomFilterResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Customfilter: t.procedure
    .input(Schema.toStandardSchemaV1(CustomFilterResourceSchema))
    .output(Schema.toStandardSchemaV1(CustomFilterResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigDevelopmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(DevelopmentConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigDevelopmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          consoleLogLevel: Schema.optionalKey(Schema.NullOr(Schema.String)),
          logSql: Schema.optionalKey(Schema.Boolean),
          logIndexerResponse: Schema.optionalKey(Schema.Boolean),
          logRotate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          filterSentryEvents: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DevelopmentConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigDevelopment: t.procedure
    .output(Schema.toStandardSchemaV1(DevelopmentConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DownloadclientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(DownloadClientResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DownloadclientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadClientResourceSchema))),
          enable: Schema.optionalKey(Schema.Boolean),
          protocol: Schema.optionalKey(DownloadProtocolSchema),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          categories: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadClientCategorySchema))),
          supportsCategories: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DownloadClientResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DownloadclientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Downloadclient: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DownloadClientResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Downloadclient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadClientResourceSchema))),
          enable: Schema.optionalKey(Schema.Boolean),
          protocol: Schema.optionalKey(DownloadProtocolSchema),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          categories: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadClientCategorySchema))),
          supportsCategories: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DownloadClientResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DownloadclientBulk: t.procedure
    .input(Schema.toStandardSchemaV1(DownloadClientBulkResourceSchema))
    .output(Schema.toStandardSchemaV1(DownloadClientResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DownloadclientBulk: t.procedure
    .input(Schema.toStandardSchemaV1(DownloadClientBulkResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DownloadclientSchema: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DownloadClientResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DownloadclientTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceTest: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadClientResourceSchema))),
          enable: Schema.optionalKey(Schema.Boolean),
          protocol: Schema.optionalKey(DownloadProtocolSchema),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          categories: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadClientCategorySchema))),
          supportsCategories: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DownloadclientTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1DownloadclientActionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadClientResourceSchema))),
          enable: Schema.optionalKey(Schema.Boolean),
          protocol: Schema.optionalKey(DownloadProtocolSchema),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          categories: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadClientCategorySchema))),
          supportsCategories: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigDownloadclientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(DownloadClientConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigDownloadclientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DownloadClientConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigDownloadclient: t.procedure
    .output(Schema.toStandardSchemaV1(DownloadClientConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Filesystem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.optionalKey(Schema.String),
          includeFiles: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          allowFoldersWithoutTrailingSlashes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FilesystemType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Health: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(HealthResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1History: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          sortKey: Schema.optionalKey(Schema.String),
          sortDirection: Schema.optionalKey(SortDirectionSchema),
          eventType: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          successful: Schema.optionalKey(Schema.Boolean),
          downloadId: Schema.optionalKey(Schema.String),
          indexerIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryResourcePagingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistorySince: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          eventType: Schema.optionalKey(HistoryEventTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HistoryResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistoryIndexer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexerId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          eventType: Schema.optionalKey(HistoryEventTypeSchema),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HistoryResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigHostId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(HostConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigHostId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          bindAddress: Schema.optionalKey(Schema.NullOr(Schema.String)),
          port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sslPort: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          enableSsl: Schema.optionalKey(Schema.Boolean),
          launchBrowser: Schema.optionalKey(Schema.Boolean),
          authenticationMethod: Schema.optionalKey(AuthenticationTypeSchema),
          authenticationRequired: Schema.optionalKey(AuthenticationRequiredTypeSchema),
          analyticsEnabled: Schema.optionalKey(Schema.Boolean),
          username: Schema.optionalKey(Schema.NullOr(Schema.String)),
          password: Schema.optionalKey(Schema.NullOr(Schema.String)),
          passwordConfirmation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          logLevel: Schema.optionalKey(Schema.NullOr(Schema.String)),
          logSizeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          consoleLogLevel: Schema.optionalKey(Schema.NullOr(Schema.String)),
          branch: Schema.optionalKey(Schema.NullOr(Schema.String)),
          apiKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sslCertPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sslCertPassword: Schema.optionalKey(Schema.NullOr(Schema.String)),
          urlBase: Schema.optionalKey(Schema.NullOr(Schema.String)),
          instanceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          applicationUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
          updateAutomatically: Schema.optionalKey(Schema.Boolean),
          updateMechanism: Schema.optionalKey(UpdateMechanismSchema),
          updateScriptPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          proxyEnabled: Schema.optionalKey(Schema.Boolean),
          proxyType: Schema.optionalKey(ProxyTypeSchema),
          proxyHostname: Schema.optionalKey(Schema.NullOr(Schema.String)),
          proxyPort: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          proxyUsername: Schema.optionalKey(Schema.NullOr(Schema.String)),
          proxyPassword: Schema.optionalKey(Schema.NullOr(Schema.String)),
          proxyBypassFilter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          proxyBypassLocalAddresses: Schema.optionalKey(Schema.Boolean),
          certificateValidation: Schema.optionalKey(CertificateValidationTypeSchema),
          backupFolder: Schema.optionalKey(Schema.NullOr(Schema.String)),
          backupInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          backupRetention: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          historyCleanupDays: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          trustCgnatIpAddresses: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HostConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigHost: t.procedure
    .output(Schema.toStandardSchemaV1(HostConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(IndexerResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1IndexerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(IndexerResourceSchema))),
          indexerUrls: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          legacyUrls: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          definitionName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          language: Schema.optionalKey(Schema.NullOr(Schema.String)),
          encoding: Schema.optionalKey(Schema.NullOr(Schema.String)),
          enable: Schema.optionalKey(Schema.Boolean),
          redirect: Schema.optionalKey(Schema.Boolean),
          supportsRss: Schema.optionalKey(Schema.Boolean),
          supportsSearch: Schema.optionalKey(Schema.Boolean),
          supportsRedirect: Schema.optionalKey(Schema.Boolean),
          supportsPagination: Schema.optionalKey(Schema.Boolean),
          appProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          protocol: Schema.optionalKey(DownloadProtocolSchema),
          privacy: Schema.optionalKey(IndexerPrivacySchema),
          capabilities: Schema.optionalKey(IndexerCapabilityResourceSchema),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          downloadClientId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          added: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          status: Schema.optionalKey(IndexerStatusResourceSchema),
          sortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndexerResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1IndexerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Indexer: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(IndexerResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Indexer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(IndexerResourceSchema))),
          indexerUrls: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          legacyUrls: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          definitionName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          language: Schema.optionalKey(Schema.NullOr(Schema.String)),
          encoding: Schema.optionalKey(Schema.NullOr(Schema.String)),
          enable: Schema.optionalKey(Schema.Boolean),
          redirect: Schema.optionalKey(Schema.Boolean),
          supportsRss: Schema.optionalKey(Schema.Boolean),
          supportsSearch: Schema.optionalKey(Schema.Boolean),
          supportsRedirect: Schema.optionalKey(Schema.Boolean),
          supportsPagination: Schema.optionalKey(Schema.Boolean),
          appProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          protocol: Schema.optionalKey(DownloadProtocolSchema),
          privacy: Schema.optionalKey(IndexerPrivacySchema),
          capabilities: Schema.optionalKey(IndexerCapabilityResourceSchema),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          downloadClientId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          added: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          status: Schema.optionalKey(IndexerStatusResourceSchema),
          sortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndexerResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1IndexerBulk: t.procedure
    .input(Schema.toStandardSchemaV1(IndexerBulkResourceSchema))
    .output(Schema.toStandardSchemaV1(IndexerResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1IndexerBulk: t.procedure
    .input(Schema.toStandardSchemaV1(IndexerBulkResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerSchema: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(IndexerResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1IndexerTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceTest: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(IndexerResourceSchema))),
          indexerUrls: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          legacyUrls: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          definitionName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          language: Schema.optionalKey(Schema.NullOr(Schema.String)),
          encoding: Schema.optionalKey(Schema.NullOr(Schema.String)),
          enable: Schema.optionalKey(Schema.Boolean),
          redirect: Schema.optionalKey(Schema.Boolean),
          supportsRss: Schema.optionalKey(Schema.Boolean),
          supportsSearch: Schema.optionalKey(Schema.Boolean),
          supportsRedirect: Schema.optionalKey(Schema.Boolean),
          supportsPagination: Schema.optionalKey(Schema.Boolean),
          appProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          protocol: Schema.optionalKey(DownloadProtocolSchema),
          privacy: Schema.optionalKey(IndexerPrivacySchema),
          capabilities: Schema.optionalKey(IndexerCapabilityResourceSchema),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          downloadClientId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          added: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          status: Schema.optionalKey(IndexerStatusResourceSchema),
          sortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1IndexerTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1IndexerActionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(IndexerResourceSchema))),
          indexerUrls: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          legacyUrls: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          definitionName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          language: Schema.optionalKey(Schema.NullOr(Schema.String)),
          encoding: Schema.optionalKey(Schema.NullOr(Schema.String)),
          enable: Schema.optionalKey(Schema.Boolean),
          redirect: Schema.optionalKey(Schema.Boolean),
          supportsRss: Schema.optionalKey(Schema.Boolean),
          supportsSearch: Schema.optionalKey(Schema.Boolean),
          supportsRedirect: Schema.optionalKey(Schema.Boolean),
          supportsPagination: Schema.optionalKey(Schema.Boolean),
          appProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          protocol: Schema.optionalKey(DownloadProtocolSchema),
          privacy: Schema.optionalKey(IndexerPrivacySchema),
          capabilities: Schema.optionalKey(IndexerCapabilityResourceSchema),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          downloadClientId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          added: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          status: Schema.optionalKey(IndexerStatusResourceSchema),
          sortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerCategories: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(IndexerCategorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerproxyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(IndexerProxyResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1IndexerproxyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(IndexerProxyResourceSchema))),
          link: Schema.optionalKey(Schema.NullOr(Schema.String)),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndexerProxyResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1IndexerproxyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Indexerproxy: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(IndexerProxyResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Indexerproxy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(IndexerProxyResourceSchema))),
          link: Schema.optionalKey(Schema.NullOr(Schema.String)),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndexerProxyResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerproxySchema: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(IndexerProxyResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1IndexerproxyTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceTest: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(IndexerProxyResourceSchema))),
          link: Schema.optionalKey(Schema.NullOr(Schema.String)),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1IndexerproxyTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1IndexerproxyActionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(IndexerProxyResourceSchema))),
          link: Schema.optionalKey(Schema.NullOr(Schema.String)),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Indexerstats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          indexers: Schema.optionalKey(Schema.String),
          protocols: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndexerStatsResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Indexerstatus: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(IndexerStatusResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Localization: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LocalizationOptions: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LocalizationOptionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Log: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          sortKey: Schema.optionalKey(Schema.String),
          sortDirection: Schema.optionalKey(SortDirectionSchema),
          level: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogResourcePagingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LogFile: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LogFileResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LogFileFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ filename: Schema.String.check(Schema.isPattern(/[-.a-zA-Z0-9]+?\.txt/)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerIdNewznab: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          t: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          cat: Schema.optionalKey(Schema.String),
          imdbid: Schema.optionalKey(Schema.String),
          tmdbid: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          extended: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minsize: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          maxsize: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          rid: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tvmazeid: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          traktid: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tvdbid: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          doubanid: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          season: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ep: Schema.optionalKey(Schema.String),
          album: Schema.optionalKey(Schema.String),
          artist: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          track: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          genre: Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
          publisher: Schema.optionalKey(Schema.String),
          configured: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          host: Schema.optionalKey(Schema.String),
          server: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerIdDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          link: Schema.optionalKey(Schema.String),
          file: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(NotificationResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1NotificationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(NotificationResourceSchema))),
          link: Schema.optionalKey(Schema.NullOr(Schema.String)),
          onGrab: Schema.optionalKey(Schema.Boolean),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          onHealthRestored: Schema.optionalKey(Schema.Boolean),
          onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          supportsOnGrab: Schema.optionalKey(Schema.Boolean),
          includeManualGrabs: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthRestored: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          supportsOnApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NotificationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Notification: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(NotificationResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Notification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(NotificationResourceSchema))),
          link: Schema.optionalKey(Schema.NullOr(Schema.String)),
          onGrab: Schema.optionalKey(Schema.Boolean),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          onHealthRestored: Schema.optionalKey(Schema.Boolean),
          onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          supportsOnGrab: Schema.optionalKey(Schema.Boolean),
          includeManualGrabs: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthRestored: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          supportsOnApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationSchema: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(NotificationResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceTest: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(NotificationResourceSchema))),
          link: Schema.optionalKey(Schema.NullOr(Schema.String)),
          onGrab: Schema.optionalKey(Schema.Boolean),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          onHealthRestored: Schema.optionalKey(Schema.Boolean),
          onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          supportsOnGrab: Schema.optionalKey(Schema.Boolean),
          includeManualGrabs: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthRestored: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          supportsOnApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1NotificationActionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(NotificationResourceSchema))),
          link: Schema.optionalKey(Schema.NullOr(Schema.String)),
          onGrab: Schema.optionalKey(Schema.Boolean),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          onHealthRestored: Schema.optionalKey(Schema.Boolean),
          onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          supportsOnGrab: Schema.optionalKey(Schema.Boolean),
          includeManualGrabs: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthRestored: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          supportsOnApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Search: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          indexerIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          categories: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReleaseResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Search: t.procedure
    .input(Schema.toStandardSchemaV1(ReleaseResourceSchema))
    .output(Schema.toStandardSchemaV1(ReleaseResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SearchBulk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(ReleaseResourceSchema)))
    .output(Schema.toStandardSchemaV1(ReleaseResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemStatus: t.procedure
    .output(Schema.toStandardSchemaV1(SystemResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemRoutes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SystemRoutesDuplicate: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SystemShutdown: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SystemRestart: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1TagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(TagResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          label: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Tag: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TagResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Tag: t.procedure
    .input(Schema.toStandardSchemaV1(TagResourceSchema))
    .output(Schema.toStandardSchemaV1(TagResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagDetailId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(TagDetailsResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagDetail: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TagDetailsResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemTask: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TaskResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemTaskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(TaskResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigUiId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(UiConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigUiId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          firstDayOfWeek: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          calendarWeekColumnHeader: Schema.optionalKey(Schema.NullOr(Schema.String)),
          shortDateFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          longDateFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          timeFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          showRelativeDates: Schema.optionalKey(Schema.Boolean),
          enableColorImpairedMode: Schema.optionalKey(Schema.Boolean),
          uiLanguage: Schema.optionalKey(Schema.NullOr(Schema.String)),
          theme: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UiConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigUi: t.procedure
    .output(Schema.toStandardSchemaV1(UiConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Update: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(UpdateResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LogFileUpdate: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LogFileResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LogFileUpdateFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ filename: Schema.String.check(Schema.isPattern(/[-.a-zA-Z0-9]+?\.txt/)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
