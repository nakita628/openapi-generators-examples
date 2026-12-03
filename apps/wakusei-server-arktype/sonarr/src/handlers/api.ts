import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddSeriesOptionsSchema,
  AlternateTitleResourceSchema,
  ApiInfoResourceSchema,
  AuthenticationRequiredTypeSchema,
  AuthenticationTypeSchema,
  AutoTaggingResourceSchema,
  AutoTaggingSpecificationSchemaSchema,
  BackupResourceSchema,
  BlocklistBulkResourceSchema,
  BlocklistResourcePagingResourceSchema,
  CertificateValidationTypeSchema,
  CommandResourceSchema,
  CustomFilterResourceSchema,
  CustomFormatBulkResourceSchema,
  CustomFormatResourceSchema,
  CustomFormatSpecificationSchemaSchema,
  DelayProfileResourceSchema,
  DiskSpaceResourceSchema,
  DownloadClientBulkResourceSchema,
  DownloadClientConfigResourceSchema,
  DownloadClientResourceSchema,
  DownloadProtocolSchema,
  EpisodeFileListResourceSchema,
  EpisodeFileResourceSchema,
  EpisodeHistoryEventTypeSchema,
  EpisodeResourcePagingResourceSchema,
  EpisodeResourceSchema,
  EpisodeTitleRequiredTypeSchema,
  FieldSchema,
  FileDateTypeSchema,
  HealthResourceSchema,
  HistoryResourcePagingResourceSchema,
  HistoryResourceSchema,
  HostConfigResourceSchema,
  ImportListBulkResourceSchema,
  ImportListConfigResourceSchema,
  ImportListExclusionBulkResourceSchema,
  ImportListExclusionResourcePagingResourceSchema,
  ImportListExclusionResourceSchema,
  ImportListResourceSchema,
  ImportListTypeSchema,
  IndexerBulkResourceSchema,
  IndexerConfigResourceSchema,
  IndexerFlagResourceSchema,
  IndexerResourceSchema,
  LanguageProfileItemResourceSchema,
  LanguageProfileResourceSchema,
  LanguageResourceSchema,
  LanguageSchema,
  ListSyncLevelTypeSchema,
  LocalizationLanguageResourceSchema,
  LocalizationResourceSchema,
  LogFileResourceSchema,
  LogResourcePagingResourceSchema,
  ManualImportReprocessResourceSchema,
  ManualImportResourceSchema,
  MediaCoverSchema,
  MediaInfoResourceSchema,
  MediaManagementConfigResourceSchema,
  MetadataResourceSchema,
  MonitorTypesSchema,
  NamingConfigResourceSchema,
  NewItemMonitorTypesSchema,
  NotificationResourceSchema,
  ParseResourceSchema,
  ProfileFormatItemResourceSchema,
  ProperDownloadTypesSchema,
  ProviderMessageSchema,
  ProxyTypeSchema,
  QualityDefinitionLimitsResourceSchema,
  QualityDefinitionResourceSchema,
  QualityModelSchema,
  QualityProfileQualityItemResourceSchema,
  QualityProfileResourceSchema,
  QualitySchema,
  QueueBulkResourceSchema,
  QueueResourcePagingResourceSchema,
  QueueResourceSchema,
  QueueStatusResourceSchema,
  QueueStatusSchema,
  RatingsSchema,
  ReleaseProfileResourceSchema,
  ReleaseResourceSchema,
  ReleaseTypeSchema,
  RemotePathMappingResourceSchema,
  RenameEpisodeResourceSchema,
  RescanAfterRefreshTypeSchema,
  RootFolderResourceSchema,
  SeasonPackUpgradeTypeSchema,
  SeasonPassResourceSchema,
  SeasonResourceSchema,
  SeasonTypeResourceSchema,
  SeriesEditorResourceSchema,
  SeriesFolderResourceSchema,
  SeriesResourceSchema,
  SeriesStatisticsResourceSchema,
  SeriesStatusTypeSchema,
  SeriesTranslationResourceSchema,
  SeriesTypesSchema,
  SortDirectionSchema,
  SystemResourceSchema,
  TagDetailsResourceSchema,
  TagExistingTypeSchema,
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

