import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        returnUrl: z.string().exactOptional(),
        rememberMe: z.stringbool().default(false).exactOptional(),
      }),
    ),
  getLogin: oc.route({ method: 'GET', path: '/login', tags: ['StaticResource'] }),
  postLogin: oc
    .route({ method: 'POST', path: '/login', tags: ['Authentication'], successStatus: 201 })
    .input(z.object({ returnUrl: z.string().exactOptional() })),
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
    .output(z.array(AutoTaggingResourceSchema)),
  postApiV3Autotagging: oc
    .route({ method: 'POST', path: '/api/v3/autotagging', tags: ['AutoTagging'] })
    .input(AutoTaggingResourceSchema)
    .output(AutoTaggingResourceSchema),
  getApiV3AutotaggingId: oc
    .route({ method: 'GET', path: '/api/v3/autotagging/{id}', tags: ['AutoTagging'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(AutoTaggingResourceSchema),
  putApiV3AutotaggingId: oc
    .route({ method: 'PUT', path: '/api/v3/autotagging/{id}', tags: ['AutoTagging'] })
    .input(
      z.object({
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        removeTagsAutomatically: z.boolean().exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        specifications: z.array(AutoTaggingSpecificationSchemaSchema).nullable().exactOptional(),
      }),
    )
    .output(AutoTaggingResourceSchema),
  deleteApiV3AutotaggingId: oc
    .route({ method: 'DELETE', path: '/api/v3/autotagging/{id}', tags: ['AutoTagging'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV3AutotaggingSchema: oc.route({
    method: 'GET',
    path: '/api/v3/autotagging/schema',
    tags: ['AutoTagging'],
  }),
  getApiV3SystemBackup: oc
    .route({ method: 'GET', path: '/api/v3/system/backup', tags: ['Backup'] })
    .output(z.array(BackupResourceSchema)),
  deleteApiV3SystemBackupId: oc
    .route({ method: 'DELETE', path: '/api/v3/system/backup/{id}', tags: ['Backup'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  postApiV3SystemBackupRestoreId: oc
    .route({ method: 'POST', path: '/api/v3/system/backup/restore/{id}', tags: ['Backup'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
        seriesIds: z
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
        protocols: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(DownloadProtocolSchema),
          )
          .exactOptional(),
      }),
    )
    .output(BlocklistResourcePagingResourceSchema),
  deleteApiV3BlocklistId: oc
    .route({ method: 'DELETE', path: '/api/v3/blocklist/{id}', tags: ['Blocklist'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  deleteApiV3BlocklistBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/blocklist/bulk', tags: ['Blocklist'] })
    .input(BlocklistBulkResourceSchema),
  getApiV3Calendar: oc
    .route({ method: 'GET', path: '/api/v3/calendar', tags: ['Calendar'] })
    .input(
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        unmonitored: z.stringbool().default(false).exactOptional(),
        includeSeries: z.stringbool().default(false).exactOptional(),
        includeEpisodeFile: z.stringbool().default(false).exactOptional(),
        includeEpisodeImages: z.stringbool().default(false).exactOptional(),
        tags: z.string().default('').exactOptional(),
      }),
    )
    .output(z.array(EpisodeResourceSchema)),
  getApiV3CalendarId: oc
    .route({ method: 'GET', path: '/api/v3/calendar/{id}', tags: ['Calendar'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(EpisodeResourceSchema),
  getFeedV3CalendarSonarrIcs: oc
    .route({ method: 'GET', path: '/feed/v3/calendar/sonarr.ics', tags: ['CalendarFeed'] })
    .input(
      z.object({
        pastDays: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(7)
          .exactOptional(),
        futureDays: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(28)
          .exactOptional(),
        tags: z.string().default('').exactOptional(),
        unmonitored: z.stringbool().default(false).exactOptional(),
        premieresOnly: z.stringbool().default(false).exactOptional(),
        asAllDay: z.stringbool().default(false).exactOptional(),
      }),
    ),
  getApiV3Command: oc
    .route({ method: 'GET', path: '/api/v3/command', tags: ['Command'] })
    .output(z.array(CommandResourceSchema)),
  postApiV3Command: oc
    .route({ method: 'POST', path: '/api/v3/command', tags: ['Command'] })
    .input(CommandResourceSchema)
    .output(CommandResourceSchema),
  getApiV3CommandId: oc
    .route({ method: 'GET', path: '/api/v3/command/{id}', tags: ['Command'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(CommandResourceSchema),
  deleteApiV3CommandId: oc
    .route({ method: 'DELETE', path: '/api/v3/command/{id}', tags: ['Command'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV3Customfilter: oc
    .route({ method: 'GET', path: '/api/v3/customfilter', tags: ['CustomFilter'] })
    .output(z.array(CustomFilterResourceSchema)),
  postApiV3Customfilter: oc
    .route({ method: 'POST', path: '/api/v3/customfilter', tags: ['CustomFilter'] })
    .input(CustomFilterResourceSchema)
    .output(CustomFilterResourceSchema),
  getApiV3CustomfilterId: oc
    .route({ method: 'GET', path: '/api/v3/customfilter/{id}', tags: ['CustomFilter'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(CustomFilterResourceSchema),
  putApiV3CustomfilterId: oc
    .route({ method: 'PUT', path: '/api/v3/customfilter/{id}', tags: ['CustomFilter'] })
    .input(
      z.object({
        id: z.string(),
        type: z.string().nullable().exactOptional(),
        label: z.string().nullable().exactOptional(),
        filters: z.array(z.record(z.string(), z.any())).nullable().exactOptional(),
      }),
    )
    .output(CustomFilterResourceSchema),
  deleteApiV3CustomfilterId: oc
    .route({ method: 'DELETE', path: '/api/v3/customfilter/{id}', tags: ['CustomFilter'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV3Customformat: oc
    .route({ method: 'GET', path: '/api/v3/customformat', tags: ['CustomFormat'] })
    .output(z.array(CustomFormatResourceSchema)),
  postApiV3Customformat: oc
    .route({ method: 'POST', path: '/api/v3/customformat', tags: ['CustomFormat'] })
    .input(CustomFormatResourceSchema)
    .output(CustomFormatResourceSchema),
  getApiV3CustomformatId: oc
    .route({ method: 'GET', path: '/api/v3/customformat/{id}', tags: ['CustomFormat'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(CustomFormatResourceSchema),
  putApiV3CustomformatId: oc
    .route({ method: 'PUT', path: '/api/v3/customformat/{id}', tags: ['CustomFormat'] })
    .input(
      z.object({
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        includeCustomFormatWhenRenaming: z.boolean().nullable().exactOptional(),
        specifications: z.array(CustomFormatSpecificationSchemaSchema).nullable().exactOptional(),
      }),
    )
    .output(CustomFormatResourceSchema),
  deleteApiV3CustomformatId: oc
    .route({ method: 'DELETE', path: '/api/v3/customformat/{id}', tags: ['CustomFormat'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
    .output(z.array(CustomFormatSpecificationSchemaSchema)),
  getApiV3WantedCutoff: oc
    .route({ method: 'GET', path: '/api/v3/wanted/cutoff', tags: ['Cutoff'] })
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
        includeSeries: z.stringbool().default(false).exactOptional(),
        includeEpisodeFile: z.stringbool().default(false).exactOptional(),
        includeImages: z.stringbool().default(false).exactOptional(),
        monitored: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(EpisodeResourcePagingResourceSchema),
  getApiV3WantedCutoffId: oc
    .route({ method: 'GET', path: '/api/v3/wanted/cutoff/{id}', tags: ['Cutoff'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(EpisodeResourceSchema),
  getApiV3Delayprofile: oc
    .route({ method: 'GET', path: '/api/v3/delayprofile', tags: ['DelayProfile'] })
    .output(z.array(DelayProfileResourceSchema)),
  postApiV3Delayprofile: oc
    .route({ method: 'POST', path: '/api/v3/delayprofile', tags: ['DelayProfile'] })
    .input(DelayProfileResourceSchema)
    .output(DelayProfileResourceSchema),
  getApiV3DelayprofileId: oc
    .route({ method: 'GET', path: '/api/v3/delayprofile/{id}', tags: ['DelayProfile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(DelayProfileResourceSchema),
  putApiV3DelayprofileId: oc
    .route({ method: 'PUT', path: '/api/v3/delayprofile/{id}', tags: ['DelayProfile'] })
    .input(
      z.object({
        id: z.string(),
        enableUsenet: z.boolean().exactOptional(),
        enableTorrent: z.boolean().exactOptional(),
        preferredProtocol: DownloadProtocolSchema.exactOptional(),
        usenetDelay: z.int32().exactOptional(),
        torrentDelay: z.int32().exactOptional(),
        bypassIfHighestQuality: z.boolean().exactOptional(),
        bypassIfAboveCustomFormatScore: z.boolean().exactOptional(),
        minimumCustomFormatScore: z.int32().exactOptional(),
        order: z.int32().exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
      }),
    )
    .output(DelayProfileResourceSchema),
  deleteApiV3DelayprofileId: oc
    .route({ method: 'DELETE', path: '/api/v3/delayprofile/{id}', tags: ['DelayProfile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  putApiV3DelayprofileReorderId: oc
    .route({ method: 'PUT', path: '/api/v3/delayprofile/reorder/{id}', tags: ['DelayProfile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(DelayProfileResourceSchema)),
  getApiV3Diskspace: oc
    .route({ method: 'GET', path: '/api/v3/diskspace', tags: ['DiskSpace'] })
    .output(z.array(DiskSpaceResourceSchema)),
  getApiV3Downloadclient: oc
    .route({ method: 'GET', path: '/api/v3/downloadclient', tags: ['DownloadClient'] })
    .output(z.array(DownloadClientResourceSchema)),
  postApiV3Downloadclient: oc
    .route({ method: 'POST', path: '/api/v3/downloadclient', tags: ['DownloadClient'] })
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
        removeCompletedDownloads: z.boolean().exactOptional(),
        removeFailedDownloads: z.boolean().exactOptional(),
      }),
    )
    .output(DownloadClientResourceSchema),
  getApiV3DownloadclientId: oc
    .route({ method: 'GET', path: '/api/v3/downloadclient/{id}', tags: ['DownloadClient'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(DownloadClientResourceSchema),
  putApiV3DownloadclientId: oc
    .route({ method: 'PUT', path: '/api/v3/downloadclient/{id}', tags: ['DownloadClient'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
        removeCompletedDownloads: z.boolean().exactOptional(),
        removeFailedDownloads: z.boolean().exactOptional(),
      }),
    )
    .output(DownloadClientResourceSchema),
  deleteApiV3DownloadclientId: oc
    .route({ method: 'DELETE', path: '/api/v3/downloadclient/{id}', tags: ['DownloadClient'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
    .output(z.array(DownloadClientResourceSchema)),
  postApiV3DownloadclientTest: oc
    .route({ method: 'POST', path: '/api/v3/downloadclient/test', tags: ['DownloadClient'] })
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
        removeCompletedDownloads: z.boolean().exactOptional(),
        removeFailedDownloads: z.boolean().exactOptional(),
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
        removeCompletedDownloads: z.boolean().exactOptional(),
        removeFailedDownloads: z.boolean().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
      z.object({
        id: z.string(),
        downloadClientWorkingFolders: z.string().nullable().exactOptional(),
        enableCompletedDownloadHandling: z.boolean().exactOptional(),
        autoRedownloadFailed: z.boolean().exactOptional(),
        autoRedownloadFailedFromInteractiveSearch: z.boolean().exactOptional(),
      }),
    )
    .output(DownloadClientConfigResourceSchema),
  getApiV3Episode: oc
    .route({ method: 'GET', path: '/api/v3/episode', tags: ['Episode'] })
    .input(
      z.object({
        seriesId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        seasonNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        episodeIds: z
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
        episodeFileId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        includeSeries: z.stringbool().default(false).exactOptional(),
        includeEpisodeFile: z.stringbool().default(false).exactOptional(),
        includeImages: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(EpisodeResourceSchema)),
  getApiV3EpisodeId: oc
    .route({ method: 'GET', path: '/api/v3/episode/{id}', tags: ['Episode'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(EpisodeResourceSchema),
  putApiV3EpisodeId: oc
    .route({ method: 'PUT', path: '/api/v3/episode/{id}', tags: ['Episode'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        seriesId: z.int32().exactOptional(),
        tvdbId: z.int32().exactOptional(),
        episodeFileId: z.int32().exactOptional(),
        seasonNumber: z.int32().exactOptional(),
        episodeNumber: z.int32().exactOptional(),
        title: z.string().nullable().exactOptional(),
        airDate: z.string().nullable().exactOptional(),
        airDateUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        lastSearchTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        runtime: z.int32().exactOptional(),
        finaleType: z.string().nullable().exactOptional(),
        overview: z.string().nullable().exactOptional(),
        episodeFile: EpisodeFileResourceSchema.exactOptional(),
        hasFile: z.boolean().exactOptional(),
        monitored: z.boolean().exactOptional(),
        absoluteEpisodeNumber: z.int32().nullable().exactOptional(),
        sceneAbsoluteEpisodeNumber: z.int32().nullable().exactOptional(),
        sceneEpisodeNumber: z.int32().nullable().exactOptional(),
        sceneSeasonNumber: z.int32().nullable().exactOptional(),
        unverifiedSceneNumbering: z.boolean().exactOptional(),
        series: SeriesResourceSchema.exactOptional(),
        images: z.array(MediaCoverSchema).nullable().exactOptional(),
      }),
    )
    .output(EpisodeResourceSchema),
  putApiV3EpisodeMonitor: oc
    .route({ method: 'PUT', path: '/api/v3/episode/monitor', tags: ['Episode'] })
    .input(
      z.object({
        includeImages: z.stringbool().default(false).exactOptional(),
        episodeIds: z.array(z.int32()).nullable().exactOptional(),
        monitored: z.boolean().exactOptional(),
      }),
    ),
  getApiV3Episodefile: oc
    .route({ method: 'GET', path: '/api/v3/episodefile', tags: ['EpisodeFile'] })
    .input(
      z.object({
        seriesId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        episodeFileIds: z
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
    .output(z.array(EpisodeFileResourceSchema)),
  getApiV3EpisodefileId: oc
    .route({ method: 'GET', path: '/api/v3/episodefile/{id}', tags: ['EpisodeFile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(EpisodeFileResourceSchema),
  putApiV3EpisodefileId: oc
    .route({ method: 'PUT', path: '/api/v3/episodefile/{id}', tags: ['EpisodeFile'] })
    .input(
      z.object({
        id: z.string(),
        seriesId: z.int32().exactOptional(),
        seasonNumber: z.int32().exactOptional(),
        relativePath: z.string().nullable().exactOptional(),
        path: z.string().nullable().exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        dateAdded: z.iso.datetime({ offset: true }).exactOptional(),
        sceneName: z.string().nullable().exactOptional(),
        releaseGroup: z.string().nullable().exactOptional(),
        languages: z.array(LanguageSchema).nullable().exactOptional(),
        quality: QualityModelSchema.exactOptional(),
        customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
        customFormatScore: z.int32().exactOptional(),
        indexerFlags: z.int32().nullable().exactOptional(),
        releaseType: ReleaseTypeSchema.exactOptional(),
        mediaInfo: MediaInfoResourceSchema.exactOptional(),
        qualityCutoffNotMet: z.boolean().exactOptional(),
      }),
    )
    .output(EpisodeFileResourceSchema),
  deleteApiV3EpisodefileId: oc
    .route({ method: 'DELETE', path: '/api/v3/episodefile/{id}', tags: ['EpisodeFile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
    .input(z.array(EpisodeFileResourceSchema)),
  deleteApiV3EpisodefileBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/episodefile/bulk', tags: ['EpisodeFile'] })
    .input(EpisodeFileListResourceSchema),
  getApiV3Filesystem: oc
    .route({ method: 'GET', path: '/api/v3/filesystem', tags: ['FileSystem'] })
    .input(
      z.object({
        path: z.string().exactOptional(),
        includeFiles: z.stringbool().default(false).exactOptional(),
        allowFoldersWithoutTrailingSlashes: z.stringbool().default(false).exactOptional(),
      }),
    ),
  getApiV3FilesystemType: oc
    .route({ method: 'GET', path: '/api/v3/filesystem/type', tags: ['FileSystem'] })
    .input(z.object({ path: z.string().exactOptional() })),
  getApiV3FilesystemMediafiles: oc
    .route({ method: 'GET', path: '/api/v3/filesystem/mediafiles', tags: ['FileSystem'] })
    .input(z.object({ path: z.string().exactOptional() })),
  getApiV3Health: oc
    .route({ method: 'GET', path: '/api/v3/health', tags: ['Health'] })
    .output(z.array(HealthResourceSchema)),
  getApiV3History: oc
    .route({ method: 'GET', path: '/api/v3/history', tags: ['History'] })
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
        includeSeries: z.stringbool().exactOptional(),
        includeEpisode: z.stringbool().exactOptional(),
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
        episodeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        downloadId: z.string().exactOptional(),
        seriesIds: z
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
        languages: z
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
        quality: z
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
  getApiV3HistorySince: oc
    .route({ method: 'GET', path: '/api/v3/history/since', tags: ['History'] })
    .input(
      z.object({
        date: z.iso.datetime({ offset: true }).exactOptional(),
        eventType: EpisodeHistoryEventTypeSchema.exactOptional(),
        includeSeries: z.stringbool().default(false).exactOptional(),
        includeEpisode: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(HistoryResourceSchema)),
  getApiV3HistorySeries: oc
    .route({ method: 'GET', path: '/api/v3/history/series', tags: ['History'] })
    .input(
      z.object({
        seriesId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        seasonNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        eventType: EpisodeHistoryEventTypeSchema.exactOptional(),
        includeSeries: z.stringbool().default(false).exactOptional(),
        includeEpisode: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(HistoryResourceSchema)),
  postApiV3HistoryFailedId: oc
    .route({ method: 'POST', path: '/api/v3/history/failed/{id}', tags: ['History'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV3ConfigHost: oc
    .route({ method: 'GET', path: '/api/v3/config/host', tags: ['HostConfig'] })
    .output(HostConfigResourceSchema),
  getApiV3ConfigHostId: oc
    .route({ method: 'GET', path: '/api/v3/config/host/{id}', tags: ['HostConfig'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(HostConfigResourceSchema),
  putApiV3ConfigHostId: oc
    .route({ method: 'PUT', path: '/api/v3/config/host/{id}', tags: ['HostConfig'] })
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
        allowedHosts: z.string().nullable().exactOptional(),
        analyticsEnabled: z.boolean().exactOptional(),
        username: z.string().nullable().exactOptional(),
        password: z.string().nullable().exactOptional(),
        passwordConfirmation: z.string().nullable().exactOptional(),
        oidcAuthority: z.string().nullable().exactOptional(),
        oidcClientId: z.string().nullable().exactOptional(),
        oidcClientSecret: z.string().nullable().exactOptional(),
        oidcUserIdentifier: z.string().nullable().exactOptional(),
        oidcScopes: z.string().nullable().exactOptional(),
        logLevel: z.string().nullable().exactOptional(),
        logSizeLimit: z.int32().exactOptional(),
        consoleLogLevel: z.string().nullable().exactOptional(),
        branch: z.string().nullable().exactOptional(),
        apiKey: z.string().nullable().exactOptional(),
        sslCertPath: z.string().nullable().exactOptional(),
        sslKeyPath: z.string().nullable().exactOptional(),
        sslCertPassword: z.string().nullable().exactOptional(),
        urlBase: z.string().nullable().exactOptional(),
        trustedNetworks: z.string().nullable().exactOptional(),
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
        trustCgnatIpAddresses: z.boolean().exactOptional(),
      }),
    )
    .output(HostConfigResourceSchema),
  getApiV3Importlist: oc
    .route({ method: 'GET', path: '/api/v3/importlist', tags: ['ImportList'] })
    .output(z.array(ImportListResourceSchema)),
  postApiV3Importlist: oc
    .route({ method: 'POST', path: '/api/v3/importlist', tags: ['ImportList'] })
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
        presets: z.array(ImportListResourceSchema).nullable().exactOptional(),
        enableAutomaticAdd: z.boolean().exactOptional(),
        searchForMissingEpisodes: z.boolean().exactOptional(),
        shouldMonitor: MonitorTypesSchema.exactOptional(),
        monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        seriesType: SeriesTypesSchema.exactOptional(),
        language: LanguageSchema.exactOptional(),
        seasonFolder: z.boolean().exactOptional(),
        listType: ImportListTypeSchema.exactOptional(),
        listOrder: z.int32().exactOptional(),
        minRefreshInterval: z.string().exactOptional(),
        tagExisting: TagExistingTypeSchema.exactOptional(),
      }),
    )
    .output(ImportListResourceSchema),
  getApiV3ImportlistId: oc
    .route({ method: 'GET', path: '/api/v3/importlist/{id}', tags: ['ImportList'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(ImportListResourceSchema),
  putApiV3ImportlistId: oc
    .route({ method: 'PUT', path: '/api/v3/importlist/{id}', tags: ['ImportList'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
        presets: z.array(ImportListResourceSchema).nullable().exactOptional(),
        enableAutomaticAdd: z.boolean().exactOptional(),
        searchForMissingEpisodes: z.boolean().exactOptional(),
        shouldMonitor: MonitorTypesSchema.exactOptional(),
        monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        seriesType: SeriesTypesSchema.exactOptional(),
        language: LanguageSchema.exactOptional(),
        seasonFolder: z.boolean().exactOptional(),
        listType: ImportListTypeSchema.exactOptional(),
        listOrder: z.int32().exactOptional(),
        minRefreshInterval: z.string().exactOptional(),
        tagExisting: TagExistingTypeSchema.exactOptional(),
      }),
    )
    .output(ImportListResourceSchema),
  deleteApiV3ImportlistId: oc
    .route({ method: 'DELETE', path: '/api/v3/importlist/{id}', tags: ['ImportList'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
    .output(z.array(ImportListResourceSchema)),
  postApiV3ImportlistTest: oc
    .route({ method: 'POST', path: '/api/v3/importlist/test', tags: ['ImportList'] })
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
        presets: z.array(ImportListResourceSchema).nullable().exactOptional(),
        enableAutomaticAdd: z.boolean().exactOptional(),
        searchForMissingEpisodes: z.boolean().exactOptional(),
        shouldMonitor: MonitorTypesSchema.exactOptional(),
        monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        seriesType: SeriesTypesSchema.exactOptional(),
        language: LanguageSchema.exactOptional(),
        seasonFolder: z.boolean().exactOptional(),
        listType: ImportListTypeSchema.exactOptional(),
        listOrder: z.int32().exactOptional(),
        minRefreshInterval: z.string().exactOptional(),
        tagExisting: TagExistingTypeSchema.exactOptional(),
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
        presets: z.array(ImportListResourceSchema).nullable().exactOptional(),
        enableAutomaticAdd: z.boolean().exactOptional(),
        searchForMissingEpisodes: z.boolean().exactOptional(),
        shouldMonitor: MonitorTypesSchema.exactOptional(),
        monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        seriesType: SeriesTypesSchema.exactOptional(),
        language: LanguageSchema.exactOptional(),
        seasonFolder: z.boolean().exactOptional(),
        listType: ImportListTypeSchema.exactOptional(),
        listOrder: z.int32().exactOptional(),
        minRefreshInterval: z.string().exactOptional(),
        tagExisting: TagExistingTypeSchema.exactOptional(),
      }),
    ),
  getApiV3ConfigImportlist: oc
    .route({ method: 'GET', path: '/api/v3/config/importlist', tags: ['ImportListConfig'] })
    .output(ImportListConfigResourceSchema),
  getApiV3ConfigImportlistId: oc
    .route({ method: 'GET', path: '/api/v3/config/importlist/{id}', tags: ['ImportListConfig'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(ImportListConfigResourceSchema),
  putApiV3ConfigImportlistId: oc
    .route({ method: 'PUT', path: '/api/v3/config/importlist/{id}', tags: ['ImportListConfig'] })
    .input(
      z.object({
        id: z.string(),
        listSyncLevel: ListSyncLevelTypeSchema.exactOptional(),
        listSyncTag: z.int32().exactOptional(),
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
    .output(z.array(ImportListExclusionResourceSchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
      z.object({
        id: z.string(),
        tvdbId: z.int32().exactOptional(),
        title: z.string().nullable().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
    .output(z.array(IndexerResourceSchema)),
  postApiV3Indexer: oc
    .route({ method: 'POST', path: '/api/v3/indexer', tags: ['Indexer'] })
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
        enableRss: z.boolean().exactOptional(),
        enableAutomaticSearch: z.boolean().exactOptional(),
        enableInteractiveSearch: z.boolean().exactOptional(),
        supportsRss: z.boolean().exactOptional(),
        supportsSearch: z.boolean().exactOptional(),
        protocol: DownloadProtocolSchema.exactOptional(),
        priority: z.int32().exactOptional(),
        seasonSearchMaximumSingleEpisodeAge: z.int32().exactOptional(),
        downloadClientId: z.int32().exactOptional(),
      }),
    )
    .output(IndexerResourceSchema),
  getApiV3IndexerId: oc
    .route({ method: 'GET', path: '/api/v3/indexer/{id}', tags: ['Indexer'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(IndexerResourceSchema),
  putApiV3IndexerId: oc
    .route({ method: 'PUT', path: '/api/v3/indexer/{id}', tags: ['Indexer'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
        enableRss: z.boolean().exactOptional(),
        enableAutomaticSearch: z.boolean().exactOptional(),
        enableInteractiveSearch: z.boolean().exactOptional(),
        supportsRss: z.boolean().exactOptional(),
        supportsSearch: z.boolean().exactOptional(),
        protocol: DownloadProtocolSchema.exactOptional(),
        priority: z.int32().exactOptional(),
        seasonSearchMaximumSingleEpisodeAge: z.int32().exactOptional(),
        downloadClientId: z.int32().exactOptional(),
      }),
    )
    .output(IndexerResourceSchema),
  deleteApiV3IndexerId: oc
    .route({ method: 'DELETE', path: '/api/v3/indexer/{id}', tags: ['Indexer'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
    .output(z.array(IndexerResourceSchema)),
  postApiV3IndexerTest: oc
    .route({ method: 'POST', path: '/api/v3/indexer/test', tags: ['Indexer'] })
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
        enableRss: z.boolean().exactOptional(),
        enableAutomaticSearch: z.boolean().exactOptional(),
        enableInteractiveSearch: z.boolean().exactOptional(),
        supportsRss: z.boolean().exactOptional(),
        supportsSearch: z.boolean().exactOptional(),
        protocol: DownloadProtocolSchema.exactOptional(),
        priority: z.int32().exactOptional(),
        seasonSearchMaximumSingleEpisodeAge: z.int32().exactOptional(),
        downloadClientId: z.int32().exactOptional(),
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
        enableRss: z.boolean().exactOptional(),
        enableAutomaticSearch: z.boolean().exactOptional(),
        enableInteractiveSearch: z.boolean().exactOptional(),
        supportsRss: z.boolean().exactOptional(),
        supportsSearch: z.boolean().exactOptional(),
        protocol: DownloadProtocolSchema.exactOptional(),
        priority: z.int32().exactOptional(),
        seasonSearchMaximumSingleEpisodeAge: z.int32().exactOptional(),
        downloadClientId: z.int32().exactOptional(),
      }),
    ),
  getApiV3ConfigIndexer: oc
    .route({ method: 'GET', path: '/api/v3/config/indexer', tags: ['IndexerConfig'] })
    .output(IndexerConfigResourceSchema),
  getApiV3ConfigIndexerId: oc
    .route({ method: 'GET', path: '/api/v3/config/indexer/{id}', tags: ['IndexerConfig'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(IndexerConfigResourceSchema),
  putApiV3ConfigIndexerId: oc
    .route({ method: 'PUT', path: '/api/v3/config/indexer/{id}', tags: ['IndexerConfig'] })
    .input(
      z.object({
        id: z.string(),
        minimumAge: z.int32().exactOptional(),
        retention: z.int32().exactOptional(),
        maximumSize: z.int32().exactOptional(),
        rssSyncInterval: z.int32().exactOptional(),
      }),
    )
    .output(IndexerConfigResourceSchema),
  getApiV3Indexerflag: oc
    .route({ method: 'GET', path: '/api/v3/indexerflag', tags: ['IndexerFlag'] })
    .output(z.array(IndexerFlagResourceSchema)),
  getApiV3Language: oc
    .route({ method: 'GET', path: '/api/v3/language', tags: ['Language'] })
    .output(z.array(LanguageResourceSchema)),
  getApiV3LanguageId: oc
    .route({ method: 'GET', path: '/api/v3/language/{id}', tags: ['Language'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
    .output(z.array(LanguageProfileResourceSchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
      z.object({
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        upgradeAllowed: z.boolean().exactOptional(),
        cutoff: LanguageSchema.exactOptional(),
        languages: z.array(LanguageProfileItemResourceSchema).nullable().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(LocalizationResourceSchema),
  getApiV3Log: oc
    .route({ method: 'GET', path: '/api/v3/log', tags: ['Log'] })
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
  getApiV3LogFile: oc
    .route({ method: 'GET', path: '/api/v3/log/file', tags: ['LogFile'] })
    .output(z.array(LogFileResourceSchema)),
  getApiV3LogFileFilename: oc
    .route({ method: 'GET', path: '/api/v3/log/file/{filename}', tags: ['LogFile'] })
    .input(z.object({ filename: z.string().regex(/[-.a-zA-Z0-9]+?\.txt/) })),
  getApiV3Manualimport: oc
    .route({ method: 'GET', path: '/api/v3/manualimport', tags: ['ManualImport'] })
    .input(
      z.object({
        folder: z.string().exactOptional(),
        downloadId: z.string().exactOptional(),
        seriesId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        seasonNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filterExistingFiles: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(z.array(ManualImportResourceSchema)),
  postApiV3Manualimport: oc
    .route({ method: 'POST', path: '/api/v3/manualimport', tags: ['ManualImport'] })
    .input(z.array(ManualImportReprocessResourceSchema)),
  getApiV3MediacoverSeriesIdFilename: oc
    .route({
      method: 'GET',
      path: '/api/v3/mediacover/{seriesId}/{filename}',
      tags: ['MediaCover'],
    })
    .input(
      z.object({
        seriesId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        filename: z.string().regex(/(.+)\.(jpg|png|gif)/),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
      z.object({
        id: z.string(),
        autoUnmonitorPreviouslyDownloadedEpisodes: z.boolean().exactOptional(),
        recycleBin: z.string().nullable().exactOptional(),
        recycleBinCleanupDays: z.int32().exactOptional(),
        downloadPropersAndRepacks: ProperDownloadTypesSchema.exactOptional(),
        createEmptySeriesFolders: z.boolean().exactOptional(),
        deleteEmptyFolders: z.boolean().exactOptional(),
        fileDate: FileDateTypeSchema.exactOptional(),
        rescanAfterRefresh: RescanAfterRefreshTypeSchema.exactOptional(),
        setPermissionsLinux: z.boolean().exactOptional(),
        chmodFolder: z.string().nullable().exactOptional(),
        chownGroup: z.string().nullable().exactOptional(),
        episodeTitleRequired: EpisodeTitleRequiredTypeSchema.exactOptional(),
        skipFreeSpaceCheckWhenGrabbing: z.boolean().exactOptional(),
        skipFreeSpaceCheckWhenImporting: z.boolean().exactOptional(),
        minimumFreeSpaceWhenImporting: z.int32().exactOptional(),
        copyUsingHardlinks: z.boolean().exactOptional(),
        useScriptImport: z.boolean().exactOptional(),
        scriptImportPath: z.string().nullable().exactOptional(),
        importExtraFiles: z.boolean().exactOptional(),
        extraFileExtensions: z.string().nullable().exactOptional(),
        enableMediaInfo: z.boolean().exactOptional(),
        userRejectedExtensions: z.string().nullable().exactOptional(),
        seasonPackUpgrade: SeasonPackUpgradeTypeSchema.exactOptional(),
        seasonPackUpgradeThreshold: z.number().exactOptional(),
      }),
    )
    .output(MediaManagementConfigResourceSchema),
  getApiV3Metadata: oc
    .route({ method: 'GET', path: '/api/v3/metadata', tags: ['Metadata'] })
    .output(z.array(MetadataResourceSchema)),
  postApiV3Metadata: oc
    .route({ method: 'POST', path: '/api/v3/metadata', tags: ['Metadata'] })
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
        presets: z.array(MetadataResourceSchema).nullable().exactOptional(),
        enable: z.boolean().exactOptional(),
      }),
    )
    .output(MetadataResourceSchema),
  getApiV3MetadataId: oc
    .route({ method: 'GET', path: '/api/v3/metadata/{id}', tags: ['Metadata'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(MetadataResourceSchema),
  putApiV3MetadataId: oc
    .route({ method: 'PUT', path: '/api/v3/metadata/{id}', tags: ['Metadata'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
        presets: z.array(MetadataResourceSchema).nullable().exactOptional(),
        enable: z.boolean().exactOptional(),
      }),
    )
    .output(MetadataResourceSchema),
  deleteApiV3MetadataId: oc
    .route({ method: 'DELETE', path: '/api/v3/metadata/{id}', tags: ['Metadata'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV3MetadataSchema: oc
    .route({ method: 'GET', path: '/api/v3/metadata/schema', tags: ['Metadata'] })
    .output(z.array(MetadataResourceSchema)),
  postApiV3MetadataTest: oc
    .route({ method: 'POST', path: '/api/v3/metadata/test', tags: ['Metadata'] })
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
        presets: z.array(MetadataResourceSchema).nullable().exactOptional(),
        enable: z.boolean().exactOptional(),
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
        presets: z.array(MetadataResourceSchema).nullable().exactOptional(),
        enable: z.boolean().exactOptional(),
      }),
    ),
  getApiV3WantedMissing: oc
    .route({ method: 'GET', path: '/api/v3/wanted/missing', tags: ['Missing'] })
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
        includeSeries: z.stringbool().default(false).exactOptional(),
        includeImages: z.stringbool().default(false).exactOptional(),
        monitored: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(EpisodeResourcePagingResourceSchema),
  getApiV3WantedMissingId: oc
    .route({ method: 'GET', path: '/api/v3/wanted/missing/{id}', tags: ['Missing'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(EpisodeResourceSchema),
  getApiV3ConfigNaming: oc
    .route({ method: 'GET', path: '/api/v3/config/naming', tags: ['NamingConfig'] })
    .output(NamingConfigResourceSchema),
  getApiV3ConfigNamingId: oc
    .route({ method: 'GET', path: '/api/v3/config/naming/{id}', tags: ['NamingConfig'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(NamingConfigResourceSchema),
  putApiV3ConfigNamingId: oc
    .route({ method: 'PUT', path: '/api/v3/config/naming/{id}', tags: ['NamingConfig'] })
    .input(
      z.object({
        id: z.string(),
        renameEpisodes: z.boolean().exactOptional(),
        replaceIllegalCharacters: z.boolean().exactOptional(),
        colonReplacementFormat: z.int32().exactOptional(),
        customColonReplacementFormat: z.string().nullable().exactOptional(),
        multiEpisodeStyle: z.int32().exactOptional(),
        standardEpisodeFormat: z.string().nullable().exactOptional(),
        dailyEpisodeFormat: z.string().nullable().exactOptional(),
        animeEpisodeFormat: z.string().nullable().exactOptional(),
        seriesFolderFormat: z.string().nullable().exactOptional(),
        seasonFolderFormat: z.string().nullable().exactOptional(),
        specialsFolderFormat: z.string().nullable().exactOptional(),
      }),
    )
    .output(NamingConfigResourceSchema),
  getApiV3ConfigNamingExamples: oc
    .route({ method: 'GET', path: '/api/v3/config/naming/examples', tags: ['NamingConfig'] })
    .input(
      z.object({
        renameEpisodes: z.stringbool().exactOptional(),
        replaceIllegalCharacters: z.stringbool().exactOptional(),
        colonReplacementFormat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        customColonReplacementFormat: z.string().exactOptional(),
        multiEpisodeStyle: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        standardEpisodeFormat: z.string().exactOptional(),
        dailyEpisodeFormat: z.string().exactOptional(),
        animeEpisodeFormat: z.string().exactOptional(),
        seriesFolderFormat: z.string().exactOptional(),
        seasonFolderFormat: z.string().exactOptional(),
        specialsFolderFormat: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        resourceName: z.string().exactOptional(),
      }),
    ),
  getApiV3Notification: oc
    .route({ method: 'GET', path: '/api/v3/notification', tags: ['Notification'] })
    .output(z.array(NotificationResourceSchema)),
  postApiV3Notification: oc
    .route({ method: 'POST', path: '/api/v3/notification', tags: ['Notification'] })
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
        onDownload: z.boolean().exactOptional(),
        onUpgrade: z.boolean().exactOptional(),
        onImportComplete: z.boolean().exactOptional(),
        onRename: z.boolean().exactOptional(),
        onSeriesAdd: z.boolean().exactOptional(),
        onSeriesDelete: z.boolean().exactOptional(),
        onEpisodeFileDelete: z.boolean().exactOptional(),
        onEpisodeFileDeleteForUpgrade: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        onManualInteractionRequired: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        supportsOnDownload: z.boolean().exactOptional(),
        supportsOnUpgrade: z.boolean().exactOptional(),
        supportsOnImportComplete: z.boolean().exactOptional(),
        supportsOnRename: z.boolean().exactOptional(),
        supportsOnSeriesAdd: z.boolean().exactOptional(),
        supportsOnSeriesDelete: z.boolean().exactOptional(),
        supportsOnEpisodeFileDelete: z.boolean().exactOptional(),
        supportsOnEpisodeFileDeleteForUpgrade: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        supportsOnApplicationUpdate: z.boolean().exactOptional(),
        supportsOnManualInteractionRequired: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
      }),
    )
    .output(NotificationResourceSchema),
  getApiV3NotificationId: oc
    .route({ method: 'GET', path: '/api/v3/notification/{id}', tags: ['Notification'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(NotificationResourceSchema),
  putApiV3NotificationId: oc
    .route({ method: 'PUT', path: '/api/v3/notification/{id}', tags: ['Notification'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
        onDownload: z.boolean().exactOptional(),
        onUpgrade: z.boolean().exactOptional(),
        onImportComplete: z.boolean().exactOptional(),
        onRename: z.boolean().exactOptional(),
        onSeriesAdd: z.boolean().exactOptional(),
        onSeriesDelete: z.boolean().exactOptional(),
        onEpisodeFileDelete: z.boolean().exactOptional(),
        onEpisodeFileDeleteForUpgrade: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        onManualInteractionRequired: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        supportsOnDownload: z.boolean().exactOptional(),
        supportsOnUpgrade: z.boolean().exactOptional(),
        supportsOnImportComplete: z.boolean().exactOptional(),
        supportsOnRename: z.boolean().exactOptional(),
        supportsOnSeriesAdd: z.boolean().exactOptional(),
        supportsOnSeriesDelete: z.boolean().exactOptional(),
        supportsOnEpisodeFileDelete: z.boolean().exactOptional(),
        supportsOnEpisodeFileDeleteForUpgrade: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        supportsOnApplicationUpdate: z.boolean().exactOptional(),
        supportsOnManualInteractionRequired: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
      }),
    )
    .output(NotificationResourceSchema),
  deleteApiV3NotificationId: oc
    .route({ method: 'DELETE', path: '/api/v3/notification/{id}', tags: ['Notification'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV3NotificationSchema: oc
    .route({ method: 'GET', path: '/api/v3/notification/schema', tags: ['Notification'] })
    .output(z.array(NotificationResourceSchema)),
  postApiV3NotificationTest: oc
    .route({ method: 'POST', path: '/api/v3/notification/test', tags: ['Notification'] })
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
        onDownload: z.boolean().exactOptional(),
        onUpgrade: z.boolean().exactOptional(),
        onImportComplete: z.boolean().exactOptional(),
        onRename: z.boolean().exactOptional(),
        onSeriesAdd: z.boolean().exactOptional(),
        onSeriesDelete: z.boolean().exactOptional(),
        onEpisodeFileDelete: z.boolean().exactOptional(),
        onEpisodeFileDeleteForUpgrade: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        onManualInteractionRequired: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        supportsOnDownload: z.boolean().exactOptional(),
        supportsOnUpgrade: z.boolean().exactOptional(),
        supportsOnImportComplete: z.boolean().exactOptional(),
        supportsOnRename: z.boolean().exactOptional(),
        supportsOnSeriesAdd: z.boolean().exactOptional(),
        supportsOnSeriesDelete: z.boolean().exactOptional(),
        supportsOnEpisodeFileDelete: z.boolean().exactOptional(),
        supportsOnEpisodeFileDeleteForUpgrade: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        supportsOnApplicationUpdate: z.boolean().exactOptional(),
        supportsOnManualInteractionRequired: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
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
        onDownload: z.boolean().exactOptional(),
        onUpgrade: z.boolean().exactOptional(),
        onImportComplete: z.boolean().exactOptional(),
        onRename: z.boolean().exactOptional(),
        onSeriesAdd: z.boolean().exactOptional(),
        onSeriesDelete: z.boolean().exactOptional(),
        onEpisodeFileDelete: z.boolean().exactOptional(),
        onEpisodeFileDeleteForUpgrade: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        onManualInteractionRequired: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        supportsOnDownload: z.boolean().exactOptional(),
        supportsOnUpgrade: z.boolean().exactOptional(),
        supportsOnImportComplete: z.boolean().exactOptional(),
        supportsOnRename: z.boolean().exactOptional(),
        supportsOnSeriesAdd: z.boolean().exactOptional(),
        supportsOnSeriesDelete: z.boolean().exactOptional(),
        supportsOnEpisodeFileDelete: z.boolean().exactOptional(),
        supportsOnEpisodeFileDeleteForUpgrade: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        supportsOnApplicationUpdate: z.boolean().exactOptional(),
        supportsOnManualInteractionRequired: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
      }),
    ),
  getApiV3Parse: oc
    .route({ method: 'GET', path: '/api/v3/parse', tags: ['Parse'] })
    .input(z.object({ title: z.string().exactOptional(), path: z.string().exactOptional() }))
    .output(ParseResourceSchema),
  getPing: oc.route({ method: 'GET', path: '/ping', tags: ['Ping'] }).output(PingResourceSchema),
  getApiV3QualitydefinitionId: oc
    .route({ method: 'GET', path: '/api/v3/qualitydefinition/{id}', tags: ['QualityDefinition'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(QualityDefinitionResourceSchema),
  putApiV3QualitydefinitionId: oc
    .route({ method: 'PUT', path: '/api/v3/qualitydefinition/{id}', tags: ['QualityDefinition'] })
    .input(
      z.object({
        id: z.string(),
        quality: QualitySchema.exactOptional(),
        title: z.string().nullable().exactOptional(),
        weight: z.int32().exactOptional(),
        minSize: z.number().nullable().exactOptional(),
        maxSize: z.number().nullable().exactOptional(),
        preferredSize: z.number().nullable().exactOptional(),
      }),
    )
    .output(QualityDefinitionResourceSchema),
  getApiV3Qualitydefinition: oc
    .route({ method: 'GET', path: '/api/v3/qualitydefinition', tags: ['QualityDefinition'] })
    .output(z.array(QualityDefinitionResourceSchema)),
  putApiV3QualitydefinitionUpdate: oc
    .route({ method: 'PUT', path: '/api/v3/qualitydefinition/update', tags: ['QualityDefinition'] })
    .input(z.array(QualityDefinitionResourceSchema)),
  getApiV3QualitydefinitionLimits: oc
    .route({ method: 'GET', path: '/api/v3/qualitydefinition/limits', tags: ['QualityDefinition'] })
    .output(QualityDefinitionLimitsResourceSchema),
  getApiV3Qualityprofile: oc
    .route({ method: 'GET', path: '/api/v3/qualityprofile', tags: ['QualityProfile'] })
    .output(z.array(QualityProfileResourceSchema)),
  postApiV3Qualityprofile: oc
    .route({ method: 'POST', path: '/api/v3/qualityprofile', tags: ['QualityProfile'] })
    .input(QualityProfileResourceSchema)
    .output(QualityProfileResourceSchema),
  getApiV3QualityprofileId: oc
    .route({ method: 'GET', path: '/api/v3/qualityprofile/{id}', tags: ['QualityProfile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(QualityProfileResourceSchema),
  putApiV3QualityprofileId: oc
    .route({ method: 'PUT', path: '/api/v3/qualityprofile/{id}', tags: ['QualityProfile'] })
    .input(
      z.object({
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        upgradeAllowed: z.boolean().exactOptional(),
        cutoff: z.int32().exactOptional(),
        items: z.array(QualityProfileQualityItemResourceSchema).nullable().exactOptional(),
        minFormatScore: z.int32().exactOptional(),
        cutoffFormatScore: z.int32().exactOptional(),
        minUpgradeFormatScore: z.int32().exactOptional(),
        formatItems: z.array(ProfileFormatItemResourceSchema).nullable().exactOptional(),
      }),
    )
    .output(QualityProfileResourceSchema),
  deleteApiV3QualityprofileId: oc
    .route({ method: 'DELETE', path: '/api/v3/qualityprofile/{id}', tags: ['QualityProfile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV3QualityprofileSchema: oc
    .route({ method: 'GET', path: '/api/v3/qualityprofile/schema', tags: ['QualityProfileSchema'] })
    .output(QualityProfileResourceSchema),
  deleteApiV3QueueId: oc
    .route({ method: 'DELETE', path: '/api/v3/queue/{id}', tags: ['Queue'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        removeFromClient: z.stringbool().default(true).exactOptional(),
        blocklist: z.stringbool().default(false).exactOptional(),
        skipRedownload: z.stringbool().default(false).exactOptional(),
        changeCategory: z.stringbool().default(false).exactOptional(),
      }),
    ),
  deleteApiV3QueueBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/queue/bulk', tags: ['Queue'] })
    .input(
      z.object({
        removeFromClient: z.stringbool().default(true).exactOptional(),
        blocklist: z.stringbool().default(false).exactOptional(),
        skipRedownload: z.stringbool().default(false).exactOptional(),
        changeCategory: z.stringbool().default(false).exactOptional(),
        ids: z.array(z.int32()).nullable().exactOptional(),
      }),
    ),
  getApiV3Queue: oc
    .route({ method: 'GET', path: '/api/v3/queue', tags: ['Queue'] })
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
        includeUnknownSeriesItems: z.stringbool().default(false).exactOptional(),
        includeSeries: z.stringbool().default(false).exactOptional(),
        includeEpisode: z.stringbool().default(false).exactOptional(),
        seriesIds: z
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
        protocol: DownloadProtocolSchema.exactOptional(),
        languages: z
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
        quality: z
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
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(QueueStatusSchema),
          )
          .exactOptional(),
      }),
    )
    .output(QueueResourcePagingResourceSchema),
  postApiV3QueueGrabId: oc
    .route({ method: 'POST', path: '/api/v3/queue/grab/{id}', tags: ['QueueAction'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  postApiV3QueueGrabBulk: oc
    .route({ method: 'POST', path: '/api/v3/queue/grab/bulk', tags: ['QueueAction'] })
    .input(QueueBulkResourceSchema),
  getApiV3QueueDetails: oc
    .route({ method: 'GET', path: '/api/v3/queue/details', tags: ['QueueDetails'] })
    .input(
      z.object({
        seriesId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        episodeIds: z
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
        includeSeries: z.stringbool().default(false).exactOptional(),
        includeEpisode: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(QueueResourceSchema)),
  getApiV3QueueStatus: oc
    .route({ method: 'GET', path: '/api/v3/queue/status', tags: ['QueueStatus'] })
    .output(QueueStatusResourceSchema),
  getApiV3Release: oc
    .route({ method: 'GET', path: '/api/v3/release', tags: ['Release'] })
    .input(
      z.object({
        seriesId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        episodeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        seasonNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ReleaseResourceSchema)),
  postApiV3Release: oc
    .route({ method: 'POST', path: '/api/v3/release', tags: ['Release'] })
    .input(ReleaseResourceSchema),
  getApiV3Releaseprofile: oc
    .route({ method: 'GET', path: '/api/v3/releaseprofile', tags: ['ReleaseProfile'] })
    .output(z.array(ReleaseProfileResourceSchema)),
  postApiV3Releaseprofile: oc
    .route({ method: 'POST', path: '/api/v3/releaseprofile', tags: ['ReleaseProfile'] })
    .input(ReleaseProfileResourceSchema)
    .output(ReleaseProfileResourceSchema),
  getApiV3ReleaseprofileId: oc
    .route({ method: 'GET', path: '/api/v3/releaseprofile/{id}', tags: ['ReleaseProfile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(ReleaseProfileResourceSchema),
  putApiV3ReleaseprofileId: oc
    .route({ method: 'PUT', path: '/api/v3/releaseprofile/{id}', tags: ['ReleaseProfile'] })
    .input(
      z.object({
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        enabled: z.boolean().exactOptional(),
        required: z.any().exactOptional(),
        ignored: z.any().exactOptional(),
        airDateRestriction: z.boolean().exactOptional(),
        airDateGracePeriod: z.int32().exactOptional(),
        allowSeasonPackWithoutAllEpisodesAired: z.boolean().exactOptional(),
        indexerId: z.int32().exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        excludedTags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
      }),
    )
    .output(ReleaseProfileResourceSchema),
  deleteApiV3ReleaseprofileId: oc
    .route({ method: 'DELETE', path: '/api/v3/releaseprofile/{id}', tags: ['ReleaseProfile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  postApiV3ReleasePush: oc
    .route({ method: 'POST', path: '/api/v3/release/push', tags: ['ReleasePush'] })
    .input(ReleaseResourceSchema)
    .output(z.array(ReleaseResourceSchema)),
  getApiV3Remotepathmapping: oc
    .route({ method: 'GET', path: '/api/v3/remotepathmapping', tags: ['RemotePathMapping'] })
    .output(z.array(RemotePathMappingResourceSchema)),
  postApiV3Remotepathmapping: oc
    .route({ method: 'POST', path: '/api/v3/remotepathmapping', tags: ['RemotePathMapping'] })
    .input(RemotePathMappingResourceSchema)
    .output(RemotePathMappingResourceSchema),
  getApiV3RemotepathmappingId: oc
    .route({ method: 'GET', path: '/api/v3/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(RemotePathMappingResourceSchema),
  putApiV3RemotepathmappingId: oc
    .route({ method: 'PUT', path: '/api/v3/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
    .input(
      z.object({
        id: z.string(),
        host: z.string().nullable().exactOptional(),
        remotePath: z.string().nullable().exactOptional(),
        localPath: z.string().nullable().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV3Rename: oc
    .route({ method: 'GET', path: '/api/v3/rename', tags: ['RenameEpisode'] })
    .input(
      z.object({
        seriesId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        seasonNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(RenameEpisodeResourceSchema)),
  getApiV3RenameBulk: oc
    .route({ method: 'GET', path: '/api/v3/rename/bulk', tags: ['RenameEpisode'] })
    .input(
      z.object({
        seriesIds: z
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
    .output(z.array(RenameEpisodeResourceSchema)),
  getApiV3Rootfolder: oc
    .route({ method: 'GET', path: '/api/v3/rootfolder', tags: ['RootFolder'] })
    .output(z.array(RootFolderResourceSchema)),
  postApiV3Rootfolder: oc
    .route({ method: 'POST', path: '/api/v3/rootfolder', tags: ['RootFolder'] })
    .input(RootFolderResourceSchema)
    .output(RootFolderResourceSchema),
  getApiV3RootfolderId: oc
    .route({ method: 'GET', path: '/api/v3/rootfolder/{id}', tags: ['RootFolder'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(RootFolderResourceSchema),
  deleteApiV3RootfolderId: oc
    .route({ method: 'DELETE', path: '/api/v3/rootfolder/{id}', tags: ['RootFolder'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  postApiV3Seasonpass: oc
    .route({ method: 'POST', path: '/api/v3/seasonpass', tags: ['SeasonPass'] })
    .input(SeasonPassResourceSchema),
  getApiV3Series: oc
    .route({ method: 'GET', path: '/api/v3/series', tags: ['Series'] })
    .input(
      z.object({
        tvdbId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        includeSeasonImages: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(SeriesResourceSchema)),
  postApiV3Series: oc
    .route({ method: 'POST', path: '/api/v3/series', tags: ['Series'] })
    .input(SeriesResourceSchema)
    .output(SeriesResourceSchema),
  getApiV3SeriesId: oc
    .route({ method: 'GET', path: '/api/v3/series/{id}', tags: ['Series'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        includeSeasonImages: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(SeriesResourceSchema),
  putApiV3SeriesId: oc
    .route({ method: 'PUT', path: '/api/v3/series/{id}', tags: ['Series'] })
    .input(
      z.object({
        id: z.string(),
        moveFiles: z.stringbool().default(false).exactOptional(),
        title: z.string().nullable().exactOptional(),
        alternateTitles: z.array(AlternateTitleResourceSchema).nullable().exactOptional(),
        sortTitle: z.string().nullable().exactOptional(),
        status: SeriesStatusTypeSchema.exactOptional(),
        ended: z.boolean().meta({ readOnly: true }).exactOptional(),
        profileName: z.string().nullable().exactOptional(),
        overview: z.string().nullable().exactOptional(),
        nextAiring: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        previousAiring: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        network: z.string().nullable().exactOptional(),
        airTime: z.string().nullable().exactOptional(),
        images: z.array(MediaCoverSchema).nullable().exactOptional(),
        language: LanguageSchema.exactOptional(),
        originalLanguage: LanguageSchema.exactOptional(),
        remotePoster: z.string().nullable().exactOptional(),
        seasonType: z.string().nullable().exactOptional(),
        seasons: z.array(SeasonResourceSchema).nullable().exactOptional(),
        seasonTypes: z.array(SeasonTypeResourceSchema).nullable().exactOptional(),
        translations: z.array(SeriesTranslationResourceSchema).nullable().exactOptional(),
        year: z.int32().exactOptional(),
        path: z.string().nullable().exactOptional(),
        pendingPath: z.string().nullable().exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        seasonFolder: z.boolean().exactOptional(),
        monitored: z.boolean().exactOptional(),
        monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
        useSceneNumbering: z.boolean().exactOptional(),
        runtime: z.int32().exactOptional(),
        tvdbId: z.int32().exactOptional(),
        tvRageId: z.int32().exactOptional(),
        tvMazeId: z.int32().exactOptional(),
        tmdbId: z.int32().exactOptional(),
        firstAired: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        lastAired: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        seriesType: SeriesTypesSchema.exactOptional(),
        cleanTitle: z.string().nullable().exactOptional(),
        originalTitle: z.string().nullable().exactOptional(),
        cleanOriginalTitle: z.string().nullable().exactOptional(),
        imdbId: z.string().nullable().exactOptional(),
        titleSlug: z.string().nullable().exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        folder: z.string().nullable().exactOptional(),
        folders: z.array(SeriesFolderResourceSchema).nullable().exactOptional(),
        certification: z.string().nullable().exactOptional(),
        genres: z.array(z.string()).nullable().exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        added: z.iso.datetime({ offset: true }).exactOptional(),
        addOptions: AddSeriesOptionsSchema.exactOptional(),
        ratings: RatingsSchema.exactOptional(),
        statistics: SeriesStatisticsResourceSchema.exactOptional(),
        episodesChanged: z.boolean().nullable().exactOptional(),
        languageProfileId: z.int32().meta({ deprecated: true, readOnly: true }).exactOptional(),
      }),
    )
    .output(SeriesResourceSchema),
  deleteApiV3SeriesId: oc
    .route({ method: 'DELETE', path: '/api/v3/series/{id}', tags: ['Series'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        deleteFiles: z.stringbool().default(false).exactOptional(),
        addImportListExclusion: z.stringbool().default(false).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  postApiV3SeriesImport: oc
    .route({ method: 'POST', path: '/api/v3/series/import', tags: ['SeriesImport'] })
    .input(z.array(SeriesResourceSchema)),
  getApiV3SeriesLookup: oc
    .route({ method: 'GET', path: '/api/v3/series/lookup', tags: ['SeriesLookup'] })
    .input(
      z.object({
        term: z.string().exactOptional(),
        language: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SeriesResourceSchema)),
  getLoggedout: oc.route({ method: 'GET', path: '/loggedout', tags: ['StaticResource'] }),
  getContentPath: oc
    .route({ method: 'GET', path: '/content/{path}', tags: ['StaticResource'] })
    .input(z.object({ path: z.string().regex(/^(?!api\/).*/) })),
  get: oc
    .route({ method: 'GET', path: '/', tags: ['StaticResource'] })
    .input(z.object({ path: z.string() })),
  getPath: oc
    .route({ method: 'GET', path: '/{path}', tags: ['StaticResource'] })
    .input(z.object({ path: z.string().regex(/^(?!(api|feed)\/).*/) })),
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
    .output(z.array(TagResourceSchema)),
  postApiV3Tag: oc
    .route({ method: 'POST', path: '/api/v3/tag', tags: ['Tag'] })
    .input(TagResourceSchema)
    .output(TagResourceSchema),
  getApiV3TagId: oc
    .route({ method: 'GET', path: '/api/v3/tag/{id}', tags: ['Tag'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(TagResourceSchema),
  putApiV3TagId: oc
    .route({ method: 'PUT', path: '/api/v3/tag/{id}', tags: ['Tag'] })
    .input(z.object({ id: z.string(), label: z.string().nullable().exactOptional() }))
    .output(TagResourceSchema),
  deleteApiV3TagId: oc
    .route({ method: 'DELETE', path: '/api/v3/tag/{id}', tags: ['Tag'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV3TagDetail: oc
    .route({ method: 'GET', path: '/api/v3/tag/detail', tags: ['TagDetails'] })
    .output(z.array(TagDetailsResourceSchema)),
  getApiV3TagDetailId: oc
    .route({ method: 'GET', path: '/api/v3/tag/detail/{id}', tags: ['TagDetails'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(TagDetailsResourceSchema),
  getApiV3SystemTask: oc
    .route({ method: 'GET', path: '/api/v3/system/task', tags: ['Task'] })
    .output(z.array(TaskResourceSchema)),
  getApiV3SystemTaskId: oc
    .route({ method: 'GET', path: '/api/v3/system/task/{id}', tags: ['Task'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(TaskResourceSchema),
  getApiV3ConfigUiId: oc
    .route({ method: 'GET', path: '/api/v3/config/ui/{id}', tags: ['UiConfig'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(UiConfigResourceSchema),
  putApiV3ConfigUiId: oc
    .route({ method: 'PUT', path: '/api/v3/config/ui/{id}', tags: ['UiConfig'] })
    .input(
      z.object({
        id: z.string(),
        firstDayOfWeek: z.int32().exactOptional(),
        calendarWeekColumnHeader: z.string().nullable().exactOptional(),
        shortDateFormat: z.string().nullable().exactOptional(),
        longDateFormat: z.string().nullable().exactOptional(),
        timeFormat: z.string().nullable().exactOptional(),
        timeZone: z.string().nullable().exactOptional(),
        showRelativeDates: z.boolean().exactOptional(),
        enableColorImpairedMode: z.boolean().exactOptional(),
        theme: z.string().nullable().exactOptional(),
        uiLanguage: z.int32().exactOptional(),
      }),
    )
    .output(UiConfigResourceSchema),
  getApiV3ConfigUi: oc
    .route({ method: 'GET', path: '/api/v3/config/ui', tags: ['UiConfig'] })
    .output(UiConfigResourceSchema),
  getApiV3Update: oc
    .route({ method: 'GET', path: '/api/v3/update', tags: ['Update'] })
    .output(z.array(UpdateResourceSchema)),
  getApiV3LogFileUpdate: oc
    .route({ method: 'GET', path: '/api/v3/log/file/update', tags: ['UpdateLogFile'] })
    .output(z.array(LogFileResourceSchema)),
  getApiV3LogFileUpdateFilename: oc
    .route({ method: 'GET', path: '/api/v3/log/file/update/{filename}', tags: ['UpdateLogFile'] })
    .input(z.object({ filename: z.string().regex(/[-.a-zA-Z0-9]+?\.txt/) })),
}
