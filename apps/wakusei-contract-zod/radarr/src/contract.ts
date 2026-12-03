import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddMovieOptionsSchema,
  AlternativeTitleResourceSchema,
  ApiInfoResourceSchema,
  AuthenticationRequiredTypeSchema,
  AuthenticationTypeSchema,
  AutoTaggingResourceSchema,
  AutoTaggingSpecificationSchemaSchema,
  BackupResourceSchema,
  BackupRestoreResourceSchema,
  BlocklistBulkResourceSchema,
  BlocklistResourcePagingResourceSchema,
  BlocklistResourceSchema,
  CalendarReleaseTypeSchema,
  CertificateValidationTypeSchema,
  CollectionMovieResourceSchema,
  CollectionResourceSchema,
  CollectionUpdateResourceSchema,
  ColonReplacementFormatSchema,
  CommandResourceSchema,
  CreditResourceSchema,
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
  ExtraFileResourceSchema,
  FieldSchema,
  FileDateTypeSchema,
  FileSystemMediaFileResourceSchema,
  FileSystemResultSchema,
  FileSystemTypeResourceSchema,
  HealthResourceSchema,
  HistoryResourcePagingResourceSchema,
  HistoryResourceSchema,
  HostConfigResourceSchema,
  ImportListBulkResourceSchema,
  ImportListConfigResourceSchema,
  ImportListExclusionBulkResourceSchema,
  ImportListExclusionResourcePagingResourceSchema,
  ImportListExclusionResourceSchema,
  ImportListMoviesResourceSchema,
  ImportListResourceSchema,
  ImportListTypeSchema,
  IndexerBulkResourceSchema,
  IndexerConfigResourceSchema,
  IndexerFlagResourceSchema,
  IndexerResourceSchema,
  LanguageResourceSchema,
  LanguageSchema,
  LocalizationLanguageResourceSchema,
  LogFileResourceSchema,
  LogResourcePagingResourceSchema,
  ManualImportReprocessResourceSchema,
  ManualImportResourceSchema,
  MediaCoverSchema,
  MediaInfoResourceSchema,
  MediaManagementConfigResourceSchema,
  MetadataConfigResourceSchema,
  MetadataResourceSchema,
  MonitorTypesSchema,
  MovieCollectionResourceSchema,
  MovieEditorResourceSchema,
  MovieFileListResourceSchema,
  MovieFileResourceSchema,
  MovieFolderResourceSchema,
  MovieHistoryEventTypeSchema,
  MovieResourcePagingResourceSchema,
  MovieResourceSchema,
  MovieRuntimeFormatTypeSchema,
  MovieStatisticsResourceSchema,
  MovieStatusTypeSchema,
  NamingConfigResourceSchema,
  NamingExampleResourceSchema,
  NotificationResourceSchema,
  ParseResourceSchema,
  PingResourceSchema,
  ProfileFormatItemResourceSchema,
  ProperDownloadTypesSchema,
  ProviderMessageSchema,
  ProviderTestAllResultSchema,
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
  RemotePathMappingResourceSchema,
  RenameMovieResourceSchema,
  RescanAfterRefreshTypeSchema,
  RootFolderResourceSchema,
  SortDirectionSchema,
  SystemResourceSchema,
  SystemRestartResourceSchema,
  SystemShutdownResourceSchema,
  TMDbCountryCodeSchema,
  TagDetailsResourceSchema,
  TagResourceSchema,
  TaskResourceSchema,
  UiConfigResourceSchema,
  UpdateMechanismSchema,
  UpdateResourceSchema,
} from './components'

