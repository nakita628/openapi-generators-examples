import { os } from '@orpc/server'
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
} from '../components'

export const getApiV1Album = os
  .route({ method: 'GET', path: '/api/v1/album', tags: ['Album'] })
  .input(
    z.object({
      artistId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(z.array(AlbumResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Album = os
  .route({ method: 'POST', path: '/api/v1/album', tags: ['Album'] })
  .input(AlbumResourceSchema)
  .output(AlbumResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AlbumId = os
  .route({ method: 'GET', path: '/api/v1/album/{id}', tags: ['Album'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(AlbumResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AlbumId = os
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
  .output(AlbumResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AlbumId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AlbumMonitor = os
  .route({ method: 'PUT', path: '/api/v1/album/monitor', tags: ['Album'] })
  .input(AlbumsMonitoredResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AlbumLookup = os
  .route({ method: 'GET', path: '/api/v1/album/lookup', tags: ['AlbumLookup'] })
  .input(z.object({ term: z.string().exactOptional() }))
  .output(z.array(AlbumResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Albumstudio = os
  .route({ method: 'POST', path: '/api/v1/albumstudio', tags: ['AlbumStudio'] })
  .input(AlbumStudioResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi = os
  .route({ method: 'GET', path: '/api', tags: ['ApiInfo'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ArtistId = os
  .route({ method: 'GET', path: '/api/v1/artist/{id}', tags: ['Artist'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(ArtistResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ArtistId = os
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
  .output(ArtistResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ArtistId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Artist = os
  .route({ method: 'GET', path: '/api/v1/artist', tags: ['Artist'] })
  .input(z.object({ mbId: z.uuid().exactOptional() }))
  .output(z.array(ArtistResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Artist = os
  .route({ method: 'POST', path: '/api/v1/artist', tags: ['Artist'] })
  .input(ArtistResourceSchema)
  .output(ArtistResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ArtistEditor = os
  .route({ method: 'PUT', path: '/api/v1/artist/editor', tags: ['ArtistEditor'] })
  .input(ArtistEditorResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ArtistEditor = os
  .route({ method: 'DELETE', path: '/api/v1/artist/editor', tags: ['ArtistEditor'] })
  .input(ArtistEditorResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ArtistLookup = os
  .route({ method: 'GET', path: '/api/v1/artist/lookup', tags: ['ArtistLookup'] })
  .input(z.object({ term: z.string().exactOptional() }))
  .output(z.array(ArtistResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AutotaggingId = os
  .route({ method: 'GET', path: '/api/v1/autotagging/{id}', tags: ['AutoTagging'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(AutoTaggingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AutotaggingId = os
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
  .output(AutoTaggingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AutotaggingId = os
  .route({ method: 'DELETE', path: '/api/v1/autotagging/{id}', tags: ['AutoTagging'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Autotagging = os
  .route({ method: 'GET', path: '/api/v1/autotagging', tags: ['AutoTagging'] })
  .output(z.array(AutoTaggingResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Autotagging = os
  .route({ method: 'POST', path: '/api/v1/autotagging', tags: ['AutoTagging'] })
  .input(AutoTaggingResourceSchema)
  .output(AutoTaggingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AutotaggingSchema = os
  .route({ method: 'GET', path: '/api/v1/autotagging/schema', tags: ['AutoTagging'] })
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

export const getApiV1Blocklist = os
  .route({ method: 'GET', path: '/api/v1/blocklist', tags: ['Blocklist'] })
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
    }),
  )
  .output(BlocklistResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1BlocklistId = os
  .route({ method: 'DELETE', path: '/api/v1/blocklist/{id}', tags: ['Blocklist'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1BlocklistBulk = os
  .route({ method: 'DELETE', path: '/api/v1/blocklist/bulk', tags: ['Blocklist'] })
  .input(BlocklistBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Calendar = os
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
  .output(z.array(AlbumResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CalendarId = os
  .route({ method: 'GET', path: '/api/v1/calendar/{id}', tags: ['Calendar'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(AlbumResourceSchema)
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

export const getApiV1CustomformatId = os
  .route({ method: 'GET', path: '/api/v1/customformat/{id}', tags: ['CustomFormat'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(CustomFormatResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1CustomformatId = os
  .route({ method: 'PUT', path: '/api/v1/customformat/{id}', tags: ['CustomFormat'] })
  .input(
    z.object({
      id: z.string(),
      name: z.string().nullable().exactOptional(),
      includeCustomFormatWhenRenaming: z.boolean().nullable().exactOptional(),
      specifications: z.array(CustomFormatSpecificationSchemaSchema).nullable().exactOptional(),
    }),
  )
  .output(CustomFormatResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CustomformatId = os
  .route({ method: 'DELETE', path: '/api/v1/customformat/{id}', tags: ['CustomFormat'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Customformat = os
  .route({ method: 'GET', path: '/api/v1/customformat', tags: ['CustomFormat'] })
  .output(z.array(CustomFormatResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Customformat = os
  .route({ method: 'POST', path: '/api/v1/customformat', tags: ['CustomFormat'] })
  .input(CustomFormatResourceSchema)
  .output(CustomFormatResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1CustomformatBulk = os
  .route({ method: 'PUT', path: '/api/v1/customformat/bulk', tags: ['CustomFormat'] })
  .input(CustomFormatBulkResourceSchema)
  .output(CustomFormatResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CustomformatBulk = os
  .route({ method: 'DELETE', path: '/api/v1/customformat/bulk', tags: ['CustomFormat'] })
  .input(CustomFormatBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CustomformatSchema = os
  .route({ method: 'GET', path: '/api/v1/customformat/schema', tags: ['CustomFormat'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WantedCutoff = os
  .route({ method: 'GET', path: '/api/v1/wanted/cutoff', tags: ['Cutoff'] })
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
      includeArtist: z.stringbool().default(false).exactOptional(),
      monitored: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(AlbumResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WantedCutoffId = os
  .route({ method: 'GET', path: '/api/v1/wanted/cutoff/{id}', tags: ['Cutoff'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(AlbumResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Delayprofile = os
  .route({ method: 'GET', path: '/api/v1/delayprofile', tags: ['DelayProfile'] })
  .output(z.array(DelayProfileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Delayprofile = os
  .route({ method: 'POST', path: '/api/v1/delayprofile', tags: ['DelayProfile'] })
  .input(DelayProfileResourceSchema)
  .output(DelayProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DelayprofileId = os
  .route({ method: 'GET', path: '/api/v1/delayprofile/{id}', tags: ['DelayProfile'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(DelayProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DelayprofileId = os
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
  .output(DelayProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DelayprofileId = os
  .route({ method: 'DELETE', path: '/api/v1/delayprofile/{id}', tags: ['DelayProfile'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DelayprofileReorderId = os
  .route({ method: 'PUT', path: '/api/v1/delayprofile/reorder/{id}', tags: ['DelayProfile'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      afterId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Diskspace = os
  .route({ method: 'GET', path: '/api/v1/diskspace', tags: ['DiskSpace'] })
  .output(z.array(DiskSpaceResourceSchema))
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
      removeCompletedDownloads: z.boolean().exactOptional(),
      removeFailedDownloads: z.boolean().exactOptional(),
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
      removeCompletedDownloads: z.boolean().exactOptional(),
      removeFailedDownloads: z.boolean().exactOptional(),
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
      removeCompletedDownloads: z.boolean().exactOptional(),
      removeFailedDownloads: z.boolean().exactOptional(),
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
  .input(
    z.object({
      id: z.string(),
      downloadClientWorkingFolders: z.string().nullable().exactOptional(),
      enableCompletedDownloadHandling: z.boolean().exactOptional(),
      autoRedownloadFailed: z.boolean().exactOptional(),
      autoRedownloadFailedFromInteractiveSearch: z.boolean().exactOptional(),
    }),
  )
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

export const getApiV1FilesystemMediafiles = os
  .route({ method: 'GET', path: '/api/v1/filesystem/mediafiles', tags: ['FileSystem'] })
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(HistoryResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1HistorySince = os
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
  .output(z.array(HistoryResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1HistoryArtist = os
  .route({ method: 'GET', path: '/api/v1/history/artist', tags: ['History'] })
  .input(
    z.object({
      artistId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      albumId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      eventType: EntityHistoryEventTypeSchema.exactOptional(),
      includeArtist: z.stringbool().default(false).exactOptional(),
      includeAlbum: z.stringbool().default(false).exactOptional(),
      includeTrack: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.array(HistoryResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1HistoryFailedId = os
  .route({ method: 'POST', path: '/api/v1/history/failed/{id}', tags: ['History'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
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
      trustCgnatIpAddresses: z.boolean().exactOptional(),
    }),
  )
  .output(HostConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigHost = os
  .route({ method: 'GET', path: '/api/v1/config/host', tags: ['HostConfig'] })
  .output(HostConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ImportlistId = os
  .route({ method: 'GET', path: '/api/v1/importlist/{id}', tags: ['ImportList'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(ImportListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ImportlistId = os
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
  .output(ImportListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ImportlistId = os
  .route({ method: 'DELETE', path: '/api/v1/importlist/{id}', tags: ['ImportList'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Importlist = os
  .route({ method: 'GET', path: '/api/v1/importlist', tags: ['ImportList'] })
  .output(z.array(ImportListResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Importlist = os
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
  .output(ImportListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ImportlistBulk = os
  .route({ method: 'PUT', path: '/api/v1/importlist/bulk', tags: ['ImportList'] })
  .input(ImportListBulkResourceSchema)
  .output(ImportListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ImportlistBulk = os
  .route({ method: 'DELETE', path: '/api/v1/importlist/bulk', tags: ['ImportList'] })
  .input(ImportListBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ImportlistSchema = os
  .route({ method: 'GET', path: '/api/v1/importlist/schema', tags: ['ImportList'] })
  .output(z.array(ImportListResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ImportlistTest = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ImportlistTestall = os
  .route({ method: 'POST', path: '/api/v1/importlist/testall', tags: ['ImportList'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ImportlistActionName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ImportlistexclusionId = os
  .route({ method: 'GET', path: '/api/v1/importlistexclusion/{id}', tags: ['ImportListExclusion'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(ImportListExclusionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ImportlistexclusionId = os
  .route({ method: 'PUT', path: '/api/v1/importlistexclusion/{id}', tags: ['ImportListExclusion'] })
  .input(
    z.object({
      id: z.string(),
      foreignId: z.string().nullable().exactOptional(),
      artistName: z.string().nullable().exactOptional(),
    }),
  )
  .output(ImportListExclusionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ImportlistexclusionId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Importlistexclusion = os
  .route({ method: 'GET', path: '/api/v1/importlistexclusion', tags: ['ImportListExclusion'] })
  .output(z.array(ImportListExclusionResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Importlistexclusion = os
  .route({ method: 'POST', path: '/api/v1/importlistexclusion', tags: ['ImportListExclusion'] })
  .input(ImportListExclusionResourceSchema)
  .output(ImportListExclusionResourceSchema)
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigIndexerId = os
  .route({ method: 'GET', path: '/api/v1/config/indexer/{id}', tags: ['IndexerConfig'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(IndexerConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ConfigIndexerId = os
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
  .output(IndexerConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigIndexer = os
  .route({ method: 'GET', path: '/api/v1/config/indexer', tags: ['IndexerConfig'] })
  .output(IndexerConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Indexerflag = os
  .route({ method: 'GET', path: '/api/v1/indexerflag', tags: ['IndexerFlag'] })
  .output(z.array(IndexerFlagResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LanguageId = os
  .route({ method: 'GET', path: '/api/v1/language/{id}', tags: ['Language'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(LanguageResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Language = os
  .route({ method: 'GET', path: '/api/v1/language', tags: ['Language'] })
  .output(z.array(LanguageResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Localization = os
  .route({ method: 'GET', path: '/api/v1/localization', tags: ['Localization'] })
  .output(LocalizationResourceSchema)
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

export const getApiV1Manualimport = os
  .route({ method: 'GET', path: '/api/v1/manualimport', tags: ['ManualImport'] })
  .input(
    z.object({
      folder: z.string().exactOptional(),
      downloadId: z.string().exactOptional(),
      artistId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      filterExistingFiles: z.stringbool().default(true).exactOptional(),
      replaceExistingFiles: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(z.array(ManualImportResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Manualimport = os
  .route({ method: 'POST', path: '/api/v1/manualimport', tags: ['ManualImport'] })
  .input(z.array(ManualImportUpdateResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MediacoverArtistArtistIdFilename = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MediacoverAlbumAlbumIdFilename = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigMediamanagementId = os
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
  .output(MediaManagementConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ConfigMediamanagementId = os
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
  .output(MediaManagementConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigMediamanagement = os
  .route({ method: 'GET', path: '/api/v1/config/mediamanagement', tags: ['MediaManagementConfig'] })
  .output(MediaManagementConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetadataId = os
  .route({ method: 'GET', path: '/api/v1/metadata/{id}', tags: ['Metadata'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(MetadataResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1MetadataId = os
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
  .output(MetadataResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1MetadataId = os
  .route({ method: 'DELETE', path: '/api/v1/metadata/{id}', tags: ['Metadata'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Metadata = os
  .route({ method: 'GET', path: '/api/v1/metadata', tags: ['Metadata'] })
  .output(z.array(MetadataResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Metadata = os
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
  .output(MetadataResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetadataSchema = os
  .route({ method: 'GET', path: '/api/v1/metadata/schema', tags: ['Metadata'] })
  .output(z.array(MetadataResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MetadataTest = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MetadataTestall = os
  .route({ method: 'POST', path: '/api/v1/metadata/testall', tags: ['Metadata'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MetadataActionName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Metadataprofile = os
  .route({ method: 'GET', path: '/api/v1/metadataprofile', tags: ['MetadataProfile'] })
  .output(z.array(MetadataProfileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Metadataprofile = os
  .route({ method: 'POST', path: '/api/v1/metadataprofile', tags: ['MetadataProfile'] })
  .input(MetadataProfileResourceSchema)
  .output(MetadataProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetadataprofileId = os
  .route({ method: 'GET', path: '/api/v1/metadataprofile/{id}', tags: ['MetadataProfile'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(MetadataProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1MetadataprofileId = os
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
  .output(MetadataProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1MetadataprofileId = os
  .route({ method: 'DELETE', path: '/api/v1/metadataprofile/{id}', tags: ['MetadataProfile'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetadataprofileSchema = os
  .route({ method: 'GET', path: '/api/v1/metadataprofile/schema', tags: ['MetadataProfileSchema'] })
  .output(MetadataProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigMetadataproviderId = os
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
  .output(MetadataProviderConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ConfigMetadataproviderId = os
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
  .output(MetadataProviderConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigMetadataprovider = os
  .route({
    method: 'GET',
    path: '/api/v1/config/metadataprovider',
    tags: ['MetadataProviderConfig'],
  })
  .output(MetadataProviderConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WantedMissing = os
  .route({ method: 'GET', path: '/api/v1/wanted/missing', tags: ['Missing'] })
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
      includeArtist: z.stringbool().default(false).exactOptional(),
      monitored: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(AlbumResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WantedMissingId = os
  .route({ method: 'GET', path: '/api/v1/wanted/missing/{id}', tags: ['Missing'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(AlbumResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigNamingId = os
  .route({ method: 'GET', path: '/api/v1/config/naming/{id}', tags: ['NamingConfig'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(NamingConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ConfigNamingId = os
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
  .output(NamingConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigNaming = os
  .route({ method: 'GET', path: '/api/v1/config/naming', tags: ['NamingConfig'] })
  .output(NamingConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigNamingExamples = os
  .route({ method: 'GET', path: '/api/v1/config/naming/examples', tags: ['NamingConfig'] })
  .input(
    z.object({
      renameTracks: z.stringbool().exactOptional(),
      replaceIllegalCharacters: z.stringbool().exactOptional(),
      colonReplacementFormat: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      resourceName: z.string().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Parse = os
  .route({ method: 'GET', path: '/api/v1/parse', tags: ['Parse'] })
  .input(z.object({ title: z.string().exactOptional() }))
  .output(ParseResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1QualitydefinitionId = os
  .route({ method: 'GET', path: '/api/v1/qualitydefinition/{id}', tags: ['QualityDefinition'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(QualityDefinitionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1QualitydefinitionId = os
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
  .output(QualityDefinitionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Qualitydefinition = os
  .route({ method: 'GET', path: '/api/v1/qualitydefinition', tags: ['QualityDefinition'] })
  .output(z.array(QualityDefinitionResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1QualitydefinitionUpdate = os
  .route({ method: 'PUT', path: '/api/v1/qualitydefinition/update', tags: ['QualityDefinition'] })
  .input(z.array(QualityDefinitionResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Qualityprofile = os
  .route({ method: 'GET', path: '/api/v1/qualityprofile', tags: ['QualityProfile'] })
  .output(z.array(QualityProfileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Qualityprofile = os
  .route({ method: 'POST', path: '/api/v1/qualityprofile', tags: ['QualityProfile'] })
  .input(QualityProfileResourceSchema)
  .output(QualityProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1QualityprofileId = os
  .route({ method: 'GET', path: '/api/v1/qualityprofile/{id}', tags: ['QualityProfile'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(QualityProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1QualityprofileId = os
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
  .output(QualityProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1QualityprofileId = os
  .route({ method: 'DELETE', path: '/api/v1/qualityprofile/{id}', tags: ['QualityProfile'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1QualityprofileSchema = os
  .route({ method: 'GET', path: '/api/v1/qualityprofile/schema', tags: ['QualityProfileSchema'] })
  .output(QualityProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1QueueId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1QueueBulk = os
  .route({ method: 'DELETE', path: '/api/v1/queue/bulk', tags: ['Queue'] })
  .input(
    z.object({
      removeFromClient: z.stringbool().default(true).exactOptional(),
      blocklist: z.stringbool().default(false).exactOptional(),
      skipRedownload: z.stringbool().default(false).exactOptional(),
      changeCategory: z.stringbool().default(false).exactOptional(),
      ids: z.array(z.int32()).nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Queue = os
  .route({ method: 'GET', path: '/api/v1/queue', tags: ['Queue'] })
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
  .output(QueueResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1QueueGrabId = os
  .route({ method: 'POST', path: '/api/v1/queue/grab/{id}', tags: ['QueueAction'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1QueueGrabBulk = os
  .route({ method: 'POST', path: '/api/v1/queue/grab/bulk', tags: ['QueueAction'] })
  .input(QueueBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1QueueDetails = os
  .route({ method: 'GET', path: '/api/v1/queue/details', tags: ['QueueDetails'] })
  .input(
    z.object({
      artistId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(z.array(QueueResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1QueueStatus = os
  .route({ method: 'GET', path: '/api/v1/queue/status', tags: ['QueueStatus'] })
  .output(QueueStatusResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Release = os
  .route({ method: 'GET', path: '/api/v1/release', tags: ['Release'] })
  .input(
    z.object({
      albumId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      artistId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ReleaseResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Release = os
  .route({ method: 'POST', path: '/api/v1/release', tags: ['Release'] })
  .input(ReleaseResourceSchema)
  .output(ReleaseResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReleaseprofileId = os
  .route({ method: 'GET', path: '/api/v1/releaseprofile/{id}', tags: ['ReleaseProfile'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(ReleaseProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ReleaseprofileId = os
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
  .output(ReleaseProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ReleaseprofileId = os
  .route({ method: 'DELETE', path: '/api/v1/releaseprofile/{id}', tags: ['ReleaseProfile'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Releaseprofile = os
  .route({ method: 'GET', path: '/api/v1/releaseprofile', tags: ['ReleaseProfile'] })
  .output(z.array(ReleaseProfileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Releaseprofile = os
  .route({ method: 'POST', path: '/api/v1/releaseprofile', tags: ['ReleaseProfile'] })
  .input(ReleaseProfileResourceSchema)
  .output(ReleaseProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReleasePush = os
  .route({ method: 'POST', path: '/api/v1/release/push', tags: ['ReleasePush'] })
  .input(ReleaseResourceSchema)
  .output(ReleaseResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RemotepathmappingId = os
  .route({ method: 'GET', path: '/api/v1/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(RemotePathMappingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1RemotepathmappingId = os
  .route({ method: 'PUT', path: '/api/v1/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
  .input(
    z.object({
      id: z.string(),
      host: z.string().nullable().exactOptional(),
      remotePath: z.string().nullable().exactOptional(),
      localPath: z.string().nullable().exactOptional(),
    }),
  )
  .output(RemotePathMappingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1RemotepathmappingId = os
  .route({ method: 'DELETE', path: '/api/v1/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Remotepathmapping = os
  .route({ method: 'GET', path: '/api/v1/remotepathmapping', tags: ['RemotePathMapping'] })
  .output(z.array(RemotePathMappingResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Remotepathmapping = os
  .route({ method: 'POST', path: '/api/v1/remotepathmapping', tags: ['RemotePathMapping'] })
  .input(RemotePathMappingResourceSchema)
  .output(RemotePathMappingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Rename = os
  .route({ method: 'GET', path: '/api/v1/rename', tags: ['RenameTrack'] })
  .input(
    z.object({
      artistId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      albumId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(RenameTrackResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Retag = os
  .route({ method: 'GET', path: '/api/v1/retag', tags: ['RetagTrack'] })
  .input(
    z.object({
      artistId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      albumId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(RetagTrackResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RootfolderId = os
  .route({ method: 'GET', path: '/api/v1/rootfolder/{id}', tags: ['RootFolder'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(RootFolderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1RootfolderId = os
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
  .output(RootFolderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1RootfolderId = os
  .route({ method: 'DELETE', path: '/api/v1/rootfolder/{id}', tags: ['RootFolder'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Rootfolder = os
  .route({ method: 'GET', path: '/api/v1/rootfolder', tags: ['RootFolder'] })
  .output(z.array(RootFolderResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Rootfolder = os
  .route({ method: 'POST', path: '/api/v1/rootfolder', tags: ['RootFolder'] })
  .input(RootFolderResourceSchema)
  .output(RootFolderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Search = os
  .route({ method: 'GET', path: '/api/v1/search', tags: ['Search'] })
  .input(z.object({ term: z.string().exactOptional() }))
  .output(z.array(SearchResourceSchema))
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

export const getApiV1Track = os
  .route({ method: 'GET', path: '/api/v1/track', tags: ['Track'] })
  .input(
    z.object({
      artistId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      albumId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      albumReleaseId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(z.array(TrackResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TrackId = os
  .route({ method: 'GET', path: '/api/v1/track/{id}', tags: ['Track'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(TrackResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TrackfileId = os
  .route({ method: 'GET', path: '/api/v1/trackfile/{id}', tags: ['TrackFile'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(TrackFileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1TrackfileId = os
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
  .output(TrackFileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TrackfileId = os
  .route({ method: 'DELETE', path: '/api/v1/trackfile/{id}', tags: ['TrackFile'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Trackfile = os
  .route({ method: 'GET', path: '/api/v1/trackfile', tags: ['TrackFile'] })
  .input(
    z.object({
      artistId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(z.array(TrackFileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1TrackfileEditor = os
  .route({ method: 'PUT', path: '/api/v1/trackfile/editor', tags: ['TrackFile'] })
  .input(TrackFileListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TrackfileBulk = os
  .route({ method: 'DELETE', path: '/api/v1/trackfile/bulk', tags: ['TrackFile'] })
  .input(TrackFileListResourceSchema)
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
      uiLanguage: z.int32().exactOptional(),
      expandAlbumByDefault: z.boolean().exactOptional(),
      expandSingleByDefault: z.boolean().exactOptional(),
      expandEPByDefault: z.boolean().exactOptional(),
      expandBroadcastByDefault: z.boolean().exactOptional(),
      expandOtherByDefault: z.boolean().exactOptional(),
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
