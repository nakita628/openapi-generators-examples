import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(ApplicationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ApplicationsId = os
  .route({ method: 'PUT', path: '/api/v1/applications/{id}', tags: ['Application'] })
  .input(
    type({
      id: type('string'),
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': type('string | null'),
      'fields?': type(type(FieldSchema).array()).or('null'),
      'implementationName?': type('string | null'),
      'implementation?': type('string | null'),
      'configContract?': type('string | null'),
      'infoLink?': type('string | null'),
      'message?': ProviderMessageSchema,
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'presets?': type(type(ApplicationResourceSchema).array()).or('null'),
      'syncLevel?': ApplicationSyncLevelSchema,
      'testCommand?': type('string | null'),
    }),
  )
  .output(ApplicationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ApplicationsId = os
  .route({ method: 'DELETE', path: '/api/v1/applications/{id}', tags: ['Application'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Applications = os
  .route({ method: 'GET', path: '/api/v1/applications', tags: ['Application'] })
  .output(type(ApplicationResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Applications = os
  .route({ method: 'POST', path: '/api/v1/applications', tags: ['Application'] })
  .input(
    type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'name?': type('string | null'),
      'fields?': type(type(FieldSchema).array()).or('null'),
      'implementationName?': type('string | null'),
      'implementation?': type('string | null'),
      'configContract?': type('string | null'),
      'infoLink?': type('string | null'),
      'message?': ProviderMessageSchema,
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'presets?': type(type(ApplicationResourceSchema).array()).or('null'),
      'syncLevel?': ApplicationSyncLevelSchema,
      'testCommand?': type('string | null'),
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
  .output(type(ApplicationResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ApplicationsTest = os
  .route({ method: 'POST', path: '/api/v1/applications/test', tags: ['Application'] })
  .input(
    type({
      'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'name?': type('string | null'),
      'fields?': type(type(FieldSchema).array()).or('null'),
      'implementationName?': type('string | null'),
      'implementation?': type('string | null'),
      'configContract?': type('string | null'),
      'infoLink?': type('string | null'),
      'message?': ProviderMessageSchema,
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'presets?': type(type(ApplicationResourceSchema).array()).or('null'),
      'syncLevel?': ApplicationSyncLevelSchema,
      'testCommand?': type('string | null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ApplicationsTestall = os
  .route({ method: 'POST', path: '/api/v1/applications/testall', tags: ['Application'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ApplicationsActionName = os
  .route({ method: 'POST', path: '/api/v1/applications/action/{name}', tags: ['Application'] })
  .input(
    type({
      name: type('string'),
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': type(type(FieldSchema).array()).or('null'),
      'implementationName?': type('string | null'),
      'implementation?': type('string | null'),
      'configContract?': type('string | null'),
      'infoLink?': type('string | null'),
      'message?': ProviderMessageSchema,
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'presets?': type(type(ApplicationResourceSchema).array()).or('null'),
      'syncLevel?': ApplicationSyncLevelSchema,
      'testCommand?': type('string | null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Appprofile = os
  .route({ method: 'GET', path: '/api/v1/appprofile', tags: ['AppProfile'] })
  .output(type(AppProfileResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Appprofile = os
  .route({ method: 'POST', path: '/api/v1/appprofile', tags: ['AppProfile'] })
  .input(AppProfileResourceSchema)
  .output(AppProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppprofileId = os
  .route({ method: 'GET', path: '/api/v1/appprofile/{id}', tags: ['AppProfile'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(AppProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AppprofileId = os
  .route({ method: 'PUT', path: '/api/v1/appprofile/{id}', tags: ['AppProfile'] })
  .input(
    type({
      id: type('string'),
      'name?': type('string | null'),
      'enableRss?': type('boolean'),
      'enableAutomaticSearch?': type('boolean'),
      'enableInteractiveSearch?': type('boolean'),
      'minimumSeeders?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(AppProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AppprofileId = os
  .route({ method: 'DELETE', path: '/api/v1/appprofile/{id}', tags: ['AppProfile'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppprofileSchema = os
  .route({ method: 'GET', path: '/api/v1/appprofile/schema', tags: ['AppProfile'] })
  .output(AppProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SystemBackup = os
  .route({ method: 'GET', path: '/api/v1/system/backup', tags: ['Backup'] })
  .output(type(BackupResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SystemBackupId = os
  .route({ method: 'DELETE', path: '/api/v1/system/backup/{id}', tags: ['Backup'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SystemBackupRestoreId = os
  .route({ method: 'POST', path: '/api/v1/system/backup/restore/{id}', tags: ['Backup'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SystemBackupRestoreUpload = os
  .route({ method: 'POST', path: '/api/v1/system/backup/restore/upload', tags: ['Backup'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CommandId = os
  .route({ method: 'GET', path: '/api/v1/command/{id}', tags: ['Command'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(CommandResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CommandId = os
  .route({ method: 'DELETE', path: '/api/v1/command/{id}', tags: ['Command'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Command = os
  .route({ method: 'GET', path: '/api/v1/command', tags: ['Command'] })
  .output(type(CommandResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Command = os
  .route({ method: 'POST', path: '/api/v1/command', tags: ['Command'] })
  .input(CommandResourceSchema)
  .output(CommandResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CustomfilterId = os
  .route({ method: 'GET', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(CustomFilterResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1CustomfilterId = os
  .route({ method: 'PUT', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
  .input(
    type({
      id: type('string'),
      'type?': type('string | null'),
      'label?': type('string | null'),
      'filters?': type(type(type({ '[string]': 'unknown' })).array()).or('null'),
    }),
  )
  .output(CustomFilterResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CustomfilterId = os
  .route({ method: 'DELETE', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Customfilter = os
  .route({ method: 'GET', path: '/api/v1/customfilter', tags: ['CustomFilter'] })
  .output(type(CustomFilterResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Customfilter = os
  .route({ method: 'POST', path: '/api/v1/customfilter', tags: ['CustomFilter'] })
  .input(CustomFilterResourceSchema)
  .output(CustomFilterResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigDevelopmentId = os
  .route({ method: 'GET', path: '/api/v1/config/development/{id}', tags: ['DevelopmentConfig'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(DevelopmentConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ConfigDevelopmentId = os
  .route({ method: 'PUT', path: '/api/v1/config/development/{id}', tags: ['DevelopmentConfig'] })
  .input(
    type({
      id: type('string'),
      'consoleLogLevel?': type('string | null'),
      'logSql?': type('boolean'),
      'logIndexerResponse?': type('boolean'),
      'logRotate?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'filterSentryEvents?': type('boolean'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(DownloadClientResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DownloadclientId = os
  .route({ method: 'PUT', path: '/api/v1/downloadclient/{id}', tags: ['DownloadClient'] })
  .input(
    type({
      id: type('string'),
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': type('string | null'),
      'fields?': type(type(FieldSchema).array()).or('null'),
      'implementationName?': type('string | null'),
      'implementation?': type('string | null'),
      'configContract?': type('string | null'),
      'infoLink?': type('string | null'),
      'message?': ProviderMessageSchema,
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'presets?': type(type(DownloadClientResourceSchema).array()).or('null'),
      'enable?': type('boolean'),
      'protocol?': DownloadProtocolSchema,
      'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'categories?': type(type(DownloadClientCategorySchema).array()).or('null'),
      'supportsCategories?': type('boolean'),
    }),
  )
  .output(DownloadClientResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DownloadclientId = os
  .route({ method: 'DELETE', path: '/api/v1/downloadclient/{id}', tags: ['DownloadClient'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Downloadclient = os
  .route({ method: 'GET', path: '/api/v1/downloadclient', tags: ['DownloadClient'] })
  .output(type(DownloadClientResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Downloadclient = os
  .route({ method: 'POST', path: '/api/v1/downloadclient', tags: ['DownloadClient'] })
  .input(
    type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'name?': type('string | null'),
      'fields?': type(type(FieldSchema).array()).or('null'),
      'implementationName?': type('string | null'),
      'implementation?': type('string | null'),
      'configContract?': type('string | null'),
      'infoLink?': type('string | null'),
      'message?': ProviderMessageSchema,
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'presets?': type(type(DownloadClientResourceSchema).array()).or('null'),
      'enable?': type('boolean'),
      'protocol?': DownloadProtocolSchema,
      'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'categories?': type(type(DownloadClientCategorySchema).array()).or('null'),
      'supportsCategories?': type('boolean'),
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
  .output(type(DownloadClientResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DownloadclientTest = os
  .route({ method: 'POST', path: '/api/v1/downloadclient/test', tags: ['DownloadClient'] })
  .input(
    type({
      'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'name?': type('string | null'),
      'fields?': type(type(FieldSchema).array()).or('null'),
      'implementationName?': type('string | null'),
      'implementation?': type('string | null'),
      'configContract?': type('string | null'),
      'infoLink?': type('string | null'),
      'message?': ProviderMessageSchema,
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'presets?': type(type(DownloadClientResourceSchema).array()).or('null'),
      'enable?': type('boolean'),
      'protocol?': DownloadProtocolSchema,
      'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'categories?': type(type(DownloadClientCategorySchema).array()).or('null'),
      'supportsCategories?': type('boolean'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DownloadclientTestall = os
  .route({ method: 'POST', path: '/api/v1/downloadclient/testall', tags: ['DownloadClient'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DownloadclientActionName = os
  .route({ method: 'POST', path: '/api/v1/downloadclient/action/{name}', tags: ['DownloadClient'] })
  .input(
    type({
      name: type('string'),
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': type(type(FieldSchema).array()).or('null'),
      'implementationName?': type('string | null'),
      'implementation?': type('string | null'),
      'configContract?': type('string | null'),
      'infoLink?': type('string | null'),
      'message?': ProviderMessageSchema,
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'presets?': type(type(DownloadClientResourceSchema).array()).or('null'),
      'enable?': type('boolean'),
      'protocol?': DownloadProtocolSchema,
      'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'categories?': type(type(DownloadClientCategorySchema).array()).or('null'),
      'supportsCategories?': type('boolean'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ id: type('string') }))
  .output(DownloadClientConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigDownloadclient = os
  .route({ method: 'GET', path: '/api/v1/config/downloadclient', tags: ['DownloadClientConfig'] })
  .output(DownloadClientConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Filesystem = os
  .route({ method: 'GET', path: '/api/v1/filesystem', tags: ['FileSystem'] })
  .input(
    type({
      'path?': type('string'),
      'includeFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'allowFoldersWithoutTrailingSlashes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1FilesystemType = os
  .route({ method: 'GET', path: '/api/v1/filesystem/type', tags: ['FileSystem'] })
  .input(type({ 'path?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Health = os
  .route({ method: 'GET', path: '/api/v1/health', tags: ['Health'] })
  .output(type(HealthResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1History = os
  .route({ method: 'GET', path: '/api/v1/history', tags: ['History'] })
  .input(
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sortKey?': type('string'),
      'sortDirection?': SortDirectionSchema,
      'eventType?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'successful?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'downloadId?': type('string'),
      'indexerIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
    }),
  )
  .output(HistoryResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1HistorySince = os
  .route({ method: 'GET', path: '/api/v1/history/since', tags: ['History'] })
  .input(
    type({
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'eventType?': HistoryEventTypeSchema,
    }),
  )
  .output(type(HistoryResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1HistoryIndexer = os
  .route({ method: 'GET', path: '/api/v1/history/indexer', tags: ['History'] })
  .input(
    type({
      'indexerId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'eventType?': HistoryEventTypeSchema,
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(HistoryResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigHostId = os
  .route({ method: 'GET', path: '/api/v1/config/host/{id}', tags: ['HostConfig'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(HostConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ConfigHostId = os
  .route({ method: 'PUT', path: '/api/v1/config/host/{id}', tags: ['HostConfig'] })
  .input(
    type({
      id: type('string'),
      'bindAddress?': type('string | null'),
      'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sslPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'enableSsl?': type('boolean'),
      'launchBrowser?': type('boolean'),
      'authenticationMethod?': AuthenticationTypeSchema,
      'authenticationRequired?': AuthenticationRequiredTypeSchema,
      'analyticsEnabled?': type('boolean'),
      'username?': type('string | null'),
      'password?': type('string | null'),
      'passwordConfirmation?': type('string | null'),
      'logLevel?': type('string | null'),
      'logSizeLimit?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'consoleLogLevel?': type('string | null'),
      'branch?': type('string | null'),
      'apiKey?': type('string | null'),
      'sslCertPath?': type('string | null'),
      'sslCertPassword?': type('string | null'),
      'urlBase?': type('string | null'),
      'instanceName?': type('string | null'),
      'applicationUrl?': type('string | null'),
      'updateAutomatically?': type('boolean'),
      'updateMechanism?': UpdateMechanismSchema,
      'updateScriptPath?': type('string | null'),
      'proxyEnabled?': type('boolean'),
      'proxyType?': ProxyTypeSchema,
      'proxyHostname?': type('string | null'),
      'proxyPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'proxyUsername?': type('string | null'),
      'proxyPassword?': type('string | null'),
      'proxyBypassFilter?': type('string | null'),
      'proxyBypassLocalAddresses?': type('boolean'),
      'certificateValidation?': CertificateValidationTypeSchema,
      'backupFolder?': type('string | null'),
      'backupInterval?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'backupRetention?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'historyCleanupDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'trustCgnatIpAddresses?': type('boolean'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(IndexerResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1IndexerId = os
  .route({ method: 'PUT', path: '/api/v1/indexer/{id}', tags: ['Indexer'] })
  .input(
    type({
      id: type('string'),
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': type('string | null'),
      'fields?': type(type(FieldSchema).array()).or('null'),
      'implementationName?': type('string | null'),
      'implementation?': type('string | null'),
      'configContract?': type('string | null'),
      'infoLink?': type('string | null'),
      'message?': ProviderMessageSchema,
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'presets?': type(type(IndexerResourceSchema).array()).or('null'),
      'indexerUrls?': type('string[] | null'),
      'legacyUrls?': type('string[] | null'),
      'definitionName?': type('string | null'),
      'description?': type('string | null'),
      'language?': type('string | null'),
      'encoding?': type('string | null'),
      'enable?': type('boolean'),
      'redirect?': type('boolean'),
      'supportsRss?': type('boolean'),
      'supportsSearch?': type('boolean'),
      'supportsRedirect?': type('boolean'),
      'supportsPagination?': type('boolean'),
      'appProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'protocol?': DownloadProtocolSchema,
      'privacy?': IndexerPrivacySchema,
      'capabilities?': IndexerCapabilityResourceSchema,
      'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'downloadClientId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'added?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'status?': IndexerStatusResourceSchema,
      'sortName?': type('string | null'),
    }),
  )
  .output(IndexerResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1IndexerId = os
  .route({ method: 'DELETE', path: '/api/v1/indexer/{id}', tags: ['Indexer'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Indexer = os
  .route({ method: 'GET', path: '/api/v1/indexer', tags: ['Indexer'] })
  .output(type(IndexerResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Indexer = os
  .route({ method: 'POST', path: '/api/v1/indexer', tags: ['Indexer'] })
  .input(
    type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'name?': type('string | null'),
      'fields?': type(type(FieldSchema).array()).or('null'),
      'implementationName?': type('string | null'),
      'implementation?': type('string | null'),
      'configContract?': type('string | null'),
      'infoLink?': type('string | null'),
      'message?': ProviderMessageSchema,
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'presets?': type(type(IndexerResourceSchema).array()).or('null'),
      'indexerUrls?': type('string[] | null'),
      'legacyUrls?': type('string[] | null'),
      'definitionName?': type('string | null'),
      'description?': type('string | null'),
      'language?': type('string | null'),
      'encoding?': type('string | null'),
      'enable?': type('boolean'),
      'redirect?': type('boolean'),
      'supportsRss?': type('boolean'),
      'supportsSearch?': type('boolean'),
      'supportsRedirect?': type('boolean'),
      'supportsPagination?': type('boolean'),
      'appProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'protocol?': DownloadProtocolSchema,
      'privacy?': IndexerPrivacySchema,
      'capabilities?': IndexerCapabilityResourceSchema,
      'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'downloadClientId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'added?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'status?': IndexerStatusResourceSchema,
      'sortName?': type('string | null'),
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
  .output(type(IndexerResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IndexerTest = os
  .route({ method: 'POST', path: '/api/v1/indexer/test', tags: ['Indexer'] })
  .input(
    type({
      'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'name?': type('string | null'),
      'fields?': type(type(FieldSchema).array()).or('null'),
      'implementationName?': type('string | null'),
      'implementation?': type('string | null'),
      'configContract?': type('string | null'),
      'infoLink?': type('string | null'),
      'message?': ProviderMessageSchema,
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'presets?': type(type(IndexerResourceSchema).array()).or('null'),
      'indexerUrls?': type('string[] | null'),
      'legacyUrls?': type('string[] | null'),
      'definitionName?': type('string | null'),
      'description?': type('string | null'),
      'language?': type('string | null'),
      'encoding?': type('string | null'),
      'enable?': type('boolean'),
      'redirect?': type('boolean'),
      'supportsRss?': type('boolean'),
      'supportsSearch?': type('boolean'),
      'supportsRedirect?': type('boolean'),
      'supportsPagination?': type('boolean'),
      'appProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'protocol?': DownloadProtocolSchema,
      'privacy?': IndexerPrivacySchema,
      'capabilities?': IndexerCapabilityResourceSchema,
      'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'downloadClientId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'added?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'status?': IndexerStatusResourceSchema,
      'sortName?': type('string | null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IndexerTestall = os
  .route({ method: 'POST', path: '/api/v1/indexer/testall', tags: ['Indexer'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IndexerActionName = os
  .route({ method: 'POST', path: '/api/v1/indexer/action/{name}', tags: ['Indexer'] })
  .input(
    type({
      name: type('string'),
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': type(type(FieldSchema).array()).or('null'),
      'implementationName?': type('string | null'),
      'implementation?': type('string | null'),
      'configContract?': type('string | null'),
      'infoLink?': type('string | null'),
      'message?': ProviderMessageSchema,
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'presets?': type(type(IndexerResourceSchema).array()).or('null'),
      'indexerUrls?': type('string[] | null'),
      'legacyUrls?': type('string[] | null'),
      'definitionName?': type('string | null'),
      'description?': type('string | null'),
      'language?': type('string | null'),
      'encoding?': type('string | null'),
      'enable?': type('boolean'),
      'redirect?': type('boolean'),
      'supportsRss?': type('boolean'),
      'supportsSearch?': type('boolean'),
      'supportsRedirect?': type('boolean'),
      'supportsPagination?': type('boolean'),
      'appProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'protocol?': DownloadProtocolSchema,
      'privacy?': IndexerPrivacySchema,
      'capabilities?': IndexerCapabilityResourceSchema,
      'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'downloadClientId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'added?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'status?': IndexerStatusResourceSchema,
      'sortName?': type('string | null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1IndexerCategories = os
  .route({ method: 'GET', path: '/api/v1/indexer/categories', tags: ['IndexerDefaultCategories'] })
  .output(type(IndexerCategorySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1IndexerproxyId = os
  .route({ method: 'GET', path: '/api/v1/indexerproxy/{id}', tags: ['IndexerProxy'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(IndexerProxyResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1IndexerproxyId = os
  .route({ method: 'PUT', path: '/api/v1/indexerproxy/{id}', tags: ['IndexerProxy'] })
  .input(
    type({
      id: type('string'),
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': type('string | null'),
      'fields?': type(type(FieldSchema).array()).or('null'),
      'implementationName?': type('string | null'),
      'implementation?': type('string | null'),
      'configContract?': type('string | null'),
      'infoLink?': type('string | null'),
      'message?': ProviderMessageSchema,
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'presets?': type(type(IndexerProxyResourceSchema).array()).or('null'),
      'link?': type('string | null'),
      'onHealthIssue?': type('boolean'),
      'supportsOnHealthIssue?': type('boolean'),
      'includeHealthWarnings?': type('boolean'),
      'testCommand?': type('string | null'),
    }),
  )
  .output(IndexerProxyResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1IndexerproxyId = os
  .route({ method: 'DELETE', path: '/api/v1/indexerproxy/{id}', tags: ['IndexerProxy'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Indexerproxy = os
  .route({ method: 'GET', path: '/api/v1/indexerproxy', tags: ['IndexerProxy'] })
  .output(type(IndexerProxyResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Indexerproxy = os
  .route({ method: 'POST', path: '/api/v1/indexerproxy', tags: ['IndexerProxy'] })
  .input(
    type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'name?': type('string | null'),
      'fields?': type(type(FieldSchema).array()).or('null'),
      'implementationName?': type('string | null'),
      'implementation?': type('string | null'),
      'configContract?': type('string | null'),
      'infoLink?': type('string | null'),
      'message?': ProviderMessageSchema,
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'presets?': type(type(IndexerProxyResourceSchema).array()).or('null'),
      'link?': type('string | null'),
      'onHealthIssue?': type('boolean'),
      'supportsOnHealthIssue?': type('boolean'),
      'includeHealthWarnings?': type('boolean'),
      'testCommand?': type('string | null'),
    }),
  )
  .output(IndexerProxyResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1IndexerproxySchema = os
  .route({ method: 'GET', path: '/api/v1/indexerproxy/schema', tags: ['IndexerProxy'] })
  .output(type(IndexerProxyResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IndexerproxyTest = os
  .route({ method: 'POST', path: '/api/v1/indexerproxy/test', tags: ['IndexerProxy'] })
  .input(
    type({
      'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'name?': type('string | null'),
      'fields?': type(type(FieldSchema).array()).or('null'),
      'implementationName?': type('string | null'),
      'implementation?': type('string | null'),
      'configContract?': type('string | null'),
      'infoLink?': type('string | null'),
      'message?': ProviderMessageSchema,
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'presets?': type(type(IndexerProxyResourceSchema).array()).or('null'),
      'link?': type('string | null'),
      'onHealthIssue?': type('boolean'),
      'supportsOnHealthIssue?': type('boolean'),
      'includeHealthWarnings?': type('boolean'),
      'testCommand?': type('string | null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IndexerproxyTestall = os
  .route({ method: 'POST', path: '/api/v1/indexerproxy/testall', tags: ['IndexerProxy'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IndexerproxyActionName = os
  .route({ method: 'POST', path: '/api/v1/indexerproxy/action/{name}', tags: ['IndexerProxy'] })
  .input(
    type({
      name: type('string'),
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': type(type(FieldSchema).array()).or('null'),
      'implementationName?': type('string | null'),
      'implementation?': type('string | null'),
      'configContract?': type('string | null'),
      'infoLink?': type('string | null'),
      'message?': ProviderMessageSchema,
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'presets?': type(type(IndexerProxyResourceSchema).array()).or('null'),
      'link?': type('string | null'),
      'onHealthIssue?': type('boolean'),
      'supportsOnHealthIssue?': type('boolean'),
      'includeHealthWarnings?': type('boolean'),
      'testCommand?': type('string | null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Indexerstats = os
  .route({ method: 'GET', path: '/api/v1/indexerstats', tags: ['IndexerStats'] })
  .input(
    type({
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'indexers?': type('string'),
      'protocols?': type('string'),
      'tags?': type('string'),
    }),
  )
  .output(IndexerStatsResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Indexerstatus = os
  .route({ method: 'GET', path: '/api/v1/indexerstatus', tags: ['IndexerStatus'] })
  .output(type(IndexerStatusResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Localization = os
  .route({ method: 'GET', path: '/api/v1/localization', tags: ['Localization'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LocalizationOptions = os
  .route({ method: 'GET', path: '/api/v1/localization/options', tags: ['Localization'] })
  .output(type(LocalizationOptionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Log = os
  .route({ method: 'GET', path: '/api/v1/log', tags: ['Log'] })
  .input(
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sortKey?': type('string'),
      'sortDirection?': SortDirectionSchema,
      'level?': type('string'),
    }),
  )
  .output(LogResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LogFile = os
  .route({ method: 'GET', path: '/api/v1/log/file', tags: ['LogFile'] })
  .output(type(LogFileResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LogFileFilename = os
  .route({ method: 'GET', path: '/api/v1/log/file/{filename}', tags: ['LogFile'] })
  .input(type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1IndexerIdNewznab = os
  .route({ method: 'GET', path: '/api/v1/indexer/{id}/newznab', tags: ['Newznab'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      't?': type('string'),
      'q?': type('string'),
      'cat?': type('string'),
      'imdbid?': type('string'),
      'tmdbid?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'extended?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minage?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxage?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'maxsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'rid?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tvmazeid?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'traktid?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tvdbid?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'doubanid?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'season?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'ep?': type('string'),
      'album?': type('string'),
      'artist?': type('string'),
      'label?': type('string'),
      'track?': type('string'),
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'genre?': type('string'),
      'author?': type('string'),
      'title?': type('string'),
      'publisher?': type('string'),
      'configured?': type('string'),
      'source?': type('string'),
      'host?': type('string'),
      'server?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1IndexerIdDownload = os
  .route({ method: 'GET', path: '/api/v1/indexer/{id}/download', tags: ['Newznab'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'link?': type('string'),
      'file?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1NotificationId = os
  .route({ method: 'GET', path: '/api/v1/notification/{id}', tags: ['Notification'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(NotificationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1NotificationId = os
  .route({ method: 'PUT', path: '/api/v1/notification/{id}', tags: ['Notification'] })
  .input(
    type({
      id: type('string'),
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': type('string | null'),
      'fields?': type(type(FieldSchema).array()).or('null'),
      'implementationName?': type('string | null'),
      'implementation?': type('string | null'),
      'configContract?': type('string | null'),
      'infoLink?': type('string | null'),
      'message?': ProviderMessageSchema,
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'presets?': type(type(NotificationResourceSchema).array()).or('null'),
      'link?': type('string | null'),
      'onGrab?': type('boolean'),
      'onHealthIssue?': type('boolean'),
      'onHealthRestored?': type('boolean'),
      'onApplicationUpdate?': type('boolean'),
      'supportsOnGrab?': type('boolean'),
      'includeManualGrabs?': type('boolean'),
      'supportsOnHealthIssue?': type('boolean'),
      'supportsOnHealthRestored?': type('boolean'),
      'includeHealthWarnings?': type('boolean'),
      'supportsOnApplicationUpdate?': type('boolean'),
      'testCommand?': type('string | null'),
    }),
  )
  .output(NotificationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1NotificationId = os
  .route({ method: 'DELETE', path: '/api/v1/notification/{id}', tags: ['Notification'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Notification = os
  .route({ method: 'GET', path: '/api/v1/notification', tags: ['Notification'] })
  .output(type(NotificationResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Notification = os
  .route({ method: 'POST', path: '/api/v1/notification', tags: ['Notification'] })
  .input(
    type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'name?': type('string | null'),
      'fields?': type(type(FieldSchema).array()).or('null'),
      'implementationName?': type('string | null'),
      'implementation?': type('string | null'),
      'configContract?': type('string | null'),
      'infoLink?': type('string | null'),
      'message?': ProviderMessageSchema,
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'presets?': type(type(NotificationResourceSchema).array()).or('null'),
      'link?': type('string | null'),
      'onGrab?': type('boolean'),
      'onHealthIssue?': type('boolean'),
      'onHealthRestored?': type('boolean'),
      'onApplicationUpdate?': type('boolean'),
      'supportsOnGrab?': type('boolean'),
      'includeManualGrabs?': type('boolean'),
      'supportsOnHealthIssue?': type('boolean'),
      'supportsOnHealthRestored?': type('boolean'),
      'includeHealthWarnings?': type('boolean'),
      'supportsOnApplicationUpdate?': type('boolean'),
      'testCommand?': type('string | null'),
    }),
  )
  .output(NotificationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1NotificationSchema = os
  .route({ method: 'GET', path: '/api/v1/notification/schema', tags: ['Notification'] })
  .output(type(NotificationResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1NotificationTest = os
  .route({ method: 'POST', path: '/api/v1/notification/test', tags: ['Notification'] })
  .input(
    type({
      'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'name?': type('string | null'),
      'fields?': type(type(FieldSchema).array()).or('null'),
      'implementationName?': type('string | null'),
      'implementation?': type('string | null'),
      'configContract?': type('string | null'),
      'infoLink?': type('string | null'),
      'message?': ProviderMessageSchema,
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'presets?': type(type(NotificationResourceSchema).array()).or('null'),
      'link?': type('string | null'),
      'onGrab?': type('boolean'),
      'onHealthIssue?': type('boolean'),
      'onHealthRestored?': type('boolean'),
      'onApplicationUpdate?': type('boolean'),
      'supportsOnGrab?': type('boolean'),
      'includeManualGrabs?': type('boolean'),
      'supportsOnHealthIssue?': type('boolean'),
      'supportsOnHealthRestored?': type('boolean'),
      'includeHealthWarnings?': type('boolean'),
      'supportsOnApplicationUpdate?': type('boolean'),
      'testCommand?': type('string | null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1NotificationTestall = os
  .route({ method: 'POST', path: '/api/v1/notification/testall', tags: ['Notification'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1NotificationActionName = os
  .route({ method: 'POST', path: '/api/v1/notification/action/{name}', tags: ['Notification'] })
  .input(
    type({
      name: type('string'),
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': type(type(FieldSchema).array()).or('null'),
      'implementationName?': type('string | null'),
      'implementation?': type('string | null'),
      'configContract?': type('string | null'),
      'infoLink?': type('string | null'),
      'message?': ProviderMessageSchema,
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'presets?': type(type(NotificationResourceSchema).array()).or('null'),
      'link?': type('string | null'),
      'onGrab?': type('boolean'),
      'onHealthIssue?': type('boolean'),
      'onHealthRestored?': type('boolean'),
      'onApplicationUpdate?': type('boolean'),
      'supportsOnGrab?': type('boolean'),
      'includeManualGrabs?': type('boolean'),
      'supportsOnHealthIssue?': type('boolean'),
      'supportsOnHealthRestored?': type('boolean'),
      'includeHealthWarnings?': type('boolean'),
      'supportsOnApplicationUpdate?': type('boolean'),
      'testCommand?': type('string | null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Search = os
  .route({ method: 'GET', path: '/api/v1/search', tags: ['Search'] })
  .input(
    type({
      'query?': type('string'),
      'type?': type('string'),
      'indexerIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'categories?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(ReleaseResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Search = os
  .route({ method: 'POST', path: '/api/v1/search', tags: ['Search'] })
  .input(ReleaseResourceSchema)
  .output(ReleaseResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SearchBulk = os
  .route({ method: 'POST', path: '/api/v1/search/bulk', tags: ['Search'] })
  .input(type(ReleaseResourceSchema).array())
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(TagResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1TagId = os
  .route({ method: 'PUT', path: '/api/v1/tag/{id}', tags: ['Tag'] })
  .input(type({ id: type('string'), 'label?': type('string | null') }))
  .output(TagResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TagId = os
  .route({ method: 'DELETE', path: '/api/v1/tag/{id}', tags: ['Tag'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Tag = os
  .route({ method: 'GET', path: '/api/v1/tag', tags: ['Tag'] })
  .output(type(TagResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Tag = os
  .route({ method: 'POST', path: '/api/v1/tag', tags: ['Tag'] })
  .input(TagResourceSchema)
  .output(TagResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TagDetailId = os
  .route({ method: 'GET', path: '/api/v1/tag/detail/{id}', tags: ['TagDetails'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(TagDetailsResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TagDetail = os
  .route({ method: 'GET', path: '/api/v1/tag/detail', tags: ['TagDetails'] })
  .output(type(TagDetailsResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SystemTask = os
  .route({ method: 'GET', path: '/api/v1/system/task', tags: ['Task'] })
  .output(type(TaskResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SystemTaskId = os
  .route({ method: 'GET', path: '/api/v1/system/task/{id}', tags: ['Task'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(TaskResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigUiId = os
  .route({ method: 'GET', path: '/api/v1/config/ui/{id}', tags: ['UiConfig'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(UiConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ConfigUiId = os
  .route({ method: 'PUT', path: '/api/v1/config/ui/{id}', tags: ['UiConfig'] })
  .input(
    type({
      id: type('string'),
      'firstDayOfWeek?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'calendarWeekColumnHeader?': type('string | null'),
      'shortDateFormat?': type('string | null'),
      'longDateFormat?': type('string | null'),
      'timeFormat?': type('string | null'),
      'showRelativeDates?': type('boolean'),
      'enableColorImpairedMode?': type('boolean'),
      'uiLanguage?': type('string | null'),
      'theme?': type('string | null'),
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
  .output(type(UpdateResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LogFileUpdate = os
  .route({ method: 'GET', path: '/api/v1/log/file/update', tags: ['UpdateLogFile'] })
  .output(type(LogFileResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LogFileUpdateFilename = os
  .route({ method: 'GET', path: '/api/v1/log/file/update/{filename}', tags: ['UpdateLogFile'] })
  .input(type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