export const contract = {
  getApiV3Alttitle: oc
    .route({ method: 'GET', path: '/api/v3/alttitle', tags: ['AlternativeTitle'] })
    .input(
      z.object({
        movieId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        movieMetadataId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AlternativeTitleResourceSchema)),
  getApiV3AlttitleId: oc
    .route({ method: 'GET', path: '/api/v3/alttitle/{id}', tags: ['AlternativeTitle'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(AlternativeTitleResourceSchema),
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
  getLogout: oc.route({ method: 'GET', path: '/logout', tags: ['Authentication'] }),
  getApiV3Autotagging: oc
    .route({ method: 'GET', path: '/api/v3/autotagging', tags: ['AutoTagging'] })
    .output(z.array(AutoTaggingResourceSchema)),
  postApiV3Autotagging: oc
    .route({
      method: 'POST',
      path: '/api/v3/autotagging',
      tags: ['AutoTagging'],
      successStatus: 201,
    })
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
    .route({
      method: 'PUT',
      path: '/api/v3/autotagging/{id}',
      tags: ['AutoTagging'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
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
  getApiV3AutotaggingSchema: oc
    .route({ method: 'GET', path: '/api/v3/autotagging/schema', tags: ['AutoTagging'] })
    .output(z.array(AutoTaggingSpecificationSchemaSchema)),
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
    )
    .output(z.any()),
  postApiV3SystemBackupRestoreId: oc
    .route({ method: 'POST', path: '/api/v3/system/backup/restore/{id}', tags: ['Backup'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(BackupRestoreResourceSchema),
  postApiV3SystemBackupRestoreUpload: oc
    .route({ method: 'POST', path: '/api/v3/system/backup/restore/upload', tags: ['Backup'] })
    .output(BackupRestoreResourceSchema),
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
        movieIds: z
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
  getApiV3BlocklistMovie: oc
    .route({ method: 'GET', path: '/api/v3/blocklist/movie', tags: ['Blocklist'] })
    .input(
      z.object({
        movieId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(BlocklistResourceSchema)),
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
    .input(BlocklistBulkResourceSchema)
    .output(z.any()),
  getApiV3Calendar: oc
    .route({ method: 'GET', path: '/api/v3/calendar', tags: ['Calendar'] })
    .input(
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        unmonitored: z.stringbool().default(false).exactOptional(),
        tags: z.string().default('').exactOptional(),
      }),
    )
    .output(z.array(MovieResourceSchema)),
  getFeedV3CalendarRadarrIcs: oc
    .route({
      method: 'GET',
      path: '/feed/v3/calendar/radarr.ics',
      tags: ['CalendarFeed'],
      successStatus: 204,
    })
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
        releaseTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CalendarReleaseTypeSchema),
          )
          .exactOptional(),
      }),
    ),
  getApiV3Collection: oc
    .route({ method: 'GET', path: '/api/v3/collection', tags: ['Collection'] })
    .input(
      z.object({
        tmdbId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(CollectionResourceSchema)),
  putApiV3Collection: oc
    .route({ method: 'PUT', path: '/api/v3/collection', tags: ['Collection'] })
    .input(CollectionUpdateResourceSchema)
    .output(z.array(CollectionResourceSchema)),
  getApiV3CollectionId: oc
    .route({ method: 'GET', path: '/api/v3/collection/{id}', tags: ['Collection'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(CollectionResourceSchema),
  putApiV3CollectionId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/collection/{id}',
      tags: ['Collection'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      z.object({
        id: z.string(),
        title: z.string().nullable().exactOptional(),
        sortTitle: z.string().nullable().exactOptional(),
        tmdbId: z.int32().exactOptional(),
        images: z.array(MediaCoverSchema).nullable().exactOptional(),
        overview: z.string().nullable().exactOptional(),
        monitored: z.boolean().exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        searchOnAdd: z.boolean().exactOptional(),
        minimumAvailability: MovieStatusTypeSchema.exactOptional(),
        movies: z.array(CollectionMovieResourceSchema).nullable().exactOptional(),
        missingMovies: z.int32().exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
      }),
    )
    .output(CollectionResourceSchema),
  getApiV3Command: oc
    .route({ method: 'GET', path: '/api/v3/command', tags: ['Command'] })
    .output(z.array(CommandResourceSchema)),
  postApiV3Command: oc
    .route({ method: 'POST', path: '/api/v3/command', tags: ['Command'], successStatus: 201 })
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
  getApiV3Credit: oc
    .route({ method: 'GET', path: '/api/v3/credit', tags: ['Credit'] })
    .input(
      z.object({
        movieId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        movieMetadataId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(CreditResourceSchema)),
  getApiV3CreditId: oc
    .route({ method: 'GET', path: '/api/v3/credit/{id}', tags: ['Credit'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(CreditResourceSchema),
  getApiV3Customfilter: oc
    .route({ method: 'GET', path: '/api/v3/customfilter', tags: ['CustomFilter'] })
    .output(z.array(CustomFilterResourceSchema)),
  postApiV3Customfilter: oc
    .route({
      method: 'POST',
      path: '/api/v3/customfilter',
      tags: ['CustomFilter'],
      successStatus: 201,
    })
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
    .route({
      method: 'PUT',
      path: '/api/v3/customfilter/{id}',
      tags: ['CustomFilter'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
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
    .route({
      method: 'POST',
      path: '/api/v3/customformat',
      tags: ['CustomFormat'],
      successStatus: 201,
    })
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
    .route({
      method: 'PUT',
      path: '/api/v3/customformat/{id}',
      tags: ['CustomFormat'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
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
    .output(z.array(CustomFormatResourceSchema)),
  deleteApiV3CustomformatBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/customformat/bulk', tags: ['CustomFormat'] })
    .input(CustomFormatBulkResourceSchema)
    .output(z.any()),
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
        monitored: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(MovieResourcePagingResourceSchema),
  getApiV3Delayprofile: oc
    .route({ method: 'GET', path: '/api/v3/delayprofile', tags: ['DelayProfile'] })
    .output(z.array(DelayProfileResourceSchema)),
  postApiV3Delayprofile: oc
    .route({
      method: 'POST',
      path: '/api/v3/delayprofile',
      tags: ['DelayProfile'],
      successStatus: 201,
    })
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
    .route({
      method: 'PUT',
      path: '/api/v3/delayprofile/{id}',
      tags: ['DelayProfile'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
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
    .route({
      method: 'POST',
      path: '/api/v3/downloadclient',
      tags: ['DownloadClient'],
      successStatus: 201,
    })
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
    .route({
      method: 'PUT',
      path: '/api/v3/downloadclient/{id}',
      tags: ['DownloadClient'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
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
    )
    .output(z.any()),
  putApiV3DownloadclientBulk: oc
    .route({ method: 'PUT', path: '/api/v3/downloadclient/bulk', tags: ['DownloadClient'] })
    .input(DownloadClientBulkResourceSchema)
    .output(z.array(DownloadClientResourceSchema)),
  deleteApiV3DownloadclientBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/downloadclient/bulk', tags: ['DownloadClient'] })
    .input(DownloadClientBulkResourceSchema)
    .output(z.any()),
  getApiV3DownloadclientSchema: oc
    .route({ method: 'GET', path: '/api/v3/downloadclient/schema', tags: ['DownloadClient'] })
    .output(z.array(DownloadClientResourceSchema)),
  postApiV3DownloadclientTest: oc
    .route({
      method: 'POST',
      path: '/api/v3/downloadclient/test',
      tags: ['DownloadClient'],
      successStatus: 204,
    })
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
  postApiV3DownloadclientTestall: oc
    .route({ method: 'POST', path: '/api/v3/downloadclient/testall', tags: ['DownloadClient'] })
    .output(z.array(ProviderTestAllResultSchema)),
  postApiV3DownloadclientActionName: oc
    .route({
      method: 'POST',
      path: '/api/v3/downloadclient/action/{name}',
      tags: ['DownloadClient'],
      successStatus: 201,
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
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      z.object({
        id: z.string(),
        downloadClientWorkingFolders: z.string().nullable().exactOptional(),
        enableCompletedDownloadHandling: z.boolean().exactOptional(),
        checkForFinishedDownloadInterval: z.int32().exactOptional(),
        autoRedownloadFailed: z.boolean().exactOptional(),
        autoRedownloadFailedFromInteractiveSearch: z.boolean().exactOptional(),
      }),
    )
    .output(DownloadClientConfigResourceSchema),
  getApiV3Extrafile: oc
    .route({ method: 'GET', path: '/api/v3/extrafile', tags: ['ExtraFile'] })
    .input(
      z.object({
        movieId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ExtraFileResourceSchema)),
  getApiV3Filesystem: oc
    .route({ method: 'GET', path: '/api/v3/filesystem', tags: ['FileSystem'] })
    .input(
      z.object({
        path: z.string().exactOptional(),
        includeFiles: z.stringbool().default(false).exactOptional(),
        allowFoldersWithoutTrailingSlashes: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(FileSystemResultSchema),
  getApiV3FilesystemType: oc
    .route({ method: 'GET', path: '/api/v3/filesystem/type', tags: ['FileSystem'] })
    .input(z.object({ path: z.string().exactOptional() }))
    .output(FileSystemTypeResourceSchema),
  getApiV3FilesystemMediafiles: oc
    .route({ method: 'GET', path: '/api/v3/filesystem/mediafiles', tags: ['FileSystem'] })
    .input(z.object({ path: z.string().exactOptional() }))
    .output(z.array(FileSystemMediaFileResourceSchema)),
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
        includeMovie: z.stringbool().exactOptional(),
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
        downloadId: z.string().exactOptional(),
        movieIds: z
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
        eventType: MovieHistoryEventTypeSchema.exactOptional(),
        includeMovie: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(HistoryResourceSchema)),
  getApiV3HistoryMovie: oc
    .route({ method: 'GET', path: '/api/v3/history/movie', tags: ['History'] })
    .input(
      z.object({
        movieId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        eventType: MovieHistoryEventTypeSchema.exactOptional(),
        includeMovie: z.stringbool().default(false).exactOptional(),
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
    )
    .output(z.any()),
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
    .route({
      method: 'PUT',
      path: '/api/v3/config/host/{id}',
      tags: ['HostConfig'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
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
    .route({ method: 'POST', path: '/api/v3/importlist', tags: ['ImportList'], successStatus: 201 })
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
        enabled: z.boolean().exactOptional(),
        enableAuto: z.boolean().exactOptional(),
        monitor: MonitorTypesSchema.exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        searchOnAdd: z.boolean().exactOptional(),
        minimumAvailability: MovieStatusTypeSchema.exactOptional(),
        listType: ImportListTypeSchema.exactOptional(),
        listOrder: z.int32().exactOptional(),
        minRefreshInterval: z.string().exactOptional(),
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
    .route({
      method: 'PUT',
      path: '/api/v3/importlist/{id}',
      tags: ['ImportList'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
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
        enabled: z.boolean().exactOptional(),
        enableAuto: z.boolean().exactOptional(),
        monitor: MonitorTypesSchema.exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        searchOnAdd: z.boolean().exactOptional(),
        minimumAvailability: MovieStatusTypeSchema.exactOptional(),
        listType: ImportListTypeSchema.exactOptional(),
        listOrder: z.int32().exactOptional(),
        minRefreshInterval: z.string().exactOptional(),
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
    )
    .output(z.any()),
  putApiV3ImportlistBulk: oc
    .route({ method: 'PUT', path: '/api/v3/importlist/bulk', tags: ['ImportList'] })
    .input(ImportListBulkResourceSchema)
    .output(z.array(ImportListResourceSchema)),
  deleteApiV3ImportlistBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/importlist/bulk', tags: ['ImportList'] })
    .input(ImportListBulkResourceSchema)
    .output(z.any()),
  getApiV3ImportlistSchema: oc
    .route({ method: 'GET', path: '/api/v3/importlist/schema', tags: ['ImportList'] })
    .output(z.array(ImportListResourceSchema)),
  postApiV3ImportlistTest: oc
    .route({
      method: 'POST',
      path: '/api/v3/importlist/test',
      tags: ['ImportList'],
      successStatus: 204,
    })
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
        enabled: z.boolean().exactOptional(),
        enableAuto: z.boolean().exactOptional(),
        monitor: MonitorTypesSchema.exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        searchOnAdd: z.boolean().exactOptional(),
        minimumAvailability: MovieStatusTypeSchema.exactOptional(),
        listType: ImportListTypeSchema.exactOptional(),
        listOrder: z.int32().exactOptional(),
        minRefreshInterval: z.string().exactOptional(),
      }),
    ),
  postApiV3ImportlistTestall: oc
    .route({ method: 'POST', path: '/api/v3/importlist/testall', tags: ['ImportList'] })
    .output(z.array(ProviderTestAllResultSchema)),
  postApiV3ImportlistActionName: oc
    .route({
      method: 'POST',
      path: '/api/v3/importlist/action/{name}',
      tags: ['ImportList'],
      successStatus: 201,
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
        presets: z.array(ImportListResourceSchema).nullable().exactOptional(),
        enabled: z.boolean().exactOptional(),
        enableAuto: z.boolean().exactOptional(),
        monitor: MonitorTypesSchema.exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        searchOnAdd: z.boolean().exactOptional(),
        minimumAvailability: MovieStatusTypeSchema.exactOptional(),
        listType: ImportListTypeSchema.exactOptional(),
        listOrder: z.int32().exactOptional(),
        minRefreshInterval: z.string().exactOptional(),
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
    .route({
      method: 'PUT',
      path: '/api/v3/config/importlist/{id}',
      tags: ['ImportListConfig'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(z.object({ id: z.string(), listSyncLevel: z.string().nullable().exactOptional() }))
    .output(ImportListConfigResourceSchema),
  getApiV3Exclusions: oc
    .route({
      method: 'GET',
      path: '/api/v3/exclusions',
      tags: ['ImportListExclusion'],
      deprecated: true,
    })
    .output(z.array(ImportListExclusionResourceSchema)),
  postApiV3Exclusions: oc
    .route({
      method: 'POST',
      path: '/api/v3/exclusions',
      tags: ['ImportListExclusion'],
      successStatus: 201,
    })
    .input(ImportListExclusionResourceSchema)
    .output(ImportListExclusionResourceSchema),
  getApiV3ExclusionsPaged: oc
    .route({ method: 'GET', path: '/api/v3/exclusions/paged', tags: ['ImportListExclusion'] })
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
  getApiV3ExclusionsId: oc
    .route({ method: 'GET', path: '/api/v3/exclusions/{id}', tags: ['ImportListExclusion'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(ImportListExclusionResourceSchema),
  putApiV3ExclusionsId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/exclusions/{id}',
      tags: ['ImportListExclusion'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      z.object({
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
        presets: z.array(ImportListExclusionResourceSchema).nullable().exactOptional(),
        tmdbId: z.int32().exactOptional(),
        movieTitle: z.string().nullable().exactOptional(),
        movieYear: z.int32().exactOptional(),
      }),
    )
    .output(ImportListExclusionResourceSchema),
  deleteApiV3ExclusionsId: oc
    .route({ method: 'DELETE', path: '/api/v3/exclusions/{id}', tags: ['ImportListExclusion'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  postApiV3ExclusionsBulk: oc
    .route({ method: 'POST', path: '/api/v3/exclusions/bulk', tags: ['ImportListExclusion'] })
    .input(z.array(ImportListExclusionResourceSchema))
    .output(z.array(ImportListExclusionResourceSchema)),
  deleteApiV3ExclusionsBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/exclusions/bulk', tags: ['ImportListExclusion'] })
    .input(ImportListExclusionBulkResourceSchema)
    .output(z.any()),
  getApiV3ImportlistMovie: oc
    .route({ method: 'GET', path: '/api/v3/importlist/movie', tags: ['ImportListMovies'] })
    .input(
      z.object({
        includeRecommendations: z.stringbool().default(false).exactOptional(),
        includeTrending: z.stringbool().default(false).exactOptional(),
        includePopular: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(ImportListMoviesResourceSchema)),
  postApiV3ImportlistMovie: oc
    .route({ method: 'POST', path: '/api/v3/importlist/movie', tags: ['ImportListMovies'] })
    .input(z.array(MovieResourceSchema))
    .output(z.array(MovieResourceSchema)),
  getApiV3Indexer: oc
    .route({ method: 'GET', path: '/api/v3/indexer', tags: ['Indexer'] })
    .output(z.array(IndexerResourceSchema)),
  postApiV3Indexer: oc
    .route({ method: 'POST', path: '/api/v3/indexer', tags: ['Indexer'], successStatus: 201 })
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
    .route({
      method: 'PUT',
      path: '/api/v3/indexer/{id}',
      tags: ['Indexer'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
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
    )
    .output(z.any()),
  putApiV3IndexerBulk: oc
    .route({ method: 'PUT', path: '/api/v3/indexer/bulk', tags: ['Indexer'] })
    .input(IndexerBulkResourceSchema)
    .output(z.array(IndexerResourceSchema)),
  deleteApiV3IndexerBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/indexer/bulk', tags: ['Indexer'] })
    .input(IndexerBulkResourceSchema)
    .output(z.any()),
  getApiV3IndexerSchema: oc
    .route({ method: 'GET', path: '/api/v3/indexer/schema', tags: ['Indexer'] })
    .output(z.array(IndexerResourceSchema)),
  postApiV3IndexerTest: oc
    .route({ method: 'POST', path: '/api/v3/indexer/test', tags: ['Indexer'], successStatus: 204 })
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
        downloadClientId: z.int32().exactOptional(),
      }),
    ),
  postApiV3IndexerTestall: oc
    .route({ method: 'POST', path: '/api/v3/indexer/testall', tags: ['Indexer'] })
    .output(z.array(ProviderTestAllResultSchema)),
  postApiV3IndexerActionName: oc
    .route({
      method: 'POST',
      path: '/api/v3/indexer/action/{name}',
      tags: ['Indexer'],
      successStatus: 201,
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
        presets: z.array(IndexerResourceSchema).nullable().exactOptional(),
        enableRss: z.boolean().exactOptional(),
        enableAutomaticSearch: z.boolean().exactOptional(),
        enableInteractiveSearch: z.boolean().exactOptional(),
        supportsRss: z.boolean().exactOptional(),
        supportsSearch: z.boolean().exactOptional(),
        protocol: DownloadProtocolSchema.exactOptional(),
        priority: z.int32().exactOptional(),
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
    .route({
      method: 'PUT',
      path: '/api/v3/config/indexer/{id}',
      tags: ['IndexerConfig'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      z.object({
        id: z.string(),
        minimumAge: z.int32().exactOptional(),
        maximumSize: z.int32().exactOptional(),
        retention: z.int32().exactOptional(),
        rssSyncInterval: z.int32().exactOptional(),
        preferIndexerFlags: z.boolean().exactOptional(),
        availabilityDelay: z.int32().exactOptional(),
        allowHardcodedSubs: z.boolean().exactOptional(),
        whitelistedHardcodedSubs: z.string().nullable().exactOptional(),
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
  getApiV3Localization: oc.route({
    method: 'GET',
    path: '/api/v3/localization',
    tags: ['Localization'],
  }),
  getApiV3LocalizationLanguage: oc
    .route({ method: 'GET', path: '/api/v3/localization/language', tags: ['Localization'] })
    .output(LocalizationLanguageResourceSchema),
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
        movieId: z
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
    .input(z.array(ManualImportReprocessResourceSchema))
    .output(z.array(ManualImportReprocessResourceSchema)),
  getApiV3MediacoverMovieIdFilename: oc
    .route({ method: 'GET', path: '/api/v3/mediacover/{movieId}/{filename}', tags: ['MediaCover'] })
    .input(
      z.object({
        movieId: z.preprocess(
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
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      z.object({
        id: z.string(),
        autoUnmonitorPreviouslyDownloadedMovies: z.boolean().exactOptional(),
        recycleBin: z.string().nullable().exactOptional(),
        recycleBinCleanupDays: z.int32().exactOptional(),
        downloadPropersAndRepacks: ProperDownloadTypesSchema.exactOptional(),
        createEmptyMovieFolders: z.boolean().exactOptional(),
        deleteEmptyFolders: z.boolean().exactOptional(),
        fileDate: FileDateTypeSchema.exactOptional(),
        rescanAfterRefresh: RescanAfterRefreshTypeSchema.exactOptional(),
        autoRenameFolders: z.boolean().exactOptional(),
        pathsDefaultStatic: z.boolean().exactOptional(),
        setPermissionsLinux: z.boolean().exactOptional(),
        chmodFolder: z.string().nullable().exactOptional(),
        chownGroup: z.string().nullable().exactOptional(),
        skipFreeSpaceCheckWhenImporting: z.boolean().exactOptional(),
        minimumFreeSpaceWhenImporting: z.int32().exactOptional(),
        copyUsingHardlinks: z.boolean().exactOptional(),
        useScriptImport: z.boolean().exactOptional(),
        scriptImportPath: z.string().nullable().exactOptional(),
        importExtraFiles: z.boolean().exactOptional(),
        extraFileExtensions: z.string().nullable().exactOptional(),
        enableMediaInfo: z.boolean().exactOptional(),
      }),
    )
    .output(MediaManagementConfigResourceSchema),
  getApiV3Metadata: oc
    .route({ method: 'GET', path: '/api/v3/metadata', tags: ['Metadata'] })
    .output(z.array(MetadataResourceSchema)),
  postApiV3Metadata: oc
    .route({ method: 'POST', path: '/api/v3/metadata', tags: ['Metadata'], successStatus: 201 })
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
    .route({
      method: 'PUT',
      path: '/api/v3/metadata/{id}',
      tags: ['Metadata'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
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
    )
    .output(z.any()),
  getApiV3MetadataSchema: oc
    .route({ method: 'GET', path: '/api/v3/metadata/schema', tags: ['Metadata'] })
    .output(z.array(MetadataResourceSchema)),
  postApiV3MetadataTest: oc
    .route({
      method: 'POST',
      path: '/api/v3/metadata/test',
      tags: ['Metadata'],
      successStatus: 204,
    })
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
  postApiV3MetadataTestall: oc
    .route({ method: 'POST', path: '/api/v3/metadata/testall', tags: ['Metadata'] })
    .output(z.array(ProviderTestAllResultSchema)),
  postApiV3MetadataActionName: oc
    .route({
      method: 'POST',
      path: '/api/v3/metadata/action/{name}',
      tags: ['Metadata'],
      successStatus: 201,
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
        presets: z.array(MetadataResourceSchema).nullable().exactOptional(),
        enable: z.boolean().exactOptional(),
      }),
    ),
  getApiV3ConfigMetadata: oc
    .route({ method: 'GET', path: '/api/v3/config/metadata', tags: ['MetadataConfig'] })
    .output(MetadataConfigResourceSchema),
  getApiV3ConfigMetadataId: oc
    .route({ method: 'GET', path: '/api/v3/config/metadata/{id}', tags: ['MetadataConfig'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(MetadataConfigResourceSchema),
  putApiV3ConfigMetadataId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/config/metadata/{id}',
      tags: ['MetadataConfig'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      z.object({ id: z.string(), certificationCountry: TMDbCountryCodeSchema.exactOptional() }),
    )
    .output(MetadataConfigResourceSchema),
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
        monitored: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(MovieResourcePagingResourceSchema),
  getApiV3Movie: oc
    .route({ method: 'GET', path: '/api/v3/movie', tags: ['Movie'] })
    .input(
      z.object({
        tmdbId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        excludeLocalCovers: z.stringbool().default(false).exactOptional(),
        languageId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(MovieResourceSchema)),
  postApiV3Movie: oc
    .route({ method: 'POST', path: '/api/v3/movie', tags: ['Movie'], successStatus: 201 })
    .input(MovieResourceSchema)
    .output(MovieResourceSchema),
  getApiV3MovieId: oc
    .route({ method: 'GET', path: '/api/v3/movie/{id}', tags: ['Movie'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(MovieResourceSchema),
  putApiV3MovieId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/movie/{id}',
      tags: ['Movie'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      z.object({
        id: z.string(),
        moveFiles: z.stringbool().default(false).exactOptional(),
        title: z.string().nullable().exactOptional(),
        originalTitle: z.string().nullable().exactOptional(),
        originalLanguage: LanguageSchema.exactOptional(),
        alternateTitles: z.array(AlternativeTitleResourceSchema).nullable().exactOptional(),
        secondaryYear: z.int32().nullable().exactOptional(),
        secondaryYearSourceId: z.int32().exactOptional(),
        sortTitle: z.string().nullable().exactOptional(),
        sizeOnDisk: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .exactOptional(),
        status: MovieStatusTypeSchema.exactOptional(),
        overview: z.string().nullable().exactOptional(),
        inCinemas: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        physicalRelease: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        digitalRelease: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        releaseDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        physicalReleaseNote: z.string().nullable().exactOptional(),
        images: z.array(MediaCoverSchema).nullable().exactOptional(),
        website: z.string().nullable().exactOptional(),
        remotePoster: z.string().nullable().exactOptional(),
        year: z.int32().exactOptional(),
        youTubeTrailerId: z.string().nullable().exactOptional(),
        studio: z.string().nullable().exactOptional(),
        path: z.string().nullable().exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        hasFile: z.boolean().nullable().exactOptional(),
        movieFileId: z.int32().exactOptional(),
        monitored: z.boolean().exactOptional(),
        minimumAvailability: MovieStatusTypeSchema.exactOptional(),
        isAvailable: z.boolean().exactOptional(),
        folderName: z.string().nullable().exactOptional(),
        runtime: z.int32().exactOptional(),
        cleanTitle: z.string().nullable().exactOptional(),
        imdbId: z.string().nullable().exactOptional(),
        tmdbId: z.int32().exactOptional(),
        titleSlug: z.string().nullable().exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        folder: z.string().nullable().exactOptional(),
        certification: z.string().nullable().exactOptional(),
        genres: z.array(z.string()).nullable().exactOptional(),
        keywords: z.array(z.string()).nullable().exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        added: z.iso.datetime({ offset: true }).exactOptional(),
        addOptions: AddMovieOptionsSchema.exactOptional(),
        ratings: RatingsSchema.exactOptional(),
        movieFile: MovieFileResourceSchema.exactOptional(),
        collection: MovieCollectionResourceSchema.exactOptional(),
        popularity: z.float32().exactOptional(),
        lastSearchTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        statistics: MovieStatisticsResourceSchema.exactOptional(),
      }),
    )
    .output(MovieResourceSchema),
  deleteApiV3MovieId: oc
    .route({ method: 'DELETE', path: '/api/v3/movie/{id}', tags: ['Movie'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        deleteFiles: z.stringbool().default(false).exactOptional(),
        addImportExclusion: z.stringbool().default(false).exactOptional(),
      }),
    ),
  putApiV3MovieEditor: oc
    .route({ method: 'PUT', path: '/api/v3/movie/editor', tags: ['MovieEditor'] })
    .input(MovieEditorResourceSchema)
    .output(z.array(MovieResourceSchema)),
  deleteApiV3MovieEditor: oc
    .route({ method: 'DELETE', path: '/api/v3/movie/editor', tags: ['MovieEditor'] })
    .input(MovieEditorResourceSchema)
    .output(z.any()),
  getApiV3Moviefile: oc
    .route({ method: 'GET', path: '/api/v3/moviefile', tags: ['MovieFile'] })
    .input(
      z.object({
        movieId: z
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
        movieFileIds: z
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
    .output(z.array(MovieFileResourceSchema)),
  getApiV3MoviefileId: oc
    .route({ method: 'GET', path: '/api/v3/moviefile/{id}', tags: ['MovieFile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(MovieFileResourceSchema),
  putApiV3MoviefileId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/moviefile/{id}',
      tags: ['MovieFile'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      z.object({
        id: z.string(),
        movieId: z.int32().exactOptional(),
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
        edition: z.string().nullable().exactOptional(),
        languages: z.array(LanguageSchema).nullable().exactOptional(),
        quality: QualityModelSchema.exactOptional(),
        customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
        customFormatScore: z.int32().nullable().exactOptional(),
        indexerFlags: z.int32().nullable().exactOptional(),
        mediaInfo: MediaInfoResourceSchema.exactOptional(),
        originalFilePath: z.string().nullable().exactOptional(),
        qualityCutoffNotMet: z.boolean().exactOptional(),
      }),
    )
    .output(MovieFileResourceSchema),
  deleteApiV3MoviefileId: oc
    .route({ method: 'DELETE', path: '/api/v3/moviefile/{id}', tags: ['MovieFile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  putApiV3MoviefileEditor: oc
    .route({
      method: 'PUT',
      path: '/api/v3/moviefile/editor',
      tags: ['MovieFile'],
      deprecated: true,
    })
    .input(MovieFileListResourceSchema)
    .output(z.array(MovieFileResourceSchema)),
  putApiV3MoviefileBulk: oc
    .route({ method: 'PUT', path: '/api/v3/moviefile/bulk', tags: ['MovieFile'] })
    .input(z.array(MovieFileResourceSchema))
    .output(z.array(MovieFileResourceSchema)),
  deleteApiV3MoviefileBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/moviefile/bulk', tags: ['MovieFile'] })
    .input(MovieFileListResourceSchema)
    .output(z.any()),
  getApiV3MovieIdFolder: oc
    .route({ method: 'GET', path: '/api/v3/movie/{id}/folder', tags: ['MovieFolder'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(MovieFolderResourceSchema),
  postApiV3MovieImport: oc
    .route({ method: 'POST', path: '/api/v3/movie/import', tags: ['MovieImport'] })
    .input(z.array(MovieResourceSchema))
    .output(z.array(MovieResourceSchema)),
  getApiV3MovieLookupTmdb: oc
    .route({ method: 'GET', path: '/api/v3/movie/lookup/tmdb', tags: ['MovieLookup'] })
    .input(
      z.object({
        tmdbId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(MovieResourceSchema),
  getApiV3MovieLookupImdb: oc
    .route({ method: 'GET', path: '/api/v3/movie/lookup/imdb', tags: ['MovieLookup'] })
    .input(z.object({ imdbId: z.string().exactOptional() }))
    .output(MovieResourceSchema),
  getApiV3MovieLookup: oc
    .route({ method: 'GET', path: '/api/v3/movie/lookup', tags: ['MovieLookup'] })
    .input(z.object({ term: z.string().exactOptional() }))
    .output(z.array(MovieResourceSchema)),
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
    .route({
      method: 'PUT',
      path: '/api/v3/config/naming/{id}',
      tags: ['NamingConfig'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      z.object({
        id: z.string(),
        renameMovies: z.boolean().exactOptional(),
        replaceIllegalCharacters: z.boolean().exactOptional(),
        colonReplacementFormat: ColonReplacementFormatSchema.exactOptional(),
        standardMovieFormat: z.string().nullable().exactOptional(),
        movieFolderFormat: z.string().nullable().exactOptional(),
      }),
    )
    .output(NamingConfigResourceSchema),
  getApiV3ConfigNamingExamples: oc
    .route({ method: 'GET', path: '/api/v3/config/naming/examples', tags: ['NamingConfig'] })
    .input(
      z.object({
        renameMovies: z.stringbool().exactOptional(),
        replaceIllegalCharacters: z.stringbool().exactOptional(),
        colonReplacementFormat: ColonReplacementFormatSchema.exactOptional(),
        standardMovieFormat: z.string().exactOptional(),
        movieFolderFormat: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        resourceName: z.string().exactOptional(),
      }),
    )
    .output(NamingExampleResourceSchema),
  getApiV3Notification: oc
    .route({ method: 'GET', path: '/api/v3/notification', tags: ['Notification'] })
    .output(z.array(NotificationResourceSchema)),
  postApiV3Notification: oc
    .route({
      method: 'POST',
      path: '/api/v3/notification',
      tags: ['Notification'],
      successStatus: 201,
    })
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
        onRename: z.boolean().exactOptional(),
        onMovieAdded: z.boolean().exactOptional(),
        onMovieDelete: z.boolean().exactOptional(),
        onMovieFileDelete: z.boolean().exactOptional(),
        onMovieFileDeleteForUpgrade: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        onManualInteractionRequired: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        supportsOnDownload: z.boolean().exactOptional(),
        supportsOnUpgrade: z.boolean().exactOptional(),
        supportsOnRename: z.boolean().exactOptional(),
        supportsOnMovieAdded: z.boolean().exactOptional(),
        supportsOnMovieDelete: z.boolean().exactOptional(),
        supportsOnMovieFileDelete: z.boolean().exactOptional(),
        supportsOnMovieFileDeleteForUpgrade: z.boolean().exactOptional(),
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
    .route({
      method: 'PUT',
      path: '/api/v3/notification/{id}',
      tags: ['Notification'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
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
        onRename: z.boolean().exactOptional(),
        onMovieAdded: z.boolean().exactOptional(),
        onMovieDelete: z.boolean().exactOptional(),
        onMovieFileDelete: z.boolean().exactOptional(),
        onMovieFileDeleteForUpgrade: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        onManualInteractionRequired: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        supportsOnDownload: z.boolean().exactOptional(),
        supportsOnUpgrade: z.boolean().exactOptional(),
        supportsOnRename: z.boolean().exactOptional(),
        supportsOnMovieAdded: z.boolean().exactOptional(),
        supportsOnMovieDelete: z.boolean().exactOptional(),
        supportsOnMovieFileDelete: z.boolean().exactOptional(),
        supportsOnMovieFileDeleteForUpgrade: z.boolean().exactOptional(),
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
    )
    .output(z.any()),
  getApiV3NotificationSchema: oc
    .route({ method: 'GET', path: '/api/v3/notification/schema', tags: ['Notification'] })
    .output(z.array(NotificationResourceSchema)),
  postApiV3NotificationTest: oc
    .route({
      method: 'POST',
      path: '/api/v3/notification/test',
      tags: ['Notification'],
      successStatus: 204,
    })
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
        onRename: z.boolean().exactOptional(),
        onMovieAdded: z.boolean().exactOptional(),
        onMovieDelete: z.boolean().exactOptional(),
        onMovieFileDelete: z.boolean().exactOptional(),
        onMovieFileDeleteForUpgrade: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        onManualInteractionRequired: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        supportsOnDownload: z.boolean().exactOptional(),
        supportsOnUpgrade: z.boolean().exactOptional(),
        supportsOnRename: z.boolean().exactOptional(),
        supportsOnMovieAdded: z.boolean().exactOptional(),
        supportsOnMovieDelete: z.boolean().exactOptional(),
        supportsOnMovieFileDelete: z.boolean().exactOptional(),
        supportsOnMovieFileDeleteForUpgrade: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        supportsOnApplicationUpdate: z.boolean().exactOptional(),
        supportsOnManualInteractionRequired: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
      }),
    ),
  postApiV3NotificationTestall: oc
    .route({ method: 'POST', path: '/api/v3/notification/testall', tags: ['Notification'] })
    .output(z.array(ProviderTestAllResultSchema)),
  postApiV3NotificationActionName: oc
    .route({
      method: 'POST',
      path: '/api/v3/notification/action/{name}',
      tags: ['Notification'],
      successStatus: 201,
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
        presets: z.array(NotificationResourceSchema).nullable().exactOptional(),
        link: z.string().nullable().exactOptional(),
        onGrab: z.boolean().exactOptional(),
        onDownload: z.boolean().exactOptional(),
        onUpgrade: z.boolean().exactOptional(),
        onRename: z.boolean().exactOptional(),
        onMovieAdded: z.boolean().exactOptional(),
        onMovieDelete: z.boolean().exactOptional(),
        onMovieFileDelete: z.boolean().exactOptional(),
        onMovieFileDeleteForUpgrade: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        onManualInteractionRequired: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        supportsOnDownload: z.boolean().exactOptional(),
        supportsOnUpgrade: z.boolean().exactOptional(),
        supportsOnRename: z.boolean().exactOptional(),
        supportsOnMovieAdded: z.boolean().exactOptional(),
        supportsOnMovieDelete: z.boolean().exactOptional(),
        supportsOnMovieFileDelete: z.boolean().exactOptional(),
        supportsOnMovieFileDeleteForUpgrade: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        supportsOnApplicationUpdate: z.boolean().exactOptional(),
        supportsOnManualInteractionRequired: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
      }),
    ),
  getApiV3Parse: oc
    .route({ method: 'GET', path: '/api/v3/parse', tags: ['Parse'] })
    .input(z.object({ title: z.string().exactOptional() }))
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
    .route({
      method: 'PUT',
      path: '/api/v3/qualitydefinition/{id}',
      tags: ['QualityDefinition'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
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
    .input(z.array(QualityDefinitionResourceSchema))
    .output(z.array(QualityDefinitionResourceSchema)),
  getApiV3QualitydefinitionLimits: oc
    .route({ method: 'GET', path: '/api/v3/qualitydefinition/limits', tags: ['QualityDefinition'] })
    .output(QualityDefinitionLimitsResourceSchema),
  getApiV3Qualityprofile: oc
    .route({ method: 'GET', path: '/api/v3/qualityprofile', tags: ['QualityProfile'] })
    .output(z.array(QualityProfileResourceSchema)),
  postApiV3Qualityprofile: oc
    .route({
      method: 'POST',
      path: '/api/v3/qualityprofile',
      tags: ['QualityProfile'],
      successStatus: 201,
    })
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
    .route({
      method: 'PUT',
      path: '/api/v3/qualityprofile/{id}',
      tags: ['QualityProfile'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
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
        language: LanguageSchema.exactOptional(),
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
    )
    .output(z.any()),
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
        includeUnknownMovieItems: z.stringbool().default(false).exactOptional(),
        includeMovie: z.stringbool().default(false).exactOptional(),
        movieIds: z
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
    )
    .output(z.any()),
  postApiV3QueueGrabBulk: oc
    .route({ method: 'POST', path: '/api/v3/queue/grab/bulk', tags: ['QueueAction'] })
    .input(QueueBulkResourceSchema)
    .output(z.any()),
  getApiV3QueueDetails: oc
    .route({ method: 'GET', path: '/api/v3/queue/details', tags: ['QueueDetails'] })
    .input(
      z.object({
        movieId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        includeMovie: z.stringbool().default(false).exactOptional(),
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
        movieId: z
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
    .input(ReleaseResourceSchema)
    .output(ReleaseResourceSchema),
  getApiV3Releaseprofile: oc
    .route({ method: 'GET', path: '/api/v3/releaseprofile', tags: ['ReleaseProfile'] })
    .output(z.array(ReleaseProfileResourceSchema)),
  postApiV3Releaseprofile: oc
    .route({
      method: 'POST',
      path: '/api/v3/releaseprofile',
      tags: ['ReleaseProfile'],
      successStatus: 201,
    })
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
    .route({
      method: 'PUT',
      path: '/api/v3/releaseprofile/{id}',
      tags: ['ReleaseProfile'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      z.object({
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        enabled: z.boolean().exactOptional(),
        required: z.any().exactOptional(),
        ignored: z.any().exactOptional(),
        indexerId: z.int32().exactOptional(),
        tags: z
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
    .route({
      method: 'POST',
      path: '/api/v3/remotepathmapping',
      tags: ['RemotePathMapping'],
      successStatus: 201,
    })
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
    .route({ method: 'GET', path: '/api/v3/rename', tags: ['RenameMovie'] })
    .input(
      z.object({
        movieId: z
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
    .output(z.array(RenameMovieResourceSchema)),
  getApiV3Rootfolder: oc
    .route({ method: 'GET', path: '/api/v3/rootfolder', tags: ['RootFolder'] })
    .output(z.array(RootFolderResourceSchema)),
  postApiV3Rootfolder: oc
    .route({ method: 'POST', path: '/api/v3/rootfolder', tags: ['RootFolder'], successStatus: 201 })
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
  getApiV3SystemRoutesDuplicate: oc
    .route({ method: 'GET', path: '/api/v3/system/routes/duplicate', tags: ['System'] })
    .output(z.record(z.string(), z.array(z.string()))),
  postApiV3SystemShutdown: oc
    .route({ method: 'POST', path: '/api/v3/system/shutdown', tags: ['System'] })
    .output(SystemShutdownResourceSchema),
  postApiV3SystemRestart: oc
    .route({ method: 'POST', path: '/api/v3/system/restart', tags: ['System'] })
    .output(SystemRestartResourceSchema),
  getApiV3Tag: oc
    .route({ method: 'GET', path: '/api/v3/tag', tags: ['Tag'] })
    .output(z.array(TagResourceSchema)),
  postApiV3Tag: oc
    .route({ method: 'POST', path: '/api/v3/tag', tags: ['Tag'], successStatus: 201 })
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
    .route({
      method: 'PUT',
      path: '/api/v3/tag/{id}',
      tags: ['Tag'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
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
    .route({
      method: 'PUT',
      path: '/api/v3/config/ui/{id}',
      tags: ['UiConfig'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      z.object({
        id: z.string(),
        firstDayOfWeek: z.int32().exactOptional(),
        calendarWeekColumnHeader: z.string().nullable().exactOptional(),
        movieRuntimeFormat: MovieRuntimeFormatTypeSchema.exactOptional(),
        shortDateFormat: z.string().nullable().exactOptional(),
        longDateFormat: z.string().nullable().exactOptional(),
        timeFormat: z.string().nullable().exactOptional(),
        showRelativeDates: z.boolean().exactOptional(),
        enableColorImpairedMode: z.boolean().exactOptional(),
        movieInfoLanguage: z.int32().exactOptional(),
        uiLanguage: z.int32().exactOptional(),
        theme: z.string().nullable().exactOptional(),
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
