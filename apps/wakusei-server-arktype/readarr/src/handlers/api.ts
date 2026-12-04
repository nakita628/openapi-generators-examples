import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddAuthorOptionsSchema,
  AddBookOptionsSchema,
  AllowFingerprintingSchema,
  ApiInfoResourceSchema,
  AuthenticationRequiredTypeSchema,
  AuthenticationTypeSchema,
  AuthorEditorResourceSchema,
  AuthorResourceSchema,
  AuthorStatisticsResourceSchema,
  AuthorStatusTypeSchema,
  BackupResourceSchema,
  BlocklistBulkResourceSchema,
  BlocklistResourcePagingResourceSchema,
  BookEditorResourceSchema,
  BookFileListResourceSchema,
  BookFileResourceSchema,
  BookResourcePagingResourceSchema,
  BookResourceSchema,
  BookSchema,
  BookStatisticsResourceSchema,
  BooksMonitoredResourceSchema,
  BookshelfResourceSchema,
  CertificateValidationTypeSchema,
  CommandResourceSchema,
  CustomFilterResourceSchema,
  CustomFormatResourceSchema,
  CustomFormatSpecificationSchemaSchema,
  DelayProfileResourceSchema,
  DevelopmentConfigResourceSchema,
  DiskSpaceResourceSchema,
  DownloadClientBulkResourceSchema,
  DownloadClientConfigResourceSchema,
  DownloadClientResourceSchema,
  DownloadProtocolSchema,
  EditionResourceSchema,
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
  LogFileResourceSchema,
  LogResourcePagingResourceSchema,
  ManualImportResourceSchema,
  ManualImportUpdateResourceSchema,
  MediaCoverSchema,
  MediaInfoResourceSchema,
  MediaManagementConfigResourceSchema,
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
  RenameBookResourceSchema,
  RescanAfterRefreshTypeSchema,
  RetagBookResourceSchema,
  RootFolderResourceSchema,
  SeriesResourceSchema,
  SortDirectionSchema,
  SystemResourceSchema,
  TagDetailsResourceSchema,
  TagResourceSchema,
  TaskResourceSchema,
  UiConfigResourceSchema,
  UpdateMechanismSchema,
  UpdateResourceSchema,
  WriteAudioTagsTypeSchema,
  WriteBookTagsTypeSchema,
} from '../components'

