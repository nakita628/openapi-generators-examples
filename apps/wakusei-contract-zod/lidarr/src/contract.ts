import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddAlbumOptionsSchema,
  AddArtistOptionsSchema,
  AlbumReleaseResourceSchema,
  AlbumResourcePagingResourceSchema,
  AlbumResourceSchema,
  AlbumStatisticsResourceSchema,
  AlbumStudioResourceSchema,
  AlbumsMonitoredResourceSchema,
  AllowFingerprintingSchema,
  ArtistEditorResourceSchema,
  ArtistResourceSchema,
  ArtistStatisticsResourceSchema,
  ArtistStatusTypeSchema,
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
  EntityHistoryEventTypeSchema,
  FieldSchema,
  FileDateTypeSchema,
  HealthResourceSchema,
  HistoryResourcePagingResourceSchema,
  HistoryResourceSchema,
  HostConfigResourceSchema,
  ImportListBulkResourceSchema,
  ImportListExclusionResourceSchema,
  ImportListMonitorTypeSchema,
  ImportListResourceSchema,
  ImportListTypeSchema,
  IndexerBulkResourceSchema,
  IndexerConfigResourceSchema,
  IndexerFlagResourceSchema,
  IndexerResourceSchema,
  LanguageResourceSchema,
  LinksSchema,
  LocalizationResourceSchema,
  LogFileResourceSchema,
  LogResourcePagingResourceSchema,
  ManualImportResourceSchema,
  ManualImportUpdateResourceSchema,
  MediaCoverSchema,
  MediaInfoResourceSchema,
  MediaManagementConfigResourceSchema,
  MediumResourceSchema,
  MemberSchema,
  MetadataProfileResourceSchema,
  MetadataProviderConfigResourceSchema,
  MetadataResourceSchema,
  MonitorTypesSchema,
  NamingConfigResourceSchema,
  NewItemMonitorTypesSchema,
  NotificationResourceSchema,
  ParseResourceSchema,
  ParsedTrackInfoSchema,
  PingResourceSchema,
  ProfileFormatItemResourceSchema,
  ProfilePrimaryAlbumTypeItemResourceSchema,
  ProfileReleaseStatusItemResourceSchema,
  ProfileSecondaryAlbumTypeItemResourceSchema,
  ProperDownloadTypesSchema,
  ProviderMessageSchema,
  ProxyTypeSchema,
  QualityDefinitionResourceSchema,
  QualityModelSchema,
  QualityProfileQualityItemResourceSchema,
  QualityProfileResourceSchema,
  QualitySchema,
  QueueBulkResourceSchema,
  QueueResourcePagingResourceSchema,
  QueueResourceSchema,
  QueueStatusResourceSchema,
  RatingsSchema,
  ReleaseProfileResourceSchema,
  ReleaseResourceSchema,
  RemotePathMappingResourceSchema,
  RenameTrackResourceSchema,
  RescanAfterRefreshTypeSchema,
  RetagTrackResourceSchema,
  RootFolderResourceSchema,
  SearchResourceSchema,
  SortDirectionSchema,
  SystemResourceSchema,
  TagDetailsResourceSchema,
  TagResourceSchema,
  TaskResourceSchema,
  TrackFileListResourceSchema,
  TrackFileResourceSchema,
  TrackResourceSchema,
  UiConfigResourceSchema,
  UpdateMechanismSchema,
  UpdateResourceSchema,
  WriteAudioTagsTypeSchema,
} from './components'