export const getApiV3Autotagging = os
  .route({ method: 'GET', path: '/api/v3/autotagging', tags: ['AutoTagging'] })
  .output(type(AutoTaggingResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Autotagging = os
  .route({ method: 'POST', path: '/api/v3/autotagging', tags: ['AutoTagging'] })
  .input(AutoTaggingResourceSchema)
  .output(AutoTaggingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AutotaggingId = os
  .route({ method: 'GET', path: '/api/v3/autotagging/{id}', tags: ['AutoTagging'] })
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
  .output(AutoTaggingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3AutotaggingId = os
  .route({ method: 'PUT', path: '/api/v3/autotagging/{id}', tags: ['AutoTagging'] })
  .input(
    type({
      id: type('string'),
      'name?': type('string | null'),
      'removeTagsAutomatically?': type('boolean'),
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'specifications?': type(type(AutoTaggingSpecificationSchemaSchema).array()).or('null'),
    }),
  )
  .output(AutoTaggingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AutotaggingId = os
  .route({ method: 'DELETE', path: '/api/v3/autotagging/{id}', tags: ['AutoTagging'] })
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

export const getApiV3AutotaggingSchema = os
  .route({ method: 'GET', path: '/api/v3/autotagging/schema', tags: ['AutoTagging'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3SystemBackup = os
  .route({ method: 'GET', path: '/api/v3/system/backup', tags: ['Backup'] })
  .output(type(BackupResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3SystemBackupId = os
  .route({ method: 'DELETE', path: '/api/v3/system/backup/{id}', tags: ['Backup'] })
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

export const postApiV3SystemBackupRestoreId = os
  .route({ method: 'POST', path: '/api/v3/system/backup/restore/{id}', tags: ['Backup'] })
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

export const postApiV3SystemBackupRestoreUpload = os
  .route({ method: 'POST', path: '/api/v3/system/backup/restore/upload', tags: ['Backup'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Blocklist = os
  .route({ method: 'GET', path: '/api/v3/blocklist', tags: ['Blocklist'] })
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
      'seriesIds?': type('unknown').pipe(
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
      'protocols?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(DownloadProtocolSchema).array(),
      ),
    }),
  )
  .output(BlocklistResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3BlocklistId = os
  .route({ method: 'DELETE', path: '/api/v3/blocklist/{id}', tags: ['Blocklist'] })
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

export const deleteApiV3BlocklistBulk = os
  .route({ method: 'DELETE', path: '/api/v3/blocklist/bulk', tags: ['Blocklist'] })
  .input(BlocklistBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Calendar = os
  .route({ method: 'GET', path: '/api/v3/calendar', tags: ['Calendar'] })
  .input(
    type({
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'unmonitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeEpisodeFile?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeEpisodeImages?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'tags?': type('string'),
    }),
  )
  .output(type(EpisodeResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3CalendarId = os
  .route({ method: 'GET', path: '/api/v3/calendar/{id}', tags: ['Calendar'] })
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
  .output(EpisodeResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Command = os
  .route({ method: 'GET', path: '/api/v3/command', tags: ['Command'] })
  .output(type(CommandResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Command = os
  .route({ method: 'POST', path: '/api/v3/command', tags: ['Command'] })
  .input(CommandResourceSchema)
  .output(CommandResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3CommandId = os
  .route({ method: 'GET', path: '/api/v3/command/{id}', tags: ['Command'] })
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

export const deleteApiV3CommandId = os
  .route({ method: 'DELETE', path: '/api/v3/command/{id}', tags: ['Command'] })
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

export const getApiV3Customfilter = os
  .route({ method: 'GET', path: '/api/v3/customfilter', tags: ['CustomFilter'] })
  .output(type(CustomFilterResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Customfilter = os
  .route({ method: 'POST', path: '/api/v3/customfilter', tags: ['CustomFilter'] })
  .input(CustomFilterResourceSchema)
  .output(CustomFilterResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3CustomfilterId = os
  .route({ method: 'GET', path: '/api/v3/customfilter/{id}', tags: ['CustomFilter'] })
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

export const putApiV3CustomfilterId = os
  .route({ method: 'PUT', path: '/api/v3/customfilter/{id}', tags: ['CustomFilter'] })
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

export const deleteApiV3CustomfilterId = os
  .route({ method: 'DELETE', path: '/api/v3/customfilter/{id}', tags: ['CustomFilter'] })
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

export const getApiV3Customformat = os
  .route({ method: 'GET', path: '/api/v3/customformat', tags: ['CustomFormat'] })
  .output(type(CustomFormatResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Customformat = os
  .route({ method: 'POST', path: '/api/v3/customformat', tags: ['CustomFormat'] })
  .input(CustomFormatResourceSchema)
  .output(CustomFormatResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3CustomformatId = os
  .route({ method: 'GET', path: '/api/v3/customformat/{id}', tags: ['CustomFormat'] })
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
  .output(CustomFormatResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3CustomformatId = os
  .route({ method: 'PUT', path: '/api/v3/customformat/{id}', tags: ['CustomFormat'] })
  .input(
    type({
      id: type('string'),
      'name?': type('string | null'),
      'includeCustomFormatWhenRenaming?': type('boolean | null'),
      'specifications?': type(type(CustomFormatSpecificationSchemaSchema).array()).or('null'),
    }),
  )
  .output(CustomFormatResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3CustomformatId = os
  .route({ method: 'DELETE', path: '/api/v3/customformat/{id}', tags: ['CustomFormat'] })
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

export const putApiV3CustomformatBulk = os
  .route({ method: 'PUT', path: '/api/v3/customformat/bulk', tags: ['CustomFormat'] })
  .input(CustomFormatBulkResourceSchema)
  .output(CustomFormatResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3CustomformatBulk = os
  .route({ method: 'DELETE', path: '/api/v3/customformat/bulk', tags: ['CustomFormat'] })
  .input(CustomFormatBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3CustomformatSchema = os
  .route({ method: 'GET', path: '/api/v3/customformat/schema', tags: ['CustomFormat'] })
  .output(type(CustomFormatSpecificationSchemaSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3WantedCutoff = os
  .route({ method: 'GET', path: '/api/v3/wanted/cutoff', tags: ['Cutoff'] })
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
      'includeSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeEpisodeFile?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'monitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(EpisodeResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3WantedCutoffId = os
  .route({ method: 'GET', path: '/api/v3/wanted/cutoff/{id}', tags: ['Cutoff'] })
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
  .output(EpisodeResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Delayprofile = os
  .route({ method: 'GET', path: '/api/v3/delayprofile', tags: ['DelayProfile'] })
  .output(type(DelayProfileResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Delayprofile = os
  .route({ method: 'POST', path: '/api/v3/delayprofile', tags: ['DelayProfile'] })
  .input(DelayProfileResourceSchema)
  .output(DelayProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3DelayprofileId = os
  .route({ method: 'GET', path: '/api/v3/delayprofile/{id}', tags: ['DelayProfile'] })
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
  .output(DelayProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3DelayprofileId = os
  .route({ method: 'PUT', path: '/api/v3/delayprofile/{id}', tags: ['DelayProfile'] })
  .input(
    type({
      id: type('string'),
      'enableUsenet?': type('boolean'),
      'enableTorrent?': type('boolean'),
      'preferredProtocol?': DownloadProtocolSchema,
      'usenetDelay?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'torrentDelay?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'bypassIfHighestQuality?': type('boolean'),
      'bypassIfAboveCustomFormatScore?': type('boolean'),
      'minimumCustomFormatScore?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'order?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
    }),
  )
  .output(DelayProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3DelayprofileId = os
  .route({ method: 'DELETE', path: '/api/v3/delayprofile/{id}', tags: ['DelayProfile'] })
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

export const putApiV3DelayprofileReorderId = os
  .route({ method: 'PUT', path: '/api/v3/delayprofile/reorder/{id}', tags: ['DelayProfile'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(DelayProfileResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Diskspace = os
  .route({ method: 'GET', path: '/api/v3/diskspace', tags: ['DiskSpace'] })
  .output(type(DiskSpaceResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Downloadclient = os
  .route({ method: 'GET', path: '/api/v3/downloadclient', tags: ['DownloadClient'] })
  .output(type(DownloadClientResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Downloadclient = os
  .route({ method: 'POST', path: '/api/v3/downloadclient', tags: ['DownloadClient'] })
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
      'removeCompletedDownloads?': type('boolean'),
      'removeFailedDownloads?': type('boolean'),
    }),
  )
  .output(DownloadClientResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3DownloadclientId = os
  .route({ method: 'GET', path: '/api/v3/downloadclient/{id}', tags: ['DownloadClient'] })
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

export const putApiV3DownloadclientId = os
  .route({ method: 'PUT', path: '/api/v3/downloadclient/{id}', tags: ['DownloadClient'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      'removeCompletedDownloads?': type('boolean'),
      'removeFailedDownloads?': type('boolean'),
    }),
  )
  .output(DownloadClientResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3DownloadclientId = os
  .route({ method: 'DELETE', path: '/api/v3/downloadclient/{id}', tags: ['DownloadClient'] })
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

export const putApiV3DownloadclientBulk = os
  .route({ method: 'PUT', path: '/api/v3/downloadclient/bulk', tags: ['DownloadClient'] })
  .input(DownloadClientBulkResourceSchema)
  .output(DownloadClientResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3DownloadclientBulk = os
  .route({ method: 'DELETE', path: '/api/v3/downloadclient/bulk', tags: ['DownloadClient'] })
  .input(DownloadClientBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3DownloadclientSchema = os
  .route({ method: 'GET', path: '/api/v3/downloadclient/schema', tags: ['DownloadClient'] })
  .output(type(DownloadClientResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3DownloadclientTest = os
  .route({ method: 'POST', path: '/api/v3/downloadclient/test', tags: ['DownloadClient'] })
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
      'removeCompletedDownloads?': type('boolean'),
      'removeFailedDownloads?': type('boolean'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3DownloadclientTestall = os
  .route({ method: 'POST', path: '/api/v3/downloadclient/testall', tags: ['DownloadClient'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3DownloadclientActionName = os
  .route({ method: 'POST', path: '/api/v3/downloadclient/action/{name}', tags: ['DownloadClient'] })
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
      'removeCompletedDownloads?': type('boolean'),
      'removeFailedDownloads?': type('boolean'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigDownloadclient = os
  .route({ method: 'GET', path: '/api/v3/config/downloadclient', tags: ['DownloadClientConfig'] })
  .output(DownloadClientConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigDownloadclientId = os
  .route({
    method: 'GET',
    path: '/api/v3/config/downloadclient/{id}',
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

export const putApiV3ConfigDownloadclientId = os
  .route({
    method: 'PUT',
    path: '/api/v3/config/downloadclient/{id}',
    tags: ['DownloadClientConfig'],
  })
  .input(
    type({
      id: type('string'),
      'downloadClientWorkingFolders?': type('string | null'),
      'enableCompletedDownloadHandling?': type('boolean'),
      'autoRedownloadFailed?': type('boolean'),
      'autoRedownloadFailedFromInteractiveSearch?': type('boolean'),
    }),
  )
  .output(DownloadClientConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Episode = os
  .route({ method: 'GET', path: '/api/v3/episode', tags: ['Episode'] })
  .input(
    type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seasonNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'episodeIds?': type('unknown').pipe(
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
      'episodeFileId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'includeSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeEpisodeFile?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(EpisodeResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3EpisodeId = os
  .route({ method: 'GET', path: '/api/v3/episode/{id}', tags: ['Episode'] })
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
  .output(EpisodeResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3EpisodeId = os
  .route({ method: 'PUT', path: '/api/v3/episode/{id}', tags: ['Episode'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seriesId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tvdbId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'episodeFileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seasonNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'episodeNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'title?': type('string | null'),
      'airDate?': type('string | null'),
      'airDateUtc?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'lastSearchTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'runtime?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'finaleType?': type('string | null'),
      'overview?': type('string | null'),
      'episodeFile?': EpisodeFileResourceSchema,
      'hasFile?': type('boolean'),
      'monitored?': type('boolean'),
      'absoluteEpisodeNumber?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ),
      'sceneAbsoluteEpisodeNumber?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ),
      'sceneEpisodeNumber?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ),
      'sceneSeasonNumber?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ),
      'unverifiedSceneNumbering?': type('boolean'),
      'series?': SeriesResourceSchema,
      'images?': type(type(MediaCoverSchema).array()).or('null'),
    }),
  )
  .output(EpisodeResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3EpisodeMonitor = os
  .route({ method: 'PUT', path: '/api/v3/episode/monitor', tags: ['Episode'] })
  .input(
    type({
      'includeImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'episodeIds?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
      ).or('null'),
      'monitored?': type('boolean'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Episodefile = os
  .route({ method: 'GET', path: '/api/v3/episodefile', tags: ['EpisodeFile'] })
  .input(
    type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'episodeFileIds?': type('unknown').pipe(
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
  .output(type(EpisodeFileResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3EpisodefileId = os
  .route({ method: 'GET', path: '/api/v3/episodefile/{id}', tags: ['EpisodeFile'] })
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
  .output(EpisodeFileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3EpisodefileId = os
  .route({ method: 'PUT', path: '/api/v3/episodefile/{id}', tags: ['EpisodeFile'] })
  .input(
    type({
      id: type('string'),
      'seriesId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seasonNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'relativePath?': type('string | null'),
      'path?': type('string | null'),
      'size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'dateAdded?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'sceneName?': type('string | null'),
      'releaseGroup?': type('string | null'),
      'languages?': type(type(LanguageSchema).array()).or('null'),
      'quality?': QualityModelSchema,
      'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
      'customFormatScore?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'indexerFlags?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
      'releaseType?': ReleaseTypeSchema,
      'mediaInfo?': MediaInfoResourceSchema,
      'qualityCutoffNotMet?': type('boolean'),
    }),
  )
  .output(EpisodeFileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3EpisodefileId = os
  .route({ method: 'DELETE', path: '/api/v3/episodefile/{id}', tags: ['EpisodeFile'] })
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

export const putApiV3EpisodefileEditor = os
  .route({
    method: 'PUT',
    path: '/api/v3/episodefile/editor',
    tags: ['EpisodeFile'],
    deprecated: true,
  })
  .input(EpisodeFileListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3EpisodefileBulk = os
  .route({ method: 'PUT', path: '/api/v3/episodefile/bulk', tags: ['EpisodeFile'] })
  .input(type(EpisodeFileResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3EpisodefileBulk = os
  .route({ method: 'DELETE', path: '/api/v3/episodefile/bulk', tags: ['EpisodeFile'] })
  .input(EpisodeFileListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Filesystem = os
  .route({ method: 'GET', path: '/api/v3/filesystem', tags: ['FileSystem'] })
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

export const getApiV3FilesystemType = os
  .route({ method: 'GET', path: '/api/v3/filesystem/type', tags: ['FileSystem'] })
  .input(type({ 'path?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3FilesystemMediafiles = os
  .route({ method: 'GET', path: '/api/v3/filesystem/mediafiles', tags: ['FileSystem'] })
  .input(type({ 'path?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Health = os
  .route({ method: 'GET', path: '/api/v3/health', tags: ['Health'] })
  .output(type(HealthResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3History = os
  .route({ method: 'GET', path: '/api/v3/history', tags: ['History'] })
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
      'includeSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeEpisode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      'episodeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'downloadId?': type('string'),
      'seriesIds?': type('unknown').pipe(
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
      'languages?': type('unknown').pipe(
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
      'quality?': type('unknown').pipe(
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

export const getApiV3HistorySince = os
  .route({ method: 'GET', path: '/api/v3/history/since', tags: ['History'] })
  .input(
    type({
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'eventType?': EpisodeHistoryEventTypeSchema,
      'includeSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeEpisode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(HistoryResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3HistorySeries = os
  .route({ method: 'GET', path: '/api/v3/history/series', tags: ['History'] })
  .input(
    type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seasonNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'eventType?': EpisodeHistoryEventTypeSchema,
      'includeSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeEpisode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(HistoryResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3HistoryFailedId = os
  .route({ method: 'POST', path: '/api/v3/history/failed/{id}', tags: ['History'] })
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

export const getApiV3ConfigHost = os
  .route({ method: 'GET', path: '/api/v3/config/host', tags: ['HostConfig'] })
  .output(HostConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigHostId = os
  .route({ method: 'GET', path: '/api/v3/config/host/{id}', tags: ['HostConfig'] })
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

export const putApiV3ConfigHostId = os
  .route({ method: 'PUT', path: '/api/v3/config/host/{id}', tags: ['HostConfig'] })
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
      'allowedHosts?': type('string | null'),
      'analyticsEnabled?': type('boolean'),
      'username?': type('string | null'),
      'password?': type('string | null'),
      'passwordConfirmation?': type('string | null'),
      'oidcAuthority?': type('string | null'),
      'oidcClientId?': type('string | null'),
      'oidcClientSecret?': type('string | null'),
      'oidcUserIdentifier?': type('string | null'),
      'oidcScopes?': type('string | null'),
      'logLevel?': type('string | null'),
      'logSizeLimit?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'consoleLogLevel?': type('string | null'),
      'branch?': type('string | null'),
      'apiKey?': type('string | null'),
      'sslCertPath?': type('string | null'),
      'sslKeyPath?': type('string | null'),
      'sslCertPassword?': type('string | null'),
      'urlBase?': type('string | null'),
      'trustedNetworks?': type('string | null'),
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
      'trustCgnatIpAddresses?': type('boolean'),
    }),
  )
  .output(HostConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Importlist = os
  .route({ method: 'GET', path: '/api/v3/importlist', tags: ['ImportList'] })
  .output(type(ImportListResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Importlist = os
  .route({ method: 'POST', path: '/api/v3/importlist', tags: ['ImportList'] })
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
      'presets?': type(type(ImportListResourceSchema).array()).or('null'),
      'enableAutomaticAdd?': type('boolean'),
      'searchForMissingEpisodes?': type('boolean'),
      'shouldMonitor?': MonitorTypesSchema,
      'monitorNewItems?': NewItemMonitorTypesSchema,
      'rootFolderPath?': type('string | null'),
      'qualityProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seriesType?': SeriesTypesSchema,
      'language?': LanguageSchema,
      'seasonFolder?': type('boolean'),
      'listType?': ImportListTypeSchema,
      'listOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minRefreshInterval?': type('string'),
      'tagExisting?': TagExistingTypeSchema,
    }),
  )
  .output(ImportListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ImportlistId = os
  .route({ method: 'GET', path: '/api/v3/importlist/{id}', tags: ['ImportList'] })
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
  .output(ImportListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ImportlistId = os
  .route({ method: 'PUT', path: '/api/v3/importlist/{id}', tags: ['ImportList'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      'presets?': type(type(ImportListResourceSchema).array()).or('null'),
      'enableAutomaticAdd?': type('boolean'),
      'searchForMissingEpisodes?': type('boolean'),
      'shouldMonitor?': MonitorTypesSchema,
      'monitorNewItems?': NewItemMonitorTypesSchema,
      'rootFolderPath?': type('string | null'),
      'qualityProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seriesType?': SeriesTypesSchema,
      'language?': LanguageSchema,
      'seasonFolder?': type('boolean'),
      'listType?': ImportListTypeSchema,
      'listOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minRefreshInterval?': type('string'),
      'tagExisting?': TagExistingTypeSchema,
    }),
  )
  .output(ImportListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3ImportlistId = os
  .route({ method: 'DELETE', path: '/api/v3/importlist/{id}', tags: ['ImportList'] })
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

export const putApiV3ImportlistBulk = os
  .route({ method: 'PUT', path: '/api/v3/importlist/bulk', tags: ['ImportList'] })
  .input(ImportListBulkResourceSchema)
  .output(ImportListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3ImportlistBulk = os
  .route({ method: 'DELETE', path: '/api/v3/importlist/bulk', tags: ['ImportList'] })
  .input(ImportListBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ImportlistSchema = os
  .route({ method: 'GET', path: '/api/v3/importlist/schema', tags: ['ImportList'] })
  .output(type(ImportListResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3ImportlistTest = os
  .route({ method: 'POST', path: '/api/v3/importlist/test', tags: ['ImportList'] })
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
      'presets?': type(type(ImportListResourceSchema).array()).or('null'),
      'enableAutomaticAdd?': type('boolean'),
      'searchForMissingEpisodes?': type('boolean'),
      'shouldMonitor?': MonitorTypesSchema,
      'monitorNewItems?': NewItemMonitorTypesSchema,
      'rootFolderPath?': type('string | null'),
      'qualityProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seriesType?': SeriesTypesSchema,
      'language?': LanguageSchema,
      'seasonFolder?': type('boolean'),
      'listType?': ImportListTypeSchema,
      'listOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minRefreshInterval?': type('string'),
      'tagExisting?': TagExistingTypeSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3ImportlistTestall = os
  .route({ method: 'POST', path: '/api/v3/importlist/testall', tags: ['ImportList'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3ImportlistActionName = os
  .route({ method: 'POST', path: '/api/v3/importlist/action/{name}', tags: ['ImportList'] })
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
      'presets?': type(type(ImportListResourceSchema).array()).or('null'),
      'enableAutomaticAdd?': type('boolean'),
      'searchForMissingEpisodes?': type('boolean'),
      'shouldMonitor?': MonitorTypesSchema,
      'monitorNewItems?': NewItemMonitorTypesSchema,
      'rootFolderPath?': type('string | null'),
      'qualityProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seriesType?': SeriesTypesSchema,
      'language?': LanguageSchema,
      'seasonFolder?': type('boolean'),
      'listType?': ImportListTypeSchema,
      'listOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minRefreshInterval?': type('string'),
      'tagExisting?': TagExistingTypeSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigImportlist = os
  .route({ method: 'GET', path: '/api/v3/config/importlist', tags: ['ImportListConfig'] })
  .output(ImportListConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigImportlistId = os
  .route({ method: 'GET', path: '/api/v3/config/importlist/{id}', tags: ['ImportListConfig'] })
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
  .output(ImportListConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ConfigImportlistId = os
  .route({ method: 'PUT', path: '/api/v3/config/importlist/{id}', tags: ['ImportListConfig'] })
  .input(
    type({
      id: type('string'),
      'listSyncLevel?': ListSyncLevelTypeSchema,
      'listSyncTag?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(ImportListConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Importlistexclusion = os
  .route({
    method: 'GET',
    path: '/api/v3/importlistexclusion',
    tags: ['ImportListExclusion'],
    deprecated: true,
  })
  .output(type(ImportListExclusionResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Importlistexclusion = os
  .route({ method: 'POST', path: '/api/v3/importlistexclusion', tags: ['ImportListExclusion'] })
  .input(ImportListExclusionResourceSchema)
  .output(ImportListExclusionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ImportlistexclusionPaged = os
  .route({
    method: 'GET',
    path: '/api/v3/importlistexclusion/paged',
    tags: ['ImportListExclusion'],
  })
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
    }),
  )
  .output(ImportListExclusionResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ImportlistexclusionId = os
  .route({ method: 'GET', path: '/api/v3/importlistexclusion/{id}', tags: ['ImportListExclusion'] })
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
  .output(ImportListExclusionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ImportlistexclusionId = os
  .route({ method: 'PUT', path: '/api/v3/importlistexclusion/{id}', tags: ['ImportListExclusion'] })
  .input(
    type({
      id: type('string'),
      'tvdbId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'title?': type('string | null'),
    }),
  )
  .output(ImportListExclusionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3ImportlistexclusionId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/importlistexclusion/{id}',
    tags: ['ImportListExclusion'],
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3ImportlistexclusionBulk = os
  .route({
    method: 'DELETE',
    path: '/api/v3/importlistexclusion/bulk',
    tags: ['ImportListExclusion'],
  })
  .input(ImportListExclusionBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Indexer = os
  .route({ method: 'GET', path: '/api/v3/indexer', tags: ['Indexer'] })
  .output(type(IndexerResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Indexer = os
  .route({ method: 'POST', path: '/api/v3/indexer', tags: ['Indexer'] })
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
      'enableRss?': type('boolean'),
      'enableAutomaticSearch?': type('boolean'),
      'enableInteractiveSearch?': type('boolean'),
      'supportsRss?': type('boolean'),
      'supportsSearch?': type('boolean'),
      'protocol?': DownloadProtocolSchema,
      'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seasonSearchMaximumSingleEpisodeAge?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'downloadClientId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(IndexerResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3IndexerId = os
  .route({ method: 'GET', path: '/api/v3/indexer/{id}', tags: ['Indexer'] })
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

export const putApiV3IndexerId = os
  .route({ method: 'PUT', path: '/api/v3/indexer/{id}', tags: ['Indexer'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      'enableRss?': type('boolean'),
      'enableAutomaticSearch?': type('boolean'),
      'enableInteractiveSearch?': type('boolean'),
      'supportsRss?': type('boolean'),
      'supportsSearch?': type('boolean'),
      'protocol?': DownloadProtocolSchema,
      'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seasonSearchMaximumSingleEpisodeAge?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'downloadClientId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(IndexerResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3IndexerId = os
  .route({ method: 'DELETE', path: '/api/v3/indexer/{id}', tags: ['Indexer'] })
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

export const putApiV3IndexerBulk = os
  .route({ method: 'PUT', path: '/api/v3/indexer/bulk', tags: ['Indexer'] })
  .input(IndexerBulkResourceSchema)
  .output(IndexerResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3IndexerBulk = os
  .route({ method: 'DELETE', path: '/api/v3/indexer/bulk', tags: ['Indexer'] })
  .input(IndexerBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3IndexerSchema = os
  .route({ method: 'GET', path: '/api/v3/indexer/schema', tags: ['Indexer'] })
  .output(type(IndexerResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3IndexerTest = os
  .route({ method: 'POST', path: '/api/v3/indexer/test', tags: ['Indexer'] })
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
      'enableRss?': type('boolean'),
      'enableAutomaticSearch?': type('boolean'),
      'enableInteractiveSearch?': type('boolean'),
      'supportsRss?': type('boolean'),
      'supportsSearch?': type('boolean'),
      'protocol?': DownloadProtocolSchema,
      'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seasonSearchMaximumSingleEpisodeAge?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'downloadClientId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3IndexerTestall = os
  .route({ method: 'POST', path: '/api/v3/indexer/testall', tags: ['Indexer'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3IndexerActionName = os
  .route({ method: 'POST', path: '/api/v3/indexer/action/{name}', tags: ['Indexer'] })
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
      'enableRss?': type('boolean'),
      'enableAutomaticSearch?': type('boolean'),
      'enableInteractiveSearch?': type('boolean'),
      'supportsRss?': type('boolean'),
      'supportsSearch?': type('boolean'),
      'protocol?': DownloadProtocolSchema,
      'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seasonSearchMaximumSingleEpisodeAge?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'downloadClientId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigIndexer = os
  .route({ method: 'GET', path: '/api/v3/config/indexer', tags: ['IndexerConfig'] })
  .output(IndexerConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigIndexerId = os
  .route({ method: 'GET', path: '/api/v3/config/indexer/{id}', tags: ['IndexerConfig'] })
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
  .output(IndexerConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ConfigIndexerId = os
  .route({ method: 'PUT', path: '/api/v3/config/indexer/{id}', tags: ['IndexerConfig'] })
  .input(
    type({
      id: type('string'),
      'minimumAge?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'retention?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maximumSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'rssSyncInterval?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(IndexerConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Indexerflag = os
  .route({ method: 'GET', path: '/api/v3/indexerflag', tags: ['IndexerFlag'] })
  .output(type(IndexerFlagResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Language = os
  .route({ method: 'GET', path: '/api/v3/language', tags: ['Language'] })
  .output(type(LanguageResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LanguageId = os
  .route({ method: 'GET', path: '/api/v3/language/{id}', tags: ['Language'] })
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
  .output(LanguageResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Languageprofile = os
  .route({
    method: 'GET',
    path: '/api/v3/languageprofile',
    tags: ['LanguageProfile'],
    deprecated: true,
  })
  .output(type(LanguageProfileResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Languageprofile = os
  .route({
    method: 'POST',
    path: '/api/v3/languageprofile',
    tags: ['LanguageProfile'],
    deprecated: true,
  })
  .input(LanguageProfileResourceSchema)
  .output(LanguageProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LanguageprofileId = os
  .route({ method: 'GET', path: '/api/v3/languageprofile/{id}', tags: ['LanguageProfile'] })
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
  .output(LanguageProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3LanguageprofileId = os
  .route({
    method: 'PUT',
    path: '/api/v3/languageprofile/{id}',
    tags: ['LanguageProfile'],
    deprecated: true,
  })
  .input(
    type({
      id: type('string'),
      'name?': type('string | null'),
      'upgradeAllowed?': type('boolean'),
      'cutoff?': LanguageSchema,
      'languages?': type(type(LanguageProfileItemResourceSchema).array()).or('null'),
    }),
  )
  .output(LanguageProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3LanguageprofileId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/languageprofile/{id}',
    tags: ['LanguageProfile'],
    deprecated: true,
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LanguageprofileSchema = os
  .route({
    method: 'GET',
    path: '/api/v3/languageprofile/schema',
    tags: ['LanguageProfileSchema'],
    deprecated: true,
  })
  .output(LanguageProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Localization = os
  .route({ method: 'GET', path: '/api/v3/localization', tags: ['Localization'] })
  .output(LocalizationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LocalizationLanguage = os
  .route({ method: 'GET', path: '/api/v3/localization/language', tags: ['Localization'] })
  .output(LocalizationLanguageResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LocalizationId = os
  .route({ method: 'GET', path: '/api/v3/localization/{id}', tags: ['Localization'] })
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
  .output(LocalizationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Log = os
  .route({ method: 'GET', path: '/api/v3/log', tags: ['Log'] })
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

export const getApiV3LogFile = os
  .route({ method: 'GET', path: '/api/v3/log/file', tags: ['LogFile'] })
  .output(type(LogFileResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LogFileFilename = os
  .route({ method: 'GET', path: '/api/v3/log/file/{filename}', tags: ['LogFile'] })
  .input(type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Manualimport = os
  .route({ method: 'GET', path: '/api/v3/manualimport', tags: ['ManualImport'] })
  .input(
    type({
      'folder?': type('string'),
      'downloadId?': type('string'),
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seasonNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'filterExistingFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(ManualImportResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Manualimport = os
  .route({ method: 'POST', path: '/api/v3/manualimport', tags: ['ManualImport'] })
  .input(type(ManualImportReprocessResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MediacoverSeriesIdFilename = os
  .route({ method: 'GET', path: '/api/v3/mediacover/{seriesId}/{filename}', tags: ['MediaCover'] })
  .input(
    type({
      seriesId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      filename: type('string').and(/(.+)\.(jpg|png|gif)/),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigMediamanagement = os
  .route({ method: 'GET', path: '/api/v3/config/mediamanagement', tags: ['MediaManagementConfig'] })
  .output(MediaManagementConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigMediamanagementId = os
  .route({
    method: 'GET',
    path: '/api/v3/config/mediamanagement/{id}',
    tags: ['MediaManagementConfig'],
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
  .output(MediaManagementConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ConfigMediamanagementId = os
  .route({
    method: 'PUT',
    path: '/api/v3/config/mediamanagement/{id}',
    tags: ['MediaManagementConfig'],
  })
  .input(
    type({
      id: type('string'),
      'autoUnmonitorPreviouslyDownloadedEpisodes?': type('boolean'),
      'recycleBin?': type('string | null'),
      'recycleBinCleanupDays?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'downloadPropersAndRepacks?': ProperDownloadTypesSchema,
      'createEmptySeriesFolders?': type('boolean'),
      'deleteEmptyFolders?': type('boolean'),
      'fileDate?': FileDateTypeSchema,
      'rescanAfterRefresh?': RescanAfterRefreshTypeSchema,
      'setPermissionsLinux?': type('boolean'),
      'chmodFolder?': type('string | null'),
      'chownGroup?': type('string | null'),
      'episodeTitleRequired?': EpisodeTitleRequiredTypeSchema,
      'skipFreeSpaceCheckWhenGrabbing?': type('boolean'),
      'skipFreeSpaceCheckWhenImporting?': type('boolean'),
      'minimumFreeSpaceWhenImporting?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'copyUsingHardlinks?': type('boolean'),
      'useScriptImport?': type('boolean'),
      'scriptImportPath?': type('string | null'),
      'importExtraFiles?': type('boolean'),
      'extraFileExtensions?': type('string | null'),
      'enableMediaInfo?': type('boolean'),
      'userRejectedExtensions?': type('string | null'),
      'seasonPackUpgrade?': SeasonPackUpgradeTypeSchema,
      'seasonPackUpgradeThreshold?': type('number'),
    }),
  )
  .output(MediaManagementConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Metadata = os
  .route({ method: 'GET', path: '/api/v3/metadata', tags: ['Metadata'] })
  .output(type(MetadataResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Metadata = os
  .route({ method: 'POST', path: '/api/v3/metadata', tags: ['Metadata'] })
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
      'presets?': type(type(MetadataResourceSchema).array()).or('null'),
      'enable?': type('boolean'),
    }),
  )
  .output(MetadataResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MetadataId = os
  .route({ method: 'GET', path: '/api/v3/metadata/{id}', tags: ['Metadata'] })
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
  .output(MetadataResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3MetadataId = os
  .route({ method: 'PUT', path: '/api/v3/metadata/{id}', tags: ['Metadata'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      'presets?': type(type(MetadataResourceSchema).array()).or('null'),
      'enable?': type('boolean'),
    }),
  )
  .output(MetadataResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3MetadataId = os
  .route({ method: 'DELETE', path: '/api/v3/metadata/{id}', tags: ['Metadata'] })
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

export const getApiV3MetadataSchema = os
  .route({ method: 'GET', path: '/api/v3/metadata/schema', tags: ['Metadata'] })
  .output(type(MetadataResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3MetadataTest = os
  .route({ method: 'POST', path: '/api/v3/metadata/test', tags: ['Metadata'] })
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
      'presets?': type(type(MetadataResourceSchema).array()).or('null'),
      'enable?': type('boolean'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3MetadataTestall = os
  .route({ method: 'POST', path: '/api/v3/metadata/testall', tags: ['Metadata'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3MetadataActionName = os
  .route({ method: 'POST', path: '/api/v3/metadata/action/{name}', tags: ['Metadata'] })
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
      'presets?': type(type(MetadataResourceSchema).array()).or('null'),
      'enable?': type('boolean'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3WantedMissing = os
  .route({ method: 'GET', path: '/api/v3/wanted/missing', tags: ['Missing'] })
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
      'includeSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'monitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(EpisodeResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3WantedMissingId = os
  .route({ method: 'GET', path: '/api/v3/wanted/missing/{id}', tags: ['Missing'] })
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
  .output(EpisodeResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigNaming = os
  .route({ method: 'GET', path: '/api/v3/config/naming', tags: ['NamingConfig'] })
  .output(NamingConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigNamingId = os
  .route({ method: 'GET', path: '/api/v3/config/naming/{id}', tags: ['NamingConfig'] })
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
  .output(NamingConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ConfigNamingId = os
  .route({ method: 'PUT', path: '/api/v3/config/naming/{id}', tags: ['NamingConfig'] })
  .input(
    type({
      id: type('string'),
      'renameEpisodes?': type('boolean'),
      'replaceIllegalCharacters?': type('boolean'),
      'colonReplacementFormat?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'customColonReplacementFormat?': type('string | null'),
      'multiEpisodeStyle?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'standardEpisodeFormat?': type('string | null'),
      'dailyEpisodeFormat?': type('string | null'),
      'animeEpisodeFormat?': type('string | null'),
      'seriesFolderFormat?': type('string | null'),
      'seasonFolderFormat?': type('string | null'),
      'specialsFolderFormat?': type('string | null'),
    }),
  )
  .output(NamingConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigNamingExamples = os
  .route({ method: 'GET', path: '/api/v3/config/naming/examples', tags: ['NamingConfig'] })
  .input(
    type({
      'renameEpisodes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'replaceIllegalCharacters?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'colonReplacementFormat?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'customColonReplacementFormat?': type('string'),
      'multiEpisodeStyle?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'standardEpisodeFormat?': type('string'),
      'dailyEpisodeFormat?': type('string'),
      'animeEpisodeFormat?': type('string'),
      'seriesFolderFormat?': type('string'),
      'seasonFolderFormat?': type('string'),
      'specialsFolderFormat?': type('string'),
      'id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'resourceName?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Notification = os
  .route({ method: 'GET', path: '/api/v3/notification', tags: ['Notification'] })
  .output(type(NotificationResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Notification = os
  .route({ method: 'POST', path: '/api/v3/notification', tags: ['Notification'] })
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
      'onDownload?': type('boolean'),
      'onUpgrade?': type('boolean'),
      'onImportComplete?': type('boolean'),
      'onRename?': type('boolean'),
      'onSeriesAdd?': type('boolean'),
      'onSeriesDelete?': type('boolean'),
      'onEpisodeFileDelete?': type('boolean'),
      'onEpisodeFileDeleteForUpgrade?': type('boolean'),
      'onHealthIssue?': type('boolean'),
      'includeHealthWarnings?': type('boolean'),
      'onHealthRestored?': type('boolean'),
      'onApplicationUpdate?': type('boolean'),
      'onManualInteractionRequired?': type('boolean'),
      'supportsOnGrab?': type('boolean'),
      'supportsOnDownload?': type('boolean'),
      'supportsOnUpgrade?': type('boolean'),
      'supportsOnImportComplete?': type('boolean'),
      'supportsOnRename?': type('boolean'),
      'supportsOnSeriesAdd?': type('boolean'),
      'supportsOnSeriesDelete?': type('boolean'),
      'supportsOnEpisodeFileDelete?': type('boolean'),
      'supportsOnEpisodeFileDeleteForUpgrade?': type('boolean'),
      'supportsOnHealthIssue?': type('boolean'),
      'supportsOnHealthRestored?': type('boolean'),
      'supportsOnApplicationUpdate?': type('boolean'),
      'supportsOnManualInteractionRequired?': type('boolean'),
      'testCommand?': type('string | null'),
    }),
  )
  .output(NotificationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3NotificationId = os
  .route({ method: 'GET', path: '/api/v3/notification/{id}', tags: ['Notification'] })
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

export const putApiV3NotificationId = os
  .route({ method: 'PUT', path: '/api/v3/notification/{id}', tags: ['Notification'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      'onDownload?': type('boolean'),
      'onUpgrade?': type('boolean'),
      'onImportComplete?': type('boolean'),
      'onRename?': type('boolean'),
      'onSeriesAdd?': type('boolean'),
      'onSeriesDelete?': type('boolean'),
      'onEpisodeFileDelete?': type('boolean'),
      'onEpisodeFileDeleteForUpgrade?': type('boolean'),
      'onHealthIssue?': type('boolean'),
      'includeHealthWarnings?': type('boolean'),
      'onHealthRestored?': type('boolean'),
      'onApplicationUpdate?': type('boolean'),
      'onManualInteractionRequired?': type('boolean'),
      'supportsOnGrab?': type('boolean'),
      'supportsOnDownload?': type('boolean'),
      'supportsOnUpgrade?': type('boolean'),
      'supportsOnImportComplete?': type('boolean'),
      'supportsOnRename?': type('boolean'),
      'supportsOnSeriesAdd?': type('boolean'),
      'supportsOnSeriesDelete?': type('boolean'),
      'supportsOnEpisodeFileDelete?': type('boolean'),
      'supportsOnEpisodeFileDeleteForUpgrade?': type('boolean'),
      'supportsOnHealthIssue?': type('boolean'),
      'supportsOnHealthRestored?': type('boolean'),
      'supportsOnApplicationUpdate?': type('boolean'),
      'supportsOnManualInteractionRequired?': type('boolean'),
      'testCommand?': type('string | null'),
    }),
  )
  .output(NotificationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3NotificationId = os
  .route({ method: 'DELETE', path: '/api/v3/notification/{id}', tags: ['Notification'] })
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

export const getApiV3NotificationSchema = os
  .route({ method: 'GET', path: '/api/v3/notification/schema', tags: ['Notification'] })
  .output(type(NotificationResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3NotificationTest = os
  .route({ method: 'POST', path: '/api/v3/notification/test', tags: ['Notification'] })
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
      'onDownload?': type('boolean'),
      'onUpgrade?': type('boolean'),
      'onImportComplete?': type('boolean'),
      'onRename?': type('boolean'),
      'onSeriesAdd?': type('boolean'),
      'onSeriesDelete?': type('boolean'),
      'onEpisodeFileDelete?': type('boolean'),
      'onEpisodeFileDeleteForUpgrade?': type('boolean'),
      'onHealthIssue?': type('boolean'),
      'includeHealthWarnings?': type('boolean'),
      'onHealthRestored?': type('boolean'),
      'onApplicationUpdate?': type('boolean'),
      'onManualInteractionRequired?': type('boolean'),
      'supportsOnGrab?': type('boolean'),
      'supportsOnDownload?': type('boolean'),
      'supportsOnUpgrade?': type('boolean'),
      'supportsOnImportComplete?': type('boolean'),
      'supportsOnRename?': type('boolean'),
      'supportsOnSeriesAdd?': type('boolean'),
      'supportsOnSeriesDelete?': type('boolean'),
      'supportsOnEpisodeFileDelete?': type('boolean'),
      'supportsOnEpisodeFileDeleteForUpgrade?': type('boolean'),
      'supportsOnHealthIssue?': type('boolean'),
      'supportsOnHealthRestored?': type('boolean'),
      'supportsOnApplicationUpdate?': type('boolean'),
      'supportsOnManualInteractionRequired?': type('boolean'),
      'testCommand?': type('string | null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3NotificationTestall = os
  .route({ method: 'POST', path: '/api/v3/notification/testall', tags: ['Notification'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3NotificationActionName = os
  .route({ method: 'POST', path: '/api/v3/notification/action/{name}', tags: ['Notification'] })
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
      'onDownload?': type('boolean'),
      'onUpgrade?': type('boolean'),
      'onImportComplete?': type('boolean'),
      'onRename?': type('boolean'),
      'onSeriesAdd?': type('boolean'),
      'onSeriesDelete?': type('boolean'),
      'onEpisodeFileDelete?': type('boolean'),
      'onEpisodeFileDeleteForUpgrade?': type('boolean'),
      'onHealthIssue?': type('boolean'),
      'includeHealthWarnings?': type('boolean'),
      'onHealthRestored?': type('boolean'),
      'onApplicationUpdate?': type('boolean'),
      'onManualInteractionRequired?': type('boolean'),
      'supportsOnGrab?': type('boolean'),
      'supportsOnDownload?': type('boolean'),
      'supportsOnUpgrade?': type('boolean'),
      'supportsOnImportComplete?': type('boolean'),
      'supportsOnRename?': type('boolean'),
      'supportsOnSeriesAdd?': type('boolean'),
      'supportsOnSeriesDelete?': type('boolean'),
      'supportsOnEpisodeFileDelete?': type('boolean'),
      'supportsOnEpisodeFileDeleteForUpgrade?': type('boolean'),
      'supportsOnHealthIssue?': type('boolean'),
      'supportsOnHealthRestored?': type('boolean'),
      'supportsOnApplicationUpdate?': type('boolean'),
      'supportsOnManualInteractionRequired?': type('boolean'),
      'testCommand?': type('string | null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Parse = os
  .route({ method: 'GET', path: '/api/v3/parse', tags: ['Parse'] })
  .input(type({ 'title?': type('string'), 'path?': type('string') }))
  .output(ParseResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3QualitydefinitionId = os
  .route({ method: 'GET', path: '/api/v3/qualitydefinition/{id}', tags: ['QualityDefinition'] })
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
  .output(QualityDefinitionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3QualitydefinitionId = os
  .route({ method: 'PUT', path: '/api/v3/qualitydefinition/{id}', tags: ['QualityDefinition'] })
  .input(
    type({
      id: type('string'),
      'quality?': QualitySchema,
      'title?': type('string | null'),
      'weight?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minSize?': type('number | null'),
      'maxSize?': type('number | null'),
      'preferredSize?': type('number | null'),
    }),
  )
  .output(QualityDefinitionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Qualitydefinition = os
  .route({ method: 'GET', path: '/api/v3/qualitydefinition', tags: ['QualityDefinition'] })
  .output(type(QualityDefinitionResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3QualitydefinitionUpdate = os
  .route({ method: 'PUT', path: '/api/v3/qualitydefinition/update', tags: ['QualityDefinition'] })
  .input(type(QualityDefinitionResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3QualitydefinitionLimits = os
  .route({ method: 'GET', path: '/api/v3/qualitydefinition/limits', tags: ['QualityDefinition'] })
  .output(QualityDefinitionLimitsResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Qualityprofile = os
  .route({ method: 'GET', path: '/api/v3/qualityprofile', tags: ['QualityProfile'] })
  .output(type(QualityProfileResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Qualityprofile = os
  .route({ method: 'POST', path: '/api/v3/qualityprofile', tags: ['QualityProfile'] })
  .input(QualityProfileResourceSchema)
  .output(QualityProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3QualityprofileId = os
  .route({ method: 'GET', path: '/api/v3/qualityprofile/{id}', tags: ['QualityProfile'] })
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
  .output(QualityProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3QualityprofileId = os
  .route({ method: 'PUT', path: '/api/v3/qualityprofile/{id}', tags: ['QualityProfile'] })
  .input(
    type({
      id: type('string'),
      'name?': type('string | null'),
      'upgradeAllowed?': type('boolean'),
      'cutoff?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'items?': type(type(QualityProfileQualityItemResourceSchema).array()).or('null'),
      'minFormatScore?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cutoffFormatScore?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minUpgradeFormatScore?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'formatItems?': type(type(ProfileFormatItemResourceSchema).array()).or('null'),
    }),
  )
  .output(QualityProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3QualityprofileId = os
  .route({ method: 'DELETE', path: '/api/v3/qualityprofile/{id}', tags: ['QualityProfile'] })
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

export const getApiV3QualityprofileSchema = os
  .route({ method: 'GET', path: '/api/v3/qualityprofile/schema', tags: ['QualityProfileSchema'] })
  .output(QualityProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3QueueId = os
  .route({ method: 'DELETE', path: '/api/v3/queue/{id}', tags: ['Queue'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'removeFromClient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'blocklist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'skipRedownload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'changeCategory?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3QueueBulk = os
  .route({ method: 'DELETE', path: '/api/v3/queue/bulk', tags: ['Queue'] })
  .input(
    type({
      'removeFromClient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'blocklist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'skipRedownload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'changeCategory?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
        'null',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Queue = os
  .route({ method: 'GET', path: '/api/v3/queue', tags: ['Queue'] })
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
      'includeUnknownSeriesItems?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeEpisode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'seriesIds?': type('unknown').pipe(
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
      'protocol?': DownloadProtocolSchema,
      'languages?': type('unknown').pipe(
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
      'quality?': type('unknown').pipe(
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
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(QueueStatusSchema).array(),
      ),
    }),
  )
  .output(QueueResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3QueueGrabId = os
  .route({ method: 'POST', path: '/api/v3/queue/grab/{id}', tags: ['QueueAction'] })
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

export const postApiV3QueueGrabBulk = os
  .route({ method: 'POST', path: '/api/v3/queue/grab/bulk', tags: ['QueueAction'] })
  .input(QueueBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3QueueDetails = os
  .route({ method: 'GET', path: '/api/v3/queue/details', tags: ['QueueDetails'] })
  .input(
    type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'episodeIds?': type('unknown').pipe(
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
      'includeSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeEpisode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(QueueResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3QueueStatus = os
  .route({ method: 'GET', path: '/api/v3/queue/status', tags: ['QueueStatus'] })
  .output(QueueStatusResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Release = os
  .route({ method: 'GET', path: '/api/v3/release', tags: ['Release'] })
  .input(
    type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'episodeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seasonNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(ReleaseResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Release = os
  .route({ method: 'POST', path: '/api/v3/release', tags: ['Release'] })
  .input(ReleaseResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Releaseprofile = os
  .route({ method: 'GET', path: '/api/v3/releaseprofile', tags: ['ReleaseProfile'] })
  .output(type(ReleaseProfileResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Releaseprofile = os
  .route({ method: 'POST', path: '/api/v3/releaseprofile', tags: ['ReleaseProfile'] })
  .input(ReleaseProfileResourceSchema)
  .output(ReleaseProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ReleaseprofileId = os
  .route({ method: 'GET', path: '/api/v3/releaseprofile/{id}', tags: ['ReleaseProfile'] })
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
  .output(ReleaseProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ReleaseprofileId = os
  .route({ method: 'PUT', path: '/api/v3/releaseprofile/{id}', tags: ['ReleaseProfile'] })
  .input(
    type({
      id: type('string'),
      'name?': type('string | null'),
      'enabled?': type('boolean'),
      'required?': type('unknown'),
      'ignored?': type('unknown'),
      'airDateRestriction?': type('boolean'),
      'airDateGracePeriod?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'allowSeasonPackWithoutAllEpisodesAired?': type('boolean'),
      'indexerId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'excludedTags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
    }),
  )
  .output(ReleaseProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3ReleaseprofileId = os
  .route({ method: 'DELETE', path: '/api/v3/releaseprofile/{id}', tags: ['ReleaseProfile'] })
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

export const postApiV3ReleasePush = os
  .route({ method: 'POST', path: '/api/v3/release/push', tags: ['ReleasePush'] })
  .input(ReleaseResourceSchema)
  .output(type(ReleaseResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Remotepathmapping = os
  .route({ method: 'GET', path: '/api/v3/remotepathmapping', tags: ['RemotePathMapping'] })
  .output(type(RemotePathMappingResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Remotepathmapping = os
  .route({ method: 'POST', path: '/api/v3/remotepathmapping', tags: ['RemotePathMapping'] })
  .input(RemotePathMappingResourceSchema)
  .output(RemotePathMappingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3RemotepathmappingId = os
  .route({ method: 'GET', path: '/api/v3/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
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
  .output(RemotePathMappingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3RemotepathmappingId = os
  .route({ method: 'PUT', path: '/api/v3/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
  .input(
    type({
      id: type('string'),
      'host?': type('string | null'),
      'remotePath?': type('string | null'),
      'localPath?': type('string | null'),
    }),
  )
  .output(RemotePathMappingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3RemotepathmappingId = os
  .route({ method: 'DELETE', path: '/api/v3/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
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

export const getApiV3Rename = os
  .route({ method: 'GET', path: '/api/v3/rename', tags: ['RenameEpisode'] })
  .input(
    type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seasonNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(RenameEpisodeResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3RenameBulk = os
  .route({ method: 'GET', path: '/api/v3/rename/bulk', tags: ['RenameEpisode'] })
  .input(
    type({
      'seriesIds?': type('unknown').pipe(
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
  .output(type(RenameEpisodeResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Rootfolder = os
  .route({ method: 'GET', path: '/api/v3/rootfolder', tags: ['RootFolder'] })
  .output(type(RootFolderResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Rootfolder = os
  .route({ method: 'POST', path: '/api/v3/rootfolder', tags: ['RootFolder'] })
  .input(RootFolderResourceSchema)
  .output(RootFolderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3RootfolderId = os
  .route({ method: 'GET', path: '/api/v3/rootfolder/{id}', tags: ['RootFolder'] })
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
  .output(RootFolderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3RootfolderId = os
  .route({ method: 'DELETE', path: '/api/v3/rootfolder/{id}', tags: ['RootFolder'] })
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

export const postApiV3Seasonpass = os
  .route({ method: 'POST', path: '/api/v3/seasonpass', tags: ['SeasonPass'] })
  .input(SeasonPassResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Series = os
  .route({ method: 'GET', path: '/api/v3/series', tags: ['Series'] })
  .input(
    type({
      'tvdbId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'includeSeasonImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(SeriesResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Series = os
  .route({ method: 'POST', path: '/api/v3/series', tags: ['Series'] })
  .input(SeriesResourceSchema)
  .output(SeriesResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3SeriesId = os
  .route({ method: 'GET', path: '/api/v3/series/{id}', tags: ['Series'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'includeSeasonImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(SeriesResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3SeriesId = os
  .route({ method: 'PUT', path: '/api/v3/series/{id}', tags: ['Series'] })
  .input(
    type({
      id: type('string'),
      'moveFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'title?': type('string | null'),
      'alternateTitles?': type(type(AlternateTitleResourceSchema).array()).or('null'),
      'sortTitle?': type('string | null'),
      'status?': SeriesStatusTypeSchema,
      'ended?': type('boolean'),
      'profileName?': type('string | null'),
      'overview?': type('string | null'),
      'nextAiring?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'previousAiring?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'network?': type('string | null'),
      'airTime?': type('string | null'),
      'images?': type(type(MediaCoverSchema).array()).or('null'),
      'language?': LanguageSchema,
      'originalLanguage?': LanguageSchema,
      'remotePoster?': type('string | null'),
      'seasonType?': type('string | null'),
      'seasons?': type(type(SeasonResourceSchema).array()).or('null'),
      'seasonTypes?': type(type(SeasonTypeResourceSchema).array()).or('null'),
      'translations?': type(type(SeriesTranslationResourceSchema).array()).or('null'),
      'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'path?': type('string | null'),
      'pendingPath?': type('string | null'),
      'qualityProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seasonFolder?': type('boolean'),
      'monitored?': type('boolean'),
      'monitorNewItems?': NewItemMonitorTypesSchema,
      'useSceneNumbering?': type('boolean'),
      'runtime?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tvdbId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tvRageId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tvMazeId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tmdbId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'firstAired?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'lastAired?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'seriesType?': SeriesTypesSchema,
      'cleanTitle?': type('string | null'),
      'originalTitle?': type('string | null'),
      'cleanOriginalTitle?': type('string | null'),
      'imdbId?': type('string | null'),
      'titleSlug?': type('string | null'),
      'rootFolderPath?': type('string | null'),
      'folder?': type('string | null'),
      'folders?': type(type(SeriesFolderResourceSchema).array()).or('null'),
      'certification?': type('string | null'),
      'genres?': type('string[] | null'),
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'added?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'addOptions?': AddSeriesOptionsSchema,
      'ratings?': RatingsSchema,
      'statistics?': SeriesStatisticsResourceSchema,
      'episodesChanged?': type('boolean | null'),
      'languageProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(SeriesResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3SeriesId = os
  .route({ method: 'DELETE', path: '/api/v3/series/{id}', tags: ['Series'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'deleteFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'addImportListExclusion?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3SeriesEditor = os
  .route({ method: 'PUT', path: '/api/v3/series/editor', tags: ['SeriesEditor'] })
  .input(SeriesEditorResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3SeriesEditor = os
  .route({ method: 'DELETE', path: '/api/v3/series/editor', tags: ['SeriesEditor'] })
  .input(SeriesEditorResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3SeriesIdFolder = os
  .route({ method: 'GET', path: '/api/v3/series/{id}/folder', tags: ['SeriesFolder'] })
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

export const postApiV3SeriesImport = os
  .route({ method: 'POST', path: '/api/v3/series/import', tags: ['SeriesImport'] })
  .input(type(SeriesResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3SeriesLookup = os
  .route({ method: 'GET', path: '/api/v3/series/lookup', tags: ['SeriesLookup'] })
  .input(
    type({
      'term?': type('string'),
      'language?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(SeriesResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3SystemStatus = os
  .route({ method: 'GET', path: '/api/v3/system/status', tags: ['System'] })
  .output(SystemResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3SystemRoutes = os
  .route({ method: 'GET', path: '/api/v3/system/routes', tags: ['System'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3SystemRoutesDuplicate = os
  .route({ method: 'GET', path: '/api/v3/system/routes/duplicate', tags: ['System'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3SystemShutdown = os
  .route({ method: 'POST', path: '/api/v3/system/shutdown', tags: ['System'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3SystemRestart = os
  .route({ method: 'POST', path: '/api/v3/system/restart', tags: ['System'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Tag = os
  .route({ method: 'GET', path: '/api/v3/tag', tags: ['Tag'] })
  .output(type(TagResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Tag = os
  .route({ method: 'POST', path: '/api/v3/tag', tags: ['Tag'] })
  .input(TagResourceSchema)
  .output(TagResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3TagId = os
  .route({ method: 'GET', path: '/api/v3/tag/{id}', tags: ['Tag'] })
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

export const putApiV3TagId = os
  .route({ method: 'PUT', path: '/api/v3/tag/{id}', tags: ['Tag'] })
  .input(type({ id: type('string'), 'label?': type('string | null') }))
  .output(TagResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3TagId = os
  .route({ method: 'DELETE', path: '/api/v3/tag/{id}', tags: ['Tag'] })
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

export const getApiV3TagDetail = os
  .route({ method: 'GET', path: '/api/v3/tag/detail', tags: ['TagDetails'] })
  .output(type(TagDetailsResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3TagDetailId = os
  .route({ method: 'GET', path: '/api/v3/tag/detail/{id}', tags: ['TagDetails'] })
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

export const getApiV3SystemTask = os
  .route({ method: 'GET', path: '/api/v3/system/task', tags: ['Task'] })
  .output(type(TaskResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3SystemTaskId = os
  .route({ method: 'GET', path: '/api/v3/system/task/{id}', tags: ['Task'] })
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

export const getApiV3ConfigUiId = os
  .route({ method: 'GET', path: '/api/v3/config/ui/{id}', tags: ['UiConfig'] })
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

export const putApiV3ConfigUiId = os
  .route({ method: 'PUT', path: '/api/v3/config/ui/{id}', tags: ['UiConfig'] })
  .input(
    type({
      id: type('string'),
      'firstDayOfWeek?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'calendarWeekColumnHeader?': type('string | null'),
      'shortDateFormat?': type('string | null'),
      'longDateFormat?': type('string | null'),
      'timeFormat?': type('string | null'),
      'timeZone?': type('string | null'),
      'showRelativeDates?': type('boolean'),
      'enableColorImpairedMode?': type('boolean'),
      'theme?': type('string | null'),
      'uiLanguage?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(UiConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigUi = os
  .route({ method: 'GET', path: '/api/v3/config/ui', tags: ['UiConfig'] })
  .output(UiConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Update = os
  .route({ method: 'GET', path: '/api/v3/update', tags: ['Update'] })
  .output(type(UpdateResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LogFileUpdate = os
  .route({ method: 'GET', path: '/api/v3/log/file/update', tags: ['UpdateLogFile'] })
  .output(type(LogFileResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LogFileUpdateFilename = os
  .route({ method: 'GET', path: '/api/v3/log/file/update/{filename}', tags: ['UpdateLogFile'] })
  .input(type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
