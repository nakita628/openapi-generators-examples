import { os } from '@orpc/server'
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
} from '../components'

export const getApiV3Alttitle = os
  .route({ method: 'GET', path: '/api/v3/alttitle', tags: ['AlternativeTitle'] })
  .input(
    z.object({
      movieId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      movieMetadataId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(AlternativeTitleResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AlttitleId = os
  .route({ method: 'GET', path: '/api/v3/alttitle/{id}', tags: ['AlternativeTitle'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(AlternativeTitleResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi = os
  .route({ method: 'GET', path: '/api', tags: ['ApiInfo'] })
  .output(ApiInfoResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Autotagging = os
  .route({ method: 'GET', path: '/api/v3/autotagging', tags: ['AutoTagging'] })
  .output(z.array(AutoTaggingResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Autotagging = os
  .route({ method: 'POST', path: '/api/v3/autotagging', tags: ['AutoTagging'], successStatus: 201 })
  .input(AutoTaggingResourceSchema)
  .output(AutoTaggingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AutotaggingId = os
  .route({ method: 'GET', path: '/api/v3/autotagging/{id}', tags: ['AutoTagging'] })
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

export const putApiV3AutotaggingId = os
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
  .output(AutoTaggingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AutotaggingId = os
  .route({ method: 'DELETE', path: '/api/v3/autotagging/{id}', tags: ['AutoTagging'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AutotaggingSchema = os
  .route({ method: 'GET', path: '/api/v3/autotagging/schema', tags: ['AutoTagging'] })
  .output(z.array(AutoTaggingSpecificationSchemaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3SystemBackup = os
  .route({ method: 'GET', path: '/api/v3/system/backup', tags: ['Backup'] })
  .output(z.array(BackupResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3SystemBackupId = os
  .route({ method: 'DELETE', path: '/api/v3/system/backup/{id}', tags: ['Backup'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3SystemBackupRestoreId = os
  .route({ method: 'POST', path: '/api/v3/system/backup/restore/{id}', tags: ['Backup'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(BackupRestoreResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3SystemBackupRestoreUpload = os
  .route({ method: 'POST', path: '/api/v3/system/backup/restore/upload', tags: ['Backup'] })
  .output(BackupRestoreResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Blocklist = os
  .route({ method: 'GET', path: '/api/v3/blocklist', tags: ['Blocklist'] })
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
  .output(BlocklistResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3BlocklistMovie = os
  .route({ method: 'GET', path: '/api/v3/blocklist/movie', tags: ['Blocklist'] })
  .input(
    z.object({
      movieId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(BlocklistResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3BlocklistId = os
  .route({ method: 'DELETE', path: '/api/v3/blocklist/{id}', tags: ['Blocklist'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3BlocklistBulk = os
  .route({ method: 'DELETE', path: '/api/v3/blocklist/bulk', tags: ['Blocklist'] })
  .input(BlocklistBulkResourceSchema)
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Calendar = os
  .route({ method: 'GET', path: '/api/v3/calendar', tags: ['Calendar'] })
  .input(
    z.object({
      start: z.iso.datetime({ offset: true }).exactOptional(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
      unmonitored: z.stringbool().default(false).exactOptional(),
      tags: z.string().default('').exactOptional(),
    }),
  )
  .output(z.array(MovieResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Collection = os
  .route({ method: 'GET', path: '/api/v3/collection', tags: ['Collection'] })
  .input(
    z.object({
      tmdbId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(CollectionResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3Collection = os
  .route({ method: 'PUT', path: '/api/v3/collection', tags: ['Collection'] })
  .input(CollectionUpdateResourceSchema)
  .output(z.array(CollectionResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3CollectionId = os
  .route({ method: 'GET', path: '/api/v3/collection/{id}', tags: ['Collection'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(CollectionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3CollectionId = os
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
  .output(CollectionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Command = os
  .route({ method: 'GET', path: '/api/v3/command', tags: ['Command'] })
  .output(z.array(CommandResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Command = os
  .route({ method: 'POST', path: '/api/v3/command', tags: ['Command'], successStatus: 201 })
  .input(CommandResourceSchema)
  .output(CommandResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3CommandId = os
  .route({ method: 'GET', path: '/api/v3/command/{id}', tags: ['Command'] })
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

export const deleteApiV3CommandId = os
  .route({ method: 'DELETE', path: '/api/v3/command/{id}', tags: ['Command'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Credit = os
  .route({ method: 'GET', path: '/api/v3/credit', tags: ['Credit'] })
  .input(
    z.object({
      movieId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      movieMetadataId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(CreditResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3CreditId = os
  .route({ method: 'GET', path: '/api/v3/credit/{id}', tags: ['Credit'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(CreditResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Customfilter = os
  .route({ method: 'GET', path: '/api/v3/customfilter', tags: ['CustomFilter'] })
  .output(z.array(CustomFilterResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Customfilter = os
  .route({
    method: 'POST',
    path: '/api/v3/customfilter',
    tags: ['CustomFilter'],
    successStatus: 201,
  })
  .input(CustomFilterResourceSchema)
  .output(CustomFilterResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3CustomfilterId = os
  .route({ method: 'GET', path: '/api/v3/customfilter/{id}', tags: ['CustomFilter'] })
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

export const putApiV3CustomfilterId = os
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
  .output(CustomFilterResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3CustomfilterId = os
  .route({ method: 'DELETE', path: '/api/v3/customfilter/{id}', tags: ['CustomFilter'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Customformat = os
  .route({ method: 'GET', path: '/api/v3/customformat', tags: ['CustomFormat'] })
  .output(z.array(CustomFormatResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Customformat = os
  .route({
    method: 'POST',
    path: '/api/v3/customformat',
    tags: ['CustomFormat'],
    successStatus: 201,
  })
  .input(CustomFormatResourceSchema)
  .output(CustomFormatResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3CustomformatId = os
  .route({ method: 'GET', path: '/api/v3/customformat/{id}', tags: ['CustomFormat'] })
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

export const putApiV3CustomformatId = os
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
  .output(CustomFormatResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3CustomformatId = os
  .route({ method: 'DELETE', path: '/api/v3/customformat/{id}', tags: ['CustomFormat'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3CustomformatBulk = os
  .route({ method: 'PUT', path: '/api/v3/customformat/bulk', tags: ['CustomFormat'] })
  .input(CustomFormatBulkResourceSchema)
  .output(z.array(CustomFormatResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3CustomformatBulk = os
  .route({ method: 'DELETE', path: '/api/v3/customformat/bulk', tags: ['CustomFormat'] })
  .input(CustomFormatBulkResourceSchema)
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3CustomformatSchema = os
  .route({ method: 'GET', path: '/api/v3/customformat/schema', tags: ['CustomFormat'] })
  .output(z.array(CustomFormatSpecificationSchemaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3WantedCutoff = os
  .route({ method: 'GET', path: '/api/v3/wanted/cutoff', tags: ['Cutoff'] })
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
      monitored: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(MovieResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Delayprofile = os
  .route({ method: 'GET', path: '/api/v3/delayprofile', tags: ['DelayProfile'] })
  .output(z.array(DelayProfileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Delayprofile = os
  .route({
    method: 'POST',
    path: '/api/v3/delayprofile',
    tags: ['DelayProfile'],
    successStatus: 201,
  })
  .input(DelayProfileResourceSchema)
  .output(DelayProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3DelayprofileId = os
  .route({ method: 'GET', path: '/api/v3/delayprofile/{id}', tags: ['DelayProfile'] })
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

export const putApiV3DelayprofileId = os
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
  .output(DelayProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3DelayprofileId = os
  .route({ method: 'DELETE', path: '/api/v3/delayprofile/{id}', tags: ['DelayProfile'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3DelayprofileReorderId = os
  .route({ method: 'PUT', path: '/api/v3/delayprofile/reorder/{id}', tags: ['DelayProfile'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      after: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(DelayProfileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Diskspace = os
  .route({ method: 'GET', path: '/api/v3/diskspace', tags: ['DiskSpace'] })
  .output(z.array(DiskSpaceResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Downloadclient = os
  .route({ method: 'GET', path: '/api/v3/downloadclient', tags: ['DownloadClient'] })
  .output(z.array(DownloadClientResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Downloadclient = os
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
  .output(DownloadClientResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3DownloadclientId = os
  .route({ method: 'GET', path: '/api/v3/downloadclient/{id}', tags: ['DownloadClient'] })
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

export const putApiV3DownloadclientId = os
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
  .output(DownloadClientResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3DownloadclientId = os
  .route({ method: 'DELETE', path: '/api/v3/downloadclient/{id}', tags: ['DownloadClient'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3DownloadclientBulk = os
  .route({ method: 'PUT', path: '/api/v3/downloadclient/bulk', tags: ['DownloadClient'] })
  .input(DownloadClientBulkResourceSchema)
  .output(z.array(DownloadClientResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3DownloadclientBulk = os
  .route({ method: 'DELETE', path: '/api/v3/downloadclient/bulk', tags: ['DownloadClient'] })
  .input(DownloadClientBulkResourceSchema)
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3DownloadclientSchema = os
  .route({ method: 'GET', path: '/api/v3/downloadclient/schema', tags: ['DownloadClient'] })
  .output(z.array(DownloadClientResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3DownloadclientTest = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3DownloadclientTestall = os
  .route({ method: 'POST', path: '/api/v3/downloadclient/testall', tags: ['DownloadClient'] })
  .output(z.array(ProviderTestAllResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3DownloadclientActionName = os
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(DownloadClientConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ConfigDownloadclientId = os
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
  .output(DownloadClientConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Extrafile = os
  .route({ method: 'GET', path: '/api/v3/extrafile', tags: ['ExtraFile'] })
  .input(
    z.object({
      movieId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ExtraFileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Filesystem = os
  .route({ method: 'GET', path: '/api/v3/filesystem', tags: ['FileSystem'] })
  .input(
    z.object({
      path: z.string().exactOptional(),
      includeFiles: z.stringbool().default(false).exactOptional(),
      allowFoldersWithoutTrailingSlashes: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(FileSystemResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3FilesystemType = os
  .route({ method: 'GET', path: '/api/v3/filesystem/type', tags: ['FileSystem'] })
  .input(z.object({ path: z.string().exactOptional() }))
  .output(FileSystemTypeResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3FilesystemMediafiles = os
  .route({ method: 'GET', path: '/api/v3/filesystem/mediafiles', tags: ['FileSystem'] })
  .input(z.object({ path: z.string().exactOptional() }))
  .output(z.array(FileSystemMediaFileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Health = os
  .route({ method: 'GET', path: '/api/v3/health', tags: ['Health'] })
  .output(z.array(HealthResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3History = os
  .route({ method: 'GET', path: '/api/v3/history', tags: ['History'] })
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
  .output(HistoryResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3HistorySince = os
  .route({ method: 'GET', path: '/api/v3/history/since', tags: ['History'] })
  .input(
    z.object({
      date: z.iso.datetime({ offset: true }).exactOptional(),
      eventType: MovieHistoryEventTypeSchema.exactOptional(),
      includeMovie: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.array(HistoryResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3HistoryMovie = os
  .route({ method: 'GET', path: '/api/v3/history/movie', tags: ['History'] })
  .input(
    z.object({
      movieId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      eventType: MovieHistoryEventTypeSchema.exactOptional(),
      includeMovie: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.array(HistoryResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3HistoryFailedId = os
  .route({ method: 'POST', path: '/api/v3/history/failed/{id}', tags: ['History'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigHost = os
  .route({ method: 'GET', path: '/api/v3/config/host', tags: ['HostConfig'] })
  .output(HostConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigHostId = os
  .route({ method: 'GET', path: '/api/v3/config/host/{id}', tags: ['HostConfig'] })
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

export const putApiV3ConfigHostId = os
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
  .output(HostConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Importlist = os
  .route({ method: 'GET', path: '/api/v3/importlist', tags: ['ImportList'] })
  .output(z.array(ImportListResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Importlist = os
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
  .output(ImportListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ImportlistId = os
  .route({ method: 'GET', path: '/api/v3/importlist/{id}', tags: ['ImportList'] })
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

export const putApiV3ImportlistId = os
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
  .output(ImportListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3ImportlistId = os
  .route({ method: 'DELETE', path: '/api/v3/importlist/{id}', tags: ['ImportList'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ImportlistBulk = os
  .route({ method: 'PUT', path: '/api/v3/importlist/bulk', tags: ['ImportList'] })
  .input(ImportListBulkResourceSchema)
  .output(z.array(ImportListResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3ImportlistBulk = os
  .route({ method: 'DELETE', path: '/api/v3/importlist/bulk', tags: ['ImportList'] })
  .input(ImportListBulkResourceSchema)
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ImportlistSchema = os
  .route({ method: 'GET', path: '/api/v3/importlist/schema', tags: ['ImportList'] })
  .output(z.array(ImportListResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3ImportlistTest = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3ImportlistTestall = os
  .route({ method: 'POST', path: '/api/v3/importlist/testall', tags: ['ImportList'] })
  .output(z.array(ProviderTestAllResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3ImportlistActionName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigImportlist = os
  .route({ method: 'GET', path: '/api/v3/config/importlist', tags: ['ImportListConfig'] })
  .output(ImportListConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigImportlistId = os
  .route({ method: 'GET', path: '/api/v3/config/importlist/{id}', tags: ['ImportListConfig'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(ImportListConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ConfigImportlistId = os
  .route({
    method: 'PUT',
    path: '/api/v3/config/importlist/{id}',
    tags: ['ImportListConfig'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ id: z.string(), listSyncLevel: z.string().nullable().exactOptional() }))
  .output(ImportListConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Exclusions = os
  .route({
    method: 'GET',
    path: '/api/v3/exclusions',
    tags: ['ImportListExclusion'],
    deprecated: true,
  })
  .output(z.array(ImportListExclusionResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Exclusions = os
  .route({
    method: 'POST',
    path: '/api/v3/exclusions',
    tags: ['ImportListExclusion'],
    successStatus: 201,
  })
  .input(ImportListExclusionResourceSchema)
  .output(ImportListExclusionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ExclusionsPaged = os
  .route({ method: 'GET', path: '/api/v3/exclusions/paged', tags: ['ImportListExclusion'] })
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
  .output(ImportListExclusionResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ExclusionsId = os
  .route({ method: 'GET', path: '/api/v3/exclusions/{id}', tags: ['ImportListExclusion'] })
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

export const putApiV3ExclusionsId = os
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
  .output(ImportListExclusionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3ExclusionsId = os
  .route({ method: 'DELETE', path: '/api/v3/exclusions/{id}', tags: ['ImportListExclusion'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3ExclusionsBulk = os
  .route({ method: 'POST', path: '/api/v3/exclusions/bulk', tags: ['ImportListExclusion'] })
  .input(z.array(ImportListExclusionResourceSchema))
  .output(z.array(ImportListExclusionResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3ExclusionsBulk = os
  .route({ method: 'DELETE', path: '/api/v3/exclusions/bulk', tags: ['ImportListExclusion'] })
  .input(ImportListExclusionBulkResourceSchema)
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ImportlistMovie = os
  .route({ method: 'GET', path: '/api/v3/importlist/movie', tags: ['ImportListMovies'] })
  .input(
    z.object({
      includeRecommendations: z.stringbool().default(false).exactOptional(),
      includeTrending: z.stringbool().default(false).exactOptional(),
      includePopular: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.array(ImportListMoviesResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3ImportlistMovie = os
  .route({ method: 'POST', path: '/api/v3/importlist/movie', tags: ['ImportListMovies'] })
  .input(z.array(MovieResourceSchema))
  .output(z.array(MovieResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Indexer = os
  .route({ method: 'GET', path: '/api/v3/indexer', tags: ['Indexer'] })
  .output(z.array(IndexerResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Indexer = os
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
  .output(IndexerResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3IndexerId = os
  .route({ method: 'GET', path: '/api/v3/indexer/{id}', tags: ['Indexer'] })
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

export const putApiV3IndexerId = os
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
  .output(IndexerResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3IndexerId = os
  .route({ method: 'DELETE', path: '/api/v3/indexer/{id}', tags: ['Indexer'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3IndexerBulk = os
  .route({ method: 'PUT', path: '/api/v3/indexer/bulk', tags: ['Indexer'] })
  .input(IndexerBulkResourceSchema)
  .output(z.array(IndexerResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3IndexerBulk = os
  .route({ method: 'DELETE', path: '/api/v3/indexer/bulk', tags: ['Indexer'] })
  .input(IndexerBulkResourceSchema)
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3IndexerSchema = os
  .route({ method: 'GET', path: '/api/v3/indexer/schema', tags: ['Indexer'] })
  .output(z.array(IndexerResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3IndexerTest = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3IndexerTestall = os
  .route({ method: 'POST', path: '/api/v3/indexer/testall', tags: ['Indexer'] })
  .output(z.array(ProviderTestAllResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3IndexerActionName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigIndexer = os
  .route({ method: 'GET', path: '/api/v3/config/indexer', tags: ['IndexerConfig'] })
  .output(IndexerConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigIndexerId = os
  .route({ method: 'GET', path: '/api/v3/config/indexer/{id}', tags: ['IndexerConfig'] })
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

export const putApiV3ConfigIndexerId = os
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
  .output(IndexerConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Indexerflag = os
  .route({ method: 'GET', path: '/api/v3/indexerflag', tags: ['IndexerFlag'] })
  .output(z.array(IndexerFlagResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Language = os
  .route({ method: 'GET', path: '/api/v3/language', tags: ['Language'] })
  .output(z.array(LanguageResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LanguageId = os
  .route({ method: 'GET', path: '/api/v3/language/{id}', tags: ['Language'] })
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

export const getApiV3Localization = os
  .route({ method: 'GET', path: '/api/v3/localization', tags: ['Localization'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LocalizationLanguage = os
  .route({ method: 'GET', path: '/api/v3/localization/language', tags: ['Localization'] })
  .output(LocalizationLanguageResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Log = os
  .route({ method: 'GET', path: '/api/v3/log', tags: ['Log'] })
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

export const getApiV3LogFile = os
  .route({ method: 'GET', path: '/api/v3/log/file', tags: ['LogFile'] })
  .output(z.array(LogFileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LogFileFilename = os
  .route({ method: 'GET', path: '/api/v3/log/file/{filename}', tags: ['LogFile'] })
  .input(z.object({ filename: z.string().regex(/[-.a-zA-Z0-9]+?\.txt/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Manualimport = os
  .route({ method: 'GET', path: '/api/v3/manualimport', tags: ['ManualImport'] })
  .input(
    z.object({
      folder: z.string().exactOptional(),
      downloadId: z.string().exactOptional(),
      movieId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      filterExistingFiles: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(z.array(ManualImportResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Manualimport = os
  .route({ method: 'POST', path: '/api/v3/manualimport', tags: ['ManualImport'] })
  .input(z.array(ManualImportReprocessResourceSchema))
  .output(z.array(ManualImportReprocessResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MediacoverMovieIdFilename = os
  .route({ method: 'GET', path: '/api/v3/mediacover/{movieId}/{filename}', tags: ['MediaCover'] })
  .input(
    z.object({
      movieId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      filename: z.string().regex(/(.+)\.(jpg|png|gif)/),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(MediaManagementConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ConfigMediamanagementId = os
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
  .output(MediaManagementConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Metadata = os
  .route({ method: 'GET', path: '/api/v3/metadata', tags: ['Metadata'] })
  .output(z.array(MetadataResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Metadata = os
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
  .output(MetadataResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MetadataId = os
  .route({ method: 'GET', path: '/api/v3/metadata/{id}', tags: ['Metadata'] })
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

export const putApiV3MetadataId = os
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
  .output(MetadataResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3MetadataId = os
  .route({ method: 'DELETE', path: '/api/v3/metadata/{id}', tags: ['Metadata'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MetadataSchema = os
  .route({ method: 'GET', path: '/api/v3/metadata/schema', tags: ['Metadata'] })
  .output(z.array(MetadataResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3MetadataTest = os
  .route({ method: 'POST', path: '/api/v3/metadata/test', tags: ['Metadata'], successStatus: 204 })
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

export const postApiV3MetadataTestall = os
  .route({ method: 'POST', path: '/api/v3/metadata/testall', tags: ['Metadata'] })
  .output(z.array(ProviderTestAllResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3MetadataActionName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigMetadata = os
  .route({ method: 'GET', path: '/api/v3/config/metadata', tags: ['MetadataConfig'] })
  .output(MetadataConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigMetadataId = os
  .route({ method: 'GET', path: '/api/v3/config/metadata/{id}', tags: ['MetadataConfig'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(MetadataConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ConfigMetadataId = os
  .route({
    method: 'PUT',
    path: '/api/v3/config/metadata/{id}',
    tags: ['MetadataConfig'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ id: z.string(), certificationCountry: TMDbCountryCodeSchema.exactOptional() }))
  .output(MetadataConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3WantedMissing = os
  .route({ method: 'GET', path: '/api/v3/wanted/missing', tags: ['Missing'] })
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
      monitored: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(MovieResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Movie = os
  .route({ method: 'GET', path: '/api/v3/movie', tags: ['Movie'] })
  .input(
    z.object({
      tmdbId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      excludeLocalCovers: z.stringbool().default(false).exactOptional(),
      languageId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(MovieResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Movie = os
  .route({ method: 'POST', path: '/api/v3/movie', tags: ['Movie'], successStatus: 201 })
  .input(MovieResourceSchema)
  .output(MovieResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MovieId = os
  .route({ method: 'GET', path: '/api/v3/movie/{id}', tags: ['Movie'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(MovieResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3MovieId = os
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
  .output(MovieResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3MovieId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3MovieEditor = os
  .route({ method: 'PUT', path: '/api/v3/movie/editor', tags: ['MovieEditor'] })
  .input(MovieEditorResourceSchema)
  .output(z.array(MovieResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3MovieEditor = os
  .route({ method: 'DELETE', path: '/api/v3/movie/editor', tags: ['MovieEditor'] })
  .input(MovieEditorResourceSchema)
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Moviefile = os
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
  .output(z.array(MovieFileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MoviefileId = os
  .route({ method: 'GET', path: '/api/v3/moviefile/{id}', tags: ['MovieFile'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(MovieFileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3MoviefileId = os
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
  .output(MovieFileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3MoviefileId = os
  .route({ method: 'DELETE', path: '/api/v3/moviefile/{id}', tags: ['MovieFile'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3MoviefileEditor = os
  .route({ method: 'PUT', path: '/api/v3/moviefile/editor', tags: ['MovieFile'], deprecated: true })
  .input(MovieFileListResourceSchema)
  .output(z.array(MovieFileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3MoviefileBulk = os
  .route({ method: 'PUT', path: '/api/v3/moviefile/bulk', tags: ['MovieFile'] })
  .input(z.array(MovieFileResourceSchema))
  .output(z.array(MovieFileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3MoviefileBulk = os
  .route({ method: 'DELETE', path: '/api/v3/moviefile/bulk', tags: ['MovieFile'] })
  .input(MovieFileListResourceSchema)
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MovieIdFolder = os
  .route({ method: 'GET', path: '/api/v3/movie/{id}/folder', tags: ['MovieFolder'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(MovieFolderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3MovieImport = os
  .route({ method: 'POST', path: '/api/v3/movie/import', tags: ['MovieImport'] })
  .input(z.array(MovieResourceSchema))
  .output(z.array(MovieResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MovieLookupTmdb = os
  .route({ method: 'GET', path: '/api/v3/movie/lookup/tmdb', tags: ['MovieLookup'] })
  .input(
    z.object({
      tmdbId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(MovieResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MovieLookupImdb = os
  .route({ method: 'GET', path: '/api/v3/movie/lookup/imdb', tags: ['MovieLookup'] })
  .input(z.object({ imdbId: z.string().exactOptional() }))
  .output(MovieResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MovieLookup = os
  .route({ method: 'GET', path: '/api/v3/movie/lookup', tags: ['MovieLookup'] })
  .input(z.object({ term: z.string().exactOptional() }))
  .output(z.array(MovieResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigNaming = os
  .route({ method: 'GET', path: '/api/v3/config/naming', tags: ['NamingConfig'] })
  .output(NamingConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigNamingId = os
  .route({ method: 'GET', path: '/api/v3/config/naming/{id}', tags: ['NamingConfig'] })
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

export const putApiV3ConfigNamingId = os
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
  .output(NamingConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigNamingExamples = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      resourceName: z.string().exactOptional(),
    }),
  )
  .output(NamingExampleResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Notification = os
  .route({ method: 'GET', path: '/api/v3/notification', tags: ['Notification'] })
  .output(z.array(NotificationResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Notification = os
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
  .output(NotificationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3NotificationId = os
  .route({ method: 'GET', path: '/api/v3/notification/{id}', tags: ['Notification'] })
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

export const putApiV3NotificationId = os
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
  .output(NotificationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3NotificationId = os
  .route({ method: 'DELETE', path: '/api/v3/notification/{id}', tags: ['Notification'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3NotificationSchema = os
  .route({ method: 'GET', path: '/api/v3/notification/schema', tags: ['Notification'] })
  .output(z.array(NotificationResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3NotificationTest = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3NotificationTestall = os
  .route({ method: 'POST', path: '/api/v3/notification/testall', tags: ['Notification'] })
  .output(z.array(ProviderTestAllResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3NotificationActionName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Parse = os
  .route({ method: 'GET', path: '/api/v3/parse', tags: ['Parse'] })
  .input(z.object({ title: z.string().exactOptional() }))
  .output(ParseResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3QualitydefinitionId = os
  .route({ method: 'GET', path: '/api/v3/qualitydefinition/{id}', tags: ['QualityDefinition'] })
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

export const putApiV3QualitydefinitionId = os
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
  .output(QualityDefinitionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Qualitydefinition = os
  .route({ method: 'GET', path: '/api/v3/qualitydefinition', tags: ['QualityDefinition'] })
  .output(z.array(QualityDefinitionResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3QualitydefinitionUpdate = os
  .route({ method: 'PUT', path: '/api/v3/qualitydefinition/update', tags: ['QualityDefinition'] })
  .input(z.array(QualityDefinitionResourceSchema))
  .output(z.array(QualityDefinitionResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3QualitydefinitionLimits = os
  .route({ method: 'GET', path: '/api/v3/qualitydefinition/limits', tags: ['QualityDefinition'] })
  .output(QualityDefinitionLimitsResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Qualityprofile = os
  .route({ method: 'GET', path: '/api/v3/qualityprofile', tags: ['QualityProfile'] })
  .output(z.array(QualityProfileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Qualityprofile = os
  .route({
    method: 'POST',
    path: '/api/v3/qualityprofile',
    tags: ['QualityProfile'],
    successStatus: 201,
  })
  .input(QualityProfileResourceSchema)
  .output(QualityProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3QualityprofileId = os
  .route({ method: 'GET', path: '/api/v3/qualityprofile/{id}', tags: ['QualityProfile'] })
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

export const putApiV3QualityprofileId = os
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
  .output(QualityProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3QualityprofileId = os
  .route({ method: 'DELETE', path: '/api/v3/qualityprofile/{id}', tags: ['QualityProfile'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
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

export const deleteApiV3QueueBulk = os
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
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Queue = os
  .route({ method: 'GET', path: '/api/v3/queue', tags: ['Queue'] })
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
  .output(QueueResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3QueueGrabId = os
  .route({ method: 'POST', path: '/api/v3/queue/grab/{id}', tags: ['QueueAction'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3QueueGrabBulk = os
  .route({ method: 'POST', path: '/api/v3/queue/grab/bulk', tags: ['QueueAction'] })
  .input(QueueBulkResourceSchema)
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3QueueDetails = os
  .route({ method: 'GET', path: '/api/v3/queue/details', tags: ['QueueDetails'] })
  .input(
    z.object({
      movieId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      includeMovie: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.array(QueueResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3QueueStatus = os
  .route({ method: 'GET', path: '/api/v3/queue/status', tags: ['QueueStatus'] })
  .output(QueueStatusResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Release = os
  .route({ method: 'GET', path: '/api/v3/release', tags: ['Release'] })
  .input(
    z.object({
      movieId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ReleaseResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Release = os
  .route({ method: 'POST', path: '/api/v3/release', tags: ['Release'] })
  .input(ReleaseResourceSchema)
  .output(ReleaseResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Releaseprofile = os
  .route({ method: 'GET', path: '/api/v3/releaseprofile', tags: ['ReleaseProfile'] })
  .output(z.array(ReleaseProfileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Releaseprofile = os
  .route({
    method: 'POST',
    path: '/api/v3/releaseprofile',
    tags: ['ReleaseProfile'],
    successStatus: 201,
  })
  .input(ReleaseProfileResourceSchema)
  .output(ReleaseProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ReleaseprofileId = os
  .route({ method: 'GET', path: '/api/v3/releaseprofile/{id}', tags: ['ReleaseProfile'] })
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

export const putApiV3ReleaseprofileId = os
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
  .output(ReleaseProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3ReleaseprofileId = os
  .route({ method: 'DELETE', path: '/api/v3/releaseprofile/{id}', tags: ['ReleaseProfile'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3ReleasePush = os
  .route({ method: 'POST', path: '/api/v3/release/push', tags: ['ReleasePush'] })
  .input(ReleaseResourceSchema)
  .output(z.array(ReleaseResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Remotepathmapping = os
  .route({ method: 'GET', path: '/api/v3/remotepathmapping', tags: ['RemotePathMapping'] })
  .output(z.array(RemotePathMappingResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Remotepathmapping = os
  .route({
    method: 'POST',
    path: '/api/v3/remotepathmapping',
    tags: ['RemotePathMapping'],
    successStatus: 201,
  })
  .input(RemotePathMappingResourceSchema)
  .output(RemotePathMappingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3RemotepathmappingId = os
  .route({ method: 'GET', path: '/api/v3/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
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

export const putApiV3RemotepathmappingId = os
  .route({ method: 'PUT', path: '/api/v3/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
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

export const deleteApiV3RemotepathmappingId = os
  .route({ method: 'DELETE', path: '/api/v3/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Rename = os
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
  .output(z.array(RenameMovieResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Rootfolder = os
  .route({ method: 'GET', path: '/api/v3/rootfolder', tags: ['RootFolder'] })
  .output(z.array(RootFolderResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Rootfolder = os
  .route({ method: 'POST', path: '/api/v3/rootfolder', tags: ['RootFolder'], successStatus: 201 })
  .input(RootFolderResourceSchema)
  .output(RootFolderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3RootfolderId = os
  .route({ method: 'GET', path: '/api/v3/rootfolder/{id}', tags: ['RootFolder'] })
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

export const deleteApiV3RootfolderId = os
  .route({ method: 'DELETE', path: '/api/v3/rootfolder/{id}', tags: ['RootFolder'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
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
  .output(z.record(z.string(), z.array(z.string())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3SystemShutdown = os
  .route({ method: 'POST', path: '/api/v3/system/shutdown', tags: ['System'] })
  .output(SystemShutdownResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3SystemRestart = os
  .route({ method: 'POST', path: '/api/v3/system/restart', tags: ['System'] })
  .output(SystemRestartResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Tag = os
  .route({ method: 'GET', path: '/api/v3/tag', tags: ['Tag'] })
  .output(z.array(TagResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Tag = os
  .route({ method: 'POST', path: '/api/v3/tag', tags: ['Tag'], successStatus: 201 })
  .input(TagResourceSchema)
  .output(TagResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3TagId = os
  .route({ method: 'GET', path: '/api/v3/tag/{id}', tags: ['Tag'] })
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

export const putApiV3TagId = os
  .route({
    method: 'PUT',
    path: '/api/v3/tag/{id}',
    tags: ['Tag'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ id: z.string(), label: z.string().nullable().exactOptional() }))
  .output(TagResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3TagId = os
  .route({ method: 'DELETE', path: '/api/v3/tag/{id}', tags: ['Tag'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3TagDetail = os
  .route({ method: 'GET', path: '/api/v3/tag/detail', tags: ['TagDetails'] })
  .output(z.array(TagDetailsResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3TagDetailId = os
  .route({ method: 'GET', path: '/api/v3/tag/detail/{id}', tags: ['TagDetails'] })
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

export const getApiV3SystemTask = os
  .route({ method: 'GET', path: '/api/v3/system/task', tags: ['Task'] })
  .output(z.array(TaskResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3SystemTaskId = os
  .route({ method: 'GET', path: '/api/v3/system/task/{id}', tags: ['Task'] })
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

export const getApiV3ConfigUiId = os
  .route({ method: 'GET', path: '/api/v3/config/ui/{id}', tags: ['UiConfig'] })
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

export const putApiV3ConfigUiId = os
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
  .output(UiConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigUi = os
  .route({ method: 'GET', path: '/api/v3/config/ui', tags: ['UiConfig'] })
  .output(UiConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Update = os
  .route({ method: 'GET', path: '/api/v3/update', tags: ['Update'] })
  .output(z.array(UpdateResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LogFileUpdate = os
  .route({ method: 'GET', path: '/api/v3/log/file/update', tags: ['UpdateLogFile'] })
  .output(z.array(LogFileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LogFileUpdateFilename = os
  .route({ method: 'GET', path: '/api/v3/log/file/update/{filename}', tags: ['UpdateLogFile'] })
  .input(z.object({ filename: z.string().regex(/[-.a-zA-Z0-9]+?\.txt/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
