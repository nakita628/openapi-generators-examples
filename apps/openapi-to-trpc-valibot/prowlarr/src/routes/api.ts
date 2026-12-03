import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getApi: t.procedure.output(ApiInfoResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ApplicationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ApplicationResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApplicationsId: t.procedure
    .input(
      v.object({
        forceSave: v.optional(v.boolean(), false),
        id: v.string(),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(ApplicationResourceSchema))),
        syncLevel: v.optional(ApplicationSyncLevelSchema),
        testCommand: v.optional(v.nullable(v.string())),
      }),
    )
    .output(ApplicationResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApplicationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Applications: t.procedure.output(v.array(ApplicationResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Applications: t.procedure
    .input(
      v.object({
        forceSave: v.optional(v.boolean(), false),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(ApplicationResourceSchema))),
        syncLevel: v.optional(ApplicationSyncLevelSchema),
        testCommand: v.optional(v.nullable(v.string())),
      }),
    )
    .output(ApplicationResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApplicationsBulk: t.procedure
    .input(ApplicationBulkResourceSchema)
    .output(ApplicationResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApplicationsBulk: t.procedure.input(ApplicationBulkResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ApplicationsSchema: t.procedure.output(v.array(ApplicationResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ApplicationsTest: t.procedure
    .input(
      v.object({
        forceTest: v.optional(v.boolean(), false),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(ApplicationResourceSchema))),
        syncLevel: v.optional(ApplicationSyncLevelSchema),
        testCommand: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApplicationsTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ApplicationsActionName: t.procedure
    .input(
      v.object({
        name: v.string(),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(ApplicationResourceSchema))),
        syncLevel: v.optional(ApplicationSyncLevelSchema),
        testCommand: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Appprofile: t.procedure.output(v.array(AppProfileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Appprofile: t.procedure
    .input(AppProfileResourceSchema)
    .output(AppProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppprofileId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(AppProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppprofileId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.optional(v.nullable(v.string())),
        enableRss: v.optional(v.boolean()),
        enableAutomaticSearch: v.optional(v.boolean()),
        enableInteractiveSearch: v.optional(v.boolean()),
        minimumSeeders: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(AppProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppprofileId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppprofileSchema: t.procedure.output(AppProfileResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SystemBackup: t.procedure.output(v.array(BackupResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1SystemBackupId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SystemBackupRestoreId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SystemBackupRestoreUpload: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CommandId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(CommandResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CommandId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Command: t.procedure.output(v.array(CommandResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Command: t.procedure
    .input(CommandResourceSchema)
    .output(CommandResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomfilterId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(CustomFilterResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomfilterId: t.procedure
    .input(
      v.object({
        id: v.string(),
        type: v.optional(v.nullable(v.string())),
        label: v.optional(v.nullable(v.string())),
        filters: v.optional(v.nullable(v.array(v.record(v.string(), v.any())))),
      }),
    )
    .output(CustomFilterResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CustomfilterId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Customfilter: t.procedure.output(v.array(CustomFilterResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Customfilter: t.procedure
    .input(CustomFilterResourceSchema)
    .output(CustomFilterResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigDevelopmentId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(DevelopmentConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigDevelopmentId: t.procedure
    .input(
      v.object({
        id: v.string(),
        consoleLogLevel: v.optional(v.nullable(v.string())),
        logSql: v.optional(v.boolean()),
        logIndexerResponse: v.optional(v.boolean()),
        logRotate: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        filterSentryEvents: v.optional(v.boolean()),
      }),
    )
    .output(DevelopmentConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigDevelopment: t.procedure.output(DevelopmentConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DownloadclientId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(DownloadClientResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DownloadclientId: t.procedure
    .input(
      v.object({
        forceSave: v.optional(v.boolean(), false),
        id: v.string(),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(DownloadClientResourceSchema))),
        enable: v.optional(v.boolean()),
        protocol: v.optional(DownloadProtocolSchema),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        categories: v.optional(v.nullable(v.array(DownloadClientCategorySchema))),
        supportsCategories: v.optional(v.boolean()),
      }),
    )
    .output(DownloadClientResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DownloadclientId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Downloadclient: t.procedure.output(v.array(DownloadClientResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Downloadclient: t.procedure
    .input(
      v.object({
        forceSave: v.optional(v.boolean(), false),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(DownloadClientResourceSchema))),
        enable: v.optional(v.boolean()),
        protocol: v.optional(DownloadProtocolSchema),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        categories: v.optional(v.nullable(v.array(DownloadClientCategorySchema))),
        supportsCategories: v.optional(v.boolean()),
      }),
    )
    .output(DownloadClientResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DownloadclientBulk: t.procedure
    .input(DownloadClientBulkResourceSchema)
    .output(DownloadClientResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DownloadclientBulk: t.procedure
    .input(DownloadClientBulkResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DownloadclientSchema: t.procedure
    .output(v.array(DownloadClientResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DownloadclientTest: t.procedure
    .input(
      v.object({
        forceTest: v.optional(v.boolean(), false),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(DownloadClientResourceSchema))),
        enable: v.optional(v.boolean()),
        protocol: v.optional(DownloadProtocolSchema),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        categories: v.optional(v.nullable(v.array(DownloadClientCategorySchema))),
        supportsCategories: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DownloadclientTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1DownloadclientActionName: t.procedure
    .input(
      v.object({
        name: v.string(),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(DownloadClientResourceSchema))),
        enable: v.optional(v.boolean()),
        protocol: v.optional(DownloadProtocolSchema),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        categories: v.optional(v.nullable(v.array(DownloadClientCategorySchema))),
        supportsCategories: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigDownloadclientId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(DownloadClientConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigDownloadclientId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DownloadClientConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigDownloadclient: t.procedure.output(DownloadClientConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Filesystem: t.procedure
    .input(
      v.object({
        path: v.optional(v.string()),
        includeFiles: v.optional(v.boolean(), false),
        allowFoldersWithoutTrailingSlashes: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FilesystemType: t.procedure.input(v.partial(v.object({ path: v.string() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Health: t.procedure.output(v.array(HealthResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1History: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        sortKey: v.optional(v.string()),
        sortDirection: v.optional(SortDirectionSchema),
        eventType: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        successful: v.optional(v.boolean()),
        downloadId: v.optional(v.string()),
        indexerIds: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
      }),
    )
    .output(HistoryResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistorySince: t.procedure
    .input(
      v.partial(
        v.object({
          date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          eventType: HistoryEventTypeSchema,
        }),
      ),
    )
    .output(v.array(HistoryResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistoryIndexer: t.procedure
    .input(
      v.partial(
        v.object({
          indexerId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          eventType: HistoryEventTypeSchema,
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.array(HistoryResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigHostId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(HostConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigHostId: t.procedure
    .input(
      v.object({
        id: v.string(),
        bindAddress: v.optional(v.nullable(v.string())),
        port: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sslPort: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        enableSsl: v.optional(v.boolean()),
        launchBrowser: v.optional(v.boolean()),
        authenticationMethod: v.optional(AuthenticationTypeSchema),
        authenticationRequired: v.optional(AuthenticationRequiredTypeSchema),
        analyticsEnabled: v.optional(v.boolean()),
        username: v.optional(v.nullable(v.string())),
        password: v.optional(v.nullable(v.string())),
        passwordConfirmation: v.optional(v.nullable(v.string())),
        logLevel: v.optional(v.nullable(v.string())),
        logSizeLimit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        consoleLogLevel: v.optional(v.nullable(v.string())),
        branch: v.optional(v.nullable(v.string())),
        apiKey: v.optional(v.nullable(v.string())),
        sslCertPath: v.optional(v.nullable(v.string())),
        sslCertPassword: v.optional(v.nullable(v.string())),
        urlBase: v.optional(v.nullable(v.string())),
        instanceName: v.optional(v.nullable(v.string())),
        applicationUrl: v.optional(v.nullable(v.string())),
        updateAutomatically: v.optional(v.boolean()),
        updateMechanism: v.optional(UpdateMechanismSchema),
        updateScriptPath: v.optional(v.nullable(v.string())),
        proxyEnabled: v.optional(v.boolean()),
        proxyType: v.optional(ProxyTypeSchema),
        proxyHostname: v.optional(v.nullable(v.string())),
        proxyPort: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        proxyUsername: v.optional(v.nullable(v.string())),
        proxyPassword: v.optional(v.nullable(v.string())),
        proxyBypassFilter: v.optional(v.nullable(v.string())),
        proxyBypassLocalAddresses: v.optional(v.boolean()),
        certificateValidation: v.optional(CertificateValidationTypeSchema),
        backupFolder: v.optional(v.nullable(v.string())),
        backupInterval: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        backupRetention: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        historyCleanupDays: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        trustCgnatIpAddresses: v.optional(v.boolean()),
      }),
    )
    .output(HostConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigHost: t.procedure.output(HostConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1IndexerId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(IndexerResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1IndexerId: t.procedure
    .input(
      v.object({
        forceSave: v.optional(v.boolean(), false),
        id: v.string(),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(IndexerResourceSchema))),
        indexerUrls: v.optional(v.nullable(v.array(v.string()))),
        legacyUrls: v.optional(v.nullable(v.array(v.string()))),
        definitionName: v.optional(v.nullable(v.string())),
        description: v.optional(v.nullable(v.string())),
        language: v.optional(v.nullable(v.string())),
        encoding: v.optional(v.nullable(v.string())),
        enable: v.optional(v.boolean()),
        redirect: v.optional(v.boolean()),
        supportsRss: v.optional(v.boolean()),
        supportsSearch: v.optional(v.boolean()),
        supportsRedirect: v.optional(v.boolean()),
        supportsPagination: v.optional(v.boolean()),
        appProfileId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        protocol: v.optional(DownloadProtocolSchema),
        privacy: v.optional(IndexerPrivacySchema),
        capabilities: v.optional(IndexerCapabilityResourceSchema),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        downloadClientId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        added: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        status: v.optional(IndexerStatusResourceSchema),
        sortName: v.optional(v.nullable(v.string())),
      }),
    )
    .output(IndexerResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1IndexerId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Indexer: t.procedure.output(v.array(IndexerResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Indexer: t.procedure
    .input(
      v.object({
        forceSave: v.optional(v.boolean(), false),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(IndexerResourceSchema))),
        indexerUrls: v.optional(v.nullable(v.array(v.string()))),
        legacyUrls: v.optional(v.nullable(v.array(v.string()))),
        definitionName: v.optional(v.nullable(v.string())),
        description: v.optional(v.nullable(v.string())),
        language: v.optional(v.nullable(v.string())),
        encoding: v.optional(v.nullable(v.string())),
        enable: v.optional(v.boolean()),
        redirect: v.optional(v.boolean()),
        supportsRss: v.optional(v.boolean()),
        supportsSearch: v.optional(v.boolean()),
        supportsRedirect: v.optional(v.boolean()),
        supportsPagination: v.optional(v.boolean()),
        appProfileId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        protocol: v.optional(DownloadProtocolSchema),
        privacy: v.optional(IndexerPrivacySchema),
        capabilities: v.optional(IndexerCapabilityResourceSchema),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        downloadClientId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        added: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        status: v.optional(IndexerStatusResourceSchema),
        sortName: v.optional(v.nullable(v.string())),
      }),
    )
    .output(IndexerResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1IndexerBulk: t.procedure
    .input(IndexerBulkResourceSchema)
    .output(IndexerResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1IndexerBulk: t.procedure.input(IndexerBulkResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1IndexerSchema: t.procedure.output(v.array(IndexerResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1IndexerTest: t.procedure
    .input(
      v.object({
        forceTest: v.optional(v.boolean(), false),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(IndexerResourceSchema))),
        indexerUrls: v.optional(v.nullable(v.array(v.string()))),
        legacyUrls: v.optional(v.nullable(v.array(v.string()))),
        definitionName: v.optional(v.nullable(v.string())),
        description: v.optional(v.nullable(v.string())),
        language: v.optional(v.nullable(v.string())),
        encoding: v.optional(v.nullable(v.string())),
        enable: v.optional(v.boolean()),
        redirect: v.optional(v.boolean()),
        supportsRss: v.optional(v.boolean()),
        supportsSearch: v.optional(v.boolean()),
        supportsRedirect: v.optional(v.boolean()),
        supportsPagination: v.optional(v.boolean()),
        appProfileId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        protocol: v.optional(DownloadProtocolSchema),
        privacy: v.optional(IndexerPrivacySchema),
        capabilities: v.optional(IndexerCapabilityResourceSchema),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        downloadClientId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        added: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        status: v.optional(IndexerStatusResourceSchema),
        sortName: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1IndexerTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1IndexerActionName: t.procedure
    .input(
      v.object({
        name: v.string(),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(IndexerResourceSchema))),
        indexerUrls: v.optional(v.nullable(v.array(v.string()))),
        legacyUrls: v.optional(v.nullable(v.array(v.string()))),
        definitionName: v.optional(v.nullable(v.string())),
        description: v.optional(v.nullable(v.string())),
        language: v.optional(v.nullable(v.string())),
        encoding: v.optional(v.nullable(v.string())),
        enable: v.optional(v.boolean()),
        redirect: v.optional(v.boolean()),
        supportsRss: v.optional(v.boolean()),
        supportsSearch: v.optional(v.boolean()),
        supportsRedirect: v.optional(v.boolean()),
        supportsPagination: v.optional(v.boolean()),
        appProfileId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        protocol: v.optional(DownloadProtocolSchema),
        privacy: v.optional(IndexerPrivacySchema),
        capabilities: v.optional(IndexerCapabilityResourceSchema),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        downloadClientId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        added: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        status: v.optional(IndexerStatusResourceSchema),
        sortName: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerCategories: t.procedure.output(v.array(IndexerCategorySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1IndexerproxyId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(IndexerProxyResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1IndexerproxyId: t.procedure
    .input(
      v.object({
        forceSave: v.optional(v.boolean(), false),
        id: v.string(),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(IndexerProxyResourceSchema))),
        link: v.optional(v.nullable(v.string())),
        onHealthIssue: v.optional(v.boolean()),
        supportsOnHealthIssue: v.optional(v.boolean()),
        includeHealthWarnings: v.optional(v.boolean()),
        testCommand: v.optional(v.nullable(v.string())),
      }),
    )
    .output(IndexerProxyResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1IndexerproxyId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Indexerproxy: t.procedure.output(v.array(IndexerProxyResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Indexerproxy: t.procedure
    .input(
      v.object({
        forceSave: v.optional(v.boolean(), false),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(IndexerProxyResourceSchema))),
        link: v.optional(v.nullable(v.string())),
        onHealthIssue: v.optional(v.boolean()),
        supportsOnHealthIssue: v.optional(v.boolean()),
        includeHealthWarnings: v.optional(v.boolean()),
        testCommand: v.optional(v.nullable(v.string())),
      }),
    )
    .output(IndexerProxyResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerproxySchema: t.procedure.output(v.array(IndexerProxyResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1IndexerproxyTest: t.procedure
    .input(
      v.object({
        forceTest: v.optional(v.boolean(), false),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(IndexerProxyResourceSchema))),
        link: v.optional(v.nullable(v.string())),
        onHealthIssue: v.optional(v.boolean()),
        supportsOnHealthIssue: v.optional(v.boolean()),
        includeHealthWarnings: v.optional(v.boolean()),
        testCommand: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1IndexerproxyTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1IndexerproxyActionName: t.procedure
    .input(
      v.object({
        name: v.string(),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(IndexerProxyResourceSchema))),
        link: v.optional(v.nullable(v.string())),
        onHealthIssue: v.optional(v.boolean()),
        supportsOnHealthIssue: v.optional(v.boolean()),
        includeHealthWarnings: v.optional(v.boolean()),
        testCommand: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Indexerstats: t.procedure
    .input(
      v.partial(
        v.object({
          startDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          indexers: v.string(),
          protocols: v.string(),
          tags: v.string(),
        }),
      ),
    )
    .output(IndexerStatsResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Indexerstatus: t.procedure.output(v.array(IndexerStatusResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Localization: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LocalizationOptions: t.procedure.output(v.array(LocalizationOptionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Log: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        sortKey: v.optional(v.string()),
        sortDirection: v.optional(SortDirectionSchema),
        level: v.optional(v.string()),
      }),
    )
    .output(LogResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LogFile: t.procedure.output(v.array(LogFileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LogFileFilename: t.procedure
    .input(v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerIdNewznab: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        t: v.optional(v.string()),
        q: v.optional(v.string()),
        cat: v.optional(v.string()),
        imdbid: v.optional(v.string()),
        tmdbid: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        extended: v.optional(v.string()),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        minage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        minsize: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        maxsize: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        rid: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        tvmazeid: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        traktid: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        tvdbid: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        doubanid: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        season: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        ep: v.optional(v.string()),
        album: v.optional(v.string()),
        artist: v.optional(v.string()),
        label: v.optional(v.string()),
        track: v.optional(v.string()),
        year: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        genre: v.optional(v.string()),
        author: v.optional(v.string()),
        title: v.optional(v.string()),
        publisher: v.optional(v.string()),
        configured: v.optional(v.string()),
        source: v.optional(v.string()),
        host: v.optional(v.string()),
        server: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerIdDownload: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        link: v.optional(v.string()),
        file: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(NotificationResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1NotificationId: t.procedure
    .input(
      v.object({
        forceSave: v.optional(v.boolean(), false),
        id: v.string(),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(NotificationResourceSchema))),
        link: v.optional(v.nullable(v.string())),
        onGrab: v.optional(v.boolean()),
        onHealthIssue: v.optional(v.boolean()),
        onHealthRestored: v.optional(v.boolean()),
        onApplicationUpdate: v.optional(v.boolean()),
        supportsOnGrab: v.optional(v.boolean()),
        includeManualGrabs: v.optional(v.boolean()),
        supportsOnHealthIssue: v.optional(v.boolean()),
        supportsOnHealthRestored: v.optional(v.boolean()),
        includeHealthWarnings: v.optional(v.boolean()),
        supportsOnApplicationUpdate: v.optional(v.boolean()),
        testCommand: v.optional(v.nullable(v.string())),
      }),
    )
    .output(NotificationResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NotificationId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Notification: t.procedure.output(v.array(NotificationResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Notification: t.procedure
    .input(
      v.object({
        forceSave: v.optional(v.boolean(), false),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(NotificationResourceSchema))),
        link: v.optional(v.nullable(v.string())),
        onGrab: v.optional(v.boolean()),
        onHealthIssue: v.optional(v.boolean()),
        onHealthRestored: v.optional(v.boolean()),
        onApplicationUpdate: v.optional(v.boolean()),
        supportsOnGrab: v.optional(v.boolean()),
        includeManualGrabs: v.optional(v.boolean()),
        supportsOnHealthIssue: v.optional(v.boolean()),
        supportsOnHealthRestored: v.optional(v.boolean()),
        includeHealthWarnings: v.optional(v.boolean()),
        supportsOnApplicationUpdate: v.optional(v.boolean()),
        testCommand: v.optional(v.nullable(v.string())),
      }),
    )
    .output(NotificationResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationSchema: t.procedure.output(v.array(NotificationResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1NotificationTest: t.procedure
    .input(
      v.object({
        forceTest: v.optional(v.boolean(), false),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(NotificationResourceSchema))),
        link: v.optional(v.nullable(v.string())),
        onGrab: v.optional(v.boolean()),
        onHealthIssue: v.optional(v.boolean()),
        onHealthRestored: v.optional(v.boolean()),
        onApplicationUpdate: v.optional(v.boolean()),
        supportsOnGrab: v.optional(v.boolean()),
        includeManualGrabs: v.optional(v.boolean()),
        supportsOnHealthIssue: v.optional(v.boolean()),
        supportsOnHealthRestored: v.optional(v.boolean()),
        includeHealthWarnings: v.optional(v.boolean()),
        supportsOnApplicationUpdate: v.optional(v.boolean()),
        testCommand: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1NotificationActionName: t.procedure
    .input(
      v.object({
        name: v.string(),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(NotificationResourceSchema))),
        link: v.optional(v.nullable(v.string())),
        onGrab: v.optional(v.boolean()),
        onHealthIssue: v.optional(v.boolean()),
        onHealthRestored: v.optional(v.boolean()),
        onApplicationUpdate: v.optional(v.boolean()),
        supportsOnGrab: v.optional(v.boolean()),
        includeManualGrabs: v.optional(v.boolean()),
        supportsOnHealthIssue: v.optional(v.boolean()),
        supportsOnHealthRestored: v.optional(v.boolean()),
        includeHealthWarnings: v.optional(v.boolean()),
        supportsOnApplicationUpdate: v.optional(v.boolean()),
        testCommand: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Search: t.procedure
    .input(
      v.partial(
        v.object({
          query: v.string(),
          type: v.string(),
          indexerIds: v.array(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          categories: v.array(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.array(ReleaseResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Search: t.procedure
    .input(ReleaseResourceSchema)
    .output(ReleaseResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SearchBulk: t.procedure
    .input(v.array(ReleaseResourceSchema))
    .output(ReleaseResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemStatus: t.procedure.output(SystemResourceSchema).query(() => {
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
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(TagResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TagId: t.procedure
    .input(v.object({ id: v.string(), label: v.optional(v.nullable(v.string())) }))
    .output(TagResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Tag: t.procedure.output(v.array(TagResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Tag: t.procedure
    .input(TagResourceSchema)
    .output(TagResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagDetailId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(TagDetailsResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagDetail: t.procedure.output(v.array(TagDetailsResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SystemTask: t.procedure.output(v.array(TaskResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SystemTaskId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(TaskResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigUiId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(UiConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigUiId: t.procedure
    .input(
      v.object({
        id: v.string(),
        firstDayOfWeek: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        calendarWeekColumnHeader: v.optional(v.nullable(v.string())),
        shortDateFormat: v.optional(v.nullable(v.string())),
        longDateFormat: v.optional(v.nullable(v.string())),
        timeFormat: v.optional(v.nullable(v.string())),
        showRelativeDates: v.optional(v.boolean()),
        enableColorImpairedMode: v.optional(v.boolean()),
        uiLanguage: v.optional(v.nullable(v.string())),
        theme: v.optional(v.nullable(v.string())),
      }),
    )
    .output(UiConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigUi: t.procedure.output(UiConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Update: t.procedure.output(v.array(UpdateResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LogFileUpdate: t.procedure.output(v.array(LogFileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LogFileUpdateFilename: t.procedure
    .input(v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
