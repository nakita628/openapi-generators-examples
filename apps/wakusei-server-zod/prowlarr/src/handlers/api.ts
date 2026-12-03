import { os } from '@orpc/server'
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

export const getApi = os
  .route({ method: 'GET', path: '/api', tags: ['ApiInfo'] })
  .output(ApiInfoResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ApplicationsId = os
  .route({ method: 'GET', path: '/api/v1/applications/{id}', tags: ['Application'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(ApplicationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ApplicationsId = os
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
  .output(ApplicationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ApplicationsId = os
  .route({ method: 'DELETE', path: '/api/v1/applications/{id}', tags: ['Application'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Applications = os
  .route({ method: 'GET', path: '/api/v1/applications', tags: ['Application'] })
  .output(z.array(ApplicationResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Applications = os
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
  .output(ApplicationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ApplicationsBulk = os
  .route({ method: 'PUT', path: '/api/v1/applications/bulk', tags: ['Application'] })
  .input(ApplicationBulkResourceSchema)
  .output(ApplicationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ApplicationsBulk = os
  .route({ method: 'DELETE', path: '/api/v1/applications/bulk', tags: ['Application'] })
  .input(ApplicationBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ApplicationsSchema = os
  .route({ method: 'GET', path: '/api/v1/applications/schema', tags: ['Application'] })
  .output(z.array(ApplicationResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ApplicationsTest = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ApplicationsTestall = os
  .route({ method: 'POST', path: '/api/v1/applications/testall', tags: ['Application'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ApplicationsActionName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Appprofile = os
  .route({ method: 'GET', path: '/api/v1/appprofile', tags: ['AppProfile'] })
  .output(z.array(AppProfileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Appprofile = os
  .route({ method: 'POST', path: '/api/v1/appprofile', tags: ['AppProfile'] })
  .input(AppProfileResourceSchema)
  .output(AppProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppprofileId = os
  .route({ method: 'GET', path: '/api/v1/appprofile/{id}', tags: ['AppProfile'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(AppProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AppprofileId = os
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
  .output(AppProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AppprofileId = os
  .route({ method: 'DELETE', path: '/api/v1/appprofile/{id}', tags: ['AppProfile'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppprofileSchema = os
  .route({ method: 'GET', path: '/api/v1/appprofile/schema', tags: ['AppProfile'] })
  .output(AppProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SystemBackup = os
  .route({ method: 'GET', path: '/api/v1/system/backup', tags: ['Backup'] })
  .output(z.array(BackupResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SystemBackupId = os
  .route({ method: 'DELETE', path: '/api/v1/system/backup/{id}', tags: ['Backup'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SystemBackupRestoreId = os
  .route({ method: 'POST', path: '/api/v1/system/backup/restore/{id}', tags: ['Backup'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SystemBackupRestoreUpload = os
  .route({ method: 'POST', path: '/api/v1/system/backup/restore/upload', tags: ['Backup'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CommandId = os
  .route({ method: 'GET', path: '/api/v1/command/{id}', tags: ['Command'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(CommandResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CommandId = os
  .route({ method: 'DELETE', path: '/api/v1/command/{id}', tags: ['Command'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Command = os
  .route({ method: 'GET', path: '/api/v1/command', tags: ['Command'] })
  .output(z.array(CommandResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Command = os
  .route({ method: 'POST', path: '/api/v1/command', tags: ['Command'] })
  .input(CommandResourceSchema)
  .output(CommandResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CustomfilterId = os
  .route({ method: 'GET', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(CustomFilterResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1CustomfilterId = os
  .route({ method: 'PUT', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
  .input(
    z.object({
      id: z.string(),
      type: z.string().nullable().exactOptional(),
      label: z.string().nullable().exactOptional(),
      filters: z.array(z.record(z.string(), z.any())).nullable().exactOptional(),
    }),
  )
  .output(CustomFilterResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CustomfilterId = os
  .route({ method: 'DELETE', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Customfilter = os
  .route({ method: 'GET', path: '/api/v1/customfilter', tags: ['CustomFilter'] })
  .output(z.array(CustomFilterResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Customfilter = os
  .route({ method: 'POST', path: '/api/v1/customfilter', tags: ['CustomFilter'] })
  .input(CustomFilterResourceSchema)
  .output(CustomFilterResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigDevelopmentId = os
  .route({ method: 'GET', path: '/api/v1/config/development/{id}', tags: ['DevelopmentConfig'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(DevelopmentConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ConfigDevelopmentId = os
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
  .output(DevelopmentConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigDevelopment = os
  .route({ method: 'GET', path: '/api/v1/config/development', tags: ['DevelopmentConfig'] })
  .output(DevelopmentConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DownloadclientId = os
  .route({ method: 'GET', path: '/api/v1/downloadclient/{id}', tags: ['DownloadClient'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(DownloadClientResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DownloadclientId = os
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
  .output(DownloadClientResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DownloadclientId = os
  .route({ method: 'DELETE', path: '/api/v1/downloadclient/{id}', tags: ['DownloadClient'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Downloadclient = os
  .route({ method: 'GET', path: '/api/v1/downloadclient', tags: ['DownloadClient'] })
  .output(z.array(DownloadClientResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Downloadclient = os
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
  .output(DownloadClientResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DownloadclientBulk = os
  .route({ method: 'PUT', path: '/api/v1/downloadclient/bulk', tags: ['DownloadClient'] })
  .input(DownloadClientBulkResourceSchema)
  .output(DownloadClientResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DownloadclientBulk = os
  .route({ method: 'DELETE', path: '/api/v1/downloadclient/bulk', tags: ['DownloadClient'] })
  .input(DownloadClientBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DownloadclientSchema = os
  .route({ method: 'GET', path: '/api/v1/downloadclient/schema', tags: ['DownloadClient'] })
  .output(z.array(DownloadClientResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DownloadclientTest = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DownloadclientTestall = os
  .route({ method: 'POST', path: '/api/v1/downloadclient/testall', tags: ['DownloadClient'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DownloadclientActionName = os
  .route({ method: 'POST', path: '/api/v1/downloadclient/action/{name}', tags: ['DownloadClient'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigDownloadclientId = os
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
  .output(DownloadClientConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ConfigDownloadclientId = os
  .route({
    method: 'PUT',
    path: '/api/v1/config/downloadclient/{id}',
    tags: ['DownloadClientConfig'],
  })
  .input(z.object({ id: z.string() }))
  .output(DownloadClientConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigDownloadclient = os
  .route({ method: 'GET', path: '/api/v1/config/downloadclient', tags: ['DownloadClientConfig'] })
  .output(DownloadClientConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Filesystem = os
  .route({ method: 'GET', path: '/api/v1/filesystem', tags: ['FileSystem'] })
  .input(
    z.object({
      path: z.string().exactOptional(),
      includeFiles: z.stringbool().default(false).exactOptional(),
      allowFoldersWithoutTrailingSlashes: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1FilesystemType = os
  .route({ method: 'GET', path: '/api/v1/filesystem/type', tags: ['FileSystem'] })
  .input(z.object({ path: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Health = os
  .route({ method: 'GET', path: '/api/v1/health', tags: ['Health'] })
  .output(z.array(HealthResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1History = os
  .route({ method: 'GET', path: '/api/v1/history', tags: ['History'] })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(HistoryResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1HistorySince = os
  .route({ method: 'GET', path: '/api/v1/history/since', tags: ['History'] })
  .input(
    z.object({
      date: z.iso.datetime({ offset: true }).exactOptional(),
      eventType: HistoryEventTypeSchema.exactOptional(),
    }),
  )
  .output(z.array(HistoryResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1HistoryIndexer = os
  .route({ method: 'GET', path: '/api/v1/history/indexer', tags: ['History'] })
  .input(
    z.object({
      indexerId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      eventType: HistoryEventTypeSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(HistoryResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigHostId = os
  .route({ method: 'GET', path: '/api/v1/config/host/{id}', tags: ['HostConfig'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(HostConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ConfigHostId = os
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
  .output(HostConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigHost = os
  .route({ method: 'GET', path: '/api/v1/config/host', tags: ['HostConfig'] })
  .output(HostConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1IndexerId = os
  .route({ method: 'GET', path: '/api/v1/indexer/{id}', tags: ['Indexer'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(IndexerResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1IndexerId = os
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
  .output(IndexerResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1IndexerId = os
  .route({ method: 'DELETE', path: '/api/v1/indexer/{id}', tags: ['Indexer'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Indexer = os
  .route({ method: 'GET', path: '/api/v1/indexer', tags: ['Indexer'] })
  .output(z.array(IndexerResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Indexer = os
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
  .output(IndexerResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1IndexerBulk = os
  .route({ method: 'PUT', path: '/api/v1/indexer/bulk', tags: ['Indexer'] })
  .input(IndexerBulkResourceSchema)
  .output(IndexerResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1IndexerBulk = os
  .route({ method: 'DELETE', path: '/api/v1/indexer/bulk', tags: ['Indexer'] })
  .input(IndexerBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1IndexerSchema = os
  .route({ method: 'GET', path: '/api/v1/indexer/schema', tags: ['Indexer'] })
  .output(z.array(IndexerResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IndexerTest = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IndexerTestall = os
  .route({ method: 'POST', path: '/api/v1/indexer/testall', tags: ['Indexer'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IndexerActionName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1IndexerCategories = os
  .route({ method: 'GET', path: '/api/v1/indexer/categories', tags: ['IndexerDefaultCategories'] })
  .output(z.array(IndexerCategorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1IndexerproxyId = os
  .route({ method: 'GET', path: '/api/v1/indexerproxy/{id}', tags: ['IndexerProxy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(IndexerProxyResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1IndexerproxyId = os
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
  .output(IndexerProxyResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1IndexerproxyId = os
  .route({ method: 'DELETE', path: '/api/v1/indexerproxy/{id}', tags: ['IndexerProxy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Indexerproxy = os
  .route({ method: 'GET', path: '/api/v1/indexerproxy', tags: ['IndexerProxy'] })
  .output(z.array(IndexerProxyResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Indexerproxy = os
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
  .output(IndexerProxyResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1IndexerproxySchema = os
  .route({ method: 'GET', path: '/api/v1/indexerproxy/schema', tags: ['IndexerProxy'] })
  .output(z.array(IndexerProxyResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IndexerproxyTest = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IndexerproxyTestall = os
  .route({ method: 'POST', path: '/api/v1/indexerproxy/testall', tags: ['IndexerProxy'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IndexerproxyActionName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Indexerstats = os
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
  .output(IndexerStatsResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Indexerstatus = os
  .route({ method: 'GET', path: '/api/v1/indexerstatus', tags: ['IndexerStatus'] })
  .output(z.array(IndexerStatusResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Localization = os
  .route({ method: 'GET', path: '/api/v1/localization', tags: ['Localization'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LocalizationOptions = os
  .route({ method: 'GET', path: '/api/v1/localization/options', tags: ['Localization'] })
  .output(z.array(LocalizationOptionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Log = os
  .route({ method: 'GET', path: '/api/v1/log', tags: ['Log'] })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      sortKey: z.string().exactOptional(),
      sortDirection: SortDirectionSchema.exactOptional(),
      level: z.string().exactOptional(),
    }),
  )
  .output(LogResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LogFile = os
  .route({ method: 'GET', path: '/api/v1/log/file', tags: ['LogFile'] })
  .output(z.array(LogFileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LogFileFilename = os
  .route({ method: 'GET', path: '/api/v1/log/file/{filename}', tags: ['LogFile'] })
  .input(z.object({ filename: z.string().regex(/[-.a-zA-Z0-9]+?\.txt/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1IndexerIdNewznab = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      extended: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      minage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      maxage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      minsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      maxsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      rid: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      tvmazeid: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      traktid: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      tvdbid: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      doubanid: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      season: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1IndexerIdDownload = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1NotificationId = os
  .route({ method: 'GET', path: '/api/v1/notification/{id}', tags: ['Notification'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(NotificationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1NotificationId = os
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
  .output(NotificationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1NotificationId = os
  .route({ method: 'DELETE', path: '/api/v1/notification/{id}', tags: ['Notification'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Notification = os
  .route({ method: 'GET', path: '/api/v1/notification', tags: ['Notification'] })
  .output(z.array(NotificationResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Notification = os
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
  .output(NotificationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1NotificationSchema = os
  .route({ method: 'GET', path: '/api/v1/notification/schema', tags: ['Notification'] })
  .output(z.array(NotificationResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1NotificationTest = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1NotificationTestall = os
  .route({ method: 'POST', path: '/api/v1/notification/testall', tags: ['Notification'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1NotificationActionName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Search = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ReleaseResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Search = os
  .route({ method: 'POST', path: '/api/v1/search', tags: ['Search'] })
  .input(ReleaseResourceSchema)
  .output(ReleaseResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SearchBulk = os
  .route({ method: 'POST', path: '/api/v1/search/bulk', tags: ['Search'] })
  .input(z.array(ReleaseResourceSchema))
  .output(ReleaseResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SystemStatus = os
  .route({ method: 'GET', path: '/api/v1/system/status', tags: ['System'] })
  .output(SystemResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SystemRoutes = os
  .route({ method: 'GET', path: '/api/v1/system/routes', tags: ['System'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SystemRoutesDuplicate = os
  .route({ method: 'GET', path: '/api/v1/system/routes/duplicate', tags: ['System'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SystemShutdown = os
  .route({ method: 'POST', path: '/api/v1/system/shutdown', tags: ['System'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SystemRestart = os
  .route({ method: 'POST', path: '/api/v1/system/restart', tags: ['System'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TagId = os
  .route({ method: 'GET', path: '/api/v1/tag/{id}', tags: ['Tag'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(TagResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1TagId = os
  .route({ method: 'PUT', path: '/api/v1/tag/{id}', tags: ['Tag'] })
  .input(z.object({ id: z.string(), label: z.string().nullable().exactOptional() }))
  .output(TagResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TagId = os
  .route({ method: 'DELETE', path: '/api/v1/tag/{id}', tags: ['Tag'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Tag = os
  .route({ method: 'GET', path: '/api/v1/tag', tags: ['Tag'] })
  .output(z.array(TagResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Tag = os
  .route({ method: 'POST', path: '/api/v1/tag', tags: ['Tag'] })
  .input(TagResourceSchema)
  .output(TagResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TagDetailId = os
  .route({ method: 'GET', path: '/api/v1/tag/detail/{id}', tags: ['TagDetails'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(TagDetailsResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TagDetail = os
  .route({ method: 'GET', path: '/api/v1/tag/detail', tags: ['TagDetails'] })
  .output(z.array(TagDetailsResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SystemTask = os
  .route({ method: 'GET', path: '/api/v1/system/task', tags: ['Task'] })
  .output(z.array(TaskResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SystemTaskId = os
  .route({ method: 'GET', path: '/api/v1/system/task/{id}', tags: ['Task'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(TaskResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigUiId = os
  .route({ method: 'GET', path: '/api/v1/config/ui/{id}', tags: ['UiConfig'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(UiConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ConfigUiId = os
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
  .output(UiConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigUi = os
  .route({ method: 'GET', path: '/api/v1/config/ui', tags: ['UiConfig'] })
  .output(UiConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Update = os
  .route({ method: 'GET', path: '/api/v1/update', tags: ['Update'] })
  .output(z.array(UpdateResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LogFileUpdate = os
  .route({ method: 'GET', path: '/api/v1/log/file/update', tags: ['UpdateLogFile'] })
  .output(z.array(LogFileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LogFileUpdateFilename = os
  .route({ method: 'GET', path: '/api/v1/log/file/update/{filename}', tags: ['UpdateLogFile'] })
  .input(z.object({ filename: z.string().regex(/[-.a-zA-Z0-9]+?\.txt/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
