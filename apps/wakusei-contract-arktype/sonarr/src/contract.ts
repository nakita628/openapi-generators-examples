import { oc } from '@orpc/contract'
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
  PingResourceSchema,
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
} from './components'

export const contract = {
  getApi: oc
    .route({ method: 'GET', path: '/api', tags: ['ApiInfo'] })
    .output(ApiInfoResourceSchema),
  getLoginSso: oc
    .route({ method: 'GET', path: '/login/sso', tags: ['Authentication'] })
    .input(
      type({
        'returnUrl?': type('string'),
        'rememberMe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getLogin: oc.route({ method: 'GET', path: '/login', tags: ['StaticResource'] }),
  postLogin: oc
    .route({ method: 'POST', path: '/login', tags: ['Authentication'], successStatus: 201 })
    .input(type({ 'returnUrl?': type('string') })),
  postResetPasswordRequest: oc.route({
    method: 'POST',
    path: '/reset-password/request',
    tags: ['Authentication'],
    successStatus: 201,
  }),
  postResetPassword: oc.route({
    method: 'POST',
    path: '/reset-password',
    tags: ['Authentication'],
    successStatus: 201,
  }),
  getLogout: oc.route({ method: 'GET', path: '/logout', tags: ['Authentication'] }),
  getApiV3Autotagging: oc
    .route({ method: 'GET', path: '/api/v3/autotagging', tags: ['AutoTagging'] })
    .output(type(AutoTaggingResourceSchema).array()),
  postApiV3Autotagging: oc
    .route({ method: 'POST', path: '/api/v3/autotagging', tags: ['AutoTagging'] })
    .input(AutoTaggingResourceSchema)
    .output(AutoTaggingResourceSchema),
  getApiV3AutotaggingId: oc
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
    .output(AutoTaggingResourceSchema),
  putApiV3AutotaggingId: oc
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
    .output(AutoTaggingResourceSchema),
  deleteApiV3AutotaggingId: oc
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
    ),
  getApiV3AutotaggingSchema: oc.route({
    method: 'GET',
    path: '/api/v3/autotagging/schema',
    tags: ['AutoTagging'],
  }),
  getApiV3SystemBackup: oc
    .route({ method: 'GET', path: '/api/v3/system/backup', tags: ['Backup'] })
    .output(type(BackupResourceSchema).array()),
  deleteApiV3SystemBackupId: oc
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
    ),
  postApiV3SystemBackupRestoreId: oc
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
    ),
  postApiV3SystemBackupRestoreUpload: oc.route({
    method: 'POST',
    path: '/api/v3/system/backup/restore/upload',
    tags: ['Backup'],
  }),
  getApiV3Blocklist: oc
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
    .output(BlocklistResourcePagingResourceSchema),
  deleteApiV3BlocklistId: oc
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
    ),
  deleteApiV3BlocklistBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/blocklist/bulk', tags: ['Blocklist'] })
    .input(BlocklistBulkResourceSchema),
  getApiV3Calendar: oc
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
        'includeEpisodeFile?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'includeEpisodeImages?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'tags?': type('string'),
      }),
    )
    .output(type(EpisodeResourceSchema).array()),
  getApiV3CalendarId: oc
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
    .output(EpisodeResourceSchema),
  getFeedV3CalendarSonarrIcs: oc
    .route({ method: 'GET', path: '/feed/v3/calendar/sonarr.ics', tags: ['CalendarFeed'] })
    .input(
      type({
        'pastDays?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'futureDays?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'tags?': type('string'),
        'unmonitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'premieresOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'asAllDay?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getApiV3Command: oc
    .route({ method: 'GET', path: '/api/v3/command', tags: ['Command'] })
    .output(type(CommandResourceSchema).array()),
  postApiV3Command: oc
    .route({ method: 'POST', path: '/api/v3/command', tags: ['Command'] })
    .input(CommandResourceSchema)
    .output(CommandResourceSchema),
  getApiV3CommandId: oc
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
    .output(CommandResourceSchema),
  deleteApiV3CommandId: oc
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
    ),
  getApiV3Customfilter: oc
    .route({ method: 'GET', path: '/api/v3/customfilter', tags: ['CustomFilter'] })
    .output(type(CustomFilterResourceSchema).array()),
  postApiV3Customfilter: oc
    .route({ method: 'POST', path: '/api/v3/customfilter', tags: ['CustomFilter'] })
    .input(CustomFilterResourceSchema)
    .output(CustomFilterResourceSchema),
  getApiV3CustomfilterId: oc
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
    .output(CustomFilterResourceSchema),
  putApiV3CustomfilterId: oc
    .route({ method: 'PUT', path: '/api/v3/customfilter/{id}', tags: ['CustomFilter'] })
    .input(
      type({
        id: type('string'),
        'type?': type('string | null'),
        'label?': type('string | null'),
        'filters?': type(type(type({ '[string]': 'unknown' })).array()).or('null'),
      }),
    )
    .output(CustomFilterResourceSchema),
  deleteApiV3CustomfilterId: oc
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
    ),
  getApiV3Customformat: oc
    .route({ method: 'GET', path: '/api/v3/customformat', tags: ['CustomFormat'] })
    .output(type(CustomFormatResourceSchema).array()),
  postApiV3Customformat: oc
    .route({ method: 'POST', path: '/api/v3/customformat', tags: ['CustomFormat'] })
    .input(CustomFormatResourceSchema)
    .output(CustomFormatResourceSchema),
  getApiV3CustomformatId: oc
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
    .output(CustomFormatResourceSchema),
  putApiV3CustomformatId: oc
    .route({ method: 'PUT', path: '/api/v3/customformat/{id}', tags: ['CustomFormat'] })
    .input(
      type({
        id: type('string'),
        'name?': type('string | null'),
        'includeCustomFormatWhenRenaming?': type('boolean | null'),
        'specifications?': type(type(CustomFormatSpecificationSchemaSchema).array()).or('null'),
      }),
    )
    .output(CustomFormatResourceSchema),
  deleteApiV3CustomformatId: oc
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
    ),
  putApiV3CustomformatBulk: oc
    .route({ method: 'PUT', path: '/api/v3/customformat/bulk', tags: ['CustomFormat'] })
    .input(CustomFormatBulkResourceSchema)
    .output(CustomFormatResourceSchema),
  deleteApiV3CustomformatBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/customformat/bulk', tags: ['CustomFormat'] })
    .input(CustomFormatBulkResourceSchema),
  getApiV3CustomformatSchema: oc
    .route({ method: 'GET', path: '/api/v3/customformat/schema', tags: ['CustomFormat'] })
    .output(type(CustomFormatSpecificationSchemaSchema).array()),
  getApiV3WantedCutoff: oc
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
        'includeEpisodeFile?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'includeImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'monitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(EpisodeResourcePagingResourceSchema),
  getApiV3WantedCutoffId: oc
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
    .output(EpisodeResourceSchema),
  getApiV3Delayprofile: oc
    .route({ method: 'GET', path: '/api/v3/delayprofile', tags: ['DelayProfile'] })
    .output(type(DelayProfileResourceSchema).array()),
  postApiV3Delayprofile: oc
    .route({ method: 'POST', path: '/api/v3/delayprofile', tags: ['DelayProfile'] })
    .input(DelayProfileResourceSchema)
    .output(DelayProfileResourceSchema),
  getApiV3DelayprofileId: oc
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
    .output(DelayProfileResourceSchema),
  putApiV3DelayprofileId: oc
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
    .output(DelayProfileResourceSchema),
  deleteApiV3DelayprofileId: oc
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
    ),
  putApiV3DelayprofileReorderId: oc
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
    .output(type(DelayProfileResourceSchema).array()),
  getApiV3Diskspace: oc
    .route({ method: 'GET', path: '/api/v3/diskspace', tags: ['DiskSpace'] })
    .output(type(DiskSpaceResourceSchema).array()),
  getApiV3Downloadclient: oc
    .route({ method: 'GET', path: '/api/v3/downloadclient', tags: ['DownloadClient'] })
    .output(type(DownloadClientResourceSchema).array()),
  postApiV3Downloadclient: oc
    .route({ method: 'POST', path: '/api/v3/downloadclient', tags: ['DownloadClient'] })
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
        'removeCompletedDownloads?': type('boolean'),
        'removeFailedDownloads?': type('boolean'),
      }),
    )
    .output(DownloadClientResourceSchema),
  getApiV3DownloadclientId: oc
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
    .output(DownloadClientResourceSchema),
  putApiV3DownloadclientId: oc
    .route({ method: 'PUT', path: '/api/v3/downloadclient/{id}', tags: ['DownloadClient'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
        'removeCompletedDownloads?': type('boolean'),
        'removeFailedDownloads?': type('boolean'),
      }),
    )
    .output(DownloadClientResourceSchema),
  deleteApiV3DownloadclientId: oc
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
    ),
  putApiV3DownloadclientBulk: oc
    .route({ method: 'PUT', path: '/api/v3/downloadclient/bulk', tags: ['DownloadClient'] })
    .input(DownloadClientBulkResourceSchema)
    .output(DownloadClientResourceSchema),
  deleteApiV3DownloadclientBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/downloadclient/bulk', tags: ['DownloadClient'] })
    .input(DownloadClientBulkResourceSchema),
  getApiV3DownloadclientSchema: oc
    .route({ method: 'GET', path: '/api/v3/downloadclient/schema', tags: ['DownloadClient'] })
    .output(type(DownloadClientResourceSchema).array()),
  postApiV3DownloadclientTest: oc
    .route({ method: 'POST', path: '/api/v3/downloadclient/test', tags: ['DownloadClient'] })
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
        'removeCompletedDownloads?': type('boolean'),
        'removeFailedDownloads?': type('boolean'),
      }),
    ),
  postApiV3DownloadclientTestall: oc.route({
    method: 'POST',
    path: '/api/v3/downloadclient/testall',
    tags: ['DownloadClient'],
  }),
  postApiV3DownloadclientActionName: oc
    .route({
      method: 'POST',
      path: '/api/v3/downloadclient/action/{name}',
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
        'removeCompletedDownloads?': type('boolean'),
        'removeFailedDownloads?': type('boolean'),
      }),
    ),
  getApiV3ConfigDownloadclient: oc
    .route({ method: 'GET', path: '/api/v3/config/downloadclient', tags: ['DownloadClientConfig'] })
    .output(DownloadClientConfigResourceSchema),
  getApiV3ConfigDownloadclientId: oc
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
    .output(DownloadClientConfigResourceSchema),
  putApiV3ConfigDownloadclientId: oc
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
    .output(DownloadClientConfigResourceSchema),
  getApiV3Episode: oc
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
        'includeEpisodeFile?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'includeImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(EpisodeResourceSchema).array()),
  getApiV3EpisodeId: oc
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
    .output(EpisodeResourceSchema),
  putApiV3EpisodeId: oc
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
    .output(EpisodeResourceSchema),
  putApiV3EpisodeMonitor: oc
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
    ),
  getApiV3Episodefile: oc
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
    .output(type(EpisodeFileResourceSchema).array()),
  getApiV3EpisodefileId: oc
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
    .output(EpisodeFileResourceSchema),
  putApiV3EpisodefileId: oc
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
        'indexerFlags?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ),
        'releaseType?': ReleaseTypeSchema,
        'mediaInfo?': MediaInfoResourceSchema,
        'qualityCutoffNotMet?': type('boolean'),
      }),
    )
    .output(EpisodeFileResourceSchema),
  deleteApiV3EpisodefileId: oc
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
    ),
  putApiV3EpisodefileEditor: oc
    .route({
      method: 'PUT',
      path: '/api/v3/episodefile/editor',
      tags: ['EpisodeFile'],
      deprecated: true,
    })
    .input(EpisodeFileListResourceSchema),
  putApiV3EpisodefileBulk: oc
    .route({ method: 'PUT', path: '/api/v3/episodefile/bulk', tags: ['EpisodeFile'] })
    .input(type(EpisodeFileResourceSchema).array()),
  deleteApiV3EpisodefileBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/episodefile/bulk', tags: ['EpisodeFile'] })
    .input(EpisodeFileListResourceSchema),
  getApiV3Filesystem: oc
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
    ),
  getApiV3FilesystemType: oc
    .route({ method: 'GET', path: '/api/v3/filesystem/type', tags: ['FileSystem'] })
    .input(type({ 'path?': type('string') })),
  getApiV3FilesystemMediafiles: oc
    .route({ method: 'GET', path: '/api/v3/filesystem/mediafiles', tags: ['FileSystem'] })
    .input(type({ 'path?': type('string') })),
  getApiV3Health: oc
    .route({ method: 'GET', path: '/api/v3/health', tags: ['Health'] })
    .output(type(HealthResourceSchema).array()),
  getApiV3History: oc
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
    .output(HistoryResourcePagingResourceSchema),
  getApiV3HistorySince: oc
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
    .output(type(HistoryResourceSchema).array()),
  getApiV3HistorySeries: oc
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
    .output(type(HistoryResourceSchema).array()),
  postApiV3HistoryFailedId: oc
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
    ),
  getApiV3ConfigHost: oc
    .route({ method: 'GET', path: '/api/v3/config/host', tags: ['HostConfig'] })
    .output(HostConfigResourceSchema),
  getApiV3ConfigHostId: oc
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
    .output(HostConfigResourceSchema),
  putApiV3ConfigHostId: oc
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
    .output(HostConfigResourceSchema),
  getApiV3Importlist: oc
    .route({ method: 'GET', path: '/api/v3/importlist', tags: ['ImportList'] })
    .output(type(ImportListResourceSchema).array()),
  postApiV3Importlist: oc
    .route({ method: 'POST', path: '/api/v3/importlist', tags: ['ImportList'] })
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
    .output(ImportListResourceSchema),
  getApiV3ImportlistId: oc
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
    .output(ImportListResourceSchema),
  putApiV3ImportlistId: oc
    .route({ method: 'PUT', path: '/api/v3/importlist/{id}', tags: ['ImportList'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    .output(ImportListResourceSchema),
  deleteApiV3ImportlistId: oc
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
    ),
  putApiV3ImportlistBulk: oc
    .route({ method: 'PUT', path: '/api/v3/importlist/bulk', tags: ['ImportList'] })
    .input(ImportListBulkResourceSchema)
    .output(ImportListResourceSchema),
  deleteApiV3ImportlistBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/importlist/bulk', tags: ['ImportList'] })
    .input(ImportListBulkResourceSchema),
  getApiV3ImportlistSchema: oc
    .route({ method: 'GET', path: '/api/v3/importlist/schema', tags: ['ImportList'] })
    .output(type(ImportListResourceSchema).array()),
  postApiV3ImportlistTest: oc
    .route({ method: 'POST', path: '/api/v3/importlist/test', tags: ['ImportList'] })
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
    ),
  postApiV3ImportlistTestall: oc.route({
    method: 'POST',
    path: '/api/v3/importlist/testall',
    tags: ['ImportList'],
  }),
  postApiV3ImportlistActionName: oc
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
    ),
  getApiV3ConfigImportlist: oc
    .route({ method: 'GET', path: '/api/v3/config/importlist', tags: ['ImportListConfig'] })
    .output(ImportListConfigResourceSchema),
  getApiV3ConfigImportlistId: oc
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
    .output(ImportListConfigResourceSchema),
  putApiV3ConfigImportlistId: oc
    .route({ method: 'PUT', path: '/api/v3/config/importlist/{id}', tags: ['ImportListConfig'] })
    .input(
      type({
        id: type('string'),
        'listSyncLevel?': ListSyncLevelTypeSchema,
        'listSyncTag?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(ImportListConfigResourceSchema),
  getApiV3Importlistexclusion: oc
    .route({
      method: 'GET',
      path: '/api/v3/importlistexclusion',
      tags: ['ImportListExclusion'],
      deprecated: true,
    })
    .output(type(ImportListExclusionResourceSchema).array()),
  postApiV3Importlistexclusion: oc
    .route({ method: 'POST', path: '/api/v3/importlistexclusion', tags: ['ImportListExclusion'] })
    .input(ImportListExclusionResourceSchema)
    .output(ImportListExclusionResourceSchema),
  getApiV3ImportlistexclusionPaged: oc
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
    .output(ImportListExclusionResourcePagingResourceSchema),
  getApiV3ImportlistexclusionId: oc
    .route({
      method: 'GET',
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
    .output(ImportListExclusionResourceSchema),
  putApiV3ImportlistexclusionId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/importlistexclusion/{id}',
      tags: ['ImportListExclusion'],
    })
    .input(
      type({
        id: type('string'),
        'tvdbId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'title?': type('string | null'),
      }),
    )
    .output(ImportListExclusionResourceSchema),
  deleteApiV3ImportlistexclusionId: oc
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
    ),
  deleteApiV3ImportlistexclusionBulk: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/importlistexclusion/bulk',
      tags: ['ImportListExclusion'],
    })
    .input(ImportListExclusionBulkResourceSchema),
  getApiV3Indexer: oc
    .route({ method: 'GET', path: '/api/v3/indexer', tags: ['Indexer'] })
    .output(type(IndexerResourceSchema).array()),
  postApiV3Indexer: oc
    .route({ method: 'POST', path: '/api/v3/indexer', tags: ['Indexer'] })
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
    .output(IndexerResourceSchema),
  getApiV3IndexerId: oc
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
    .output(IndexerResourceSchema),
  putApiV3IndexerId: oc
    .route({ method: 'PUT', path: '/api/v3/indexer/{id}', tags: ['Indexer'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    .output(IndexerResourceSchema),
  deleteApiV3IndexerId: oc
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
    ),
  putApiV3IndexerBulk: oc
    .route({ method: 'PUT', path: '/api/v3/indexer/bulk', tags: ['Indexer'] })
    .input(IndexerBulkResourceSchema)
    .output(IndexerResourceSchema),
  deleteApiV3IndexerBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/indexer/bulk', tags: ['Indexer'] })
    .input(IndexerBulkResourceSchema),
  getApiV3IndexerSchema: oc
    .route({ method: 'GET', path: '/api/v3/indexer/schema', tags: ['Indexer'] })
    .output(type(IndexerResourceSchema).array()),
  postApiV3IndexerTest: oc
    .route({ method: 'POST', path: '/api/v3/indexer/test', tags: ['Indexer'] })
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
    ),
  postApiV3IndexerTestall: oc.route({
    method: 'POST',
    path: '/api/v3/indexer/testall',
    tags: ['Indexer'],
  }),
  postApiV3IndexerActionName: oc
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
    ),
  getApiV3ConfigIndexer: oc
    .route({ method: 'GET', path: '/api/v3/config/indexer', tags: ['IndexerConfig'] })
    .output(IndexerConfigResourceSchema),
  getApiV3ConfigIndexerId: oc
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
    .output(IndexerConfigResourceSchema),
  putApiV3ConfigIndexerId: oc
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
    .output(IndexerConfigResourceSchema),
  getApiV3Indexerflag: oc
    .route({ method: 'GET', path: '/api/v3/indexerflag', tags: ['IndexerFlag'] })
    .output(type(IndexerFlagResourceSchema).array()),
  getApiV3Language: oc
    .route({ method: 'GET', path: '/api/v3/language', tags: ['Language'] })
    .output(type(LanguageResourceSchema).array()),
  getApiV3LanguageId: oc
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
    .output(LanguageResourceSchema),
  getApiV3Languageprofile: oc
    .route({
      method: 'GET',
      path: '/api/v3/languageprofile',
      tags: ['LanguageProfile'],
      deprecated: true,
    })
    .output(type(LanguageProfileResourceSchema).array()),
  postApiV3Languageprofile: oc
    .route({
      method: 'POST',
      path: '/api/v3/languageprofile',
      tags: ['LanguageProfile'],
      deprecated: true,
    })
    .input(LanguageProfileResourceSchema)
    .output(LanguageProfileResourceSchema),
  getApiV3LanguageprofileId: oc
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
    .output(LanguageProfileResourceSchema),
  putApiV3LanguageprofileId: oc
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
    .output(LanguageProfileResourceSchema),
  deleteApiV3LanguageprofileId: oc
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
    ),
  getApiV3LanguageprofileSchema: oc
    .route({
      method: 'GET',
      path: '/api/v3/languageprofile/schema',
      tags: ['LanguageProfileSchema'],
      deprecated: true,
    })
    .output(LanguageProfileResourceSchema),
  getApiV3Localization: oc
    .route({ method: 'GET', path: '/api/v3/localization', tags: ['Localization'] })
    .output(LocalizationResourceSchema),
  getApiV3LocalizationLanguage: oc
    .route({ method: 'GET', path: '/api/v3/localization/language', tags: ['Localization'] })
    .output(LocalizationLanguageResourceSchema),
  getApiV3LocalizationId: oc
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
    .output(LocalizationResourceSchema),
  getApiV3Log: oc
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
    .output(LogResourcePagingResourceSchema),
  getApiV3LogFile: oc
    .route({ method: 'GET', path: '/api/v3/log/file', tags: ['LogFile'] })
    .output(type(LogFileResourceSchema).array()),
  getApiV3LogFileFilename: oc
    .route({ method: 'GET', path: '/api/v3/log/file/{filename}', tags: ['LogFile'] })
    .input(type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) })),
  getApiV3Manualimport: oc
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
        'filterExistingFiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(ManualImportResourceSchema).array()),
  postApiV3Manualimport: oc
    .route({ method: 'POST', path: '/api/v3/manualimport', tags: ['ManualImport'] })
    .input(type(ManualImportReprocessResourceSchema).array()),
  getApiV3MediacoverSeriesIdFilename: oc
    .route({
      method: 'GET',
      path: '/api/v3/mediacover/{seriesId}/{filename}',
      tags: ['MediaCover'],
    })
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
    ),
  getApiV3ConfigMediamanagement: oc
    .route({
      method: 'GET',
      path: '/api/v3/config/mediamanagement',
      tags: ['MediaManagementConfig'],
    })
    .output(MediaManagementConfigResourceSchema),
  getApiV3ConfigMediamanagementId: oc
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
    .output(MediaManagementConfigResourceSchema),
  putApiV3ConfigMediamanagementId: oc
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
    .output(MediaManagementConfigResourceSchema),
  getApiV3Metadata: oc
    .route({ method: 'GET', path: '/api/v3/metadata', tags: ['Metadata'] })
    .output(type(MetadataResourceSchema).array()),
  postApiV3Metadata: oc
    .route({ method: 'POST', path: '/api/v3/metadata', tags: ['Metadata'] })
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
        'presets?': type(type(MetadataResourceSchema).array()).or('null'),
        'enable?': type('boolean'),
      }),
    )
    .output(MetadataResourceSchema),
  getApiV3MetadataId: oc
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
    .output(MetadataResourceSchema),
  putApiV3MetadataId: oc
    .route({ method: 'PUT', path: '/api/v3/metadata/{id}', tags: ['Metadata'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
        'presets?': type(type(MetadataResourceSchema).array()).or('null'),
        'enable?': type('boolean'),
      }),
    )
    .output(MetadataResourceSchema),
  deleteApiV3MetadataId: oc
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
    ),
  getApiV3MetadataSchema: oc
    .route({ method: 'GET', path: '/api/v3/metadata/schema', tags: ['Metadata'] })
    .output(type(MetadataResourceSchema).array()),
  postApiV3MetadataTest: oc
    .route({ method: 'POST', path: '/api/v3/metadata/test', tags: ['Metadata'] })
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
        'presets?': type(type(MetadataResourceSchema).array()).or('null'),
        'enable?': type('boolean'),
      }),
    ),
  postApiV3MetadataTestall: oc.route({
    method: 'POST',
    path: '/api/v3/metadata/testall',
    tags: ['Metadata'],
  }),
  postApiV3MetadataActionName: oc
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
    ),
  getApiV3WantedMissing: oc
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
        'monitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(EpisodeResourcePagingResourceSchema),
  getApiV3WantedMissingId: oc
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
    .output(EpisodeResourceSchema),
  getApiV3ConfigNaming: oc
    .route({ method: 'GET', path: '/api/v3/config/naming', tags: ['NamingConfig'] })
    .output(NamingConfigResourceSchema),
  getApiV3ConfigNamingId: oc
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
    .output(NamingConfigResourceSchema),
  putApiV3ConfigNamingId: oc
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
    .output(NamingConfigResourceSchema),
  getApiV3ConfigNamingExamples: oc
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
    ),
  getApiV3Notification: oc
    .route({ method: 'GET', path: '/api/v3/notification', tags: ['Notification'] })
    .output(type(NotificationResourceSchema).array()),
  postApiV3Notification: oc
    .route({ method: 'POST', path: '/api/v3/notification', tags: ['Notification'] })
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
    .output(NotificationResourceSchema),
  getApiV3NotificationId: oc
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
    .output(NotificationResourceSchema),
  putApiV3NotificationId: oc
    .route({ method: 'PUT', path: '/api/v3/notification/{id}', tags: ['Notification'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    .output(NotificationResourceSchema),
  deleteApiV3NotificationId: oc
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
    ),
  getApiV3NotificationSchema: oc
    .route({ method: 'GET', path: '/api/v3/notification/schema', tags: ['Notification'] })
    .output(type(NotificationResourceSchema).array()),
  postApiV3NotificationTest: oc
    .route({ method: 'POST', path: '/api/v3/notification/test', tags: ['Notification'] })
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
    ),
  postApiV3NotificationTestall: oc.route({
    method: 'POST',
    path: '/api/v3/notification/testall',
    tags: ['Notification'],
  }),
  postApiV3NotificationActionName: oc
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
    ),
  getApiV3Parse: oc
    .route({ method: 'GET', path: '/api/v3/parse', tags: ['Parse'] })
    .input(type({ 'title?': type('string'), 'path?': type('string') }))
    .output(ParseResourceSchema),
  getPing: oc.route({ method: 'GET', path: '/ping', tags: ['Ping'] }).output(PingResourceSchema),
  getApiV3QualitydefinitionId: oc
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
    .output(QualityDefinitionResourceSchema),
  putApiV3QualitydefinitionId: oc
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
    .output(QualityDefinitionResourceSchema),
  getApiV3Qualitydefinition: oc
    .route({ method: 'GET', path: '/api/v3/qualitydefinition', tags: ['QualityDefinition'] })
    .output(type(QualityDefinitionResourceSchema).array()),
  putApiV3QualitydefinitionUpdate: oc
    .route({ method: 'PUT', path: '/api/v3/qualitydefinition/update', tags: ['QualityDefinition'] })
    .input(type(QualityDefinitionResourceSchema).array()),
  getApiV3QualitydefinitionLimits: oc
    .route({ method: 'GET', path: '/api/v3/qualitydefinition/limits', tags: ['QualityDefinition'] })
    .output(QualityDefinitionLimitsResourceSchema),
  getApiV3Qualityprofile: oc
    .route({ method: 'GET', path: '/api/v3/qualityprofile', tags: ['QualityProfile'] })
    .output(type(QualityProfileResourceSchema).array()),
  postApiV3Qualityprofile: oc
    .route({ method: 'POST', path: '/api/v3/qualityprofile', tags: ['QualityProfile'] })
    .input(QualityProfileResourceSchema)
    .output(QualityProfileResourceSchema),
  getApiV3QualityprofileId: oc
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
    .output(QualityProfileResourceSchema),
  putApiV3QualityprofileId: oc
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
    .output(QualityProfileResourceSchema),
  deleteApiV3QualityprofileId: oc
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
    ),
  getApiV3QualityprofileSchema: oc
    .route({ method: 'GET', path: '/api/v3/qualityprofile/schema', tags: ['QualityProfileSchema'] })
    .output(QualityProfileResourceSchema),
  deleteApiV3QueueId: oc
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
        'blocklist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'skipRedownload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'changeCategory?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  deleteApiV3QueueBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/queue/bulk', tags: ['Queue'] })
    .input(
      type({
        'removeFromClient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'blocklist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'skipRedownload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'changeCategory?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ids?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        ).or('null'),
      }),
    ),
  getApiV3Queue: oc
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
    .output(QueueResourcePagingResourceSchema),
  postApiV3QueueGrabId: oc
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
    ),
  postApiV3QueueGrabBulk: oc
    .route({ method: 'POST', path: '/api/v3/queue/grab/bulk', tags: ['QueueAction'] })
    .input(QueueBulkResourceSchema),
  getApiV3QueueDetails: oc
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
    .output(type(QueueResourceSchema).array()),
  getApiV3QueueStatus: oc
    .route({ method: 'GET', path: '/api/v3/queue/status', tags: ['QueueStatus'] })
    .output(QueueStatusResourceSchema),
  getApiV3Release: oc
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
    .output(type(ReleaseResourceSchema).array()),
  postApiV3Release: oc
    .route({ method: 'POST', path: '/api/v3/release', tags: ['Release'] })
    .input(ReleaseResourceSchema),
  getApiV3Releaseprofile: oc
    .route({ method: 'GET', path: '/api/v3/releaseprofile', tags: ['ReleaseProfile'] })
    .output(type(ReleaseProfileResourceSchema).array()),
  postApiV3Releaseprofile: oc
    .route({ method: 'POST', path: '/api/v3/releaseprofile', tags: ['ReleaseProfile'] })
    .input(ReleaseProfileResourceSchema)
    .output(ReleaseProfileResourceSchema),
  getApiV3ReleaseprofileId: oc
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
    .output(ReleaseProfileResourceSchema),
  putApiV3ReleaseprofileId: oc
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
    .output(ReleaseProfileResourceSchema),
  deleteApiV3ReleaseprofileId: oc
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
    ),
  postApiV3ReleasePush: oc
    .route({ method: 'POST', path: '/api/v3/release/push', tags: ['ReleasePush'] })
    .input(ReleaseResourceSchema)
    .output(type(ReleaseResourceSchema).array()),
  getApiV3Remotepathmapping: oc
    .route({ method: 'GET', path: '/api/v3/remotepathmapping', tags: ['RemotePathMapping'] })
    .output(type(RemotePathMappingResourceSchema).array()),
  postApiV3Remotepathmapping: oc
    .route({ method: 'POST', path: '/api/v3/remotepathmapping', tags: ['RemotePathMapping'] })
    .input(RemotePathMappingResourceSchema)
    .output(RemotePathMappingResourceSchema),
  getApiV3RemotepathmappingId: oc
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
    .output(RemotePathMappingResourceSchema),
  putApiV3RemotepathmappingId: oc
    .route({ method: 'PUT', path: '/api/v3/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
    .input(
      type({
        id: type('string'),
        'host?': type('string | null'),
        'remotePath?': type('string | null'),
        'localPath?': type('string | null'),
      }),
    )
    .output(RemotePathMappingResourceSchema),
  deleteApiV3RemotepathmappingId: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/remotepathmapping/{id}',
      tags: ['RemotePathMapping'],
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
    ),
  getApiV3Rename: oc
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
    .output(type(RenameEpisodeResourceSchema).array()),
  getApiV3RenameBulk: oc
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
    .output(type(RenameEpisodeResourceSchema).array()),
  getApiV3Rootfolder: oc
    .route({ method: 'GET', path: '/api/v3/rootfolder', tags: ['RootFolder'] })
    .output(type(RootFolderResourceSchema).array()),
  postApiV3Rootfolder: oc
    .route({ method: 'POST', path: '/api/v3/rootfolder', tags: ['RootFolder'] })
    .input(RootFolderResourceSchema)
    .output(RootFolderResourceSchema),
  getApiV3RootfolderId: oc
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
    .output(RootFolderResourceSchema),
  deleteApiV3RootfolderId: oc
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
    ),
  postApiV3Seasonpass: oc
    .route({ method: 'POST', path: '/api/v3/seasonpass', tags: ['SeasonPass'] })
    .input(SeasonPassResourceSchema),
  getApiV3Series: oc
    .route({ method: 'GET', path: '/api/v3/series', tags: ['Series'] })
    .input(
      type({
        'tvdbId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'includeSeasonImages?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(SeriesResourceSchema).array()),
  postApiV3Series: oc
    .route({ method: 'POST', path: '/api/v3/series', tags: ['Series'] })
    .input(SeriesResourceSchema)
    .output(SeriesResourceSchema),
  getApiV3SeriesId: oc
    .route({ method: 'GET', path: '/api/v3/series/{id}', tags: ['Series'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'includeSeasonImages?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(SeriesResourceSchema),
  putApiV3SeriesId: oc
    .route({ method: 'PUT', path: '/api/v3/series/{id}', tags: ['Series'] })
    .input(
      type({
        id: type('string'),
        'moveFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(SeriesResourceSchema),
  deleteApiV3SeriesId: oc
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
    ),
  putApiV3SeriesEditor: oc
    .route({ method: 'PUT', path: '/api/v3/series/editor', tags: ['SeriesEditor'] })
    .input(SeriesEditorResourceSchema),
  deleteApiV3SeriesEditor: oc
    .route({ method: 'DELETE', path: '/api/v3/series/editor', tags: ['SeriesEditor'] })
    .input(SeriesEditorResourceSchema),
  getApiV3SeriesIdFolder: oc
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
    ),
  postApiV3SeriesImport: oc
    .route({ method: 'POST', path: '/api/v3/series/import', tags: ['SeriesImport'] })
    .input(type(SeriesResourceSchema).array()),
  getApiV3SeriesLookup: oc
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
    .output(type(SeriesResourceSchema).array()),
  getLoggedout: oc.route({ method: 'GET', path: '/loggedout', tags: ['StaticResource'] }),
  getContentPath: oc
    .route({ method: 'GET', path: '/content/{path}', tags: ['StaticResource'] })
    .input(type({ path: type('string').and(/^(?!api\/).*/) })),
  get: oc
    .route({ method: 'GET', path: '/', tags: ['StaticResource'] })
    .input(type({ path: type('string') })),
  getPath: oc
    .route({ method: 'GET', path: '/{path}', tags: ['StaticResource'] })
    .input(type({ path: type('string').and(/^(?!(api|feed)\/).*/) })),
  getApiV3SystemStatus: oc
    .route({ method: 'GET', path: '/api/v3/system/status', tags: ['System'] })
    .output(SystemResourceSchema),
  getApiV3SystemRoutes: oc.route({
    method: 'GET',
    path: '/api/v3/system/routes',
    tags: ['System'],
  }),
  getApiV3SystemRoutesDuplicate: oc.route({
    method: 'GET',
    path: '/api/v3/system/routes/duplicate',
    tags: ['System'],
  }),
  postApiV3SystemShutdown: oc.route({
    method: 'POST',
    path: '/api/v3/system/shutdown',
    tags: ['System'],
  }),
  postApiV3SystemRestart: oc.route({
    method: 'POST',
    path: '/api/v3/system/restart',
    tags: ['System'],
  }),
  getApiV3Tag: oc
    .route({ method: 'GET', path: '/api/v3/tag', tags: ['Tag'] })
    .output(type(TagResourceSchema).array()),
  postApiV3Tag: oc
    .route({ method: 'POST', path: '/api/v3/tag', tags: ['Tag'] })
    .input(TagResourceSchema)
    .output(TagResourceSchema),
  getApiV3TagId: oc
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
    .output(TagResourceSchema),
  putApiV3TagId: oc
    .route({ method: 'PUT', path: '/api/v3/tag/{id}', tags: ['Tag'] })
    .input(type({ id: type('string'), 'label?': type('string | null') }))
    .output(TagResourceSchema),
  deleteApiV3TagId: oc.route({ method: 'DELETE', path: '/api/v3/tag/{id}', tags: ['Tag'] }).input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  ),
  getApiV3TagDetail: oc
    .route({ method: 'GET', path: '/api/v3/tag/detail', tags: ['TagDetails'] })
    .output(type(TagDetailsResourceSchema).array()),
  getApiV3TagDetailId: oc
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
    .output(TagDetailsResourceSchema),
  getApiV3SystemTask: oc
    .route({ method: 'GET', path: '/api/v3/system/task', tags: ['Task'] })
    .output(type(TaskResourceSchema).array()),
  getApiV3SystemTaskId: oc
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
    .output(TaskResourceSchema),
  getApiV3ConfigUiId: oc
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
    .output(UiConfigResourceSchema),
  putApiV3ConfigUiId: oc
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
    .output(UiConfigResourceSchema),
  getApiV3ConfigUi: oc
    .route({ method: 'GET', path: '/api/v3/config/ui', tags: ['UiConfig'] })
    .output(UiConfigResourceSchema),
  getApiV3Update: oc
    .route({ method: 'GET', path: '/api/v3/update', tags: ['Update'] })
    .output(type(UpdateResourceSchema).array()),
  getApiV3LogFileUpdate: oc
    .route({ method: 'GET', path: '/api/v3/log/file/update', tags: ['UpdateLogFile'] })
    .output(type(LogFileResourceSchema).array()),
  getApiV3LogFileUpdateFilename: oc
    .route({ method: 'GET', path: '/api/v3/log/file/update/{filename}', tags: ['UpdateLogFile'] })
    .input(type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) })),
}