export const getApi = os
  .route({ method: 'GET', path: '/api', tags: ['ApiInfo'] })
  .output(ApiInfoResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Author = os
  .route({ method: 'GET', path: '/api/v1/author', tags: ['Author'] })
  .output(type(AuthorResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Author = os
  .route({ method: 'POST', path: '/api/v1/author', tags: ['Author'] })
  .input(AuthorResourceSchema)
  .output(AuthorResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AuthorId = os
  .route({ method: 'GET', path: '/api/v1/author/{id}', tags: ['Author'] })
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
  .output(AuthorResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AuthorId = os
  .route({ method: 'PUT', path: '/api/v1/author/{id}', tags: ['Author'] })
  .input(
    type({
      id: type('string'),
      'moveFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'authorMetadataId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'status?': AuthorStatusTypeSchema,
      'ended?': type('boolean'),
      'authorName?': type('string | null'),
      'authorNameLastFirst?': type('string | null'),
      'foreignAuthorId?': type('string | null'),
      'titleSlug?': type('string | null'),
      'overview?': type('string | null'),
      'disambiguation?': type('string | null'),
      'links?': type(type(LinksSchema).array()).or('null'),
      'nextBook?': BookSchema,
      'lastBook?': BookSchema,
      'images?': type(type(MediaCoverSchema).array()).or('null'),
      'remotePoster?': type('string | null'),
      'path?': type('string | null'),
      'qualityProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'metadataProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'monitored?': type('boolean'),
      'monitorNewItems?': NewItemMonitorTypesSchema,
      'rootFolderPath?': type('string | null'),
      'folder?': type('string | null'),
      'genres?': type('string[] | null'),
      'cleanName?': type('string | null'),
      'sortName?': type('string | null'),
      'sortNameLastFirst?': type('string | null'),
      'tags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'added?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'addOptions?': AddAuthorOptionsSchema,
      'ratings?': RatingsSchema,
      'statistics?': AuthorStatisticsResourceSchema,
    }),
  )
  .output(AuthorResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AuthorId = os
  .route({ method: 'DELETE', path: '/api/v1/author/{id}', tags: ['Author'] })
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

export const putApiV1AuthorEditor = os
  .route({ method: 'PUT', path: '/api/v1/author/editor', tags: ['AuthorEditor'] })
  .input(AuthorEditorResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AuthorEditor = os
  .route({ method: 'DELETE', path: '/api/v1/author/editor', tags: ['AuthorEditor'] })
  .input(AuthorEditorResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AuthorLookup = os
  .route({ method: 'GET', path: '/api/v1/author/lookup', tags: ['AuthorLookup'] })
  .input(type({ 'term?': type('string') }))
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

export const getApiV1Blocklist = os
  .route({ method: 'GET', path: '/api/v1/blocklist', tags: ['Blocklist'] })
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
  .output(BlocklistResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1BlocklistId = os
  .route({ method: 'DELETE', path: '/api/v1/blocklist/{id}', tags: ['Blocklist'] })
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

export const deleteApiV1BlocklistBulk = os
  .route({ method: 'DELETE', path: '/api/v1/blocklist/bulk', tags: ['Blocklist'] })
  .input(BlocklistBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Book = os
  .route({ method: 'GET', path: '/api/v1/book', tags: ['Book'] })
  .input(
    type({
      'authorId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'bookIds?': type('unknown').pipe(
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
      'titleSlug?': type('string'),
      'includeAllAuthorBooks?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(type(BookResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Book = os
  .route({ method: 'POST', path: '/api/v1/book', tags: ['Book'] })
  .input(BookResourceSchema)
  .output(BookResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BookIdOverview = os
  .route({ method: 'GET', path: '/api/v1/book/{id}/overview', tags: ['Book'] })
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

export const getApiV1BookId = os
  .route({ method: 'GET', path: '/api/v1/book/{id}', tags: ['Book'] })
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
  .output(BookResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1BookId = os
  .route({ method: 'PUT', path: '/api/v1/book/{id}', tags: ['Book'] })
  .input(
    type({
      id: type('string'),
      'title?': type('string | null'),
      'authorTitle?': type('string | null'),
      'seriesTitle?': type('string | null'),
      'disambiguation?': type('string | null'),
      'overview?': type('string | null'),
      'authorId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'foreignBookId?': type('string | null'),
      'foreignEditionId?': type('string | null'),
      'titleSlug?': type('string | null'),
      'monitored?': type('boolean'),
      'anyEditionOk?': type('boolean'),
      'ratings?': RatingsSchema,
      'releaseDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'pageCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'genres?': type('string[] | null'),
      'author?': AuthorResourceSchema,
      'images?': type(type(MediaCoverSchema).array()).or('null'),
      'links?': type(type(LinksSchema).array()).or('null'),
      'statistics?': BookStatisticsResourceSchema,
      'added?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'addOptions?': AddBookOptionsSchema,
      'remoteCover?': type('string | null'),
      'lastSearchTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'editions?': type(type(EditionResourceSchema).array()).or('null'),
    }),
  )
  .output(BookResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1BookId = os
  .route({ method: 'DELETE', path: '/api/v1/book/{id}', tags: ['Book'] })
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

export const putApiV1BookMonitor = os
  .route({ method: 'PUT', path: '/api/v1/book/monitor', tags: ['Book'] })
  .input(BooksMonitoredResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1BookEditor = os
  .route({ method: 'PUT', path: '/api/v1/book/editor', tags: ['BookEditor'] })
  .input(BookEditorResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1BookEditor = os
  .route({ method: 'DELETE', path: '/api/v1/book/editor', tags: ['BookEditor'] })
  .input(BookEditorResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Bookfile = os
  .route({ method: 'GET', path: '/api/v1/bookfile', tags: ['BookFile'] })
  .input(
    type({
      'authorId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'bookFileIds?': type('unknown').pipe(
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
      'bookId?': type('unknown').pipe(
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
      'unmapped?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(BookFileResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BookfileId = os
  .route({ method: 'GET', path: '/api/v1/bookfile/{id}', tags: ['BookFile'] })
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
  .output(BookFileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1BookfileId = os
  .route({ method: 'PUT', path: '/api/v1/bookfile/{id}', tags: ['BookFile'] })
  .input(
    type({
      id: type('string'),
      'authorId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'bookId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      'quality?': QualityModelSchema,
      'qualityWeight?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'indexerFlags?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
      'mediaInfo?': MediaInfoResourceSchema,
      'qualityCutoffNotMet?': type('boolean'),
      'audioTags?': ParsedTrackInfoSchema,
    }),
  )
  .output(BookFileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1BookfileId = os
  .route({ method: 'DELETE', path: '/api/v1/bookfile/{id}', tags: ['BookFile'] })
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

export const putApiV1BookfileEditor = os
  .route({ method: 'PUT', path: '/api/v1/bookfile/editor', tags: ['BookFile'] })
  .input(BookFileListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1BookfileBulk = os
  .route({ method: 'DELETE', path: '/api/v1/bookfile/bulk', tags: ['BookFile'] })
  .input(BookFileListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BookLookup = os
  .route({ method: 'GET', path: '/api/v1/book/lookup', tags: ['BookLookup'] })
  .input(type({ 'term?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Bookshelf = os
  .route({ method: 'POST', path: '/api/v1/bookshelf', tags: ['Bookshelf'] })
  .input(BookshelfResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Calendar = os
  .route({ method: 'GET', path: '/api/v1/calendar', tags: ['Calendar'] })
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
      'includeAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(BookResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CalendarId = os
  .route({ method: 'GET', path: '/api/v1/calendar/{id}', tags: ['Calendar'] })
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
  .output(BookResourceSchema)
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

export const getApiV1Customfilter = os
  .route({ method: 'GET', path: '/api/v1/customfilter', tags: ['CustomFilter'] })
  .output(type(CustomFilterResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Customfilter = os
  .route({ method: 'POST', path: '/api/v1/customfilter', tags: ['CustomFilter'] })
  .input(CustomFilterResourceSchema)
  .output(CustomFilterResourceSchema)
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

export const getApiV1Customformat = os
  .route({ method: 'GET', path: '/api/v1/customformat', tags: ['CustomFormat'] })
  .output(type(CustomFormatResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Customformat = os
  .route({ method: 'POST', path: '/api/v1/customformat', tags: ['CustomFormat'] })
  .input(CustomFormatResourceSchema)
  .output(CustomFormatResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CustomformatId = os
  .route({ method: 'GET', path: '/api/v1/customformat/{id}', tags: ['CustomFormat'] })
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

export const putApiV1CustomformatId = os
  .route({ method: 'PUT', path: '/api/v1/customformat/{id}', tags: ['CustomFormat'] })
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

export const deleteApiV1CustomformatId = os
  .route({ method: 'DELETE', path: '/api/v1/customformat/{id}', tags: ['CustomFormat'] })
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

export const getApiV1CustomformatSchema = os
  .route({ method: 'GET', path: '/api/v1/customformat/schema', tags: ['CustomFormat'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WantedCutoff = os
  .route({ method: 'GET', path: '/api/v1/wanted/cutoff', tags: ['Cutoff'] })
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
      'includeAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'monitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(BookResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WantedCutoffId = os
  .route({ method: 'GET', path: '/api/v1/wanted/cutoff/{id}', tags: ['Cutoff'] })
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
  .output(BookResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Delayprofile = os
  .route({ method: 'GET', path: '/api/v1/delayprofile', tags: ['DelayProfile'] })
  .output(type(DelayProfileResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Delayprofile = os
  .route({ method: 'POST', path: '/api/v1/delayprofile', tags: ['DelayProfile'] })
  .input(DelayProfileResourceSchema)
  .output(DelayProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DelayprofileId = os
  .route({ method: 'GET', path: '/api/v1/delayprofile/{id}', tags: ['DelayProfile'] })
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

export const putApiV1DelayprofileId = os
  .route({ method: 'PUT', path: '/api/v1/delayprofile/{id}', tags: ['DelayProfile'] })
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

export const deleteApiV1DelayprofileId = os
  .route({ method: 'DELETE', path: '/api/v1/delayprofile/{id}', tags: ['DelayProfile'] })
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

export const putApiV1DelayprofileReorderId = os
  .route({ method: 'PUT', path: '/api/v1/delayprofile/reorder/{id}', tags: ['DelayProfile'] })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'afterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigDevelopment = os
  .route({ method: 'GET', path: '/api/v1/config/development', tags: ['DevelopmentConfig'] })
  .output(DevelopmentConfigResourceSchema)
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
      'metadataSource?': type('string | null'),
      'consoleLogLevel?': type('string | null'),
      'logSql?': type('boolean'),
      'logRotate?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'filterSentryEvents?': type('boolean'),
    }),
  )
  .output(DevelopmentConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Diskspace = os
  .route({ method: 'GET', path: '/api/v1/diskspace', tags: ['DiskSpace'] })
  .output(type(DiskSpaceResourceSchema).array())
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
      'removeCompletedDownloads?': type('boolean'),
      'removeFailedDownloads?': type('boolean'),
    }),
  )
  .output(DownloadClientResourceSchema)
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
      'removeCompletedDownloads?': type('boolean'),
      'removeFailedDownloads?': type('boolean'),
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
      'removeCompletedDownloads?': type('boolean'),
      'removeFailedDownloads?': type('boolean'),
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
      'removeCompletedDownloads?': type('boolean'),
      'removeFailedDownloads?': type('boolean'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigDownloadclient = os
  .route({ method: 'GET', path: '/api/v1/config/downloadclient', tags: ['DownloadClientConfig'] })
  .output(DownloadClientConfigResourceSchema)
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

export const getApiV1Edition = os
  .route({ method: 'GET', path: '/api/v1/edition', tags: ['Edition'] })
  .input(
    type({
      'bookId?': type('unknown').pipe(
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
  .output(type(EditionResourceSchema).array())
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

export const getApiV1FilesystemMediafiles = os
  .route({ method: 'GET', path: '/api/v1/filesystem/mediafiles', tags: ['FileSystem'] })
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
      'includeAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeBook?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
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
      'bookId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'downloadId?': type('string'),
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
      'eventType?': EntityHistoryEventTypeSchema,
      'includeAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeBook?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(HistoryResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1HistoryAuthor = os
  .route({ method: 'GET', path: '/api/v1/history/author', tags: ['History'] })
  .input(
    type({
      'authorId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'bookId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'eventType?': EntityHistoryEventTypeSchema,
      'includeAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeBook?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(HistoryResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1HistoryFailedId = os
  .route({ method: 'POST', path: '/api/v1/history/failed/{id}', tags: ['History'] })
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

export const getApiV1ConfigHost = os
  .route({ method: 'GET', path: '/api/v1/config/host', tags: ['HostConfig'] })
  .output(HostConfigResourceSchema)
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
      'trustCgnatIpAddresses?': type('boolean'),
    }),
  )
  .output(HostConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Importlist = os
  .route({ method: 'GET', path: '/api/v1/importlist', tags: ['ImportList'] })
  .output(type(ImportListResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Importlist = os
  .route({ method: 'POST', path: '/api/v1/importlist', tags: ['ImportList'] })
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
      'shouldMonitor?': ImportListMonitorTypeSchema,
      'shouldMonitorExisting?': type('boolean'),
      'shouldSearch?': type('boolean'),
      'rootFolderPath?': type('string | null'),
      'monitorNewItems?': NewItemMonitorTypesSchema,
      'qualityProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'metadataProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'listType?': ImportListTypeSchema,
      'listOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minRefreshInterval?': type('string'),
    }),
  )
  .output(ImportListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ImportlistId = os
  .route({ method: 'GET', path: '/api/v1/importlist/{id}', tags: ['ImportList'] })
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

export const putApiV1ImportlistId = os
  .route({ method: 'PUT', path: '/api/v1/importlist/{id}', tags: ['ImportList'] })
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
      'presets?': type(type(ImportListResourceSchema).array()).or('null'),
      'enableAutomaticAdd?': type('boolean'),
      'shouldMonitor?': ImportListMonitorTypeSchema,
      'shouldMonitorExisting?': type('boolean'),
      'shouldSearch?': type('boolean'),
      'rootFolderPath?': type('string | null'),
      'monitorNewItems?': NewItemMonitorTypesSchema,
      'qualityProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'metadataProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'listType?': ImportListTypeSchema,
      'listOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minRefreshInterval?': type('string'),
    }),
  )
  .output(ImportListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ImportlistId = os
  .route({ method: 'DELETE', path: '/api/v1/importlist/{id}', tags: ['ImportList'] })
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
  .output(type(ImportListResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ImportlistTest = os
  .route({ method: 'POST', path: '/api/v1/importlist/test', tags: ['ImportList'] })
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
      'shouldMonitor?': ImportListMonitorTypeSchema,
      'shouldMonitorExisting?': type('boolean'),
      'shouldSearch?': type('boolean'),
      'rootFolderPath?': type('string | null'),
      'monitorNewItems?': NewItemMonitorTypesSchema,
      'qualityProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'metadataProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'listType?': ImportListTypeSchema,
      'listOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minRefreshInterval?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ImportlistTestall = os
  .route({ method: 'POST', path: '/api/v1/importlist/testall', tags: ['ImportList'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ImportlistActionName = os
  .route({ method: 'POST', path: '/api/v1/importlist/action/{name}', tags: ['ImportList'] })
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
      'shouldMonitor?': ImportListMonitorTypeSchema,
      'shouldMonitorExisting?': type('boolean'),
      'shouldSearch?': type('boolean'),
      'rootFolderPath?': type('string | null'),
      'monitorNewItems?': NewItemMonitorTypesSchema,
      'qualityProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'metadataProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'listType?': ImportListTypeSchema,
      'listOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minRefreshInterval?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Importlistexclusion = os
  .route({ method: 'GET', path: '/api/v1/importlistexclusion', tags: ['ImportListExclusion'] })
  .output(type(ImportListExclusionResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Importlistexclusion = os
  .route({ method: 'POST', path: '/api/v1/importlistexclusion', tags: ['ImportListExclusion'] })
  .input(ImportListExclusionResourceSchema)
  .output(ImportListExclusionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ImportlistexclusionId = os
  .route({ method: 'GET', path: '/api/v1/importlistexclusion/{id}', tags: ['ImportListExclusion'] })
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

export const putApiV1ImportlistexclusionId = os
  .route({ method: 'PUT', path: '/api/v1/importlistexclusion/{id}', tags: ['ImportListExclusion'] })
  .input(
    type({
      id: type('string'),
      'foreignId?': type('string | null'),
      'authorName?': type('string | null'),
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

export const getApiV1ConfigIndexer = os
  .route({ method: 'GET', path: '/api/v1/config/indexer', tags: ['IndexerConfig'] })
  .output(IndexerConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigIndexerId = os
  .route({ method: 'GET', path: '/api/v1/config/indexer/{id}', tags: ['IndexerConfig'] })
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

export const putApiV1ConfigIndexerId = os
  .route({ method: 'PUT', path: '/api/v1/config/indexer/{id}', tags: ['IndexerConfig'] })
  .input(
    type({
      id: type('string'),
      'minimumAge?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maximumSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'retention?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'rssSyncInterval?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(IndexerConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Indexerflag = os
  .route({ method: 'GET', path: '/api/v1/indexerflag', tags: ['IndexerFlag'] })
  .output(type(IndexerFlagResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Language = os
  .route({ method: 'GET', path: '/api/v1/language', tags: ['Language'] })
  .output(type(LanguageResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LanguageId = os
  .route({ method: 'GET', path: '/api/v1/language/{id}', tags: ['Language'] })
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

export const getApiV1Localization = os
  .route({ method: 'GET', path: '/api/v1/localization', tags: ['Localization'] })
  .output(type('string'))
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

export const getApiV1Manualimport = os
  .route({ method: 'GET', path: '/api/v1/manualimport', tags: ['ManualImport'] })
  .input(
    type({
      'folder?': type('string'),
      'downloadId?': type('string'),
      'authorId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'filterExistingFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'replaceExistingFiles?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(type(ManualImportResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Manualimport = os
  .route({ method: 'POST', path: '/api/v1/manualimport', tags: ['ManualImport'] })
  .input(type(ManualImportUpdateResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MediacoverAuthorAuthorIdFilename = os
  .route({
    method: 'GET',
    path: '/api/v1/mediacover/author/{authorId}/{filename}',
    tags: ['MediaCover'],
  })
  .input(
    type({
      authorId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      filename: type('string').and(/(.+)\.(jpg|png|gif)/),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MediacoverBookBookIdFilename = os
  .route({
    method: 'GET',
    path: '/api/v1/mediacover/book/{bookId}/{filename}',
    tags: ['MediaCover'],
  })
  .input(
    type({
      bookId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      filename: type('string').and(/(.+)\.(jpg|png|gif)/),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigMediamanagement = os
  .route({ method: 'GET', path: '/api/v1/config/mediamanagement', tags: ['MediaManagementConfig'] })
  .output(MediaManagementConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigMediamanagementId = os
  .route({
    method: 'GET',
    path: '/api/v1/config/mediamanagement/{id}',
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

export const putApiV1ConfigMediamanagementId = os
  .route({
    method: 'PUT',
    path: '/api/v1/config/mediamanagement/{id}',
    tags: ['MediaManagementConfig'],
  })
  .input(
    type({
      id: type('string'),
      'autoUnmonitorPreviouslyDownloadedBooks?': type('boolean'),
      'recycleBin?': type('string | null'),
      'recycleBinCleanupDays?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'downloadPropersAndRepacks?': ProperDownloadTypesSchema,
      'createEmptyAuthorFolders?': type('boolean'),
      'deleteEmptyFolders?': type('boolean'),
      'fileDate?': FileDateTypeSchema,
      'watchLibraryForChanges?': type('boolean'),
      'rescanAfterRefresh?': RescanAfterRefreshTypeSchema,
      'allowFingerprinting?': AllowFingerprintingSchema,
      'setPermissionsLinux?': type('boolean'),
      'chmodFolder?': type('string | null'),
      'chownGroup?': type('string | null'),
      'skipFreeSpaceCheckWhenImporting?': type('boolean'),
      'minimumFreeSpaceWhenImporting?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'copyUsingHardlinks?': type('boolean'),
      'importExtraFiles?': type('boolean'),
      'extraFileExtensions?': type('string | null'),
    }),
  )
  .output(MediaManagementConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Metadata = os
  .route({ method: 'GET', path: '/api/v1/metadata', tags: ['Metadata'] })
  .output(type(MetadataResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Metadata = os
  .route({ method: 'POST', path: '/api/v1/metadata', tags: ['Metadata'] })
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

export const getApiV1MetadataId = os
  .route({ method: 'GET', path: '/api/v1/metadata/{id}', tags: ['Metadata'] })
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

export const putApiV1MetadataId = os
  .route({ method: 'PUT', path: '/api/v1/metadata/{id}', tags: ['Metadata'] })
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
      'presets?': type(type(MetadataResourceSchema).array()).or('null'),
      'enable?': type('boolean'),
    }),
  )
  .output(MetadataResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1MetadataId = os
  .route({ method: 'DELETE', path: '/api/v1/metadata/{id}', tags: ['Metadata'] })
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

export const getApiV1MetadataSchema = os
  .route({ method: 'GET', path: '/api/v1/metadata/schema', tags: ['Metadata'] })
  .output(type(MetadataResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MetadataTest = os
  .route({ method: 'POST', path: '/api/v1/metadata/test', tags: ['Metadata'] })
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

export const postApiV1MetadataTestall = os
  .route({ method: 'POST', path: '/api/v1/metadata/testall', tags: ['Metadata'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MetadataActionName = os
  .route({ method: 'POST', path: '/api/v1/metadata/action/{name}', tags: ['Metadata'] })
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

export const getApiV1Metadataprofile = os
  .route({ method: 'GET', path: '/api/v1/metadataprofile', tags: ['MetadataProfile'] })
  .output(type(MetadataProfileResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Metadataprofile = os
  .route({ method: 'POST', path: '/api/v1/metadataprofile', tags: ['MetadataProfile'] })
  .input(MetadataProfileResourceSchema)
  .output(MetadataProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetadataprofileId = os
  .route({ method: 'GET', path: '/api/v1/metadataprofile/{id}', tags: ['MetadataProfile'] })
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
  .output(MetadataProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1MetadataprofileId = os
  .route({ method: 'PUT', path: '/api/v1/metadataprofile/{id}', tags: ['MetadataProfile'] })
  .input(
    type({
      id: type('string'),
      'name?': type('string | null'),
      'minPopularity?': type('number'),
      'skipMissingDate?': type('boolean'),
      'skipMissingIsbn?': type('boolean'),
      'skipPartsAndSets?': type('boolean'),
      'skipSeriesSecondary?': type('boolean'),
      'allowedLanguages?': type('string | null'),
      'minPages?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'ignored?': type('string[] | null'),
    }),
  )
  .output(MetadataProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1MetadataprofileId = os
  .route({ method: 'DELETE', path: '/api/v1/metadataprofile/{id}', tags: ['MetadataProfile'] })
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

export const getApiV1MetadataprofileSchema = os
  .route({ method: 'GET', path: '/api/v1/metadataprofile/schema', tags: ['MetadataProfileSchema'] })
  .output(MetadataProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigMetadataprovider = os
  .route({
    method: 'GET',
    path: '/api/v1/config/metadataprovider',
    tags: ['MetadataProviderConfig'],
  })
  .output(MetadataProviderConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigMetadataproviderId = os
  .route({
    method: 'GET',
    path: '/api/v1/config/metadataprovider/{id}',
    tags: ['MetadataProviderConfig'],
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
  .output(MetadataProviderConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ConfigMetadataproviderId = os
  .route({
    method: 'PUT',
    path: '/api/v1/config/metadataprovider/{id}',
    tags: ['MetadataProviderConfig'],
  })
  .input(
    type({
      id: type('string'),
      'writeAudioTags?': WriteAudioTagsTypeSchema,
      'scrubAudioTags?': type('boolean'),
      'writeBookTags?': WriteBookTagsTypeSchema,
      'updateCovers?': type('boolean'),
      'embedMetadata?': type('boolean'),
    }),
  )
  .output(MetadataProviderConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WantedMissing = os
  .route({ method: 'GET', path: '/api/v1/wanted/missing', tags: ['Missing'] })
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
      'includeAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'monitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(BookResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WantedMissingId = os
  .route({ method: 'GET', path: '/api/v1/wanted/missing/{id}', tags: ['Missing'] })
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
  .output(BookResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigNaming = os
  .route({ method: 'GET', path: '/api/v1/config/naming', tags: ['NamingConfig'] })
  .output(NamingConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigNamingId = os
  .route({ method: 'GET', path: '/api/v1/config/naming/{id}', tags: ['NamingConfig'] })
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

export const putApiV1ConfigNamingId = os
  .route({ method: 'PUT', path: '/api/v1/config/naming/{id}', tags: ['NamingConfig'] })
  .input(
    type({
      id: type('string'),
      'renameBooks?': type('boolean'),
      'replaceIllegalCharacters?': type('boolean'),
      'colonReplacementFormat?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'standardBookFormat?': type('string | null'),
      'authorFolderFormat?': type('string | null'),
      'includeAuthorName?': type('boolean'),
      'includeBookTitle?': type('boolean'),
      'includeQuality?': type('boolean'),
      'replaceSpaces?': type('boolean'),
      'separator?': type('string | null'),
      'numberStyle?': type('string | null'),
    }),
  )
  .output(NamingConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigNamingExamples = os
  .route({ method: 'GET', path: '/api/v1/config/naming/examples', tags: ['NamingConfig'] })
  .input(
    type({
      'renameBooks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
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
      'standardBookFormat?': type('string'),
      'authorFolderFormat?': type('string'),
      'includeAuthorName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeBookTitle?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeQuality?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'replaceSpaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'separator?': type('string'),
      'numberStyle?': type('string'),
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
      'onReleaseImport?': type('boolean'),
      'onUpgrade?': type('boolean'),
      'onRename?': type('boolean'),
      'onAuthorAdded?': type('boolean'),
      'onAuthorDelete?': type('boolean'),
      'onBookDelete?': type('boolean'),
      'onBookFileDelete?': type('boolean'),
      'onBookFileDeleteForUpgrade?': type('boolean'),
      'onHealthIssue?': type('boolean'),
      'onDownloadFailure?': type('boolean'),
      'onImportFailure?': type('boolean'),
      'onBookRetag?': type('boolean'),
      'onApplicationUpdate?': type('boolean'),
      'supportsOnGrab?': type('boolean'),
      'supportsOnReleaseImport?': type('boolean'),
      'supportsOnUpgrade?': type('boolean'),
      'supportsOnRename?': type('boolean'),
      'supportsOnAuthorAdded?': type('boolean'),
      'supportsOnAuthorDelete?': type('boolean'),
      'supportsOnBookDelete?': type('boolean'),
      'supportsOnBookFileDelete?': type('boolean'),
      'supportsOnBookFileDeleteForUpgrade?': type('boolean'),
      'supportsOnHealthIssue?': type('boolean'),
      'includeHealthWarnings?': type('boolean'),
      'supportsOnDownloadFailure?': type('boolean'),
      'supportsOnImportFailure?': type('boolean'),
      'supportsOnBookRetag?': type('boolean'),
      'supportsOnApplicationUpdate?': type('boolean'),
      'testCommand?': type('string | null'),
    }),
  )
  .output(NotificationResourceSchema)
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
      'onReleaseImport?': type('boolean'),
      'onUpgrade?': type('boolean'),
      'onRename?': type('boolean'),
      'onAuthorAdded?': type('boolean'),
      'onAuthorDelete?': type('boolean'),
      'onBookDelete?': type('boolean'),
      'onBookFileDelete?': type('boolean'),
      'onBookFileDeleteForUpgrade?': type('boolean'),
      'onHealthIssue?': type('boolean'),
      'onDownloadFailure?': type('boolean'),
      'onImportFailure?': type('boolean'),
      'onBookRetag?': type('boolean'),
      'onApplicationUpdate?': type('boolean'),
      'supportsOnGrab?': type('boolean'),
      'supportsOnReleaseImport?': type('boolean'),
      'supportsOnUpgrade?': type('boolean'),
      'supportsOnRename?': type('boolean'),
      'supportsOnAuthorAdded?': type('boolean'),
      'supportsOnAuthorDelete?': type('boolean'),
      'supportsOnBookDelete?': type('boolean'),
      'supportsOnBookFileDelete?': type('boolean'),
      'supportsOnBookFileDeleteForUpgrade?': type('boolean'),
      'supportsOnHealthIssue?': type('boolean'),
      'includeHealthWarnings?': type('boolean'),
      'supportsOnDownloadFailure?': type('boolean'),
      'supportsOnImportFailure?': type('boolean'),
      'supportsOnBookRetag?': type('boolean'),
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
      'onReleaseImport?': type('boolean'),
      'onUpgrade?': type('boolean'),
      'onRename?': type('boolean'),
      'onAuthorAdded?': type('boolean'),
      'onAuthorDelete?': type('boolean'),
      'onBookDelete?': type('boolean'),
      'onBookFileDelete?': type('boolean'),
      'onBookFileDeleteForUpgrade?': type('boolean'),
      'onHealthIssue?': type('boolean'),
      'onDownloadFailure?': type('boolean'),
      'onImportFailure?': type('boolean'),
      'onBookRetag?': type('boolean'),
      'onApplicationUpdate?': type('boolean'),
      'supportsOnGrab?': type('boolean'),
      'supportsOnReleaseImport?': type('boolean'),
      'supportsOnUpgrade?': type('boolean'),
      'supportsOnRename?': type('boolean'),
      'supportsOnAuthorAdded?': type('boolean'),
      'supportsOnAuthorDelete?': type('boolean'),
      'supportsOnBookDelete?': type('boolean'),
      'supportsOnBookFileDelete?': type('boolean'),
      'supportsOnBookFileDeleteForUpgrade?': type('boolean'),
      'supportsOnHealthIssue?': type('boolean'),
      'includeHealthWarnings?': type('boolean'),
      'supportsOnDownloadFailure?': type('boolean'),
      'supportsOnImportFailure?': type('boolean'),
      'supportsOnBookRetag?': type('boolean'),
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
      'onReleaseImport?': type('boolean'),
      'onUpgrade?': type('boolean'),
      'onRename?': type('boolean'),
      'onAuthorAdded?': type('boolean'),
      'onAuthorDelete?': type('boolean'),
      'onBookDelete?': type('boolean'),
      'onBookFileDelete?': type('boolean'),
      'onBookFileDeleteForUpgrade?': type('boolean'),
      'onHealthIssue?': type('boolean'),
      'onDownloadFailure?': type('boolean'),
      'onImportFailure?': type('boolean'),
      'onBookRetag?': type('boolean'),
      'onApplicationUpdate?': type('boolean'),
      'supportsOnGrab?': type('boolean'),
      'supportsOnReleaseImport?': type('boolean'),
      'supportsOnUpgrade?': type('boolean'),
      'supportsOnRename?': type('boolean'),
      'supportsOnAuthorAdded?': type('boolean'),
      'supportsOnAuthorDelete?': type('boolean'),
      'supportsOnBookDelete?': type('boolean'),
      'supportsOnBookFileDelete?': type('boolean'),
      'supportsOnBookFileDeleteForUpgrade?': type('boolean'),
      'supportsOnHealthIssue?': type('boolean'),
      'includeHealthWarnings?': type('boolean'),
      'supportsOnDownloadFailure?': type('boolean'),
      'supportsOnImportFailure?': type('boolean'),
      'supportsOnBookRetag?': type('boolean'),
      'supportsOnApplicationUpdate?': type('boolean'),
      'testCommand?': type('string | null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Parse = os
  .route({ method: 'GET', path: '/api/v1/parse', tags: ['Parse'] })
  .input(type({ 'title?': type('string') }))
  .output(ParseResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1QualitydefinitionId = os
  .route({ method: 'GET', path: '/api/v1/qualitydefinition/{id}', tags: ['QualityDefinition'] })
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

export const putApiV1QualitydefinitionId = os
  .route({ method: 'PUT', path: '/api/v1/qualitydefinition/{id}', tags: ['QualityDefinition'] })
  .input(
    type({
      id: type('string'),
      'quality?': QualitySchema,
      'title?': type('string | null'),
      'weight?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minSize?': type('number | null'),
      'maxSize?': type('number | null'),
    }),
  )
  .output(QualityDefinitionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Qualitydefinition = os
  .route({ method: 'GET', path: '/api/v1/qualitydefinition', tags: ['QualityDefinition'] })
  .output(type(QualityDefinitionResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1QualitydefinitionUpdate = os
  .route({ method: 'PUT', path: '/api/v1/qualitydefinition/update', tags: ['QualityDefinition'] })
  .input(type(QualityDefinitionResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Qualityprofile = os
  .route({ method: 'GET', path: '/api/v1/qualityprofile', tags: ['QualityProfile'] })
  .output(type(QualityProfileResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Qualityprofile = os
  .route({ method: 'POST', path: '/api/v1/qualityprofile', tags: ['QualityProfile'] })
  .input(QualityProfileResourceSchema)
  .output(QualityProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1QualityprofileId = os
  .route({ method: 'GET', path: '/api/v1/qualityprofile/{id}', tags: ['QualityProfile'] })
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

export const putApiV1QualityprofileId = os
  .route({ method: 'PUT', path: '/api/v1/qualityprofile/{id}', tags: ['QualityProfile'] })
  .input(
    type({
      id: type('string'),
      'name?': type('string | null'),
      'upgradeAllowed?': type('boolean'),
      'cutoff?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'items?': type(type(QualityProfileQualityItemResourceSchema).array()).or('null'),
      'minFormatScore?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cutoffFormatScore?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'formatItems?': type(type(ProfileFormatItemResourceSchema).array()).or('null'),
    }),
  )
  .output(QualityProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1QualityprofileId = os
  .route({ method: 'DELETE', path: '/api/v1/qualityprofile/{id}', tags: ['QualityProfile'] })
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

export const getApiV1QualityprofileSchema = os
  .route({ method: 'GET', path: '/api/v1/qualityprofile/schema', tags: ['QualityProfileSchema'] })
  .output(QualityProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1QueueId = os
  .route({ method: 'DELETE', path: '/api/v1/queue/{id}', tags: ['Queue'] })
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

export const deleteApiV1QueueBulk = os
  .route({ method: 'DELETE', path: '/api/v1/queue/bulk', tags: ['Queue'] })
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

export const getApiV1Queue = os
  .route({ method: 'GET', path: '/api/v1/queue', tags: ['Queue'] })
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
      'includeUnknownAuthorItems?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeBook?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(QueueResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1QueueGrabId = os
  .route({ method: 'POST', path: '/api/v1/queue/grab/{id}', tags: ['QueueAction'] })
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

export const postApiV1QueueGrabBulk = os
  .route({ method: 'POST', path: '/api/v1/queue/grab/bulk', tags: ['QueueAction'] })
  .input(QueueBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1QueueDetails = os
  .route({ method: 'GET', path: '/api/v1/queue/details', tags: ['QueueDetails'] })
  .input(
    type({
      'authorId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'bookIds?': type('unknown').pipe(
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
      'includeAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeBook?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(QueueResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1QueueStatus = os
  .route({ method: 'GET', path: '/api/v1/queue/status', tags: ['QueueStatus'] })
  .output(QueueStatusResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Release = os
  .route({ method: 'GET', path: '/api/v1/release', tags: ['Release'] })
  .input(
    type({
      'bookId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'authorId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(ReleaseResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Release = os
  .route({ method: 'POST', path: '/api/v1/release', tags: ['Release'] })
  .input(ReleaseResourceSchema)
  .output(ReleaseResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Releaseprofile = os
  .route({ method: 'GET', path: '/api/v1/releaseprofile', tags: ['ReleaseProfile'] })
  .output(type(ReleaseProfileResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Releaseprofile = os
  .route({ method: 'POST', path: '/api/v1/releaseprofile', tags: ['ReleaseProfile'] })
  .input(ReleaseProfileResourceSchema)
  .output(ReleaseProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReleaseprofileId = os
  .route({ method: 'GET', path: '/api/v1/releaseprofile/{id}', tags: ['ReleaseProfile'] })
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

export const putApiV1ReleaseprofileId = os
  .route({ method: 'PUT', path: '/api/v1/releaseprofile/{id}', tags: ['ReleaseProfile'] })
  .input(
    type({
      id: type('string'),
      'enabled?': type('boolean'),
      'required?': type('string[] | null'),
      'ignored?': type('string[] | null'),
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

export const deleteApiV1ReleaseprofileId = os
  .route({ method: 'DELETE', path: '/api/v1/releaseprofile/{id}', tags: ['ReleaseProfile'] })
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

export const postApiV1ReleasePush = os
  .route({ method: 'POST', path: '/api/v1/release/push', tags: ['ReleasePush'] })
  .input(ReleaseResourceSchema)
  .output(ReleaseResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Remotepathmapping = os
  .route({ method: 'GET', path: '/api/v1/remotepathmapping', tags: ['RemotePathMapping'] })
  .output(type(RemotePathMappingResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Remotepathmapping = os
  .route({ method: 'POST', path: '/api/v1/remotepathmapping', tags: ['RemotePathMapping'] })
  .input(RemotePathMappingResourceSchema)
  .output(RemotePathMappingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RemotepathmappingId = os
  .route({ method: 'GET', path: '/api/v1/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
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

export const putApiV1RemotepathmappingId = os
  .route({ method: 'PUT', path: '/api/v1/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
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

export const deleteApiV1RemotepathmappingId = os
  .route({ method: 'DELETE', path: '/api/v1/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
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

export const getApiV1Rename = os
  .route({ method: 'GET', path: '/api/v1/rename', tags: ['RenameBook'] })
  .input(
    type({
      'authorId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'bookId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(RenameBookResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Retag = os
  .route({ method: 'GET', path: '/api/v1/retag', tags: ['RetagBook'] })
  .input(
    type({
      'authorId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'bookId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(RetagBookResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Rootfolder = os
  .route({ method: 'GET', path: '/api/v1/rootfolder', tags: ['RootFolder'] })
  .output(type(RootFolderResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Rootfolder = os
  .route({ method: 'POST', path: '/api/v1/rootfolder', tags: ['RootFolder'] })
  .input(RootFolderResourceSchema)
  .output(RootFolderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RootfolderId = os
  .route({ method: 'GET', path: '/api/v1/rootfolder/{id}', tags: ['RootFolder'] })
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

export const putApiV1RootfolderId = os
  .route({ method: 'PUT', path: '/api/v1/rootfolder/{id}', tags: ['RootFolder'] })
  .input(
    type({
      id: type('string'),
      'name?': type('string | null'),
      'path?': type('string | null'),
      'defaultMetadataProfileId?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'defaultQualityProfileId?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'defaultMonitorOption?': MonitorTypesSchema,
      'defaultNewItemMonitorOption?': NewItemMonitorTypesSchema,
      'defaultTags?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'isCalibreLibrary?': type('boolean'),
      'host?': type('string | null'),
      'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'urlBase?': type('string | null'),
      'username?': type('string | null'),
      'password?': type('string | null'),
      'library?': type('string | null'),
      'outputFormat?': type('string | null'),
      'outputProfile?': type('string | null'),
      'useSsl?': type('boolean'),
      'accessible?': type('boolean'),
      'freeSpace?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).or('null'),
      'totalSpace?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).or('null'),
    }),
  )
  .output(RootFolderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1RootfolderId = os
  .route({ method: 'DELETE', path: '/api/v1/rootfolder/{id}', tags: ['RootFolder'] })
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

export const getApiV1Search = os
  .route({ method: 'GET', path: '/api/v1/search', tags: ['Search'] })
  .input(type({ 'term?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Series = os
  .route({ method: 'GET', path: '/api/v1/series', tags: ['Series'] })
  .input(
    type({
      'authorId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(SeriesResourceSchema).array())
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

export const getApiV1Tag = os
  .route({ method: 'GET', path: '/api/v1/tag', tags: ['Tag'] })
  .output(type(TagResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Tag = os
  .route({ method: 'POST', path: '/api/v1/tag', tags: ['Tag'] })
  .input(TagResourceSchema)
  .output(TagResourceSchema)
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

export const getApiV1TagDetail = os
  .route({ method: 'GET', path: '/api/v1/tag/detail', tags: ['TagDetails'] })
  .output(type(TagDetailsResourceSchema).array())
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
      'uiLanguage?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
