import { oc } from '@orpc/contract'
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
  PingResourceSchema,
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
} from './components'

export const contract = {
  getApi: oc
    .route({ method: 'GET', path: '/api', tags: ['ApiInfo'] })
    .output(ApiInfoResourceSchema),
  getApiV1ApplicationsId: oc
    .route({ method: 'GET', path: '/api/v1/applications/{id}', tags: ['Application'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(ApplicationResourceSchema),
  putApiV1ApplicationsId: oc
    .route({ method: 'PUT', path: '/api/v1/applications/{id}', tags: ['Application'] })
    .input(
      z.object({
        id: z.string(),
        forceSave: z.stringbool().default(false).exactOptional(),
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
    .output(ApplicationResourceSchema),
  deleteApiV1ApplicationsId: oc
    .route({ method: 'DELETE', path: '/api/v1/applications/{id}', tags: ['Application'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV1Applications: oc
    .route({ method: 'GET', path: '/api/v1/applications', tags: ['Application'] })
    .output(z.array(ApplicationResourceSchema)),
  postApiV1Applications: oc
    .route({ method: 'POST', path: '/api/v1/applications', tags: ['Application'] })
    .input(
      z.object({
        forceSave: z.stringbool().default(false).exactOptional(),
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
    .output(ApplicationResourceSchema),
  putApiV1ApplicationsBulk: oc
    .route({ method: 'PUT', path: '/api/v1/applications/bulk', tags: ['Application'] })
    .input(ApplicationBulkResourceSchema)
    .output(ApplicationResourceSchema),
  deleteApiV1ApplicationsBulk: oc
    .route({ method: 'DELETE', path: '/api/v1/applications/bulk', tags: ['Application'] })
    .input(ApplicationBulkResourceSchema),
  getApiV1ApplicationsSchema: oc
    .route({ method: 'GET', path: '/api/v1/applications/schema', tags: ['Application'] })
    .output(z.array(ApplicationResourceSchema)),
  postApiV1ApplicationsTest: oc
    .route({ method: 'POST', path: '/api/v1/applications/test', tags: ['Application'] })
    .input(
      z.object({
        forceTest: z.stringbool().default(false).exactOptional(),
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
    ),
  postApiV1ApplicationsTestall: oc.route({
    method: 'POST',
    path: '/api/v1/applications/testall',
    tags: ['Application'],
  }),
  postApiV1ApplicationsActionName: oc
    .route({ method: 'POST', path: '/api/v1/applications/action/{name}', tags: ['Application'] })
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
    ),
  getApiV1Appprofile: oc
    .route({ method: 'GET', path: '/api/v1/appprofile', tags: ['AppProfile'] })
    .output(z.array(AppProfileResourceSchema)),
  postApiV1Appprofile: oc
    .route({ method: 'POST', path: '/api/v1/appprofile', tags: ['AppProfile'] })
    .input(AppProfileResourceSchema)
    .output(AppProfileResourceSchema),
  getApiV1AppprofileId: oc
    .route({ method: 'GET', path: '/api/v1/appprofile/{id}', tags: ['AppProfile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(AppProfileResourceSchema),
  putApiV1AppprofileId: oc
    .route({ method: 'PUT', path: '/api/v1/appprofile/{id}', tags: ['AppProfile'] })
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
    .output(AppProfileResourceSchema),
  deleteApiV1AppprofileId: oc
    .route({ method: 'DELETE', path: '/api/v1/appprofile/{id}', tags: ['AppProfile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV1AppprofileSchema: oc
    .route({ method: 'GET', path: '/api/v1/appprofile/schema', tags: ['AppProfile'] })
    .output(AppProfileResourceSchema),
  getLogin: oc.route({ method: 'GET', path: '/login', tags: ['StaticResource'] }),
  postLogin: oc
    .route({ method: 'POST', path: '/login', tags: ['Authentication'] })
    .input(z.object({ returnUrl: z.string().exactOptional() })),
  getLogout: oc.route({ method: 'GET', path: '/logout', tags: ['Authentication'] }),
  getApiV1SystemBackup: oc
    .route({ method: 'GET', path: '/api/v1/system/backup', tags: ['Backup'] })
    .output(z.array(BackupResourceSchema)),
  deleteApiV1SystemBackupId: oc
    .route({ method: 'DELETE', path: '/api/v1/system/backup/{id}', tags: ['Backup'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  postApiV1SystemBackupRestoreId: oc
    .route({ method: 'POST', path: '/api/v1/system/backup/restore/{id}', tags: ['Backup'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  postApiV1SystemBackupRestoreUpload: oc.route({
    method: 'POST',
    path: '/api/v1/system/backup/restore/upload',
    tags: ['Backup'],
  }),
  getApiV1CommandId: oc
    .route({ method: 'GET', path: '/api/v1/command/{id}', tags: ['Command'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(CommandResourceSchema),
  deleteApiV1CommandId: oc
    .route({ method: 'DELETE', path: '/api/v1/command/{id}', tags: ['Command'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV1Command: oc
    .route({ method: 'GET', path: '/api/v1/command', tags: ['Command'] })
    .output(z.array(CommandResourceSchema)),
  postApiV1Command: oc
    .route({ method: 'POST', path: '/api/v1/command', tags: ['Command'] })
    .input(CommandResourceSchema)
    .output(CommandResourceSchema),
  getApiV1CustomfilterId: oc
    .route({ method: 'GET', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(CustomFilterResourceSchema),
  putApiV1CustomfilterId: oc
    .route({ method: 'PUT', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
    .input(
      z.object({
        id: z.string(),
        type: z.string().nullable().exactOptional(),
        label: z.string().nullable().exactOptional(),
        filters: z.array(z.record(z.string(), z.any())).nullable().exactOptional(),
      }),
    )
    .output(CustomFilterResourceSchema),
  deleteApiV1CustomfilterId: oc
    .route({ method: 'DELETE', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV1Customfilter: oc
    .route({ method: 'GET', path: '/api/v1/customfilter', tags: ['CustomFilter'] })
    .output(z.array(CustomFilterResourceSchema)),
  postApiV1Customfilter: oc
    .route({ method: 'POST', path: '/api/v1/customfilter', tags: ['CustomFilter'] })
    .input(CustomFilterResourceSchema)
    .output(CustomFilterResourceSchema),
  getApiV1ConfigDevelopmentId: oc
    .route({ method: 'GET', path: '/api/v1/config/development/{id}', tags: ['DevelopmentConfig'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(DevelopmentConfigResourceSchema),
  putApiV1ConfigDevelopmentId: oc
    .route({ method: 'PUT', path: '/api/v1/config/development/{id}', tags: ['DevelopmentConfig'] })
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
    .output(DevelopmentConfigResourceSchema),
  getApiV1ConfigDevelopment: oc
    .route({ method: 'GET', path: '/api/v1/config/development', tags: ['DevelopmentConfig'] })
    .output(DevelopmentConfigResourceSchema),
  getApiV1DownloadclientId: oc
    .route({ method: 'GET', path: '/api/v1/downloadclient/{id}', tags: ['DownloadClient'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(DownloadClientResourceSchema),
  putApiV1DownloadclientId: oc
    .route({ method: 'PUT', path: '/api/v1/downloadclient/{id}', tags: ['DownloadClient'] })
    .input(
      z.object({
        id: z.string(),
        forceSave: z.stringbool().default(false).exactOptional(),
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
    .output(DownloadClientResourceSchema),
  deleteApiV1DownloadclientId: oc
    .route({ method: 'DELETE', path: '/api/v1/downloadclient/{id}', tags: ['DownloadClient'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV1Downloadclient: oc
    .route({ method: 'GET', path: '/api/v1/downloadclient', tags: ['DownloadClient'] })
    .output(z.array(DownloadClientResourceSchema)),
  postApiV1Downloadclient: oc
    .route({ method: 'POST', path: '/api/v1/downloadclient', tags: ['DownloadClient'] })
    .input(
      z.object({
        forceSave: z.stringbool().default(false).exactOptional(),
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
    .output(DownloadClientResourceSchema),
  putApiV1DownloadclientBulk: oc
    .route({ method: 'PUT', path: '/api/v1/downloadclient/bulk', tags: ['DownloadClient'] })
    .input(DownloadClientBulkResourceSchema)
    .output(DownloadClientResourceSchema),
  deleteApiV1DownloadclientBulk: oc
    .route({ method: 'DELETE', path: '/api/v1/downloadclient/bulk', tags: ['DownloadClient'] })
    .input(DownloadClientBulkResourceSchema),
  getApiV1DownloadclientSchema: oc
    .route({ method: 'GET', path: '/api/v1/downloadclient/schema', tags: ['DownloadClient'] })
    .output(z.array(DownloadClientResourceSchema)),
  postApiV1DownloadclientTest: oc
    .route({ method: 'POST', path: '/api/v1/downloadclient/test', tags: ['DownloadClient'] })
    .input(
      z.object({
        forceTest: z.stringbool().default(false).exactOptional(),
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
    ),
  postApiV1DownloadclientTestall: oc.route({
    method: 'POST',
    path: '/api/v1/downloadclient/testall',
    tags: ['DownloadClient'],
  }),
  postApiV1DownloadclientActionName: oc
    .route({
      method: 'POST',
      path: '/api/v1/downloadclient/action/{name}',
      tags: ['DownloadClient'],
    })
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
    ),
  getApiV1ConfigDownloadclientId: oc
    .route({
      method: 'GET',
      path: '/api/v1/config/downloadclient/{id}',
      tags: ['DownloadClientConfig'],
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(DownloadClientConfigResourceSchema),
  putApiV1ConfigDownloadclientId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/config/downloadclient/{id}',
      tags: ['DownloadClientConfig'],
    })
    .input(z.object({ id: z.string() }))
    .output(DownloadClientConfigResourceSchema),
  getApiV1ConfigDownloadclient: oc
    .route({ method: 'GET', path: '/api/v1/config/downloadclient', tags: ['DownloadClientConfig'] })
    .output(DownloadClientConfigResourceSchema),
  getApiV1Filesystem: oc
    .route({ method: 'GET', path: '/api/v1/filesystem', tags: ['FileSystem'] })
    .input(
      z.object({
        path: z.string().exactOptional(),
        includeFiles: z.stringbool().default(false).exactOptional(),
        allowFoldersWithoutTrailingSlashes: z.stringbool().default(false).exactOptional(),
      }),
    ),
  getApiV1FilesystemType: oc
    .route({ method: 'GET', path: '/api/v1/filesystem/type', tags: ['FileSystem'] })
    .input(z.object({ path: z.string().exactOptional() })),
  getApiV1Health: oc
    .route({ method: 'GET', path: '/api/v1/health', tags: ['Health'] })
    .output(z.array(HealthResourceSchema)),
  getApiV1History: oc
    .route({ method: 'GET', path: '/api/v1/history', tags: ['History'] })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
        eventType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        successful: z.stringbool().exactOptional(),
        downloadId: z.string().exactOptional(),
        indexerIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(HistoryResourcePagingResourceSchema),
  getApiV1HistorySince: oc
    .route({ method: 'GET', path: '/api/v1/history/since', tags: ['History'] })
    .input(
      z.object({
        date: z.iso.datetime({ offset: true }).exactOptional(),
        eventType: HistoryEventTypeSchema.exactOptional(),
      }),
    )
    .output(z.array(HistoryResourceSchema)),
  getApiV1HistoryIndexer: oc
    .route({ method: 'GET', path: '/api/v1/history/indexer', tags: ['History'] })
    .input(
      z.object({
        indexerId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        eventType: HistoryEventTypeSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(HistoryResourceSchema)),
  getApiV1ConfigHostId: oc
    .route({ method: 'GET', path: '/api/v1/config/host/{id}', tags: ['HostConfig'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(HostConfigResourceSchema),
  putApiV1ConfigHostId: oc
    .route({ method: 'PUT', path: '/api/v1/config/host/{id}', tags: ['HostConfig'] })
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
    .output(HostConfigResourceSchema),
  getApiV1ConfigHost: oc
    .route({ method: 'GET', path: '/api/v1/config/host', tags: ['HostConfig'] })
    .output(HostConfigResourceSchema),
  getApiV1IndexerId: oc
    .route({ method: 'GET', path: '/api/v1/indexer/{id}', tags: ['Indexer'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(IndexerResourceSchema),
  putApiV1IndexerId: oc
    .route({ method: 'PUT', path: '/api/v1/indexer/{id}', tags: ['Indexer'] })
    .input(
      z.object({
        id: z.string(),
        forceSave: z.stringbool().default(false).exactOptional(),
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
    .output(IndexerResourceSchema),
  deleteApiV1IndexerId: oc
    .route({ method: 'DELETE', path: '/api/v1/indexer/{id}', tags: ['Indexer'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV1Indexer: oc
    .route({ method: 'GET', path: '/api/v1/indexer', tags: ['Indexer'] })
    .output(z.array(IndexerResourceSchema)),
  postApiV1Indexer: oc
    .route({ method: 'POST', path: '/api/v1/indexer', tags: ['Indexer'] })
    .input(
      z.object({
        forceSave: z.stringbool().default(false).exactOptional(),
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
    .output(IndexerResourceSchema),
  putApiV1IndexerBulk: oc
    .route({ method: 'PUT', path: '/api/v1/indexer/bulk', tags: ['Indexer'] })
    .input(IndexerBulkResourceSchema)
    .output(IndexerResourceSchema),
  deleteApiV1IndexerBulk: oc
    .route({ method: 'DELETE', path: '/api/v1/indexer/bulk', tags: ['Indexer'] })
    .input(IndexerBulkResourceSchema),
  getApiV1IndexerSchema: oc
    .route({ method: 'GET', path: '/api/v1/indexer/schema', tags: ['Indexer'] })
    .output(z.array(IndexerResourceSchema)),
  postApiV1IndexerTest: oc
    .route({ method: 'POST', path: '/api/v1/indexer/test', tags: ['Indexer'] })
    .input(
      z.object({
        forceTest: z.stringbool().default(false).exactOptional(),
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
    ),
  postApiV1IndexerTestall: oc.route({
    method: 'POST',
    path: '/api/v1/indexer/testall',
    tags: ['Indexer'],
  }),
  postApiV1IndexerActionName: oc
    .route({ method: 'POST', path: '/api/v1/indexer/action/{name}', tags: ['Indexer'] })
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
    ),
  getApiV1IndexerCategories: oc
    .route({
      method: 'GET',
      path: '/api/v1/indexer/categories',
      tags: ['IndexerDefaultCategories'],
    })
    .output(z.array(IndexerCategorySchema)),
  getApiV1IndexerproxyId: oc
    .route({ method: 'GET', path: '/api/v1/indexerproxy/{id}', tags: ['IndexerProxy'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(IndexerProxyResourceSchema),
  putApiV1IndexerproxyId: oc
    .route({ method: 'PUT', path: '/api/v1/indexerproxy/{id}', tags: ['IndexerProxy'] })
    .input(
      z.object({
        id: z.string(),
        forceSave: z.stringbool().default(false).exactOptional(),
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
    .output(IndexerProxyResourceSchema),
  deleteApiV1IndexerproxyId: oc
    .route({ method: 'DELETE', path: '/api/v1/indexerproxy/{id}', tags: ['IndexerProxy'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV1Indexerproxy: oc
    .route({ method: 'GET', path: '/api/v1/indexerproxy', tags: ['IndexerProxy'] })
    .output(z.array(IndexerProxyResourceSchema)),
  postApiV1Indexerproxy: oc
    .route({ method: 'POST', path: '/api/v1/indexerproxy', tags: ['IndexerProxy'] })
    .input(
      z.object({
        forceSave: z.stringbool().default(false).exactOptional(),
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
    .output(IndexerProxyResourceSchema),
  getApiV1IndexerproxySchema: oc
    .route({ method: 'GET', path: '/api/v1/indexerproxy/schema', tags: ['IndexerProxy'] })
    .output(z.array(IndexerProxyResourceSchema)),
  postApiV1IndexerproxyTest: oc
    .route({ method: 'POST', path: '/api/v1/indexerproxy/test', tags: ['IndexerProxy'] })
    .input(
      z.object({
        forceTest: z.stringbool().default(false).exactOptional(),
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
    ),
  postApiV1IndexerproxyTestall: oc.route({
    method: 'POST',
    path: '/api/v1/indexerproxy/testall',
    tags: ['IndexerProxy'],
  }),
  postApiV1IndexerproxyActionName: oc
    .route({ method: 'POST', path: '/api/v1/indexerproxy/action/{name}', tags: ['IndexerProxy'] })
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
    ),
  getApiV1Indexerstats: oc
    .route({ method: 'GET', path: '/api/v1/indexerstats', tags: ['IndexerStats'] })
    .input(
      z.object({
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        indexers: z.string().exactOptional(),
        protocols: z.string().exactOptional(),
        tags: z.string().exactOptional(),
      }),
    )
    .output(IndexerStatsResourceSchema),
  getApiV1Indexerstatus: oc
    .route({ method: 'GET', path: '/api/v1/indexerstatus', tags: ['IndexerStatus'] })
    .output(z.array(IndexerStatusResourceSchema)),
  getApiV1Localization: oc.route({
    method: 'GET',
    path: '/api/v1/localization',
    tags: ['Localization'],
  }),
  getApiV1LocalizationOptions: oc
    .route({ method: 'GET', path: '/api/v1/localization/options', tags: ['Localization'] })
    .output(z.array(LocalizationOptionSchema)),
  getApiV1Log: oc
    .route({ method: 'GET', path: '/api/v1/log', tags: ['Log'] })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
        level: z.string().exactOptional(),
      }),
    )
    .output(LogResourcePagingResourceSchema),
  getApiV1LogFile: oc
    .route({ method: 'GET', path: '/api/v1/log/file', tags: ['LogFile'] })
    .output(z.array(LogFileResourceSchema)),
  getApiV1LogFileFilename: oc
    .route({ method: 'GET', path: '/api/v1/log/file/{filename}', tags: ['LogFile'] })
    .input(z.object({ filename: z.string().regex(/[-.a-zA-Z0-9]+?\.txt/) })),
  getApiV1IndexerIdNewznab: oc
    .route({ method: 'GET', path: '/api/v1/indexer/{id}/newznab', tags: ['Newznab'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        t: z.string().exactOptional(),
        q: z.string().exactOptional(),
        cat: z.string().exactOptional(),
        imdbid: z.string().exactOptional(),
        tmdbid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        extended: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        maxsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        rid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        tvmazeid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        traktid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        tvdbid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        doubanid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        season: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        ep: z.string().exactOptional(),
        album: z.string().exactOptional(),
        artist: z.string().exactOptional(),
        label: z.string().exactOptional(),
        track: z.string().exactOptional(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        genre: z.string().exactOptional(),
        author: z.string().exactOptional(),
        title: z.string().exactOptional(),
        publisher: z.string().exactOptional(),
        configured: z.string().exactOptional(),
        source: z.string().exactOptional(),
        host: z.string().exactOptional(),
        server: z.string().exactOptional(),
      }),
    ),
  getIdApi: oc
    .route({ method: 'GET', path: '/{id}/api', tags: ['Newznab'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        t: z.string().exactOptional(),
        q: z.string().exactOptional(),
        cat: z.string().exactOptional(),
        imdbid: z.string().exactOptional(),
        tmdbid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        extended: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        maxsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        rid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        tvmazeid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        traktid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        tvdbid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        doubanid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        season: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        ep: z.string().exactOptional(),
        album: z.string().exactOptional(),
        artist: z.string().exactOptional(),
        label: z.string().exactOptional(),
        track: z.string().exactOptional(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        genre: z.string().exactOptional(),
        author: z.string().exactOptional(),
        title: z.string().exactOptional(),
        publisher: z.string().exactOptional(),
        configured: z.string().exactOptional(),
        source: z.string().exactOptional(),
        host: z.string().exactOptional(),
        server: z.string().exactOptional(),
      }),
    ),
  getApiV1IndexerIdDownload: oc
    .route({ method: 'GET', path: '/api/v1/indexer/{id}/download', tags: ['Newznab'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        link: z.string().exactOptional(),
        file: z.string().exactOptional(),
      }),
    ),
  getIdDownload: oc
    .route({ method: 'GET', path: '/{id}/download', tags: ['Newznab'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        link: z.string().exactOptional(),
        file: z.string().exactOptional(),
      }),
    ),
  getApiV1NotificationId: oc
    .route({ method: 'GET', path: '/api/v1/notification/{id}', tags: ['Notification'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(NotificationResourceSchema),
  putApiV1NotificationId: oc
    .route({ method: 'PUT', path: '/api/v1/notification/{id}', tags: ['Notification'] })
    .input(
      z.object({
        id: z.string(),
        forceSave: z.stringbool().default(false).exactOptional(),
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
    .output(NotificationResourceSchema),
  deleteApiV1NotificationId: oc
    .route({ method: 'DELETE', path: '/api/v1/notification/{id}', tags: ['Notification'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV1Notification: oc
    .route({ method: 'GET', path: '/api/v1/notification', tags: ['Notification'] })
    .output(z.array(NotificationResourceSchema)),
  postApiV1Notification: oc
    .route({ method: 'POST', path: '/api/v1/notification', tags: ['Notification'] })
    .input(
      z.object({
        forceSave: z.stringbool().default(false).exactOptional(),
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
    .output(NotificationResourceSchema),
  getApiV1NotificationSchema: oc
    .route({ method: 'GET', path: '/api/v1/notification/schema', tags: ['Notification'] })
    .output(z.array(NotificationResourceSchema)),
  postApiV1NotificationTest: oc
    .route({ method: 'POST', path: '/api/v1/notification/test', tags: ['Notification'] })
    .input(
      z.object({
        forceTest: z.stringbool().default(false).exactOptional(),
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
    ),
  postApiV1NotificationTestall: oc.route({
    method: 'POST',
    path: '/api/v1/notification/testall',
    tags: ['Notification'],
  }),
  postApiV1NotificationActionName: oc
    .route({ method: 'POST', path: '/api/v1/notification/action/{name}', tags: ['Notification'] })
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
    ),
  getPing: oc.route({ method: 'GET', path: '/ping', tags: ['Ping'] }).output(PingResourceSchema),
  getApiV1Search: oc
    .route({ method: 'GET', path: '/api/v1/search', tags: ['Search'] })
    .input(
      z.object({
        query: z.string().exactOptional(),
        type: z.string().exactOptional(),
        indexerIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        categories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ReleaseResourceSchema)),
  postApiV1Search: oc
    .route({ method: 'POST', path: '/api/v1/search', tags: ['Search'] })
    .input(ReleaseResourceSchema)
    .output(ReleaseResourceSchema),
  postApiV1SearchBulk: oc
    .route({ method: 'POST', path: '/api/v1/search/bulk', tags: ['Search'] })
    .input(z.array(ReleaseResourceSchema))
    .output(ReleaseResourceSchema),
  getContentPath: oc
    .route({ method: 'GET', path: '/content/{path}', tags: ['StaticResource'] })
    .input(z.object({ path: z.string().regex(/^(?!api\/).*/) })),
  get: oc
    .route({ method: 'GET', path: '/', tags: ['StaticResource'] })
    .input(z.object({ path: z.string() })),
  getPath: oc
    .route({ method: 'GET', path: '/{path}', tags: ['StaticResource'] })
    .input(z.object({ path: z.string().regex(/^(?!api\/).*/) })),
  getApiV1SystemStatus: oc
    .route({ method: 'GET', path: '/api/v1/system/status', tags: ['System'] })
    .output(SystemResourceSchema),
  getApiV1SystemRoutes: oc.route({
    method: 'GET',
    path: '/api/v1/system/routes',
    tags: ['System'],
  }),
  getApiV1SystemRoutesDuplicate: oc.route({
    method: 'GET',
    path: '/api/v1/system/routes/duplicate',
    tags: ['System'],
  }),
  postApiV1SystemShutdown: oc.route({
    method: 'POST',
    path: '/api/v1/system/shutdown',
    tags: ['System'],
  }),
  postApiV1SystemRestart: oc.route({
    method: 'POST',
    path: '/api/v1/system/restart',
    tags: ['System'],
  }),
  getApiV1TagId: oc
    .route({ method: 'GET', path: '/api/v1/tag/{id}', tags: ['Tag'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(TagResourceSchema),
  putApiV1TagId: oc
    .route({ method: 'PUT', path: '/api/v1/tag/{id}', tags: ['Tag'] })
    .input(z.object({ id: z.string(), label: z.string().nullable().exactOptional() }))
    .output(TagResourceSchema),
  deleteApiV1TagId: oc
    .route({ method: 'DELETE', path: '/api/v1/tag/{id}', tags: ['Tag'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV1Tag: oc
    .route({ method: 'GET', path: '/api/v1/tag', tags: ['Tag'] })
    .output(z.array(TagResourceSchema)),
  postApiV1Tag: oc
    .route({ method: 'POST', path: '/api/v1/tag', tags: ['Tag'] })
    .input(TagResourceSchema)
    .output(TagResourceSchema),
  getApiV1TagDetailId: oc
    .route({ method: 'GET', path: '/api/v1/tag/detail/{id}', tags: ['TagDetails'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(TagDetailsResourceSchema),
  getApiV1TagDetail: oc
    .route({ method: 'GET', path: '/api/v1/tag/detail', tags: ['TagDetails'] })
    .output(z.array(TagDetailsResourceSchema)),
  getApiV1SystemTask: oc
    .route({ method: 'GET', path: '/api/v1/system/task', tags: ['Task'] })
    .output(z.array(TaskResourceSchema)),
  getApiV1SystemTaskId: oc
    .route({ method: 'GET', path: '/api/v1/system/task/{id}', tags: ['Task'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(TaskResourceSchema),
  getApiV1ConfigUiId: oc
    .route({ method: 'GET', path: '/api/v1/config/ui/{id}', tags: ['UiConfig'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(UiConfigResourceSchema),
  putApiV1ConfigUiId: oc
    .route({ method: 'PUT', path: '/api/v1/config/ui/{id}', tags: ['UiConfig'] })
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
    .output(UiConfigResourceSchema),
  getApiV1ConfigUi: oc
    .route({ method: 'GET', path: '/api/v1/config/ui', tags: ['UiConfig'] })
    .output(UiConfigResourceSchema),
  getApiV1Update: oc
    .route({ method: 'GET', path: '/api/v1/update', tags: ['Update'] })
    .output(z.array(UpdateResourceSchema)),
  getApiV1LogFileUpdate: oc
    .route({ method: 'GET', path: '/api/v1/log/file/update', tags: ['UpdateLogFile'] })
    .output(z.array(LogFileResourceSchema)),
  getApiV1LogFileUpdateFilename: oc
    .route({ method: 'GET', path: '/api/v1/log/file/update/{filename}', tags: ['UpdateLogFile'] })
    .input(z.object({ filename: z.string().regex(/[-.a-zA-Z0-9]+?\.txt/) })),
}
