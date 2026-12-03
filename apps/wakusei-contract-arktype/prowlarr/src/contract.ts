import { oc } from '@orpc/contract'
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(ApplicationResourceSchema),
  putApiV1ApplicationsId: oc
    .route({ method: 'PUT', path: '/api/v1/applications/{id}', tags: ['Application'] })
    .input(
      type({
        id: type('string'),
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(ApplicationResourceSchema),
  deleteApiV1ApplicationsId: oc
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
    ),
  getApiV1Applications: oc
    .route({ method: 'GET', path: '/api/v1/applications', tags: ['Application'] })
    .output(type(ApplicationResourceSchema).array()),
  postApiV1Applications: oc
    .route({ method: 'POST', path: '/api/v1/applications', tags: ['Application'] })
    .input(
      type({
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(type(ApplicationResourceSchema).array()),
  postApiV1ApplicationsTest: oc
    .route({ method: 'POST', path: '/api/v1/applications/test', tags: ['Application'] })
    .input(
      type({
        'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    ),
  postApiV1ApplicationsTestall: oc.route({
    method: 'POST',
    path: '/api/v1/applications/testall',
    tags: ['Application'],
  }),
  postApiV1ApplicationsActionName: oc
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
    ),
  getApiV1Appprofile: oc
    .route({ method: 'GET', path: '/api/v1/appprofile', tags: ['AppProfile'] })
    .output(type(AppProfileResourceSchema).array()),
  postApiV1Appprofile: oc
    .route({ method: 'POST', path: '/api/v1/appprofile', tags: ['AppProfile'] })
    .input(AppProfileResourceSchema)
    .output(AppProfileResourceSchema),
  getApiV1AppprofileId: oc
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
    .output(AppProfileResourceSchema),
  putApiV1AppprofileId: oc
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
    .output(AppProfileResourceSchema),
  deleteApiV1AppprofileId: oc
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
    ),
  getApiV1AppprofileSchema: oc
    .route({ method: 'GET', path: '/api/v1/appprofile/schema', tags: ['AppProfile'] })
    .output(AppProfileResourceSchema),
  getLogin: oc.route({ method: 'GET', path: '/login', tags: ['StaticResource'] }),
  postLogin: oc
    .route({ method: 'POST', path: '/login', tags: ['Authentication'] })
    .input(type({ 'returnUrl?': type('string') })),
  getLogout: oc.route({ method: 'GET', path: '/logout', tags: ['Authentication'] }),
  getApiV1SystemBackup: oc
    .route({ method: 'GET', path: '/api/v1/system/backup', tags: ['Backup'] })
    .output(type(BackupResourceSchema).array()),
  deleteApiV1SystemBackupId: oc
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
    ),
  postApiV1SystemBackupRestoreId: oc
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
    ),
  postApiV1SystemBackupRestoreUpload: oc.route({
    method: 'POST',
    path: '/api/v1/system/backup/restore/upload',
    tags: ['Backup'],
  }),
  getApiV1CommandId: oc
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
    .output(CommandResourceSchema),
  deleteApiV1CommandId: oc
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
    ),
  getApiV1Command: oc
    .route({ method: 'GET', path: '/api/v1/command', tags: ['Command'] })
    .output(type(CommandResourceSchema).array()),
  postApiV1Command: oc
    .route({ method: 'POST', path: '/api/v1/command', tags: ['Command'] })
    .input(CommandResourceSchema)
    .output(CommandResourceSchema),
  getApiV1CustomfilterId: oc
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
    .output(CustomFilterResourceSchema),
  putApiV1CustomfilterId: oc
    .route({ method: 'PUT', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
    .input(
      type({
        id: type('string'),
        'type?': type('string | null'),
        'label?': type('string | null'),
        'filters?': type(type(type({ '[string]': 'unknown' })).array()).or('null'),
      }),
    )
    .output(CustomFilterResourceSchema),
  deleteApiV1CustomfilterId: oc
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
    ),
  getApiV1Customfilter: oc
    .route({ method: 'GET', path: '/api/v1/customfilter', tags: ['CustomFilter'] })
    .output(type(CustomFilterResourceSchema).array()),
  postApiV1Customfilter: oc
    .route({ method: 'POST', path: '/api/v1/customfilter', tags: ['CustomFilter'] })
    .input(CustomFilterResourceSchema)
    .output(CustomFilterResourceSchema),
  getApiV1ConfigDevelopmentId: oc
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
    .output(DevelopmentConfigResourceSchema),
  putApiV1ConfigDevelopmentId: oc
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
    .output(DevelopmentConfigResourceSchema),
  getApiV1ConfigDevelopment: oc
    .route({ method: 'GET', path: '/api/v1/config/development', tags: ['DevelopmentConfig'] })
    .output(DevelopmentConfigResourceSchema),
  getApiV1DownloadclientId: oc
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
    .output(DownloadClientResourceSchema),
  putApiV1DownloadclientId: oc
    .route({ method: 'PUT', path: '/api/v1/downloadclient/{id}', tags: ['DownloadClient'] })
    .input(
      type({
        id: type('string'),
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(DownloadClientResourceSchema),
  deleteApiV1DownloadclientId: oc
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
    ),
  getApiV1Downloadclient: oc
    .route({ method: 'GET', path: '/api/v1/downloadclient', tags: ['DownloadClient'] })
    .output(type(DownloadClientResourceSchema).array()),
  postApiV1Downloadclient: oc
    .route({ method: 'POST', path: '/api/v1/downloadclient', tags: ['DownloadClient'] })
    .input(
      type({
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(type(DownloadClientResourceSchema).array()),
  postApiV1DownloadclientTest: oc
    .route({ method: 'POST', path: '/api/v1/downloadclient/test', tags: ['DownloadClient'] })
    .input(
      type({
        'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    ),
  getApiV1ConfigDownloadclientId: oc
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
    .output(DownloadClientConfigResourceSchema),
  putApiV1ConfigDownloadclientId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/config/downloadclient/{id}',
      tags: ['DownloadClientConfig'],
    })
    .input(type({ id: type('string') }))
    .output(DownloadClientConfigResourceSchema),
  getApiV1ConfigDownloadclient: oc
    .route({ method: 'GET', path: '/api/v1/config/downloadclient', tags: ['DownloadClientConfig'] })
    .output(DownloadClientConfigResourceSchema),
  getApiV1Filesystem: oc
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
    ),
  getApiV1FilesystemType: oc
    .route({ method: 'GET', path: '/api/v1/filesystem/type', tags: ['FileSystem'] })
    .input(type({ 'path?': type('string') })),
  getApiV1Health: oc
    .route({ method: 'GET', path: '/api/v1/health', tags: ['Health'] })
    .output(type(HealthResourceSchema).array()),
  getApiV1History: oc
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
        'successful?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(HistoryResourcePagingResourceSchema),
  getApiV1HistorySince: oc
    .route({ method: 'GET', path: '/api/v1/history/since', tags: ['History'] })
    .input(
      type({
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'eventType?': HistoryEventTypeSchema,
      }),
    )
    .output(type(HistoryResourceSchema).array()),
  getApiV1HistoryIndexer: oc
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
    .output(type(HistoryResourceSchema).array()),
  getApiV1ConfigHostId: oc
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
    .output(HostConfigResourceSchema),
  putApiV1ConfigHostId: oc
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
    .output(HostConfigResourceSchema),
  getApiV1ConfigHost: oc
    .route({ method: 'GET', path: '/api/v1/config/host', tags: ['HostConfig'] })
    .output(HostConfigResourceSchema),
  getApiV1IndexerId: oc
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
    .output(IndexerResourceSchema),
  putApiV1IndexerId: oc
    .route({ method: 'PUT', path: '/api/v1/indexer/{id}', tags: ['Indexer'] })
    .input(
      type({
        id: type('string'),
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(IndexerResourceSchema),
  deleteApiV1IndexerId: oc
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
    ),
  getApiV1Indexer: oc
    .route({ method: 'GET', path: '/api/v1/indexer', tags: ['Indexer'] })
    .output(type(IndexerResourceSchema).array()),
  postApiV1Indexer: oc
    .route({ method: 'POST', path: '/api/v1/indexer', tags: ['Indexer'] })
    .input(
      type({
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(type(IndexerResourceSchema).array()),
  postApiV1IndexerTest: oc
    .route({ method: 'POST', path: '/api/v1/indexer/test', tags: ['Indexer'] })
    .input(
      type({
        'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    ),
  postApiV1IndexerTestall: oc.route({
    method: 'POST',
    path: '/api/v1/indexer/testall',
    tags: ['Indexer'],
  }),
  postApiV1IndexerActionName: oc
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
    ),
  getApiV1IndexerCategories: oc
    .route({
      method: 'GET',
      path: '/api/v1/indexer/categories',
      tags: ['IndexerDefaultCategories'],
    })
    .output(type(IndexerCategorySchema).array()),
  getApiV1IndexerproxyId: oc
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
    .output(IndexerProxyResourceSchema),
  putApiV1IndexerproxyId: oc
    .route({ method: 'PUT', path: '/api/v1/indexerproxy/{id}', tags: ['IndexerProxy'] })
    .input(
      type({
        id: type('string'),
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(IndexerProxyResourceSchema),
  deleteApiV1IndexerproxyId: oc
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
    ),
  getApiV1Indexerproxy: oc
    .route({ method: 'GET', path: '/api/v1/indexerproxy', tags: ['IndexerProxy'] })
    .output(type(IndexerProxyResourceSchema).array()),
  postApiV1Indexerproxy: oc
    .route({ method: 'POST', path: '/api/v1/indexerproxy', tags: ['IndexerProxy'] })
    .input(
      type({
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(IndexerProxyResourceSchema),
  getApiV1IndexerproxySchema: oc
    .route({ method: 'GET', path: '/api/v1/indexerproxy/schema', tags: ['IndexerProxy'] })
    .output(type(IndexerProxyResourceSchema).array()),
  postApiV1IndexerproxyTest: oc
    .route({ method: 'POST', path: '/api/v1/indexerproxy/test', tags: ['IndexerProxy'] })
    .input(
      type({
        'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    ),
  postApiV1IndexerproxyTestall: oc.route({
    method: 'POST',
    path: '/api/v1/indexerproxy/testall',
    tags: ['IndexerProxy'],
  }),
  postApiV1IndexerproxyActionName: oc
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
    ),
  getApiV1Indexerstats: oc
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
    .output(IndexerStatsResourceSchema),
  getApiV1Indexerstatus: oc
    .route({ method: 'GET', path: '/api/v1/indexerstatus', tags: ['IndexerStatus'] })
    .output(type(IndexerStatusResourceSchema).array()),
  getApiV1Localization: oc.route({
    method: 'GET',
    path: '/api/v1/localization',
    tags: ['Localization'],
  }),
  getApiV1LocalizationOptions: oc
    .route({ method: 'GET', path: '/api/v1/localization/options', tags: ['Localization'] })
    .output(type(LocalizationOptionSchema).array()),
  getApiV1Log: oc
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
    .output(LogResourcePagingResourceSchema),
  getApiV1LogFile: oc
    .route({ method: 'GET', path: '/api/v1/log/file', tags: ['LogFile'] })
    .output(type(LogFileResourceSchema).array()),
  getApiV1LogFileFilename: oc
    .route({ method: 'GET', path: '/api/v1/log/file/{filename}', tags: ['LogFile'] })
    .input(type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) })),
  getApiV1IndexerIdNewznab: oc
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
    ),
  getIdApi: oc.route({ method: 'GET', path: '/{id}/api', tags: ['Newznab'] }).input(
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
  ),
  getApiV1IndexerIdDownload: oc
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
    ),
  getIdDownload: oc.route({ method: 'GET', path: '/{id}/download', tags: ['Newznab'] }).input(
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
  ),
  getApiV1NotificationId: oc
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
    .output(NotificationResourceSchema),
  putApiV1NotificationId: oc
    .route({ method: 'PUT', path: '/api/v1/notification/{id}', tags: ['Notification'] })
    .input(
      type({
        id: type('string'),
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(NotificationResourceSchema),
  deleteApiV1NotificationId: oc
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
    ),
  getApiV1Notification: oc
    .route({ method: 'GET', path: '/api/v1/notification', tags: ['Notification'] })
    .output(type(NotificationResourceSchema).array()),
  postApiV1Notification: oc
    .route({ method: 'POST', path: '/api/v1/notification', tags: ['Notification'] })
    .input(
      type({
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(NotificationResourceSchema),
  getApiV1NotificationSchema: oc
    .route({ method: 'GET', path: '/api/v1/notification/schema', tags: ['Notification'] })
    .output(type(NotificationResourceSchema).array()),
  postApiV1NotificationTest: oc
    .route({ method: 'POST', path: '/api/v1/notification/test', tags: ['Notification'] })
    .input(
      type({
        'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    ),
  postApiV1NotificationTestall: oc.route({
    method: 'POST',
    path: '/api/v1/notification/testall',
    tags: ['Notification'],
  }),
  postApiV1NotificationActionName: oc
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
    ),
  getPing: oc.route({ method: 'GET', path: '/ping', tags: ['Ping'] }).output(PingResourceSchema),
  getApiV1Search: oc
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
    .output(type(ReleaseResourceSchema).array()),
  postApiV1Search: oc
    .route({ method: 'POST', path: '/api/v1/search', tags: ['Search'] })
    .input(ReleaseResourceSchema)
    .output(ReleaseResourceSchema),
  postApiV1SearchBulk: oc
    .route({ method: 'POST', path: '/api/v1/search/bulk', tags: ['Search'] })
    .input(type(ReleaseResourceSchema).array())
    .output(ReleaseResourceSchema),
  getContentPath: oc
    .route({ method: 'GET', path: '/content/{path}', tags: ['StaticResource'] })
    .input(type({ path: type('string').and(/^(?!api\/).*/) })),
  get: oc
    .route({ method: 'GET', path: '/', tags: ['StaticResource'] })
    .input(type({ path: type('string') })),
  getPath: oc
    .route({ method: 'GET', path: '/{path}', tags: ['StaticResource'] })
    .input(type({ path: type('string').and(/^(?!api\/).*/) })),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(TagResourceSchema),
  putApiV1TagId: oc
    .route({ method: 'PUT', path: '/api/v1/tag/{id}', tags: ['Tag'] })
    .input(type({ id: type('string'), 'label?': type('string | null') }))
    .output(TagResourceSchema),
  deleteApiV1TagId: oc.route({ method: 'DELETE', path: '/api/v1/tag/{id}', tags: ['Tag'] }).input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  ),
  getApiV1Tag: oc
    .route({ method: 'GET', path: '/api/v1/tag', tags: ['Tag'] })
    .output(type(TagResourceSchema).array()),
  postApiV1Tag: oc
    .route({ method: 'POST', path: '/api/v1/tag', tags: ['Tag'] })
    .input(TagResourceSchema)
    .output(TagResourceSchema),
  getApiV1TagDetailId: oc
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
    .output(TagDetailsResourceSchema),
  getApiV1TagDetail: oc
    .route({ method: 'GET', path: '/api/v1/tag/detail', tags: ['TagDetails'] })
    .output(type(TagDetailsResourceSchema).array()),
  getApiV1SystemTask: oc
    .route({ method: 'GET', path: '/api/v1/system/task', tags: ['Task'] })
    .output(type(TaskResourceSchema).array()),
  getApiV1SystemTaskId: oc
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
    .output(TaskResourceSchema),
  getApiV1ConfigUiId: oc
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
    .output(UiConfigResourceSchema),
  putApiV1ConfigUiId: oc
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
    .output(UiConfigResourceSchema),
  getApiV1ConfigUi: oc
    .route({ method: 'GET', path: '/api/v1/config/ui', tags: ['UiConfig'] })
    .output(UiConfigResourceSchema),
  getApiV1Update: oc
    .route({ method: 'GET', path: '/api/v1/update', tags: ['Update'] })
    .output(type(UpdateResourceSchema).array()),
  getApiV1LogFileUpdate: oc
    .route({ method: 'GET', path: '/api/v1/log/file/update', tags: ['UpdateLogFile'] })
    .output(type(LogFileResourceSchema).array()),
  getApiV1LogFileUpdateFilename: oc
    .route({ method: 'GET', path: '/api/v1/log/file/update/{filename}', tags: ['UpdateLogFile'] })
    .input(type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) })),
}