export const contract = {
  getApiV1Album: oc
    .route({ method: 'GET', path: '/api/v1/album', tags: ['Album'] })
    .input(
      z.object({
        artistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        albumIds: z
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
        foreignAlbumId: z.string().exactOptional(),
        includeAllArtistAlbums: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(AlbumResourceSchema)),
  postApiV1Album: oc
    .route({ method: 'POST', path: '/api/v1/album', tags: ['Album'] })
    .input(AlbumResourceSchema)
    .output(AlbumResourceSchema),
  getApiV1AlbumId: oc
    .route({ method: 'GET', path: '/api/v1/album/{id}', tags: ['Album'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(AlbumResourceSchema),
  putApiV1AlbumId: oc
    .route({ method: 'PUT', path: '/api/v1/album/{id}', tags: ['Album'] })
    .input(
      z.object({
        id: z.string(),
        title: z.string().nullable().exactOptional(),
        disambiguation: z.string().nullable().exactOptional(),
        overview: z.string().nullable().exactOptional(),
        artistId: z.int32().exactOptional(),
        foreignAlbumId: z.string().nullable().exactOptional(),
        monitored: z.boolean().exactOptional(),
        anyReleaseOk: z.boolean().exactOptional(),
        profileId: z.int32().exactOptional(),
        duration: z.int32().exactOptional(),
        albumType: z.string().nullable().exactOptional(),
        secondaryTypes: z.array(z.string()).nullable().exactOptional(),
        mediumCount: z.int32().meta({ readOnly: true }).exactOptional(),
        ratings: RatingsSchema.exactOptional(),
        releaseDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        releases: z.array(AlbumReleaseResourceSchema).nullable().exactOptional(),
        genres: z.array(z.string()).nullable().exactOptional(),
        media: z.array(MediumResourceSchema).nullable().exactOptional(),
        artist: ArtistResourceSchema.exactOptional(),
        images: z.array(MediaCoverSchema).nullable().exactOptional(),
        links: z.array(LinksSchema).nullable().exactOptional(),
        lastSearchTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        statistics: AlbumStatisticsResourceSchema.exactOptional(),
        addOptions: AddAlbumOptionsSchema.exactOptional(),
        remoteCover: z.string().nullable().exactOptional(),
      }),
    )
    .output(AlbumResourceSchema),
  deleteApiV1AlbumId: oc
    .route({ method: 'DELETE', path: '/api/v1/album/{id}', tags: ['Album'] })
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
  putApiV1AlbumMonitor: oc
    .route({ method: 'PUT', path: '/api/v1/album/monitor', tags: ['Album'] })
    .input(AlbumsMonitoredResourceSchema),
  getApiV1AlbumLookup: oc
    .route({ method: 'GET', path: '/api/v1/album/lookup', tags: ['AlbumLookup'] })
    .input(z.object({ term: z.string().exactOptional() }))
    .output(z.array(AlbumResourceSchema)),
  postApiV1Albumstudio: oc
    .route({ method: 'POST', path: '/api/v1/albumstudio', tags: ['AlbumStudio'] })
    .input(AlbumStudioResourceSchema),
  getApi: oc.route({ method: 'GET', path: '/api', tags: ['ApiInfo'] }),
  getApiV1ArtistId: oc
    .route({ method: 'GET', path: '/api/v1/artist/{id}', tags: ['Artist'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(ArtistResourceSchema),
  putApiV1ArtistId: oc
    .route({ method: 'PUT', path: '/api/v1/artist/{id}', tags: ['Artist'] })
    .input(
      z.object({
        id: z.string(),
        moveFiles: z.stringbool().default(false).exactOptional(),
        status: ArtistStatusTypeSchema.exactOptional(),
        ended: z.boolean().meta({ readOnly: true }).exactOptional(),
        artistName: z.string().nullable().exactOptional(),
        foreignArtistId: z.string().nullable().exactOptional(),
        mbId: z.string().nullable().exactOptional(),
        tadbId: z.int32().exactOptional(),
        discogsId: z.int32().exactOptional(),
        allMusicId: z.string().nullable().exactOptional(),
        overview: z.string().nullable().exactOptional(),
        artistType: z.string().nullable().exactOptional(),
        disambiguation: z.string().nullable().exactOptional(),
        links: z.array(LinksSchema).nullable().exactOptional(),
        nextAlbum: AlbumResourceSchema.exactOptional(),
        lastAlbum: AlbumResourceSchema.exactOptional(),
        images: z.array(MediaCoverSchema).nullable().exactOptional(),
        members: z.array(MemberSchema).nullable().exactOptional(),
        remotePoster: z.string().nullable().exactOptional(),
        path: z.string().nullable().exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        metadataProfileId: z.int32().exactOptional(),
        monitored: z.boolean().exactOptional(),
        monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        folder: z.string().nullable().exactOptional(),
        genres: z.array(z.string()).nullable().exactOptional(),
        cleanName: z.string().nullable().exactOptional(),
        sortName: z.string().nullable().exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        added: z.iso.datetime({ offset: true }).exactOptional(),
        addOptions: AddArtistOptionsSchema.exactOptional(),
        ratings: RatingsSchema.exactOptional(),
        statistics: ArtistStatisticsResourceSchema.exactOptional(),
      }),
    )
    .output(ArtistResourceSchema),
  deleteApiV1ArtistId: oc
    .route({ method: 'DELETE', path: '/api/v1/artist/{id}', tags: ['Artist'] })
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
  getApiV1Artist: oc
    .route({ method: 'GET', path: '/api/v1/artist', tags: ['Artist'] })
    .input(z.object({ mbId: z.uuid().exactOptional() }))
    .output(z.array(ArtistResourceSchema)),
  postApiV1Artist: oc
    .route({ method: 'POST', path: '/api/v1/artist', tags: ['Artist'] })
    .input(ArtistResourceSchema)
    .output(ArtistResourceSchema),
  putApiV1ArtistEditor: oc
    .route({ method: 'PUT', path: '/api/v1/artist/editor', tags: ['ArtistEditor'] })
    .input(ArtistEditorResourceSchema),
  deleteApiV1ArtistEditor: oc
    .route({ method: 'DELETE', path: '/api/v1/artist/editor', tags: ['ArtistEditor'] })
    .input(ArtistEditorResourceSchema),
  getApiV1ArtistLookup: oc
    .route({ method: 'GET', path: '/api/v1/artist/lookup', tags: ['ArtistLookup'] })
    .input(z.object({ term: z.string().exactOptional() }))
    .output(z.array(ArtistResourceSchema)),
  getLogin: oc.route({ method: 'GET', path: '/login', tags: ['StaticResource'] }),
  postLogin: oc
    .route({ method: 'POST', path: '/login', tags: ['Authentication'] })
    .input(z.object({ returnUrl: z.string().exactOptional() })),
  getLogout: oc.route({ method: 'GET', path: '/logout', tags: ['Authentication'] }),
  getApiV1AutotaggingId: oc
    .route({ method: 'GET', path: '/api/v1/autotagging/{id}', tags: ['AutoTagging'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(AutoTaggingResourceSchema),
  putApiV1AutotaggingId: oc
    .route({ method: 'PUT', path: '/api/v1/autotagging/{id}', tags: ['AutoTagging'] })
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
  deleteApiV1AutotaggingId: oc
    .route({ method: 'DELETE', path: '/api/v1/autotagging/{id}', tags: ['AutoTagging'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV1Autotagging: oc
    .route({ method: 'GET', path: '/api/v1/autotagging', tags: ['AutoTagging'] })
    .output(z.array(AutoTaggingResourceSchema)),
  postApiV1Autotagging: oc
    .route({ method: 'POST', path: '/api/v1/autotagging', tags: ['AutoTagging'] })
    .input(AutoTaggingResourceSchema)
    .output(AutoTaggingResourceSchema),
  getApiV1AutotaggingSchema: oc.route({
    method: 'GET',
    path: '/api/v1/autotagging/schema',
    tags: ['AutoTagging'],
  }),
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
  getApiV1Blocklist: oc
    .route({ method: 'GET', path: '/api/v1/blocklist', tags: ['Blocklist'] })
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
    .output(BlocklistResourcePagingResourceSchema),
  deleteApiV1BlocklistId: oc
    .route({ method: 'DELETE', path: '/api/v1/blocklist/{id}', tags: ['Blocklist'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  deleteApiV1BlocklistBulk: oc
    .route({ method: 'DELETE', path: '/api/v1/blocklist/bulk', tags: ['Blocklist'] })
    .input(BlocklistBulkResourceSchema),
  getApiV1Calendar: oc
    .route({ method: 'GET', path: '/api/v1/calendar', tags: ['Calendar'] })
    .input(
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        unmonitored: z.stringbool().default(false).exactOptional(),
        includeArtist: z.stringbool().default(false).exactOptional(),
        tags: z.string().default('').exactOptional(),
      }),
    )
    .output(z.array(AlbumResourceSchema)),
  getApiV1CalendarId: oc
    .route({ method: 'GET', path: '/api/v1/calendar/{id}', tags: ['Calendar'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(AlbumResourceSchema),
  getFeedV1CalendarLidarrIcs: oc
    .route({ method: 'GET', path: '/feed/v1/calendar/lidarr.ics', tags: ['CalendarFeed'] })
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
      }),
    ),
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
  getApiV1CustomformatId: oc
    .route({ method: 'GET', path: '/api/v1/customformat/{id}', tags: ['CustomFormat'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(CustomFormatResourceSchema),
  putApiV1CustomformatId: oc
    .route({ method: 'PUT', path: '/api/v1/customformat/{id}', tags: ['CustomFormat'] })
    .input(
      z.object({
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        includeCustomFormatWhenRenaming: z.boolean().nullable().exactOptional(),
        specifications: z.array(CustomFormatSpecificationSchemaSchema).nullable().exactOptional(),
      }),
    )
    .output(CustomFormatResourceSchema),
  deleteApiV1CustomformatId: oc
    .route({ method: 'DELETE', path: '/api/v1/customformat/{id}', tags: ['CustomFormat'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV1Customformat: oc
    .route({ method: 'GET', path: '/api/v1/customformat', tags: ['CustomFormat'] })
    .output(z.array(CustomFormatResourceSchema)),
  postApiV1Customformat: oc
    .route({ method: 'POST', path: '/api/v1/customformat', tags: ['CustomFormat'] })
    .input(CustomFormatResourceSchema)
    .output(CustomFormatResourceSchema),
  putApiV1CustomformatBulk: oc
    .route({ method: 'PUT', path: '/api/v1/customformat/bulk', tags: ['CustomFormat'] })
    .input(CustomFormatBulkResourceSchema)
    .output(CustomFormatResourceSchema),
  deleteApiV1CustomformatBulk: oc
    .route({ method: 'DELETE', path: '/api/v1/customformat/bulk', tags: ['CustomFormat'] })
    .input(CustomFormatBulkResourceSchema),
  getApiV1CustomformatSchema: oc.route({
    method: 'GET',
    path: '/api/v1/customformat/schema',
    tags: ['CustomFormat'],
  }),
  getApiV1WantedCutoff: oc
    .route({ method: 'GET', path: '/api/v1/wanted/cutoff', tags: ['Cutoff'] })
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
        includeArtist: z.stringbool().default(false).exactOptional(),
        monitored: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(AlbumResourcePagingResourceSchema),
  getApiV1WantedCutoffId: oc
    .route({ method: 'GET', path: '/api/v1/wanted/cutoff/{id}', tags: ['Cutoff'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(AlbumResourceSchema),
  getApiV1Delayprofile: oc
    .route({ method: 'GET', path: '/api/v1/delayprofile', tags: ['DelayProfile'] })
    .output(z.array(DelayProfileResourceSchema)),
  postApiV1Delayprofile: oc
    .route({ method: 'POST', path: '/api/v1/delayprofile', tags: ['DelayProfile'] })
    .input(DelayProfileResourceSchema)
    .output(DelayProfileResourceSchema),
  getApiV1DelayprofileId: oc
    .route({ method: 'GET', path: '/api/v1/delayprofile/{id}', tags: ['DelayProfile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(DelayProfileResourceSchema),
  putApiV1DelayprofileId: oc
    .route({ method: 'PUT', path: '/api/v1/delayprofile/{id}', tags: ['DelayProfile'] })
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
  deleteApiV1DelayprofileId: oc
    .route({ method: 'DELETE', path: '/api/v1/delayprofile/{id}', tags: ['DelayProfile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  putApiV1DelayprofileReorderId: oc
    .route({ method: 'PUT', path: '/api/v1/delayprofile/reorder/{id}', tags: ['DelayProfile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        afterId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
  getApiV1Diskspace: oc
    .route({ method: 'GET', path: '/api/v1/diskspace', tags: ['DiskSpace'] })
    .output(z.array(DiskSpaceResourceSchema)),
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
        removeCompletedDownloads: z.boolean().exactOptional(),
        removeFailedDownloads: z.boolean().exactOptional(),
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
        removeCompletedDownloads: z.boolean().exactOptional(),
        removeFailedDownloads: z.boolean().exactOptional(),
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
        removeCompletedDownloads: z.boolean().exactOptional(),
        removeFailedDownloads: z.boolean().exactOptional(),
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
  getApiV1FilesystemMediafiles: oc
    .route({ method: 'GET', path: '/api/v1/filesystem/mediafiles', tags: ['FileSystem'] })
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
        includeArtist: z.stringbool().exactOptional(),
        includeAlbum: z.stringbool().exactOptional(),
        includeTrack: z.stringbool().exactOptional(),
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
        albumId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        downloadId: z.string().exactOptional(),
        artistIds: z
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
  getApiV1HistorySince: oc
    .route({ method: 'GET', path: '/api/v1/history/since', tags: ['History'] })
    .input(
      z.object({
        date: z.iso.datetime({ offset: true }).exactOptional(),
        eventType: EntityHistoryEventTypeSchema.exactOptional(),
        includeArtist: z.stringbool().default(false).exactOptional(),
        includeAlbum: z.stringbool().default(false).exactOptional(),
        includeTrack: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(HistoryResourceSchema)),
  getApiV1HistoryArtist: oc
    .route({ method: 'GET', path: '/api/v1/history/artist', tags: ['History'] })
    .input(
      z.object({
        artistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        albumId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        eventType: EntityHistoryEventTypeSchema.exactOptional(),
        includeArtist: z.stringbool().default(false).exactOptional(),
        includeAlbum: z.stringbool().default(false).exactOptional(),
        includeTrack: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(HistoryResourceSchema)),
  postApiV1HistoryFailedId: oc
    .route({ method: 'POST', path: '/api/v1/history/failed/{id}', tags: ['History'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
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
        trustCgnatIpAddresses: z.boolean().exactOptional(),
      }),
    )
    .output(HostConfigResourceSchema),
  getApiV1ConfigHost: oc
    .route({ method: 'GET', path: '/api/v1/config/host', tags: ['HostConfig'] })
    .output(HostConfigResourceSchema),
  getApiV1ImportlistId: oc
    .route({ method: 'GET', path: '/api/v1/importlist/{id}', tags: ['ImportList'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(ImportListResourceSchema),
  putApiV1ImportlistId: oc
    .route({ method: 'PUT', path: '/api/v1/importlist/{id}', tags: ['ImportList'] })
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
        shouldMonitor: ImportListMonitorTypeSchema.exactOptional(),
        shouldMonitorExisting: z.boolean().exactOptional(),
        shouldSearch: z.boolean().exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        metadataProfileId: z.int32().exactOptional(),
        listType: ImportListTypeSchema.exactOptional(),
        listOrder: z.int32().exactOptional(),
        minRefreshInterval: z.string().exactOptional(),
      }),
    )
    .output(ImportListResourceSchema),
  deleteApiV1ImportlistId: oc
    .route({ method: 'DELETE', path: '/api/v1/importlist/{id}', tags: ['ImportList'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV1Importlist: oc
    .route({ method: 'GET', path: '/api/v1/importlist', tags: ['ImportList'] })
    .output(z.array(ImportListResourceSchema)),
  postApiV1Importlist: oc
    .route({ method: 'POST', path: '/api/v1/importlist', tags: ['ImportList'] })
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
        shouldMonitor: ImportListMonitorTypeSchema.exactOptional(),
        shouldMonitorExisting: z.boolean().exactOptional(),
        shouldSearch: z.boolean().exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        metadataProfileId: z.int32().exactOptional(),
        listType: ImportListTypeSchema.exactOptional(),
        listOrder: z.int32().exactOptional(),
        minRefreshInterval: z.string().exactOptional(),
      }),
    )
    .output(ImportListResourceSchema),
  putApiV1ImportlistBulk: oc
    .route({ method: 'PUT', path: '/api/v1/importlist/bulk', tags: ['ImportList'] })
    .input(ImportListBulkResourceSchema)
    .output(ImportListResourceSchema),
  deleteApiV1ImportlistBulk: oc
    .route({ method: 'DELETE', path: '/api/v1/importlist/bulk', tags: ['ImportList'] })
    .input(ImportListBulkResourceSchema),
  getApiV1ImportlistSchema: oc
    .route({ method: 'GET', path: '/api/v1/importlist/schema', tags: ['ImportList'] })
    .output(z.array(ImportListResourceSchema)),
  postApiV1ImportlistTest: oc
    .route({ method: 'POST', path: '/api/v1/importlist/test', tags: ['ImportList'] })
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
        shouldMonitor: ImportListMonitorTypeSchema.exactOptional(),
        shouldMonitorExisting: z.boolean().exactOptional(),
        shouldSearch: z.boolean().exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        metadataProfileId: z.int32().exactOptional(),
        listType: ImportListTypeSchema.exactOptional(),
        listOrder: z.int32().exactOptional(),
        minRefreshInterval: z.string().exactOptional(),
      }),
    ),
  postApiV1ImportlistTestall: oc.route({
    method: 'POST',
    path: '/api/v1/importlist/testall',
    tags: ['ImportList'],
  }),
  postApiV1ImportlistActionName: oc
    .route({ method: 'POST', path: '/api/v1/importlist/action/{name}', tags: ['ImportList'] })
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
        shouldMonitor: ImportListMonitorTypeSchema.exactOptional(),
        shouldMonitorExisting: z.boolean().exactOptional(),
        shouldSearch: z.boolean().exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        metadataProfileId: z.int32().exactOptional(),
        listType: ImportListTypeSchema.exactOptional(),
        listOrder: z.int32().exactOptional(),
        minRefreshInterval: z.string().exactOptional(),
      }),
    ),
  getApiV1ImportlistexclusionId: oc
    .route({
      method: 'GET',
      path: '/api/v1/importlistexclusion/{id}',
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
  putApiV1ImportlistexclusionId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/importlistexclusion/{id}',
      tags: ['ImportListExclusion'],
    })
    .input(
      z.object({
        id: z.string(),
        foreignId: z.string().nullable().exactOptional(),
        artistName: z.string().nullable().exactOptional(),
      }),
    )
    .output(ImportListExclusionResourceSchema),
  deleteApiV1ImportlistexclusionId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/importlistexclusion/{id}',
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
  getApiV1Importlistexclusion: oc
    .route({ method: 'GET', path: '/api/v1/importlistexclusion', tags: ['ImportListExclusion'] })
    .output(z.array(ImportListExclusionResourceSchema)),
  postApiV1Importlistexclusion: oc
    .route({ method: 'POST', path: '/api/v1/importlistexclusion', tags: ['ImportListExclusion'] })
    .input(ImportListExclusionResourceSchema)
    .output(ImportListExclusionResourceSchema),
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
  getApiV1ConfigIndexerId: oc
    .route({ method: 'GET', path: '/api/v1/config/indexer/{id}', tags: ['IndexerConfig'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(IndexerConfigResourceSchema),
  putApiV1ConfigIndexerId: oc
    .route({ method: 'PUT', path: '/api/v1/config/indexer/{id}', tags: ['IndexerConfig'] })
    .input(
      z.object({
        id: z.string(),
        minimumAge: z.int32().exactOptional(),
        maximumSize: z.int32().exactOptional(),
        retention: z.int32().exactOptional(),
        rssSyncInterval: z.int32().exactOptional(),
      }),
    )
    .output(IndexerConfigResourceSchema),
  getApiV1ConfigIndexer: oc
    .route({ method: 'GET', path: '/api/v1/config/indexer', tags: ['IndexerConfig'] })
    .output(IndexerConfigResourceSchema),
  getApiV1Indexerflag: oc
    .route({ method: 'GET', path: '/api/v1/indexerflag', tags: ['IndexerFlag'] })
    .output(z.array(IndexerFlagResourceSchema)),
  getApiV1LanguageId: oc
    .route({ method: 'GET', path: '/api/v1/language/{id}', tags: ['Language'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(LanguageResourceSchema),
  getApiV1Language: oc
    .route({ method: 'GET', path: '/api/v1/language', tags: ['Language'] })
    .output(z.array(LanguageResourceSchema)),
  getApiV1Localization: oc
    .route({ method: 'GET', path: '/api/v1/localization', tags: ['Localization'] })
    .output(LocalizationResourceSchema),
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
  getApiV1Manualimport: oc
    .route({ method: 'GET', path: '/api/v1/manualimport', tags: ['ManualImport'] })
    .input(
      z.object({
        folder: z.string().exactOptional(),
        downloadId: z.string().exactOptional(),
        artistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filterExistingFiles: z.stringbool().default(true).exactOptional(),
        replaceExistingFiles: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(z.array(ManualImportResourceSchema)),
  postApiV1Manualimport: oc
    .route({ method: 'POST', path: '/api/v1/manualimport', tags: ['ManualImport'] })
    .input(z.array(ManualImportUpdateResourceSchema)),
  getApiV1MediacoverArtistArtistIdFilename: oc
    .route({
      method: 'GET',
      path: '/api/v1/mediacover/artist/{artistId}/{filename}',
      tags: ['MediaCover'],
    })
    .input(
      z.object({
        artistId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        filename: z.string().regex(/(.+)\.(jpg|png|gif)/),
      }),
    ),
  getApiV1MediacoverAlbumAlbumIdFilename: oc
    .route({
      method: 'GET',
      path: '/api/v1/mediacover/album/{albumId}/{filename}',
      tags: ['MediaCover'],
    })
    .input(
      z.object({
        albumId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        filename: z.string().regex(/(.+)\.(jpg|png|gif)/),
      }),
    ),
  getApiV1ConfigMediamanagementId: oc
    .route({
      method: 'GET',
      path: '/api/v1/config/mediamanagement/{id}',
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
  putApiV1ConfigMediamanagementId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/config/mediamanagement/{id}',
      tags: ['MediaManagementConfig'],
    })
    .input(
      z.object({
        id: z.string(),
        autoUnmonitorPreviouslyDownloadedTracks: z.boolean().exactOptional(),
        recycleBin: z.string().nullable().exactOptional(),
        recycleBinCleanupDays: z.int32().exactOptional(),
        downloadPropersAndRepacks: ProperDownloadTypesSchema.exactOptional(),
        createEmptyArtistFolders: z.boolean().exactOptional(),
        deleteEmptyFolders: z.boolean().exactOptional(),
        fileDate: FileDateTypeSchema.exactOptional(),
        watchLibraryForChanges: z.boolean().exactOptional(),
        rescanAfterRefresh: RescanAfterRefreshTypeSchema.exactOptional(),
        allowFingerprinting: AllowFingerprintingSchema.exactOptional(),
        setPermissionsLinux: z.boolean().exactOptional(),
        chmodFolder: z.string().nullable().exactOptional(),
        chownGroup: z.string().nullable().exactOptional(),
        skipFreeSpaceCheckWhenImporting: z.boolean().exactOptional(),
        minimumFreeSpaceWhenImporting: z.int32().exactOptional(),
        copyUsingHardlinks: z.boolean().exactOptional(),
        enableMediaInfo: z.boolean().exactOptional(),
        useScriptImport: z.boolean().exactOptional(),
        scriptImportPath: z.string().nullable().exactOptional(),
        importExtraFiles: z.boolean().exactOptional(),
        extraFileExtensions: z.string().nullable().exactOptional(),
      }),
    )
    .output(MediaManagementConfigResourceSchema),
  getApiV1ConfigMediamanagement: oc
    .route({
      method: 'GET',
      path: '/api/v1/config/mediamanagement',
      tags: ['MediaManagementConfig'],
    })
    .output(MediaManagementConfigResourceSchema),
  getApiV1MetadataId: oc
    .route({ method: 'GET', path: '/api/v1/metadata/{id}', tags: ['Metadata'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(MetadataResourceSchema),
  putApiV1MetadataId: oc
    .route({ method: 'PUT', path: '/api/v1/metadata/{id}', tags: ['Metadata'] })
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
  deleteApiV1MetadataId: oc
    .route({ method: 'DELETE', path: '/api/v1/metadata/{id}', tags: ['Metadata'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV1Metadata: oc
    .route({ method: 'GET', path: '/api/v1/metadata', tags: ['Metadata'] })
    .output(z.array(MetadataResourceSchema)),
  postApiV1Metadata: oc
    .route({ method: 'POST', path: '/api/v1/metadata', tags: ['Metadata'] })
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
  getApiV1MetadataSchema: oc
    .route({ method: 'GET', path: '/api/v1/metadata/schema', tags: ['Metadata'] })
    .output(z.array(MetadataResourceSchema)),
  postApiV1MetadataTest: oc
    .route({ method: 'POST', path: '/api/v1/metadata/test', tags: ['Metadata'] })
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
  postApiV1MetadataTestall: oc.route({
    method: 'POST',
    path: '/api/v1/metadata/testall',
    tags: ['Metadata'],
  }),
  postApiV1MetadataActionName: oc
    .route({ method: 'POST', path: '/api/v1/metadata/action/{name}', tags: ['Metadata'] })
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
  getApiV1Metadataprofile: oc
    .route({ method: 'GET', path: '/api/v1/metadataprofile', tags: ['MetadataProfile'] })
    .output(z.array(MetadataProfileResourceSchema)),
  postApiV1Metadataprofile: oc
    .route({ method: 'POST', path: '/api/v1/metadataprofile', tags: ['MetadataProfile'] })
    .input(MetadataProfileResourceSchema)
    .output(MetadataProfileResourceSchema),
  getApiV1MetadataprofileId: oc
    .route({ method: 'GET', path: '/api/v1/metadataprofile/{id}', tags: ['MetadataProfile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(MetadataProfileResourceSchema),
  putApiV1MetadataprofileId: oc
    .route({ method: 'PUT', path: '/api/v1/metadataprofile/{id}', tags: ['MetadataProfile'] })
    .input(
      z.object({
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        primaryAlbumTypes: z
          .array(ProfilePrimaryAlbumTypeItemResourceSchema)
          .nullable()
          .exactOptional(),
        secondaryAlbumTypes: z
          .array(ProfileSecondaryAlbumTypeItemResourceSchema)
          .nullable()
          .exactOptional(),
        releaseStatuses: z.array(ProfileReleaseStatusItemResourceSchema).nullable().exactOptional(),
      }),
    )
    .output(MetadataProfileResourceSchema),
  deleteApiV1MetadataprofileId: oc
    .route({ method: 'DELETE', path: '/api/v1/metadataprofile/{id}', tags: ['MetadataProfile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV1MetadataprofileSchema: oc
    .route({
      method: 'GET',
      path: '/api/v1/metadataprofile/schema',
      tags: ['MetadataProfileSchema'],
    })
    .output(MetadataProfileResourceSchema),
  getApiV1ConfigMetadataproviderId: oc
    .route({
      method: 'GET',
      path: '/api/v1/config/metadataprovider/{id}',
      tags: ['MetadataProviderConfig'],
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(MetadataProviderConfigResourceSchema),
  putApiV1ConfigMetadataproviderId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/config/metadataprovider/{id}',
      tags: ['MetadataProviderConfig'],
    })
    .input(
      z.object({
        id: z.string(),
        metadataSource: z.string().nullable().exactOptional(),
        writeAudioTags: WriteAudioTagsTypeSchema.exactOptional(),
        scrubAudioTags: z.boolean().exactOptional(),
        embedCoverArt: z.boolean().exactOptional(),
      }),
    )
    .output(MetadataProviderConfigResourceSchema),
  getApiV1ConfigMetadataprovider: oc
    .route({
      method: 'GET',
      path: '/api/v1/config/metadataprovider',
      tags: ['MetadataProviderConfig'],
    })
    .output(MetadataProviderConfigResourceSchema),
  getApiV1WantedMissing: oc
    .route({ method: 'GET', path: '/api/v1/wanted/missing', tags: ['Missing'] })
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
        includeArtist: z.stringbool().default(false).exactOptional(),
        monitored: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(AlbumResourcePagingResourceSchema),
  getApiV1WantedMissingId: oc
    .route({ method: 'GET', path: '/api/v1/wanted/missing/{id}', tags: ['Missing'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(AlbumResourceSchema),
  getApiV1ConfigNamingId: oc
    .route({ method: 'GET', path: '/api/v1/config/naming/{id}', tags: ['NamingConfig'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(NamingConfigResourceSchema),
  putApiV1ConfigNamingId: oc
    .route({ method: 'PUT', path: '/api/v1/config/naming/{id}', tags: ['NamingConfig'] })
    .input(
      z.object({
        id: z.string(),
        renameTracks: z.boolean().exactOptional(),
        replaceIllegalCharacters: z.boolean().exactOptional(),
        colonReplacementFormat: z.int32().exactOptional(),
        standardTrackFormat: z.string().nullable().exactOptional(),
        multiDiscTrackFormat: z.string().nullable().exactOptional(),
        artistFolderFormat: z.string().nullable().exactOptional(),
        includeArtistName: z.boolean().exactOptional(),
        includeAlbumTitle: z.boolean().exactOptional(),
        includeQuality: z.boolean().exactOptional(),
        replaceSpaces: z.boolean().exactOptional(),
        separator: z.string().nullable().exactOptional(),
        numberStyle: z.string().nullable().exactOptional(),
      }),
    )
    .output(NamingConfigResourceSchema),
  getApiV1ConfigNaming: oc
    .route({ method: 'GET', path: '/api/v1/config/naming', tags: ['NamingConfig'] })
    .output(NamingConfigResourceSchema),
  getApiV1ConfigNamingExamples: oc
    .route({ method: 'GET', path: '/api/v1/config/naming/examples', tags: ['NamingConfig'] })
    .input(
      z.object({
        renameTracks: z.stringbool().exactOptional(),
        replaceIllegalCharacters: z.stringbool().exactOptional(),
        colonReplacementFormat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        standardTrackFormat: z.string().exactOptional(),
        multiDiscTrackFormat: z.string().exactOptional(),
        artistFolderFormat: z.string().exactOptional(),
        includeArtistName: z.stringbool().exactOptional(),
        includeAlbumTitle: z.stringbool().exactOptional(),
        includeQuality: z.stringbool().exactOptional(),
        replaceSpaces: z.stringbool().exactOptional(),
        separator: z.string().exactOptional(),
        numberStyle: z.string().exactOptional(),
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
        onReleaseImport: z.boolean().exactOptional(),
        onUpgrade: z.boolean().exactOptional(),
        onRename: z.boolean().exactOptional(),
        onArtistAdd: z.boolean().exactOptional(),
        onArtistDelete: z.boolean().exactOptional(),
        onAlbumDelete: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onDownloadFailure: z.boolean().exactOptional(),
        onImportFailure: z.boolean().exactOptional(),
        onTrackRetag: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        supportsOnReleaseImport: z.boolean().exactOptional(),
        supportsOnUpgrade: z.boolean().exactOptional(),
        supportsOnRename: z.boolean().exactOptional(),
        supportsOnArtistAdd: z.boolean().exactOptional(),
        supportsOnArtistDelete: z.boolean().exactOptional(),
        supportsOnAlbumDelete: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        supportsOnDownloadFailure: z.boolean().exactOptional(),
        supportsOnImportFailure: z.boolean().exactOptional(),
        supportsOnTrackRetag: z.boolean().exactOptional(),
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
        onReleaseImport: z.boolean().exactOptional(),
        onUpgrade: z.boolean().exactOptional(),
        onRename: z.boolean().exactOptional(),
        onArtistAdd: z.boolean().exactOptional(),
        onArtistDelete: z.boolean().exactOptional(),
        onAlbumDelete: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onDownloadFailure: z.boolean().exactOptional(),
        onImportFailure: z.boolean().exactOptional(),
        onTrackRetag: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        supportsOnReleaseImport: z.boolean().exactOptional(),
        supportsOnUpgrade: z.boolean().exactOptional(),
        supportsOnRename: z.boolean().exactOptional(),
        supportsOnArtistAdd: z.boolean().exactOptional(),
        supportsOnArtistDelete: z.boolean().exactOptional(),
        supportsOnAlbumDelete: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        supportsOnDownloadFailure: z.boolean().exactOptional(),
        supportsOnImportFailure: z.boolean().exactOptional(),
        supportsOnTrackRetag: z.boolean().exactOptional(),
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
        onReleaseImport: z.boolean().exactOptional(),
        onUpgrade: z.boolean().exactOptional(),
        onRename: z.boolean().exactOptional(),
        onArtistAdd: z.boolean().exactOptional(),
        onArtistDelete: z.boolean().exactOptional(),
        onAlbumDelete: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onDownloadFailure: z.boolean().exactOptional(),
        onImportFailure: z.boolean().exactOptional(),
        onTrackRetag: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        supportsOnReleaseImport: z.boolean().exactOptional(),
        supportsOnUpgrade: z.boolean().exactOptional(),
        supportsOnRename: z.boolean().exactOptional(),
        supportsOnArtistAdd: z.boolean().exactOptional(),
        supportsOnArtistDelete: z.boolean().exactOptional(),
        supportsOnAlbumDelete: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        supportsOnDownloadFailure: z.boolean().exactOptional(),
        supportsOnImportFailure: z.boolean().exactOptional(),
        supportsOnTrackRetag: z.boolean().exactOptional(),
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
        onReleaseImport: z.boolean().exactOptional(),
        onUpgrade: z.boolean().exactOptional(),
        onRename: z.boolean().exactOptional(),
        onArtistAdd: z.boolean().exactOptional(),
        onArtistDelete: z.boolean().exactOptional(),
        onAlbumDelete: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onDownloadFailure: z.boolean().exactOptional(),
        onImportFailure: z.boolean().exactOptional(),
        onTrackRetag: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        supportsOnReleaseImport: z.boolean().exactOptional(),
        supportsOnUpgrade: z.boolean().exactOptional(),
        supportsOnRename: z.boolean().exactOptional(),
        supportsOnArtistAdd: z.boolean().exactOptional(),
        supportsOnArtistDelete: z.boolean().exactOptional(),
        supportsOnAlbumDelete: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        supportsOnDownloadFailure: z.boolean().exactOptional(),
        supportsOnImportFailure: z.boolean().exactOptional(),
        supportsOnTrackRetag: z.boolean().exactOptional(),
        supportsOnApplicationUpdate: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
      }),
    ),
  getApiV1Parse: oc
    .route({ method: 'GET', path: '/api/v1/parse', tags: ['Parse'] })
    .input(z.object({ title: z.string().exactOptional() }))
    .output(ParseResourceSchema),
  getPing: oc.route({ method: 'GET', path: '/ping', tags: ['Ping'] }).output(PingResourceSchema),
  getApiV1QualitydefinitionId: oc
    .route({ method: 'GET', path: '/api/v1/qualitydefinition/{id}', tags: ['QualityDefinition'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(QualityDefinitionResourceSchema),
  putApiV1QualitydefinitionId: oc
    .route({ method: 'PUT', path: '/api/v1/qualitydefinition/{id}', tags: ['QualityDefinition'] })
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
  getApiV1Qualitydefinition: oc
    .route({ method: 'GET', path: '/api/v1/qualitydefinition', tags: ['QualityDefinition'] })
    .output(z.array(QualityDefinitionResourceSchema)),
  putApiV1QualitydefinitionUpdate: oc
    .route({ method: 'PUT', path: '/api/v1/qualitydefinition/update', tags: ['QualityDefinition'] })
    .input(z.array(QualityDefinitionResourceSchema)),
  getApiV1Qualityprofile: oc
    .route({ method: 'GET', path: '/api/v1/qualityprofile', tags: ['QualityProfile'] })
    .output(z.array(QualityProfileResourceSchema)),
  postApiV1Qualityprofile: oc
    .route({ method: 'POST', path: '/api/v1/qualityprofile', tags: ['QualityProfile'] })
    .input(QualityProfileResourceSchema)
    .output(QualityProfileResourceSchema),
  getApiV1QualityprofileId: oc
    .route({ method: 'GET', path: '/api/v1/qualityprofile/{id}', tags: ['QualityProfile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(QualityProfileResourceSchema),
  putApiV1QualityprofileId: oc
    .route({ method: 'PUT', path: '/api/v1/qualityprofile/{id}', tags: ['QualityProfile'] })
    .input(
      z.object({
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        upgradeAllowed: z.boolean().exactOptional(),
        cutoff: z.int32().exactOptional(),
        items: z.array(QualityProfileQualityItemResourceSchema).nullable().exactOptional(),
        minFormatScore: z.int32().exactOptional(),
        cutoffFormatScore: z.int32().exactOptional(),
        formatItems: z.array(ProfileFormatItemResourceSchema).nullable().exactOptional(),
      }),
    )
    .output(QualityProfileResourceSchema),
  deleteApiV1QualityprofileId: oc
    .route({ method: 'DELETE', path: '/api/v1/qualityprofile/{id}', tags: ['QualityProfile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV1QualityprofileSchema: oc
    .route({ method: 'GET', path: '/api/v1/qualityprofile/schema', tags: ['QualityProfileSchema'] })
    .output(QualityProfileResourceSchema),
  deleteApiV1QueueId: oc
    .route({ method: 'DELETE', path: '/api/v1/queue/{id}', tags: ['Queue'] })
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
  deleteApiV1QueueBulk: oc
    .route({ method: 'DELETE', path: '/api/v1/queue/bulk', tags: ['Queue'] })
    .input(
      z.object({
        removeFromClient: z.stringbool().default(true).exactOptional(),
        blocklist: z.stringbool().default(false).exactOptional(),
        skipRedownload: z.stringbool().default(false).exactOptional(),
        changeCategory: z.stringbool().default(false).exactOptional(),
        ids: z.array(z.int32()).nullable().exactOptional(),
      }),
    ),
  getApiV1Queue: oc
    .route({ method: 'GET', path: '/api/v1/queue', tags: ['Queue'] })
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
        includeUnknownArtistItems: z.stringbool().default(false).exactOptional(),
        includeArtist: z.stringbool().default(false).exactOptional(),
        includeAlbum: z.stringbool().default(false).exactOptional(),
        artistIds: z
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
    .output(QueueResourcePagingResourceSchema),
  postApiV1QueueGrabId: oc
    .route({ method: 'POST', path: '/api/v1/queue/grab/{id}', tags: ['QueueAction'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  postApiV1QueueGrabBulk: oc
    .route({ method: 'POST', path: '/api/v1/queue/grab/bulk', tags: ['QueueAction'] })
    .input(QueueBulkResourceSchema),
  getApiV1QueueDetails: oc
    .route({ method: 'GET', path: '/api/v1/queue/details', tags: ['QueueDetails'] })
    .input(
      z.object({
        artistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        albumIds: z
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
        includeArtist: z.stringbool().default(false).exactOptional(),
        includeAlbum: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(z.array(QueueResourceSchema)),
  getApiV1QueueStatus: oc
    .route({ method: 'GET', path: '/api/v1/queue/status', tags: ['QueueStatus'] })
    .output(QueueStatusResourceSchema),
  getApiV1Release: oc
    .route({ method: 'GET', path: '/api/v1/release', tags: ['Release'] })
    .input(
      z.object({
        albumId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        artistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ReleaseResourceSchema)),
  postApiV1Release: oc
    .route({ method: 'POST', path: '/api/v1/release', tags: ['Release'] })
    .input(ReleaseResourceSchema)
    .output(ReleaseResourceSchema),
  getApiV1ReleaseprofileId: oc
    .route({ method: 'GET', path: '/api/v1/releaseprofile/{id}', tags: ['ReleaseProfile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(ReleaseProfileResourceSchema),
  putApiV1ReleaseprofileId: oc
    .route({ method: 'PUT', path: '/api/v1/releaseprofile/{id}', tags: ['ReleaseProfile'] })
    .input(
      z.object({
        id: z.string(),
        enabled: z.boolean().exactOptional(),
        required: z.array(z.string()).nullable().exactOptional(),
        ignored: z.array(z.string()).nullable().exactOptional(),
        indexerId: z.int32().exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
      }),
    )
    .output(ReleaseProfileResourceSchema),
  deleteApiV1ReleaseprofileId: oc
    .route({ method: 'DELETE', path: '/api/v1/releaseprofile/{id}', tags: ['ReleaseProfile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV1Releaseprofile: oc
    .route({ method: 'GET', path: '/api/v1/releaseprofile', tags: ['ReleaseProfile'] })
    .output(z.array(ReleaseProfileResourceSchema)),
  postApiV1Releaseprofile: oc
    .route({ method: 'POST', path: '/api/v1/releaseprofile', tags: ['ReleaseProfile'] })
    .input(ReleaseProfileResourceSchema)
    .output(ReleaseProfileResourceSchema),
  postApiV1ReleasePush: oc
    .route({ method: 'POST', path: '/api/v1/release/push', tags: ['ReleasePush'] })
    .input(ReleaseResourceSchema)
    .output(ReleaseResourceSchema),
  getApiV1RemotepathmappingId: oc
    .route({ method: 'GET', path: '/api/v1/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(RemotePathMappingResourceSchema),
  putApiV1RemotepathmappingId: oc
    .route({ method: 'PUT', path: '/api/v1/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
    .input(
      z.object({
        id: z.string(),
        host: z.string().nullable().exactOptional(),
        remotePath: z.string().nullable().exactOptional(),
        localPath: z.string().nullable().exactOptional(),
      }),
    )
    .output(RemotePathMappingResourceSchema),
  deleteApiV1RemotepathmappingId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/remotepathmapping/{id}',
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
  getApiV1Remotepathmapping: oc
    .route({ method: 'GET', path: '/api/v1/remotepathmapping', tags: ['RemotePathMapping'] })
    .output(z.array(RemotePathMappingResourceSchema)),
  postApiV1Remotepathmapping: oc
    .route({ method: 'POST', path: '/api/v1/remotepathmapping', tags: ['RemotePathMapping'] })
    .input(RemotePathMappingResourceSchema)
    .output(RemotePathMappingResourceSchema),
  getApiV1Rename: oc
    .route({ method: 'GET', path: '/api/v1/rename', tags: ['RenameTrack'] })
    .input(
      z.object({
        artistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        albumId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(RenameTrackResourceSchema)),
  getApiV1Retag: oc
    .route({ method: 'GET', path: '/api/v1/retag', tags: ['RetagTrack'] })
    .input(
      z.object({
        artistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        albumId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(RetagTrackResourceSchema)),
  getApiV1RootfolderId: oc
    .route({ method: 'GET', path: '/api/v1/rootfolder/{id}', tags: ['RootFolder'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(RootFolderResourceSchema),
  putApiV1RootfolderId: oc
    .route({ method: 'PUT', path: '/api/v1/rootfolder/{id}', tags: ['RootFolder'] })
    .input(
      z.object({
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        path: z.string().nullable().exactOptional(),
        defaultMetadataProfileId: z.int32().exactOptional(),
        defaultQualityProfileId: z.int32().exactOptional(),
        defaultMonitorOption: MonitorTypesSchema.exactOptional(),
        defaultNewItemMonitorOption: NewItemMonitorTypesSchema.exactOptional(),
        defaultTags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        accessible: z.boolean().exactOptional(),
        freeSpace: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .exactOptional(),
        totalSpace: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .exactOptional(),
      }),
    )
    .output(RootFolderResourceSchema),
  deleteApiV1RootfolderId: oc
    .route({ method: 'DELETE', path: '/api/v1/rootfolder/{id}', tags: ['RootFolder'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV1Rootfolder: oc
    .route({ method: 'GET', path: '/api/v1/rootfolder', tags: ['RootFolder'] })
    .output(z.array(RootFolderResourceSchema)),
  postApiV1Rootfolder: oc
    .route({ method: 'POST', path: '/api/v1/rootfolder', tags: ['RootFolder'] })
    .input(RootFolderResourceSchema)
    .output(RootFolderResourceSchema),
  getApiV1Search: oc
    .route({ method: 'GET', path: '/api/v1/search', tags: ['Search'] })
    .input(z.object({ term: z.string().exactOptional() }))
    .output(z.array(SearchResourceSchema)),
  getContentPath: oc
    .route({ method: 'GET', path: '/content/{path}', tags: ['StaticResource'] })
    .input(z.object({ path: z.string().regex(/^(?!api\/).*/) })),
  get: oc
    .route({ method: 'GET', path: '/', tags: ['StaticResource'] })
    .input(z.object({ path: z.string() })),
  getPath: oc
    .route({ method: 'GET', path: '/{path}', tags: ['StaticResource'] })
    .input(z.object({ path: z.string().regex(/^(?!(api|feed)\/).*/) })),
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
  getApiV1Track: oc
    .route({ method: 'GET', path: '/api/v1/track', tags: ['Track'] })
    .input(
      z.object({
        artistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        albumId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        albumReleaseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        trackIds: z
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
    .output(z.array(TrackResourceSchema)),
  getApiV1TrackId: oc
    .route({ method: 'GET', path: '/api/v1/track/{id}', tags: ['Track'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(TrackResourceSchema),
  getApiV1TrackfileId: oc
    .route({ method: 'GET', path: '/api/v1/trackfile/{id}', tags: ['TrackFile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(TrackFileResourceSchema),
  putApiV1TrackfileId: oc
    .route({ method: 'PUT', path: '/api/v1/trackfile/{id}', tags: ['TrackFile'] })
    .input(
      z.object({
        id: z.string(),
        artistId: z.int32().exactOptional(),
        albumId: z.int32().exactOptional(),
        path: z.string().nullable().exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        dateAdded: z.iso.datetime({ offset: true }).exactOptional(),
        sceneName: z.string().nullable().exactOptional(),
        releaseGroup: z.string().nullable().exactOptional(),
        quality: QualityModelSchema.exactOptional(),
        qualityWeight: z.int32().exactOptional(),
        customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
        customFormatScore: z.int32().exactOptional(),
        indexerFlags: z.int32().nullable().exactOptional(),
        mediaInfo: MediaInfoResourceSchema.exactOptional(),
        qualityCutoffNotMet: z.boolean().exactOptional(),
        audioTags: ParsedTrackInfoSchema.exactOptional(),
      }),
    )
    .output(TrackFileResourceSchema),
  deleteApiV1TrackfileId: oc
    .route({ method: 'DELETE', path: '/api/v1/trackfile/{id}', tags: ['TrackFile'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiV1Trackfile: oc
    .route({ method: 'GET', path: '/api/v1/trackfile', tags: ['TrackFile'] })
    .input(
      z.object({
        artistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        trackFileIds: z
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
        albumId: z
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
        unmapped: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(TrackFileResourceSchema)),
  putApiV1TrackfileEditor: oc
    .route({ method: 'PUT', path: '/api/v1/trackfile/editor', tags: ['TrackFile'] })
    .input(TrackFileListResourceSchema),
  deleteApiV1TrackfileBulk: oc
    .route({ method: 'DELETE', path: '/api/v1/trackfile/bulk', tags: ['TrackFile'] })
    .input(TrackFileListResourceSchema),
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
        uiLanguage: z.int32().exactOptional(),
        expandAlbumByDefault: z.boolean().exactOptional(),
        expandSingleByDefault: z.boolean().exactOptional(),
        expandEPByDefault: z.boolean().exactOptional(),
        expandBroadcastByDefault: z.boolean().exactOptional(),
        expandOtherByDefault: z.boolean().exactOptional(),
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
