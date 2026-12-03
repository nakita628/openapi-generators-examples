import { os } from '@orpc/server'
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

export const getApi = os
  .route({ method: 'GET', path: '/api', tags: ['ApiInfo'] })
  .output(ApiInfoResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ApplicationsId = os
  .route({ method: 'GET', path: '/api/v1/applications/{id}', tags: ['Application'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ApplicationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ApplicationsId = os
  .route({ method: 'PUT', path: '/api/v1/applications/{id}', tags: ['Application'] })
  .input(
    v.object({
      id: v.string(),
      forceSave: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ApplicationsId = os
  .route({ method: 'DELETE', path: '/api/v1/applications/{id}', tags: ['Application'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Applications = os
  .route({ method: 'GET', path: '/api/v1/applications', tags: ['Application'] })
  .output(v.array(ApplicationResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Applications = os
  .route({ method: 'POST', path: '/api/v1/applications', tags: ['Application'] })
  .input(
    v.object({
      forceSave: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .output(v.array(ApplicationResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ApplicationsTest = os
  .route({ method: 'POST', path: '/api/v1/applications/test', tags: ['Application'] })
  .input(
    v.object({
      forceTest: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ApplicationsTestall = os
  .route({ method: 'POST', path: '/api/v1/applications/testall', tags: ['Application'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ApplicationsActionName = os
  .route({ method: 'POST', path: '/api/v1/applications/action/{name}', tags: ['Application'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Appprofile = os
  .route({ method: 'GET', path: '/api/v1/appprofile', tags: ['AppProfile'] })
  .output(v.array(AppProfileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Appprofile = os
  .route({ method: 'POST', path: '/api/v1/appprofile', tags: ['AppProfile'] })
  .input(AppProfileResourceSchema)
  .output(AppProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppprofileId = os
  .route({ method: 'GET', path: '/api/v1/appprofile/{id}', tags: ['AppProfile'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(AppProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AppprofileId = os
  .route({ method: 'PUT', path: '/api/v1/appprofile/{id}', tags: ['AppProfile'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AppprofileId = os
  .route({ method: 'DELETE', path: '/api/v1/appprofile/{id}', tags: ['AppProfile'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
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
  .output(v.array(BackupResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SystemBackupId = os
  .route({ method: 'DELETE', path: '/api/v1/system/backup/{id}', tags: ['Backup'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SystemBackupRestoreId = os
  .route({ method: 'POST', path: '/api/v1/system/backup/restore/{id}', tags: ['Backup'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(CommandResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CommandId = os
  .route({ method: 'DELETE', path: '/api/v1/command/{id}', tags: ['Command'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Command = os
  .route({ method: 'GET', path: '/api/v1/command', tags: ['Command'] })
  .output(v.array(CommandResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Command = os
  .route({ method: 'POST', path: '/api/v1/command', tags: ['Command'] })
  .input(CommandResourceSchema)
  .output(CommandResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CustomfilterId = os
  .route({ method: 'GET', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(CustomFilterResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1CustomfilterId = os
  .route({ method: 'PUT', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
  .input(
    v.object({
      id: v.string(),
      type: v.optional(v.nullable(v.string())),
      label: v.optional(v.nullable(v.string())),
      filters: v.optional(v.nullable(v.array(v.record(v.string(), v.any())))),
    }),
  )
  .output(CustomFilterResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CustomfilterId = os
  .route({ method: 'DELETE', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Customfilter = os
  .route({ method: 'GET', path: '/api/v1/customfilter', tags: ['CustomFilter'] })
  .output(v.array(CustomFilterResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Customfilter = os
  .route({ method: 'POST', path: '/api/v1/customfilter', tags: ['CustomFilter'] })
  .input(CustomFilterResourceSchema)
  .output(CustomFilterResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigDevelopmentId = os
  .route({ method: 'GET', path: '/api/v1/config/development/{id}', tags: ['DevelopmentConfig'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(DevelopmentConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ConfigDevelopmentId = os
  .route({ method: 'PUT', path: '/api/v1/config/development/{id}', tags: ['DevelopmentConfig'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigDevelopment = os
  .route({ method: 'GET', path: '/api/v1/config/development', tags: ['DevelopmentConfig'] })
  .output(DevelopmentConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DownloadclientId = os
  .route({ method: 'GET', path: '/api/v1/downloadclient/{id}', tags: ['DownloadClient'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(DownloadClientResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DownloadclientId = os
  .route({ method: 'PUT', path: '/api/v1/downloadclient/{id}', tags: ['DownloadClient'] })
  .input(
    v.object({
      id: v.string(),
      forceSave: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DownloadclientId = os
  .route({ method: 'DELETE', path: '/api/v1/downloadclient/{id}', tags: ['DownloadClient'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Downloadclient = os
  .route({ method: 'GET', path: '/api/v1/downloadclient', tags: ['DownloadClient'] })
  .output(v.array(DownloadClientResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Downloadclient = os
  .route({ method: 'POST', path: '/api/v1/downloadclient', tags: ['DownloadClient'] })
  .input(
    v.object({
      forceSave: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .output(v.array(DownloadClientResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DownloadclientTest = os
  .route({ method: 'POST', path: '/api/v1/downloadclient/test', tags: ['DownloadClient'] })
  .input(
    v.object({
      forceTest: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DownloadclientTestall = os
  .route({ method: 'POST', path: '/api/v1/downloadclient/testall', tags: ['DownloadClient'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DownloadclientActionName = os
  .route({ method: 'POST', path: '/api/v1/downloadclient/action/{name}', tags: ['DownloadClient'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigDownloadclientId = os
  .route({
    method: 'GET',
    path: '/api/v1/config/downloadclient/{id}',
    tags: ['DownloadClientConfig'],
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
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
  .input(v.object({ id: v.string() }))
  .output(DownloadClientConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigDownloadclient = os
  .route({ method: 'GET', path: '/api/v1/config/downloadclient', tags: ['DownloadClientConfig'] })
  .output(DownloadClientConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Filesystem = os
  .route({ method: 'GET', path: '/api/v1/filesystem', tags: ['FileSystem'] })
  .input(
    v.object({
      path: v.optional(v.string()),
      includeFiles: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      allowFoldersWithoutTrailingSlashes: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1FilesystemType = os
  .route({ method: 'GET', path: '/api/v1/filesystem/type', tags: ['FileSystem'] })
  .input(v.object({ path: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Health = os
  .route({ method: 'GET', path: '/api/v1/health', tags: ['Health'] })
  .output(v.array(HealthResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1History = os
  .route({ method: 'GET', path: '/api/v1/history', tags: ['History'] })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      sortKey: v.optional(v.string()),
      sortDirection: v.optional(SortDirectionSchema),
      eventType: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
      ),
      successful: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      downloadId: v.optional(v.string()),
      indexerIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
      ),
    }),
  )
  .output(HistoryResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1HistorySince = os
  .route({ method: 'GET', path: '/api/v1/history/since', tags: ['History'] })
  .input(
    v.object({
      date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      eventType: v.optional(HistoryEventTypeSchema),
    }),
  )
  .output(v.array(HistoryResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1HistoryIndexer = os
  .route({ method: 'GET', path: '/api/v1/history/indexer', tags: ['History'] })
  .input(
    v.object({
      indexerId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      eventType: v.optional(HistoryEventTypeSchema),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(HistoryResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigHostId = os
  .route({ method: 'GET', path: '/api/v1/config/host/{id}', tags: ['HostConfig'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(HostConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ConfigHostId = os
  .route({ method: 'PUT', path: '/api/v1/config/host/{id}', tags: ['HostConfig'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigHost = os
  .route({ method: 'GET', path: '/api/v1/config/host', tags: ['HostConfig'] })
  .output(HostConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1IndexerId = os
  .route({ method: 'GET', path: '/api/v1/indexer/{id}', tags: ['Indexer'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(IndexerResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1IndexerId = os
  .route({ method: 'PUT', path: '/api/v1/indexer/{id}', tags: ['Indexer'] })
  .input(
    v.object({
      id: v.string(),
      forceSave: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1IndexerId = os
  .route({ method: 'DELETE', path: '/api/v1/indexer/{id}', tags: ['Indexer'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Indexer = os
  .route({ method: 'GET', path: '/api/v1/indexer', tags: ['Indexer'] })
  .output(v.array(IndexerResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Indexer = os
  .route({ method: 'POST', path: '/api/v1/indexer', tags: ['Indexer'] })
  .input(
    v.object({
      forceSave: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .output(v.array(IndexerResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IndexerTest = os
  .route({ method: 'POST', path: '/api/v1/indexer/test', tags: ['Indexer'] })
  .input(
    v.object({
      forceTest: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IndexerTestall = os
  .route({ method: 'POST', path: '/api/v1/indexer/testall', tags: ['Indexer'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IndexerActionName = os
  .route({ method: 'POST', path: '/api/v1/indexer/action/{name}', tags: ['Indexer'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1IndexerCategories = os
  .route({ method: 'GET', path: '/api/v1/indexer/categories', tags: ['IndexerDefaultCategories'] })
  .output(v.array(IndexerCategorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1IndexerproxyId = os
  .route({ method: 'GET', path: '/api/v1/indexerproxy/{id}', tags: ['IndexerProxy'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(IndexerProxyResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1IndexerproxyId = os
  .route({ method: 'PUT', path: '/api/v1/indexerproxy/{id}', tags: ['IndexerProxy'] })
  .input(
    v.object({
      id: v.string(),
      forceSave: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1IndexerproxyId = os
  .route({ method: 'DELETE', path: '/api/v1/indexerproxy/{id}', tags: ['IndexerProxy'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Indexerproxy = os
  .route({ method: 'GET', path: '/api/v1/indexerproxy', tags: ['IndexerProxy'] })
  .output(v.array(IndexerProxyResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Indexerproxy = os
  .route({ method: 'POST', path: '/api/v1/indexerproxy', tags: ['IndexerProxy'] })
  .input(
    v.object({
      forceSave: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1IndexerproxySchema = os
  .route({ method: 'GET', path: '/api/v1/indexerproxy/schema', tags: ['IndexerProxy'] })
  .output(v.array(IndexerProxyResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IndexerproxyTest = os
  .route({ method: 'POST', path: '/api/v1/indexerproxy/test', tags: ['IndexerProxy'] })
  .input(
    v.object({
      forceTest: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IndexerproxyTestall = os
  .route({ method: 'POST', path: '/api/v1/indexerproxy/testall', tags: ['IndexerProxy'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IndexerproxyActionName = os
  .route({ method: 'POST', path: '/api/v1/indexerproxy/action/{name}', tags: ['IndexerProxy'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Indexerstats = os
  .route({ method: 'GET', path: '/api/v1/indexerstats', tags: ['IndexerStats'] })
  .input(
    v.object({
      startDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      endDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      indexers: v.optional(v.string()),
      protocols: v.optional(v.string()),
      tags: v.optional(v.string()),
    }),
  )
  .output(IndexerStatsResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Indexerstatus = os
  .route({ method: 'GET', path: '/api/v1/indexerstatus', tags: ['IndexerStatus'] })
  .output(v.array(IndexerStatusResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Localization = os
  .route({ method: 'GET', path: '/api/v1/localization', tags: ['Localization'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LocalizationOptions = os
  .route({ method: 'GET', path: '/api/v1/localization/options', tags: ['Localization'] })
  .output(v.array(LocalizationOptionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Log = os
  .route({ method: 'GET', path: '/api/v1/log', tags: ['Log'] })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      sortKey: v.optional(v.string()),
      sortDirection: v.optional(SortDirectionSchema),
      level: v.optional(v.string()),
    }),
  )
  .output(LogResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LogFile = os
  .route({ method: 'GET', path: '/api/v1/log/file', tags: ['LogFile'] })
  .output(v.array(LogFileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LogFileFilename = os
  .route({ method: 'GET', path: '/api/v1/log/file/{filename}', tags: ['LogFile'] })
  .input(v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1IndexerIdNewznab = os
  .route({ method: 'GET', path: '/api/v1/indexer/{id}/newznab', tags: ['Newznab'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      t: v.optional(v.string()),
      q: v.optional(v.string()),
      cat: v.optional(v.string()),
      imdbid: v.optional(v.string()),
      tmdbid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      extended: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      minage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      maxage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      minsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      maxsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      rid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      tvmazeid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      traktid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      tvdbid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      doubanid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      season: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      ep: v.optional(v.string()),
      album: v.optional(v.string()),
      artist: v.optional(v.string()),
      label: v.optional(v.string()),
      track: v.optional(v.string()),
      year: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1IndexerIdDownload = os
  .route({ method: 'GET', path: '/api/v1/indexer/{id}/download', tags: ['Newznab'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      link: v.optional(v.string()),
      file: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1NotificationId = os
  .route({ method: 'GET', path: '/api/v1/notification/{id}', tags: ['Notification'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(NotificationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1NotificationId = os
  .route({ method: 'PUT', path: '/api/v1/notification/{id}', tags: ['Notification'] })
  .input(
    v.object({
      id: v.string(),
      forceSave: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1NotificationId = os
  .route({ method: 'DELETE', path: '/api/v1/notification/{id}', tags: ['Notification'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Notification = os
  .route({ method: 'GET', path: '/api/v1/notification', tags: ['Notification'] })
  .output(v.array(NotificationResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Notification = os
  .route({ method: 'POST', path: '/api/v1/notification', tags: ['Notification'] })
  .input(
    v.object({
      forceSave: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1NotificationSchema = os
  .route({ method: 'GET', path: '/api/v1/notification/schema', tags: ['Notification'] })
  .output(v.array(NotificationResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1NotificationTest = os
  .route({ method: 'POST', path: '/api/v1/notification/test', tags: ['Notification'] })
  .input(
    v.object({
      forceTest: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1NotificationTestall = os
  .route({ method: 'POST', path: '/api/v1/notification/testall', tags: ['Notification'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1NotificationActionName = os
  .route({ method: 'POST', path: '/api/v1/notification/action/{name}', tags: ['Notification'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Search = os
  .route({ method: 'GET', path: '/api/v1/search', tags: ['Search'] })
  .input(
    v.object({
      query: v.optional(v.string()),
      type: v.optional(v.string()),
      indexerIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
      ),
      categories: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(ReleaseResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Search = os
  .route({ method: 'POST', path: '/api/v1/search', tags: ['Search'] })
  .input(ReleaseResourceSchema)
  .output(ReleaseResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SearchBulk = os
  .route({ method: 'POST', path: '/api/v1/search/bulk', tags: ['Search'] })
  .input(v.array(ReleaseResourceSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(TagResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1TagId = os
  .route({ method: 'PUT', path: '/api/v1/tag/{id}', tags: ['Tag'] })
  .input(v.object({ id: v.string(), label: v.optional(v.nullable(v.string())) }))
  .output(TagResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TagId = os
  .route({ method: 'DELETE', path: '/api/v1/tag/{id}', tags: ['Tag'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Tag = os
  .route({ method: 'GET', path: '/api/v1/tag', tags: ['Tag'] })
  .output(v.array(TagResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Tag = os
  .route({ method: 'POST', path: '/api/v1/tag', tags: ['Tag'] })
  .input(TagResourceSchema)
  .output(TagResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TagDetailId = os
  .route({ method: 'GET', path: '/api/v1/tag/detail/{id}', tags: ['TagDetails'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(TagDetailsResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TagDetail = os
  .route({ method: 'GET', path: '/api/v1/tag/detail', tags: ['TagDetails'] })
  .output(v.array(TagDetailsResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SystemTask = os
  .route({ method: 'GET', path: '/api/v1/system/task', tags: ['Task'] })
  .output(v.array(TaskResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SystemTaskId = os
  .route({ method: 'GET', path: '/api/v1/system/task/{id}', tags: ['Task'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(TaskResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigUiId = os
  .route({ method: 'GET', path: '/api/v1/config/ui/{id}', tags: ['UiConfig'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(UiConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ConfigUiId = os
  .route({ method: 'PUT', path: '/api/v1/config/ui/{id}', tags: ['UiConfig'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigUi = os
  .route({ method: 'GET', path: '/api/v1/config/ui', tags: ['UiConfig'] })
  .output(UiConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Update = os
  .route({ method: 'GET', path: '/api/v1/update', tags: ['Update'] })
  .output(v.array(UpdateResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LogFileUpdate = os
  .route({ method: 'GET', path: '/api/v1/log/file/update', tags: ['UpdateLogFile'] })
  .output(v.array(LogFileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LogFileUpdateFilename = os
  .route({ method: 'GET', path: '/api/v1/log/file/update/{filename}', tags: ['UpdateLogFile'] })
  .input(v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
