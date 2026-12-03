import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ id: z.int32() }))
    .output(ApplicationResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApplicationsId: t.procedure
    .input(
      z.object({
        forceSave: z.boolean().default(false).exactOptional(),
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        fields: z.array(FieldSchema).nullable().exactOptional(),
        implementationName: z.string().nullable().exactOptional(),
        implementation: z.string().nullable().exactOptional(),
        configContract: z.string().nullable().exactOptional(),
        infoLink: z.string().nullable().exactOptional(),
        message: ProviderMessageSchema.exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        presets: z.array(ApplicationResourceSchema).nullable().exactOptional(),
        syncLevel: ApplicationSyncLevelSchema.exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
      }),
    )
    .output(ApplicationResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApplicationsId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Applications: t.procedure.output(z.array(ApplicationResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Applications: t.procedure
    .input(
      z.object({
        forceSave: z.boolean().default(false).exactOptional(),
        id: z.int32().exactOptional(),
        name: z.string().nullable().exactOptional(),
        fields: z.array(FieldSchema).nullable().exactOptional(),
        implementationName: z.string().nullable().exactOptional(),
        implementation: z.string().nullable().exactOptional(),
        configContract: z.string().nullable().exactOptional(),
        infoLink: z.string().nullable().exactOptional(),
        message: ProviderMessageSchema.exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        presets: z.array(ApplicationResourceSchema).nullable().exactOptional(),
        syncLevel: ApplicationSyncLevelSchema.exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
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
  getApiV1ApplicationsSchema: t.procedure.output(z.array(ApplicationResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ApplicationsTest: t.procedure
    .input(
      z.object({
        forceTest: z.boolean().default(false).exactOptional(),
        id: z.int32().exactOptional(),
        name: z.string().nullable().exactOptional(),
        fields: z.array(FieldSchema).nullable().exactOptional(),
        implementationName: z.string().nullable().exactOptional(),
        implementation: z.string().nullable().exactOptional(),
        configContract: z.string().nullable().exactOptional(),
        infoLink: z.string().nullable().exactOptional(),
        message: ProviderMessageSchema.exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        presets: z.array(ApplicationResourceSchema).nullable().exactOptional(),
        syncLevel: ApplicationSyncLevelSchema.exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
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
      z.object({
        name: z.string(),
        id: z.int32().exactOptional(),
        fields: z.array(FieldSchema).nullable().exactOptional(),
        implementationName: z.string().nullable().exactOptional(),
        implementation: z.string().nullable().exactOptional(),
        configContract: z.string().nullable().exactOptional(),
        infoLink: z.string().nullable().exactOptional(),
        message: ProviderMessageSchema.exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        presets: z.array(ApplicationResourceSchema).nullable().exactOptional(),
        syncLevel: ApplicationSyncLevelSchema.exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Appprofile: t.procedure.output(z.array(AppProfileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Appprofile: t.procedure
    .input(AppProfileResourceSchema)
    .output(AppProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppprofileId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(AppProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppprofileId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        enableRss: z.boolean().exactOptional(),
        enableAutomaticSearch: z.boolean().exactOptional(),
        enableInteractiveSearch: z.boolean().exactOptional(),
        minimumSeeders: z.int32().exactOptional(),
      }),
    )
    .output(AppProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppprofileId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AppprofileSchema: t.procedure.output(AppProfileResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SystemBackup: t.procedure.output(z.array(BackupResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1SystemBackupId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SystemBackupRestoreId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SystemBackupRestoreUpload: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CommandId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(CommandResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CommandId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Command: t.procedure.output(z.array(CommandResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Command: t.procedure
    .input(CommandResourceSchema)
    .output(CommandResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomfilterId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(CustomFilterResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomfilterId: t.procedure
    .input(
      z.object({
        id: z.string(),
        type: z.string().nullable().exactOptional(),
        label: z.string().nullable().exactOptional(),
        filters: z.array(z.record(z.string(), z.any())).nullable().exactOptional(),
      }),
    )
    .output(CustomFilterResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CustomfilterId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Customfilter: t.procedure.output(z.array(CustomFilterResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Customfilter: t.procedure
    .input(CustomFilterResourceSchema)
    .output(CustomFilterResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigDevelopmentId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(DevelopmentConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigDevelopmentId: t.procedure
    .input(
      z.object({
        id: z.string(),
        consoleLogLevel: z.string().nullable().exactOptional(),
        logSql: z.boolean().exactOptional(),
        logIndexerResponse: z.boolean().exactOptional(),
        logRotate: z.int32().exactOptional(),
        filterSentryEvents: z.boolean().exactOptional(),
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
    .input(z.object({ id: z.int32() }))
    .output(DownloadClientResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DownloadclientId: t.procedure
    .input(
      z.object({
        forceSave: z.boolean().default(false).exactOptional(),
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        fields: z.array(FieldSchema).nullable().exactOptional(),
        implementationName: z.string().nullable().exactOptional(),
        implementation: z.string().nullable().exactOptional(),
        configContract: z.string().nullable().exactOptional(),
        infoLink: z.string().nullable().exactOptional(),
        message: ProviderMessageSchema.exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        presets: z.array(DownloadClientResourceSchema).nullable().exactOptional(),
        enable: z.boolean().exactOptional(),
        protocol: DownloadProtocolSchema.exactOptional(),
        priority: z.int32().exactOptional(),
        categories: z.array(DownloadClientCategorySchema).nullable().exactOptional(),
        supportsCategories: z.boolean().exactOptional(),
      }),
    )
    .output(DownloadClientResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DownloadclientId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Downloadclient: t.procedure.output(z.array(DownloadClientResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Downloadclient: t.procedure
    .input(
      z.object({
        forceSave: z.boolean().default(false).exactOptional(),
        id: z.int32().exactOptional(),
        name: z.string().nullable().exactOptional(),
        fields: z.array(FieldSchema).nullable().exactOptional(),
        implementationName: z.string().nullable().exactOptional(),
        implementation: z.string().nullable().exactOptional(),
        configContract: z.string().nullable().exactOptional(),
        infoLink: z.string().nullable().exactOptional(),
        message: ProviderMessageSchema.exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        presets: z.array(DownloadClientResourceSchema).nullable().exactOptional(),
        enable: z.boolean().exactOptional(),
        protocol: DownloadProtocolSchema.exactOptional(),
        priority: z.int32().exactOptional(),
        categories: z.array(DownloadClientCategorySchema).nullable().exactOptional(),
        supportsCategories: z.boolean().exactOptional(),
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
    .output(z.array(DownloadClientResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DownloadclientTest: t.procedure
    .input(
      z.object({
        forceTest: z.boolean().default(false).exactOptional(),
        id: z.int32().exactOptional(),
        name: z.string().nullable().exactOptional(),
        fields: z.array(FieldSchema).nullable().exactOptional(),
        implementationName: z.string().nullable().exactOptional(),
        implementation: z.string().nullable().exactOptional(),
        configContract: z.string().nullable().exactOptional(),
        infoLink: z.string().nullable().exactOptional(),
        message: ProviderMessageSchema.exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        presets: z.array(DownloadClientResourceSchema).nullable().exactOptional(),
        enable: z.boolean().exactOptional(),
        protocol: DownloadProtocolSchema.exactOptional(),
        priority: z.int32().exactOptional(),
        categories: z.array(DownloadClientCategorySchema).nullable().exactOptional(),
        supportsCategories: z.boolean().exactOptional(),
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
      z.object({
        name: z.string(),
        id: z.int32().exactOptional(),
        fields: z.array(FieldSchema).nullable().exactOptional(),
        implementationName: z.string().nullable().exactOptional(),
        implementation: z.string().nullable().exactOptional(),
        configContract: z.string().nullable().exactOptional(),
        infoLink: z.string().nullable().exactOptional(),
        message: ProviderMessageSchema.exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        presets: z.array(DownloadClientResourceSchema).nullable().exactOptional(),
        enable: z.boolean().exactOptional(),
        protocol: DownloadProtocolSchema.exactOptional(),
        priority: z.int32().exactOptional(),
        categories: z.array(DownloadClientCategorySchema).nullable().exactOptional(),
        supportsCategories: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigDownloadclientId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(DownloadClientConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigDownloadclientId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DownloadClientConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigDownloadclient: t.procedure.output(DownloadClientConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Filesystem: t.procedure
    .input(
      z.object({
        path: z.string().exactOptional(),
        includeFiles: z.boolean().default(false).exactOptional(),
        allowFoldersWithoutTrailingSlashes: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FilesystemType: t.procedure
    .input(z.object({ path: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Health: t.procedure.output(z.array(HealthResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1History: t.procedure
    .input(
      z.object({
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().default(10).exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
        eventType: z.array(z.int32()).exactOptional(),
        successful: z.boolean().exactOptional(),
        downloadId: z.string().exactOptional(),
        indexerIds: z.array(z.int32()).exactOptional(),
      }),
    )
    .output(HistoryResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistorySince: t.procedure
    .input(
      z.object({
        date: z.iso.datetime({ offset: true }).exactOptional(),
        eventType: HistoryEventTypeSchema.exactOptional(),
      }),
    )
    .output(z.array(HistoryResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistoryIndexer: t.procedure
    .input(
      z.object({
        indexerId: z.int32().exactOptional(),
        eventType: HistoryEventTypeSchema.exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(z.array(HistoryResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigHostId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(HostConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigHostId: t.procedure
    .input(
      z.object({
        id: z.string(),
        bindAddress: z.string().nullable().exactOptional(),
        port: z.int32().exactOptional(),
        sslPort: z.int32().exactOptional(),
        enableSsl: z.boolean().exactOptional(),
        launchBrowser: z.boolean().exactOptional(),
        authenticationMethod: AuthenticationTypeSchema.exactOptional(),
        authenticationRequired: AuthenticationRequiredTypeSchema.exactOptional(),
        analyticsEnabled: z.boolean().exactOptional(),
        username: z.string().nullable().exactOptional(),
        password: z.string().nullable().exactOptional(),
        passwordConfirmation: z.string().nullable().exactOptional(),
        logLevel: z.string().nullable().exactOptional(),
        logSizeLimit: z.int32().exactOptional(),
        consoleLogLevel: z.string().nullable().exactOptional(),
        branch: z.string().nullable().exactOptional(),
        apiKey: z.string().nullable().exactOptional(),
        sslCertPath: z.string().nullable().exactOptional(),
        sslCertPassword: z.string().nullable().exactOptional(),
        urlBase: z.string().nullable().exactOptional(),
        instanceName: z.string().nullable().exactOptional(),
        applicationUrl: z.string().nullable().exactOptional(),
        updateAutomatically: z.boolean().exactOptional(),
        updateMechanism: UpdateMechanismSchema.exactOptional(),
        updateScriptPath: z.string().nullable().exactOptional(),
        proxyEnabled: z.boolean().exactOptional(),
        proxyType: ProxyTypeSchema.exactOptional(),
        proxyHostname: z.string().nullable().exactOptional(),
        proxyPort: z.int32().exactOptional(),
        proxyUsername: z.string().nullable().exactOptional(),
        proxyPassword: z.string().nullable().exactOptional(),
        proxyBypassFilter: z.string().nullable().exactOptional(),
        proxyBypassLocalAddresses: z.boolean().exactOptional(),
        certificateValidation: CertificateValidationTypeSchema.exactOptional(),
        backupFolder: z.string().nullable().exactOptional(),
        backupInterval: z.int32().exactOptional(),
        backupRetention: z.int32().exactOptional(),
        historyCleanupDays: z.int32().exactOptional(),
        trustCgnatIpAddresses: z.boolean().exactOptional(),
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
    .input(z.object({ id: z.int32() }))
    .output(IndexerResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1IndexerId: t.procedure
    .input(
      z.object({
        forceSave: z.boolean().default(false).exactOptional(),
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        fields: z.array(FieldSchema).nullable().exactOptional(),
        implementationName: z.string().nullable().exactOptional(),
        implementation: z.string().nullable().exactOptional(),
        configContract: z.string().nullable().exactOptional(),
        infoLink: z.string().nullable().exactOptional(),
        message: ProviderMessageSchema.exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        presets: z.array(IndexerResourceSchema).nullable().exactOptional(),
        indexerUrls: z.array(z.string()).nullable().exactOptional(),
        legacyUrls: z.array(z.string()).nullable().exactOptional(),
        definitionName: z.string().nullable().exactOptional(),
        description: z.string().nullable().exactOptional(),
        language: z.string().nullable().exactOptional(),
        encoding: z.string().nullable().exactOptional(),
        enable: z.boolean().exactOptional(),
        redirect: z.boolean().exactOptional(),
        supportsRss: z.boolean().exactOptional(),
        supportsSearch: z.boolean().exactOptional(),
        supportsRedirect: z.boolean().exactOptional(),
        supportsPagination: z.boolean().exactOptional(),
        appProfileId: z.int32().exactOptional(),
        protocol: DownloadProtocolSchema.exactOptional(),
        privacy: IndexerPrivacySchema.exactOptional(),
        capabilities: IndexerCapabilityResourceSchema.exactOptional(),
        priority: z.int32().exactOptional(),
        downloadClientId: z.int32().exactOptional(),
        added: z.iso.datetime({ offset: true }).exactOptional(),
        status: IndexerStatusResourceSchema.exactOptional(),
        sortName: z.string().nullable().exactOptional(),
      }),
    )
    .output(IndexerResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1IndexerId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Indexer: t.procedure.output(z.array(IndexerResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Indexer: t.procedure
    .input(
      z.object({
        forceSave: z.boolean().default(false).exactOptional(),
        id: z.int32().exactOptional(),
        name: z.string().nullable().exactOptional(),
        fields: z.array(FieldSchema).nullable().exactOptional(),
        implementationName: z.string().nullable().exactOptional(),
        implementation: z.string().nullable().exactOptional(),
        configContract: z.string().nullable().exactOptional(),
        infoLink: z.string().nullable().exactOptional(),
        message: ProviderMessageSchema.exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        presets: z.array(IndexerResourceSchema).nullable().exactOptional(),
        indexerUrls: z.array(z.string()).nullable().exactOptional(),
        legacyUrls: z.array(z.string()).nullable().exactOptional(),
        definitionName: z.string().nullable().exactOptional(),
        description: z.string().nullable().exactOptional(),
        language: z.string().nullable().exactOptional(),
        encoding: z.string().nullable().exactOptional(),
        enable: z.boolean().exactOptional(),
        redirect: z.boolean().exactOptional(),
        supportsRss: z.boolean().exactOptional(),
        supportsSearch: z.boolean().exactOptional(),
        supportsRedirect: z.boolean().exactOptional(),
        supportsPagination: z.boolean().exactOptional(),
        appProfileId: z.int32().exactOptional(),
        protocol: DownloadProtocolSchema.exactOptional(),
        privacy: IndexerPrivacySchema.exactOptional(),
        capabilities: IndexerCapabilityResourceSchema.exactOptional(),
        priority: z.int32().exactOptional(),
        downloadClientId: z.int32().exactOptional(),
        added: z.iso.datetime({ offset: true }).exactOptional(),
        status: IndexerStatusResourceSchema.exactOptional(),
        sortName: z.string().nullable().exactOptional(),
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
  getApiV1IndexerSchema: t.procedure.output(z.array(IndexerResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1IndexerTest: t.procedure
    .input(
      z.object({
        forceTest: z.boolean().default(false).exactOptional(),
        id: z.int32().exactOptional(),
        name: z.string().nullable().exactOptional(),
        fields: z.array(FieldSchema).nullable().exactOptional(),
        implementationName: z.string().nullable().exactOptional(),
        implementation: z.string().nullable().exactOptional(),
        configContract: z.string().nullable().exactOptional(),
        infoLink: z.string().nullable().exactOptional(),
        message: ProviderMessageSchema.exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        presets: z.array(IndexerResourceSchema).nullable().exactOptional(),
        indexerUrls: z.array(z.string()).nullable().exactOptional(),
        legacyUrls: z.array(z.string()).nullable().exactOptional(),
        definitionName: z.string().nullable().exactOptional(),
        description: z.string().nullable().exactOptional(),
        language: z.string().nullable().exactOptional(),
        encoding: z.string().nullable().exactOptional(),
        enable: z.boolean().exactOptional(),
        redirect: z.boolean().exactOptional(),
        supportsRss: z.boolean().exactOptional(),
        supportsSearch: z.boolean().exactOptional(),
        supportsRedirect: z.boolean().exactOptional(),
        supportsPagination: z.boolean().exactOptional(),
        appProfileId: z.int32().exactOptional(),
        protocol: DownloadProtocolSchema.exactOptional(),
        privacy: IndexerPrivacySchema.exactOptional(),
        capabilities: IndexerCapabilityResourceSchema.exactOptional(),
        priority: z.int32().exactOptional(),
        downloadClientId: z.int32().exactOptional(),
        added: z.iso.datetime({ offset: true }).exactOptional(),
        status: IndexerStatusResourceSchema.exactOptional(),
        sortName: z.string().nullable().exactOptional(),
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
      z.object({
        name: z.string(),
        id: z.int32().exactOptional(),
        fields: z.array(FieldSchema).nullable().exactOptional(),
        implementationName: z.string().nullable().exactOptional(),
        implementation: z.string().nullable().exactOptional(),
        configContract: z.string().nullable().exactOptional(),
        infoLink: z.string().nullable().exactOptional(),
        message: ProviderMessageSchema.exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        presets: z.array(IndexerResourceSchema).nullable().exactOptional(),
        indexerUrls: z.array(z.string()).nullable().exactOptional(),
        legacyUrls: z.array(z.string()).nullable().exactOptional(),
        definitionName: z.string().nullable().exactOptional(),
        description: z.string().nullable().exactOptional(),
        language: z.string().nullable().exactOptional(),
        encoding: z.string().nullable().exactOptional(),
        enable: z.boolean().exactOptional(),
        redirect: z.boolean().exactOptional(),
        supportsRss: z.boolean().exactOptional(),
        supportsSearch: z.boolean().exactOptional(),
        supportsRedirect: z.boolean().exactOptional(),
        supportsPagination: z.boolean().exactOptional(),
        appProfileId: z.int32().exactOptional(),
        protocol: DownloadProtocolSchema.exactOptional(),
        privacy: IndexerPrivacySchema.exactOptional(),
        capabilities: IndexerCapabilityResourceSchema.exactOptional(),
        priority: z.int32().exactOptional(),
        downloadClientId: z.int32().exactOptional(),
        added: z.iso.datetime({ offset: true }).exactOptional(),
        status: IndexerStatusResourceSchema.exactOptional(),
        sortName: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerCategories: t.procedure.output(z.array(IndexerCategorySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1IndexerproxyId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(IndexerProxyResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1IndexerproxyId: t.procedure
    .input(
      z.object({
        forceSave: z.boolean().default(false).exactOptional(),
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        fields: z.array(FieldSchema).nullable().exactOptional(),
        implementationName: z.string().nullable().exactOptional(),
        implementation: z.string().nullable().exactOptional(),
        configContract: z.string().nullable().exactOptional(),
        infoLink: z.string().nullable().exactOptional(),
        message: ProviderMessageSchema.exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        presets: z.array(IndexerProxyResourceSchema).nullable().exactOptional(),
        link: z.string().nullable().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
      }),
    )
    .output(IndexerProxyResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1IndexerproxyId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Indexerproxy: t.procedure.output(z.array(IndexerProxyResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Indexerproxy: t.procedure
    .input(
      z.object({
        forceSave: z.boolean().default(false).exactOptional(),
        id: z.int32().exactOptional(),
        name: z.string().nullable().exactOptional(),
        fields: z.array(FieldSchema).nullable().exactOptional(),
        implementationName: z.string().nullable().exactOptional(),
        implementation: z.string().nullable().exactOptional(),
        configContract: z.string().nullable().exactOptional(),
        infoLink: z.string().nullable().exactOptional(),
        message: ProviderMessageSchema.exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        presets: z.array(IndexerProxyResourceSchema).nullable().exactOptional(),
        link: z.string().nullable().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
      }),
    )
    .output(IndexerProxyResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerproxySchema: t.procedure.output(z.array(IndexerProxyResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1IndexerproxyTest: t.procedure
    .input(
      z.object({
        forceTest: z.boolean().default(false).exactOptional(),
        id: z.int32().exactOptional(),
        name: z.string().nullable().exactOptional(),
        fields: z.array(FieldSchema).nullable().exactOptional(),
        implementationName: z.string().nullable().exactOptional(),
        implementation: z.string().nullable().exactOptional(),
        configContract: z.string().nullable().exactOptional(),
        infoLink: z.string().nullable().exactOptional(),
        message: ProviderMessageSchema.exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        presets: z.array(IndexerProxyResourceSchema).nullable().exactOptional(),
        link: z.string().nullable().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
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
      z.object({
        name: z.string(),
        id: z.int32().exactOptional(),
        fields: z.array(FieldSchema).nullable().exactOptional(),
        implementationName: z.string().nullable().exactOptional(),
        implementation: z.string().nullable().exactOptional(),
        configContract: z.string().nullable().exactOptional(),
        infoLink: z.string().nullable().exactOptional(),
        message: ProviderMessageSchema.exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        presets: z.array(IndexerProxyResourceSchema).nullable().exactOptional(),
        link: z.string().nullable().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Indexerstats: t.procedure
    .input(
      z.object({
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        indexers: z.string().exactOptional(),
        protocols: z.string().exactOptional(),
        tags: z.string().exactOptional(),
      }),
    )
    .output(IndexerStatsResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Indexerstatus: t.procedure.output(z.array(IndexerStatusResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Localization: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LocalizationOptions: t.procedure.output(z.array(LocalizationOptionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Log: t.procedure
    .input(
      z.object({
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().default(10).exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
        level: z.string().exactOptional(),
      }),
    )
    .output(LogResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LogFile: t.procedure.output(z.array(LogFileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LogFileFilename: t.procedure
    .input(z.object({ filename: z.string().regex(/[-.a-zA-Z0-9]+?\.txt/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerIdNewznab: t.procedure
    .input(
      z.object({
        id: z.int32(),
        t: z.string().exactOptional(),
        q: z.string().exactOptional(),
        cat: z.string().exactOptional(),
        imdbid: z.string().exactOptional(),
        tmdbid: z.int32().exactOptional(),
        extended: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        minage: z.int32().exactOptional(),
        maxage: z.int32().exactOptional(),
        minsize: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        maxsize: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        rid: z.int32().exactOptional(),
        tvmazeid: z.int32().exactOptional(),
        traktid: z.int32().exactOptional(),
        tvdbid: z.int32().exactOptional(),
        doubanid: z.int32().exactOptional(),
        season: z.int32().exactOptional(),
        ep: z.string().exactOptional(),
        album: z.string().exactOptional(),
        artist: z.string().exactOptional(),
        label: z.string().exactOptional(),
        track: z.string().exactOptional(),
        year: z.int32().exactOptional(),
        genre: z.string().exactOptional(),
        author: z.string().exactOptional(),
        title: z.string().exactOptional(),
        publisher: z.string().exactOptional(),
        configured: z.string().exactOptional(),
        source: z.string().exactOptional(),
        host: z.string().exactOptional(),
        server: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerIdDownload: t.procedure
    .input(
      z.object({
        id: z.int32(),
        link: z.string().exactOptional(),
        file: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(NotificationResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1NotificationId: t.procedure
    .input(
      z.object({
        forceSave: z.boolean().default(false).exactOptional(),
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        fields: z.array(FieldSchema).nullable().exactOptional(),
        implementationName: z.string().nullable().exactOptional(),
        implementation: z.string().nullable().exactOptional(),
        configContract: z.string().nullable().exactOptional(),
        infoLink: z.string().nullable().exactOptional(),
        message: ProviderMessageSchema.exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        presets: z.array(NotificationResourceSchema).nullable().exactOptional(),
        link: z.string().nullable().exactOptional(),
        onGrab: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        includeManualGrabs: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        supportsOnApplicationUpdate: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
      }),
    )
    .output(NotificationResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NotificationId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Notification: t.procedure.output(z.array(NotificationResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Notification: t.procedure
    .input(
      z.object({
        forceSave: z.boolean().default(false).exactOptional(),
        id: z.int32().exactOptional(),
        name: z.string().nullable().exactOptional(),
        fields: z.array(FieldSchema).nullable().exactOptional(),
        implementationName: z.string().nullable().exactOptional(),
        implementation: z.string().nullable().exactOptional(),
        configContract: z.string().nullable().exactOptional(),
        infoLink: z.string().nullable().exactOptional(),
        message: ProviderMessageSchema.exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        presets: z.array(NotificationResourceSchema).nullable().exactOptional(),
        link: z.string().nullable().exactOptional(),
        onGrab: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        includeManualGrabs: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        supportsOnApplicationUpdate: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
      }),
    )
    .output(NotificationResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationSchema: t.procedure.output(z.array(NotificationResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1NotificationTest: t.procedure
    .input(
      z.object({
        forceTest: z.boolean().default(false).exactOptional(),
        id: z.int32().exactOptional(),
        name: z.string().nullable().exactOptional(),
        fields: z.array(FieldSchema).nullable().exactOptional(),
        implementationName: z.string().nullable().exactOptional(),
        implementation: z.string().nullable().exactOptional(),
        configContract: z.string().nullable().exactOptional(),
        infoLink: z.string().nullable().exactOptional(),
        message: ProviderMessageSchema.exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        presets: z.array(NotificationResourceSchema).nullable().exactOptional(),
        link: z.string().nullable().exactOptional(),
        onGrab: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        includeManualGrabs: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        supportsOnApplicationUpdate: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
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
      z.object({
        name: z.string(),
        id: z.int32().exactOptional(),
        fields: z.array(FieldSchema).nullable().exactOptional(),
        implementationName: z.string().nullable().exactOptional(),
        implementation: z.string().nullable().exactOptional(),
        configContract: z.string().nullable().exactOptional(),
        infoLink: z.string().nullable().exactOptional(),
        message: ProviderMessageSchema.exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        presets: z.array(NotificationResourceSchema).nullable().exactOptional(),
        link: z.string().nullable().exactOptional(),
        onGrab: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        includeManualGrabs: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        supportsOnApplicationUpdate: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Search: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        type: z.string().exactOptional(),
        indexerIds: z.array(z.int32()).exactOptional(),
        categories: z.array(z.int32()).exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(z.array(ReleaseResourceSchema))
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
    .input(z.array(ReleaseResourceSchema))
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
    .input(z.object({ id: z.int32() }))
    .output(TagResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TagId: t.procedure
    .input(z.object({ id: z.string(), label: z.string().nullable().exactOptional() }))
    .output(TagResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Tag: t.procedure.output(z.array(TagResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Tag: t.procedure
    .input(TagResourceSchema)
    .output(TagResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagDetailId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(TagDetailsResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagDetail: t.procedure.output(z.array(TagDetailsResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SystemTask: t.procedure.output(z.array(TaskResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SystemTaskId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(TaskResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigUiId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(UiConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigUiId: t.procedure
    .input(
      z.object({
        id: z.string(),
        firstDayOfWeek: z.int32().exactOptional(),
        calendarWeekColumnHeader: z.string().nullable().exactOptional(),
        shortDateFormat: z.string().nullable().exactOptional(),
        longDateFormat: z.string().nullable().exactOptional(),
        timeFormat: z.string().nullable().exactOptional(),
        showRelativeDates: z.boolean().exactOptional(),
        enableColorImpairedMode: z.boolean().exactOptional(),
        uiLanguage: z.string().nullable().exactOptional(),
        theme: z.string().nullable().exactOptional(),
      }),
    )
    .output(UiConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigUi: t.procedure.output(UiConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Update: t.procedure.output(z.array(UpdateResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LogFileUpdate: t.procedure.output(z.array(LogFileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LogFileUpdateFilename: t.procedure
    .input(z.object({ filename: z.string().regex(/[-.a-zA-Z0-9]+?\.txt/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
