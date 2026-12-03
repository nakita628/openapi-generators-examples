import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'movieId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'movieMetadataId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(AlternativeTitleResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AlttitleId = os
  .route({ method: 'GET', path: '/api/v3/alttitle/{id}', tags: ['AlternativeTitle'] })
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
  .output(AlternativeTitleResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi = os
  .route({ method: 'GET', path: '/api', tags: ['ApiInfo'] })
  .output(ApiInfoResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Autotagging = os
  .route({ method: 'GET', path: '/api/v3/autotagging', tags: ['AutoTagging'] })
  .output(type(AutoTaggingResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Autotagging = os
  .route({ method: 'POST', path: '/api/v3/autotagging', tags: ['AutoTagging'], successStatus: 201 })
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
  .route({
    method: 'PUT',
    path: '/api/v3/autotagging/{id}',
    tags: ['AutoTagging'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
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
  .output(type(AutoTaggingSpecificationSchemaSchema).array())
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
  .output(type('unknown'))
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
  .output(BackupRestoreResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3SystemBackupRestoreUpload = os
  .route({ method: 'POST', path: '/api/v3/system/backup/restore/upload', tags: ['Backup'] })
  .output(BackupRestoreResourceSchema)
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
      'movieIds?': type('unknown').pipe(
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

export const getApiV3BlocklistMovie = os
  .route({ method: 'GET', path: '/api/v3/blocklist/movie', tags: ['Blocklist'] })
  .input(
    type({
      'movieId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(BlocklistResourceSchema).array())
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
  .output(type('unknown'))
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
      'tags?': type('string'),
    }),
  )
  .output(type(MovieResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Collection = os
  .route({ method: 'GET', path: '/api/v3/collection', tags: ['Collection'] })
  .input(
    type({
      'tmdbId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(CollectionResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3Collection = os
  .route({ method: 'PUT', path: '/api/v3/collection', tags: ['Collection'] })
  .input(CollectionUpdateResourceSchema)
  .output(type(CollectionResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3CollectionId = os
  .route({ method: 'GET', path: '/api/v3/collection/{id}', tags: ['Collection'] })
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
    type({
      id: type('string'),
      'title?': type('string | null'),
      'sortTitle?': type('string | null'),
      'tmdbId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'images?': type(type(MediaCoverSchema).array()).or('null'),
      'overview?': type('string | null'),
      'monitored?': type('boolean'),
      'rootFolderPath?': type('string | null'),
      'qualityProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'searchOnAdd?': type('boolean'),
      'minimumAvailability?': MovieStatusTypeSchema,
      'movies?': type(type(CollectionMovieResourceSchema).array()).or('null'),
      'missingMovies?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
    }),
  )
  .output(CollectionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Command = os
  .route({ method: 'GET', path: '/api/v3/command', tags: ['Command'] })
  .output(type(CommandResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Command = os
  .route({ method: 'POST', path: '/api/v3/command', tags: ['Command'], successStatus: 201 })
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

export const getApiV3Credit = os
  .route({ method: 'GET', path: '/api/v3/credit', tags: ['Credit'] })
  .input(
    type({
      'movieId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'movieMetadataId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(CreditResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3CreditId = os
  .route({ method: 'GET', path: '/api/v3/credit/{id}', tags: ['Credit'] })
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
  .output(CreditResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Customfilter = os
  .route({ method: 'GET', path: '/api/v3/customfilter', tags: ['CustomFilter'] })
  .output(type(CustomFilterResourceSchema).array())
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
  .route({
    method: 'PUT',
    path: '/api/v3/customfilter/{id}',
    tags: ['CustomFilter'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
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
  .route({
    method: 'PUT',
    path: '/api/v3/customformat/{id}',
    tags: ['CustomFormat'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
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
  .output(type(CustomFormatResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3CustomformatBulk = os
  .route({ method: 'DELETE', path: '/api/v3/customformat/bulk', tags: ['CustomFormat'] })
  .input(CustomFormatBulkResourceSchema)
  .output(type('unknown'))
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
      'monitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(MovieResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Delayprofile = os
  .route({ method: 'GET', path: '/api/v3/delayprofile', tags: ['DelayProfile'] })
  .output(type(DelayProfileResourceSchema).array())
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
  .route({
    method: 'PUT',
    path: '/api/v3/delayprofile/{id}',
    tags: ['DelayProfile'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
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
  .route({
    method: 'POST',
    path: '/api/v3/downloadclient',
    tags: ['DownloadClient'],
    successStatus: 201,
  })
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
  .route({
    method: 'PUT',
    path: '/api/v3/downloadclient/{id}',
    tags: ['DownloadClient'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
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
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3DownloadclientBulk = os
  .route({ method: 'PUT', path: '/api/v3/downloadclient/bulk', tags: ['DownloadClient'] })
  .input(DownloadClientBulkResourceSchema)
  .output(type(DownloadClientResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3DownloadclientBulk = os
  .route({ method: 'DELETE', path: '/api/v3/downloadclient/bulk', tags: ['DownloadClient'] })
  .input(DownloadClientBulkResourceSchema)
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3DownloadclientSchema = os
  .route({ method: 'GET', path: '/api/v3/downloadclient/schema', tags: ['DownloadClient'] })
  .output(type(DownloadClientResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3DownloadclientTest = os
  .route({
    method: 'POST',
    path: '/api/v3/downloadclient/test',
    tags: ['DownloadClient'],
    successStatus: 204,
  })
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
  .output(type(ProviderTestAllResultSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3DownloadclientActionName = os
  .route({
    method: 'POST',
    path: '/api/v3/downloadclient/action/{name}',
    tags: ['DownloadClient'],
    successStatus: 201,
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
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    type({
      id: type('string'),
      'downloadClientWorkingFolders?': type('string | null'),
      'enableCompletedDownloadHandling?': type('boolean'),
      'checkForFinishedDownloadInterval?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'autoRedownloadFailed?': type('boolean'),
      'autoRedownloadFailedFromInteractiveSearch?': type('boolean'),
    }),
  )
  .output(DownloadClientConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Extrafile = os
  .route({ method: 'GET', path: '/api/v3/extrafile', tags: ['ExtraFile'] })
  .input(
    type({
      'movieId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(ExtraFileResourceSchema).array())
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
  .output(FileSystemResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3FilesystemType = os
  .route({ method: 'GET', path: '/api/v3/filesystem/type', tags: ['FileSystem'] })
  .input(type({ 'path?': type('string') }))
  .output(FileSystemTypeResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3FilesystemMediafiles = os
  .route({ method: 'GET', path: '/api/v3/filesystem/mediafiles', tags: ['FileSystem'] })
  .input(type({ 'path?': type('string') }))
  .output(type(FileSystemMediaFileResourceSchema).array())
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
      'includeMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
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
      'downloadId?': type('string'),
      'movieIds?': type('unknown').pipe(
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
      'eventType?': MovieHistoryEventTypeSchema,
      'includeMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(HistoryResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3HistoryMovie = os
  .route({ method: 'GET', path: '/api/v3/history/movie', tags: ['History'] })
  .input(
    type({
      'movieId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'eventType?': MovieHistoryEventTypeSchema,
      'includeMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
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
  .output(type('unknown'))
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
  .route({
    method: 'PUT',
    path: '/api/v3/config/host/{id}',
    tags: ['HostConfig'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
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
  .route({ method: 'POST', path: '/api/v3/importlist', tags: ['ImportList'], successStatus: 201 })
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
      'enabled?': type('boolean'),
      'enableAuto?': type('boolean'),
      'monitor?': MonitorTypesSchema,
      'rootFolderPath?': type('string | null'),
      'qualityProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'searchOnAdd?': type('boolean'),
      'minimumAvailability?': MovieStatusTypeSchema,
      'listType?': ImportListTypeSchema,
      'listOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minRefreshInterval?': type('string'),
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
  .route({
    method: 'PUT',
    path: '/api/v3/importlist/{id}',
    tags: ['ImportList'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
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
      'enabled?': type('boolean'),
      'enableAuto?': type('boolean'),
      'monitor?': MonitorTypesSchema,
      'rootFolderPath?': type('string | null'),
      'qualityProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'searchOnAdd?': type('boolean'),
      'minimumAvailability?': MovieStatusTypeSchema,
      'listType?': ImportListTypeSchema,
      'listOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minRefreshInterval?': type('string'),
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
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ImportlistBulk = os
  .route({ method: 'PUT', path: '/api/v3/importlist/bulk', tags: ['ImportList'] })
  .input(ImportListBulkResourceSchema)
  .output(type(ImportListResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3ImportlistBulk = os
  .route({ method: 'DELETE', path: '/api/v3/importlist/bulk', tags: ['ImportList'] })
  .input(ImportListBulkResourceSchema)
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ImportlistSchema = os
  .route({ method: 'GET', path: '/api/v3/importlist/schema', tags: ['ImportList'] })
  .output(type(ImportListResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3ImportlistTest = os
  .route({
    method: 'POST',
    path: '/api/v3/importlist/test',
    tags: ['ImportList'],
    successStatus: 204,
  })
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
      'enabled?': type('boolean'),
      'enableAuto?': type('boolean'),
      'monitor?': MonitorTypesSchema,
      'rootFolderPath?': type('string | null'),
      'qualityProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'searchOnAdd?': type('boolean'),
      'minimumAvailability?': MovieStatusTypeSchema,
      'listType?': ImportListTypeSchema,
      'listOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minRefreshInterval?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3ImportlistTestall = os
  .route({ method: 'POST', path: '/api/v3/importlist/testall', tags: ['ImportList'] })
  .output(type(ProviderTestAllResultSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3ImportlistActionName = os
  .route({
    method: 'POST',
    path: '/api/v3/importlist/action/{name}',
    tags: ['ImportList'],
    successStatus: 201,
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
      'presets?': type(type(ImportListResourceSchema).array()).or('null'),
      'enabled?': type('boolean'),
      'enableAuto?': type('boolean'),
      'monitor?': MonitorTypesSchema,
      'rootFolderPath?': type('string | null'),
      'qualityProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'searchOnAdd?': type('boolean'),
      'minimumAvailability?': MovieStatusTypeSchema,
      'listType?': ImportListTypeSchema,
      'listOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minRefreshInterval?': type('string'),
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
  .route({
    method: 'PUT',
    path: '/api/v3/config/importlist/{id}',
    tags: ['ImportListConfig'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(type({ id: type('string'), 'listSyncLevel?': type('string | null') }))
  .output(ImportListConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Exclusions = os
  .route({
    method: 'GET',
    path: '/api/v3/exclusions',
    tags: ['ImportListExclusion'],
    deprecated: true,
  })
  .output(type(ImportListExclusionResourceSchema).array())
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

export const getApiV3ExclusionsId = os
  .route({ method: 'GET', path: '/api/v3/exclusions/{id}', tags: ['ImportListExclusion'] })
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

export const putApiV3ExclusionsId = os
  .route({
    method: 'PUT',
    path: '/api/v3/exclusions/{id}',
    tags: ['ImportListExclusion'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    type({
      id: type('string'),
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
      'presets?': type(type(ImportListExclusionResourceSchema).array()).or('null'),
      'tmdbId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'movieTitle?': type('string | null'),
      'movieYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(ImportListExclusionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3ExclusionsId = os
  .route({ method: 'DELETE', path: '/api/v3/exclusions/{id}', tags: ['ImportListExclusion'] })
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

export const postApiV3ExclusionsBulk = os
  .route({ method: 'POST', path: '/api/v3/exclusions/bulk', tags: ['ImportListExclusion'] })
  .input(type(ImportListExclusionResourceSchema).array())
  .output(type(ImportListExclusionResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3ExclusionsBulk = os
  .route({ method: 'DELETE', path: '/api/v3/exclusions/bulk', tags: ['ImportListExclusion'] })
  .input(ImportListExclusionBulkResourceSchema)
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ImportlistMovie = os
  .route({ method: 'GET', path: '/api/v3/importlist/movie', tags: ['ImportListMovies'] })
  .input(
    type({
      'includeRecommendations?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeTrending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includePopular?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(ImportListMoviesResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3ImportlistMovie = os
  .route({ method: 'POST', path: '/api/v3/importlist/movie', tags: ['ImportListMovies'] })
  .input(type(MovieResourceSchema).array())
  .output(type(MovieResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Indexer = os
  .route({ method: 'GET', path: '/api/v3/indexer', tags: ['Indexer'] })
  .output(type(IndexerResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Indexer = os
  .route({ method: 'POST', path: '/api/v3/indexer', tags: ['Indexer'], successStatus: 201 })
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
  .route({
    method: 'PUT',
    path: '/api/v3/indexer/{id}',
    tags: ['Indexer'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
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
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3IndexerBulk = os
  .route({ method: 'PUT', path: '/api/v3/indexer/bulk', tags: ['Indexer'] })
  .input(IndexerBulkResourceSchema)
  .output(type(IndexerResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3IndexerBulk = os
  .route({ method: 'DELETE', path: '/api/v3/indexer/bulk', tags: ['Indexer'] })
  .input(IndexerBulkResourceSchema)
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3IndexerSchema = os
  .route({ method: 'GET', path: '/api/v3/indexer/schema', tags: ['Indexer'] })
  .output(type(IndexerResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3IndexerTest = os
  .route({ method: 'POST', path: '/api/v3/indexer/test', tags: ['Indexer'], successStatus: 204 })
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
      'downloadClientId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3IndexerTestall = os
  .route({ method: 'POST', path: '/api/v3/indexer/testall', tags: ['Indexer'] })
  .output(type(ProviderTestAllResultSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3IndexerActionName = os
  .route({
    method: 'POST',
    path: '/api/v3/indexer/action/{name}',
    tags: ['Indexer'],
    successStatus: 201,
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
      'presets?': type(type(IndexerResourceSchema).array()).or('null'),
      'enableRss?': type('boolean'),
      'enableAutomaticSearch?': type('boolean'),
      'enableInteractiveSearch?': type('boolean'),
      'supportsRss?': type('boolean'),
      'supportsSearch?': type('boolean'),
      'protocol?': DownloadProtocolSchema,
      'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .route({
    method: 'PUT',
    path: '/api/v3/config/indexer/{id}',
    tags: ['IndexerConfig'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    type({
      id: type('string'),
      'minimumAge?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maximumSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'retention?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'rssSyncInterval?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'preferIndexerFlags?': type('boolean'),
      'availabilityDelay?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'allowHardcodedSubs?': type('boolean'),
      'whitelistedHardcodedSubs?': type('string | null'),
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
      'movieId?': type('string')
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
  .output(type(ManualImportReprocessResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MediacoverMovieIdFilename = os
  .route({ method: 'GET', path: '/api/v3/mediacover/{movieId}/{filename}', tags: ['MediaCover'] })
  .input(
    type({
      movieId: type('string')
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
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    type({
      id: type('string'),
      'autoUnmonitorPreviouslyDownloadedMovies?': type('boolean'),
      'recycleBin?': type('string | null'),
      'recycleBinCleanupDays?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'downloadPropersAndRepacks?': ProperDownloadTypesSchema,
      'createEmptyMovieFolders?': type('boolean'),
      'deleteEmptyFolders?': type('boolean'),
      'fileDate?': FileDateTypeSchema,
      'rescanAfterRefresh?': RescanAfterRefreshTypeSchema,
      'autoRenameFolders?': type('boolean'),
      'pathsDefaultStatic?': type('boolean'),
      'setPermissionsLinux?': type('boolean'),
      'chmodFolder?': type('string | null'),
      'chownGroup?': type('string | null'),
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
    }),
  )
  .output(MediaManagementConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Metadata = os
  .route({ method: 'GET', path: '/api/v3/metadata', tags: ['Metadata'] })
  .output(type(MetadataResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Metadata = os
  .route({ method: 'POST', path: '/api/v3/metadata', tags: ['Metadata'], successStatus: 201 })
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
  .route({
    method: 'PUT',
    path: '/api/v3/metadata/{id}',
    tags: ['Metadata'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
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
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MetadataSchema = os
  .route({ method: 'GET', path: '/api/v3/metadata/schema', tags: ['Metadata'] })
  .output(type(MetadataResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3MetadataTest = os
  .route({ method: 'POST', path: '/api/v3/metadata/test', tags: ['Metadata'], successStatus: 204 })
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
  .output(type(ProviderTestAllResultSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3MetadataActionName = os
  .route({
    method: 'POST',
    path: '/api/v3/metadata/action/{name}',
    tags: ['Metadata'],
    successStatus: 201,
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
      'presets?': type(type(MetadataResourceSchema).array()).or('null'),
      'enable?': type('boolean'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ id: type('string'), 'certificationCountry?': TMDbCountryCodeSchema }))
  .output(MetadataConfigResourceSchema)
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
      'monitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(MovieResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Movie = os
  .route({ method: 'GET', path: '/api/v3/movie', tags: ['Movie'] })
  .input(
    type({
      'tmdbId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'excludeLocalCovers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'languageId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(MovieResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Movie = os
  .route({ method: 'POST', path: '/api/v3/movie', tags: ['Movie'], successStatus: 201 })
  .input(MovieResourceSchema)
  .output(MovieResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MovieId = os
  .route({ method: 'GET', path: '/api/v3/movie/{id}', tags: ['Movie'] })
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
    type({
      id: type('string'),
      'moveFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'title?': type('string | null'),
      'originalTitle?': type('string | null'),
      'originalLanguage?': LanguageSchema,
      'alternateTitles?': type(type(AlternativeTitleResourceSchema).array()).or('null'),
      'secondaryYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
      'secondaryYearSourceId?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'sortTitle?': type('string | null'),
      'sizeOnDisk?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).or('null'),
      'status?': MovieStatusTypeSchema,
      'overview?': type('string | null'),
      'inCinemas?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'physicalRelease?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'digitalRelease?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'releaseDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'physicalReleaseNote?': type('string | null'),
      'images?': type(type(MediaCoverSchema).array()).or('null'),
      'website?': type('string | null'),
      'remotePoster?': type('string | null'),
      'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'youTubeTrailerId?': type('string | null'),
      'studio?': type('string | null'),
      'path?': type('string | null'),
      'qualityProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'hasFile?': type('boolean | null'),
      'movieFileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'monitored?': type('boolean'),
      'minimumAvailability?': MovieStatusTypeSchema,
      'isAvailable?': type('boolean'),
      'folderName?': type('string | null'),
      'runtime?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cleanTitle?': type('string | null'),
      'imdbId?': type('string | null'),
      'tmdbId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'titleSlug?': type('string | null'),
      'rootFolderPath?': type('string | null'),
      'folder?': type('string | null'),
      'certification?': type('string | null'),
      'genres?': type('string[] | null'),
      'keywords?': type('string[] | null'),
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'added?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'addOptions?': AddMovieOptionsSchema,
      'ratings?': RatingsSchema,
      'movieFile?': MovieFileResourceSchema,
      'collection?': MovieCollectionResourceSchema,
      'popularity?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'lastSearchTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'statistics?': MovieStatisticsResourceSchema,
    }),
  )
  .output(MovieResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3MovieId = os
  .route({ method: 'DELETE', path: '/api/v3/movie/{id}', tags: ['Movie'] })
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
      'addImportExclusion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3MovieEditor = os
  .route({ method: 'PUT', path: '/api/v3/movie/editor', tags: ['MovieEditor'] })
  .input(MovieEditorResourceSchema)
  .output(type(MovieResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3MovieEditor = os
  .route({ method: 'DELETE', path: '/api/v3/movie/editor', tags: ['MovieEditor'] })
  .input(MovieEditorResourceSchema)
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Moviefile = os
  .route({ method: 'GET', path: '/api/v3/moviefile', tags: ['MovieFile'] })
  .input(
    type({
      'movieId?': type('unknown').pipe(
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
      'movieFileIds?': type('unknown').pipe(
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
  .output(type(MovieFileResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MoviefileId = os
  .route({ method: 'GET', path: '/api/v3/moviefile/{id}', tags: ['MovieFile'] })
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
    type({
      id: type('string'),
      'movieId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      'edition?': type('string | null'),
      'languages?': type(type(LanguageSchema).array()).or('null'),
      'quality?': QualityModelSchema,
      'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
      'customFormatScore?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ),
      'indexerFlags?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
      'mediaInfo?': MediaInfoResourceSchema,
      'originalFilePath?': type('string | null'),
      'qualityCutoffNotMet?': type('boolean'),
    }),
  )
  .output(MovieFileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3MoviefileId = os
  .route({ method: 'DELETE', path: '/api/v3/moviefile/{id}', tags: ['MovieFile'] })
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

export const putApiV3MoviefileEditor = os
  .route({ method: 'PUT', path: '/api/v3/moviefile/editor', tags: ['MovieFile'], deprecated: true })
  .input(MovieFileListResourceSchema)
  .output(type(MovieFileResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3MoviefileBulk = os
  .route({ method: 'PUT', path: '/api/v3/moviefile/bulk', tags: ['MovieFile'] })
  .input(type(MovieFileResourceSchema).array())
  .output(type(MovieFileResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3MoviefileBulk = os
  .route({ method: 'DELETE', path: '/api/v3/moviefile/bulk', tags: ['MovieFile'] })
  .input(MovieFileListResourceSchema)
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MovieIdFolder = os
  .route({ method: 'GET', path: '/api/v3/movie/{id}/folder', tags: ['MovieFolder'] })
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
  .output(MovieFolderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3MovieImport = os
  .route({ method: 'POST', path: '/api/v3/movie/import', tags: ['MovieImport'] })
  .input(type(MovieResourceSchema).array())
  .output(type(MovieResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MovieLookupTmdb = os
  .route({ method: 'GET', path: '/api/v3/movie/lookup/tmdb', tags: ['MovieLookup'] })
  .input(
    type({
      'tmdbId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(MovieResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MovieLookupImdb = os
  .route({ method: 'GET', path: '/api/v3/movie/lookup/imdb', tags: ['MovieLookup'] })
  .input(type({ 'imdbId?': type('string') }))
  .output(MovieResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MovieLookup = os
  .route({ method: 'GET', path: '/api/v3/movie/lookup', tags: ['MovieLookup'] })
  .input(type({ 'term?': type('string') }))
  .output(type(MovieResourceSchema).array())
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
  .route({
    method: 'PUT',
    path: '/api/v3/config/naming/{id}',
    tags: ['NamingConfig'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    type({
      id: type('string'),
      'renameMovies?': type('boolean'),
      'replaceIllegalCharacters?': type('boolean'),
      'colonReplacementFormat?': ColonReplacementFormatSchema,
      'standardMovieFormat?': type('string | null'),
      'movieFolderFormat?': type('string | null'),
    }),
  )
  .output(NamingConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigNamingExamples = os
  .route({ method: 'GET', path: '/api/v3/config/naming/examples', tags: ['NamingConfig'] })
  .input(
    type({
      'renameMovies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'replaceIllegalCharacters?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'colonReplacementFormat?': ColonReplacementFormatSchema,
      'standardMovieFormat?': type('string'),
      'movieFolderFormat?': type('string'),
      'id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'resourceName?': type('string'),
    }),
  )
  .output(NamingExampleResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Notification = os
  .route({ method: 'GET', path: '/api/v3/notification', tags: ['Notification'] })
  .output(type(NotificationResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Notification = os
  .route({
    method: 'POST',
    path: '/api/v3/notification',
    tags: ['Notification'],
    successStatus: 201,
  })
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
      'onRename?': type('boolean'),
      'onMovieAdded?': type('boolean'),
      'onMovieDelete?': type('boolean'),
      'onMovieFileDelete?': type('boolean'),
      'onMovieFileDeleteForUpgrade?': type('boolean'),
      'onHealthIssue?': type('boolean'),
      'includeHealthWarnings?': type('boolean'),
      'onHealthRestored?': type('boolean'),
      'onApplicationUpdate?': type('boolean'),
      'onManualInteractionRequired?': type('boolean'),
      'supportsOnGrab?': type('boolean'),
      'supportsOnDownload?': type('boolean'),
      'supportsOnUpgrade?': type('boolean'),
      'supportsOnRename?': type('boolean'),
      'supportsOnMovieAdded?': type('boolean'),
      'supportsOnMovieDelete?': type('boolean'),
      'supportsOnMovieFileDelete?': type('boolean'),
      'supportsOnMovieFileDeleteForUpgrade?': type('boolean'),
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
  .route({
    method: 'PUT',
    path: '/api/v3/notification/{id}',
    tags: ['Notification'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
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
      'onRename?': type('boolean'),
      'onMovieAdded?': type('boolean'),
      'onMovieDelete?': type('boolean'),
      'onMovieFileDelete?': type('boolean'),
      'onMovieFileDeleteForUpgrade?': type('boolean'),
      'onHealthIssue?': type('boolean'),
      'includeHealthWarnings?': type('boolean'),
      'onHealthRestored?': type('boolean'),
      'onApplicationUpdate?': type('boolean'),
      'onManualInteractionRequired?': type('boolean'),
      'supportsOnGrab?': type('boolean'),
      'supportsOnDownload?': type('boolean'),
      'supportsOnUpgrade?': type('boolean'),
      'supportsOnRename?': type('boolean'),
      'supportsOnMovieAdded?': type('boolean'),
      'supportsOnMovieDelete?': type('boolean'),
      'supportsOnMovieFileDelete?': type('boolean'),
      'supportsOnMovieFileDeleteForUpgrade?': type('boolean'),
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
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3NotificationSchema = os
  .route({ method: 'GET', path: '/api/v3/notification/schema', tags: ['Notification'] })
  .output(type(NotificationResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3NotificationTest = os
  .route({
    method: 'POST',
    path: '/api/v3/notification/test',
    tags: ['Notification'],
    successStatus: 204,
  })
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
      'onRename?': type('boolean'),
      'onMovieAdded?': type('boolean'),
      'onMovieDelete?': type('boolean'),
      'onMovieFileDelete?': type('boolean'),
      'onMovieFileDeleteForUpgrade?': type('boolean'),
      'onHealthIssue?': type('boolean'),
      'includeHealthWarnings?': type('boolean'),
      'onHealthRestored?': type('boolean'),
      'onApplicationUpdate?': type('boolean'),
      'onManualInteractionRequired?': type('boolean'),
      'supportsOnGrab?': type('boolean'),
      'supportsOnDownload?': type('boolean'),
      'supportsOnUpgrade?': type('boolean'),
      'supportsOnRename?': type('boolean'),
      'supportsOnMovieAdded?': type('boolean'),
      'supportsOnMovieDelete?': type('boolean'),
      'supportsOnMovieFileDelete?': type('boolean'),
      'supportsOnMovieFileDeleteForUpgrade?': type('boolean'),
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
  .output(type(ProviderTestAllResultSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3NotificationActionName = os
  .route({
    method: 'POST',
    path: '/api/v3/notification/action/{name}',
    tags: ['Notification'],
    successStatus: 201,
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
      'presets?': type(type(NotificationResourceSchema).array()).or('null'),
      'link?': type('string | null'),
      'onGrab?': type('boolean'),
      'onDownload?': type('boolean'),
      'onUpgrade?': type('boolean'),
      'onRename?': type('boolean'),
      'onMovieAdded?': type('boolean'),
      'onMovieDelete?': type('boolean'),
      'onMovieFileDelete?': type('boolean'),
      'onMovieFileDeleteForUpgrade?': type('boolean'),
      'onHealthIssue?': type('boolean'),
      'includeHealthWarnings?': type('boolean'),
      'onHealthRestored?': type('boolean'),
      'onApplicationUpdate?': type('boolean'),
      'onManualInteractionRequired?': type('boolean'),
      'supportsOnGrab?': type('boolean'),
      'supportsOnDownload?': type('boolean'),
      'supportsOnUpgrade?': type('boolean'),
      'supportsOnRename?': type('boolean'),
      'supportsOnMovieAdded?': type('boolean'),
      'supportsOnMovieDelete?': type('boolean'),
      'supportsOnMovieFileDelete?': type('boolean'),
      'supportsOnMovieFileDeleteForUpgrade?': type('boolean'),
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
  .input(type({ 'title?': type('string') }))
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
  .route({
    method: 'PUT',
    path: '/api/v3/qualitydefinition/{id}',
    tags: ['QualityDefinition'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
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
  .output(type(QualityDefinitionResourceSchema).array())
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
  .route({
    method: 'PUT',
    path: '/api/v3/qualityprofile/{id}',
    tags: ['QualityProfile'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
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
      'language?': LanguageSchema,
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
  .output(type('unknown'))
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
      'includeUnknownMovieItems?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'movieIds?': type('unknown').pipe(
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
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3QueueGrabBulk = os
  .route({ method: 'POST', path: '/api/v3/queue/grab/bulk', tags: ['QueueAction'] })
  .input(QueueBulkResourceSchema)
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3QueueDetails = os
  .route({ method: 'GET', path: '/api/v3/queue/details', tags: ['QueueDetails'] })
  .input(
    type({
      'movieId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'includeMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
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
      'movieId?': type('string')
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
  .output(ReleaseResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Releaseprofile = os
  .route({ method: 'GET', path: '/api/v3/releaseprofile', tags: ['ReleaseProfile'] })
  .output(type(ReleaseProfileResourceSchema).array())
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
  .route({
    method: 'PUT',
    path: '/api/v3/releaseprofile/{id}',
    tags: ['ReleaseProfile'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    type({
      id: type('string'),
      'name?': type('string | null'),
      'enabled?': type('boolean'),
      'required?': type('unknown'),
      'ignored?': type('unknown'),
      'indexerId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tags?': type(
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
  .route({ method: 'GET', path: '/api/v3/rename', tags: ['RenameMovie'] })
  .input(
    type({
      'movieId?': type('unknown').pipe(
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
  .output(type(RenameMovieResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Rootfolder = os
  .route({ method: 'GET', path: '/api/v3/rootfolder', tags: ['RootFolder'] })
  .output(type(RootFolderResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Rootfolder = os
  .route({ method: 'POST', path: '/api/v3/rootfolder', tags: ['RootFolder'], successStatus: 201 })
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

export const getApiV3SystemStatus = os
  .route({ method: 'GET', path: '/api/v3/system/status', tags: ['System'] })
  .output(SystemResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3SystemRoutes = os
  .route({ method: 'GET', path: '/api/v3/system/routes', tags: ['System'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3SystemRoutesDuplicate = os
  .route({ method: 'GET', path: '/api/v3/system/routes/duplicate', tags: ['System'] })
  .output(type({ '[string]': 'string[]' }))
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
  .output(type(TagResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Tag = os
  .route({ method: 'POST', path: '/api/v3/tag', tags: ['Tag'], successStatus: 201 })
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
  .route({
    method: 'PUT',
    path: '/api/v3/tag/{id}',
    tags: ['Tag'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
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
  .route({
    method: 'PUT',
    path: '/api/v3/config/ui/{id}',
    tags: ['UiConfig'],
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    type({
      id: type('string'),
      'firstDayOfWeek?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'calendarWeekColumnHeader?': type('string | null'),
      'movieRuntimeFormat?': MovieRuntimeFormatTypeSchema,
      'shortDateFormat?': type('string | null'),
      'longDateFormat?': type('string | null'),
      'timeFormat?': type('string | null'),
      'showRelativeDates?': type('boolean'),
      'enableColorImpairedMode?': type('boolean'),
      'movieInfoLanguage?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'uiLanguage?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'theme?': type('string | null'),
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
