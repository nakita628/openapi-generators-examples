import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(AuthorResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Author = os
  .route({ method: 'POST', path: '/api/v1/author', tags: ['Author'] })
  .input(AuthorResourceSchema)
  .output(AuthorResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AuthorId = os
  .route({ method: 'GET', path: '/api/v1/author/{id}', tags: ['Author'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(AuthorResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AuthorId = os
  .route({ method: 'PUT', path: '/api/v1/author/{id}', tags: ['Author'] })
  .input(
    v.object({
      id: v.string(),
      moveFiles: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      authorMetadataId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      status: v.optional(AuthorStatusTypeSchema),
      ended: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
      authorName: v.optional(v.nullable(v.string())),
      authorNameLastFirst: v.optional(v.nullable(v.string())),
      foreignAuthorId: v.optional(v.nullable(v.string())),
      titleSlug: v.optional(v.nullable(v.string())),
      overview: v.optional(v.nullable(v.string())),
      disambiguation: v.optional(v.nullable(v.string())),
      links: v.optional(v.nullable(v.array(LinksSchema))),
      nextBook: v.optional(BookSchema),
      lastBook: v.optional(BookSchema),
      images: v.optional(v.nullable(v.array(MediaCoverSchema))),
      remotePoster: v.optional(v.nullable(v.string())),
      path: v.optional(v.nullable(v.string())),
      qualityProfileId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      metadataProfileId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      monitored: v.optional(v.boolean()),
      monitorNewItems: v.optional(NewItemMonitorTypesSchema),
      rootFolderPath: v.optional(v.nullable(v.string())),
      folder: v.optional(v.nullable(v.string())),
      genres: v.optional(v.nullable(v.array(v.string()))),
      cleanName: v.optional(v.nullable(v.string())),
      sortName: v.optional(v.nullable(v.string())),
      sortNameLastFirst: v.optional(v.nullable(v.string())),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      added: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      addOptions: v.optional(AddAuthorOptionsSchema),
      ratings: v.optional(RatingsSchema),
      statistics: v.optional(AuthorStatisticsResourceSchema),
    }),
  )
  .output(AuthorResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AuthorId = os
  .route({ method: 'DELETE', path: '/api/v1/author/{id}', tags: ['Author'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      deleteFiles: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      addImportListExclusion: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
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
  .input(v.object({ term: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SystemBackup = os
  .route({ method: 'GET', path: '/api/v1/system/backup', tags: ['Backup'] })
  .output(v.array(BackupResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SystemBackupId = os
  .route({ method: 'DELETE', path: '/api/v1/system/backup/{id}', tags: ['Backup'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SystemBackupRestoreId = os
  .route({ method: 'POST', path: '/api/v1/system/backup/restore/{id}', tags: ['Backup'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      sortKey: v.optional(v.string()),
      sortDirection: v.optional(SortDirectionSchema),
    }),
  )
  .output(BlocklistResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1BlocklistId = os
  .route({ method: 'DELETE', path: '/api/v1/blocklist/{id}', tags: ['Blocklist'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
    v.object({
      authorId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      bookIds: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', items: { type: 'integer', format: 'int32' } }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
      ),
      titleSlug: v.optional(v.string()),
      includeAllAuthorBooks: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
    }),
  )
  .output(v.array(BookResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Book = os
  .route({ method: 'POST', path: '/api/v1/book', tags: ['Book'] })
  .input(BookResourceSchema)
  .output(BookResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BookIdOverview = os
  .route({ method: 'GET', path: '/api/v1/book/{id}/overview', tags: ['Book'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BookId = os
  .route({ method: 'GET', path: '/api/v1/book/{id}', tags: ['Book'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(BookResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1BookId = os
  .route({ method: 'PUT', path: '/api/v1/book/{id}', tags: ['Book'] })
  .input(
    v.object({
      id: v.string(),
      title: v.optional(v.nullable(v.string())),
      authorTitle: v.optional(v.nullable(v.string())),
      seriesTitle: v.optional(v.nullable(v.string())),
      disambiguation: v.optional(v.nullable(v.string())),
      overview: v.optional(v.nullable(v.string())),
      authorId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      foreignBookId: v.optional(v.nullable(v.string())),
      foreignEditionId: v.optional(v.nullable(v.string())),
      titleSlug: v.optional(v.nullable(v.string())),
      monitored: v.optional(v.boolean()),
      anyEditionOk: v.optional(v.boolean()),
      ratings: v.optional(RatingsSchema),
      releaseDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      pageCount: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      genres: v.optional(v.nullable(v.array(v.string()))),
      author: v.optional(AuthorResourceSchema),
      images: v.optional(v.nullable(v.array(MediaCoverSchema))),
      links: v.optional(v.nullable(v.array(LinksSchema))),
      statistics: v.optional(BookStatisticsResourceSchema),
      added: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      addOptions: v.optional(AddBookOptionsSchema),
      remoteCover: v.optional(v.nullable(v.string())),
      lastSearchTime: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      editions: v.optional(v.nullable(v.array(EditionResourceSchema))),
    }),
  )
  .output(BookResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1BookId = os
  .route({ method: 'DELETE', path: '/api/v1/book/{id}', tags: ['Book'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      deleteFiles: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      addImportListExclusion: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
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
    v.object({
      authorId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      bookFileIds: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', items: { type: 'integer', format: 'int32' } }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
      ),
      bookId: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', items: { type: 'integer', format: 'int32' } }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
      ),
      unmapped: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
    }),
  )
  .output(v.array(BookFileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BookfileId = os
  .route({ method: 'GET', path: '/api/v1/bookfile/{id}', tags: ['BookFile'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(BookFileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1BookfileId = os
  .route({ method: 'PUT', path: '/api/v1/bookfile/{id}', tags: ['BookFile'] })
  .input(
    v.object({
      id: v.string(),
      authorId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      bookId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      path: v.optional(v.nullable(v.string())),
      size: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      dateAdded: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      quality: v.optional(QualityModelSchema),
      qualityWeight: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      indexerFlags: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      mediaInfo: v.optional(MediaInfoResourceSchema),
      qualityCutoffNotMet: v.optional(v.boolean()),
      audioTags: v.optional(ParsedTrackInfoSchema),
    }),
  )
  .output(BookFileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1BookfileId = os
  .route({ method: 'DELETE', path: '/api/v1/bookfile/{id}', tags: ['BookFile'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  .input(v.object({ term: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Bookshelf = os
  .route({ method: 'POST', path: '/api/v1/bookshelf', tags: ['Bookshelf'] })
  .input(BookshelfResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Calendar = os
  .route({ method: 'GET', path: '/api/v1/calendar', tags: ['Calendar'] })
  .input(
    v.object({
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      unmonitored: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      includeAuthor: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
    }),
  )
  .output(v.array(BookResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CalendarId = os
  .route({ method: 'GET', path: '/api/v1/calendar/{id}', tags: ['Calendar'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(BookResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Command = os
  .route({ method: 'GET', path: '/api/v1/command', tags: ['Command'] })
  .output(v.array(CommandResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Command = os
  .route({ method: 'POST', path: '/api/v1/command', tags: ['Command'] })
  .input(CommandResourceSchema)
  .output(CommandResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CommandId = os
  .route({ method: 'GET', path: '/api/v1/command/{id}', tags: ['Command'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(CommandResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CommandId = os
  .route({ method: 'DELETE', path: '/api/v1/command/{id}', tags: ['Command'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Customfilter = os
  .route({ method: 'GET', path: '/api/v1/customfilter', tags: ['CustomFilter'] })
  .output(v.array(CustomFilterResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Customfilter = os
  .route({ method: 'POST', path: '/api/v1/customfilter', tags: ['CustomFilter'] })
  .input(CustomFilterResourceSchema)
  .output(CustomFilterResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CustomfilterId = os
  .route({ method: 'GET', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(CustomFilterResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1CustomfilterId = os
  .route({ method: 'PUT', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
  .input(
    v.object({
      id: v.string(),
      type: v.optional(v.nullable(v.string())),
      label: v.optional(v.nullable(v.string())),
      filters: v.optional(v.nullable(v.array(v.record(v.string(), v.any())))),
    }),
  )
  .output(CustomFilterResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CustomfilterId = os
  .route({ method: 'DELETE', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Customformat = os
  .route({ method: 'GET', path: '/api/v1/customformat', tags: ['CustomFormat'] })
  .output(v.array(CustomFormatResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Customformat = os
  .route({ method: 'POST', path: '/api/v1/customformat', tags: ['CustomFormat'] })
  .input(CustomFormatResourceSchema)
  .output(CustomFormatResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CustomformatId = os
  .route({ method: 'GET', path: '/api/v1/customformat/{id}', tags: ['CustomFormat'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(CustomFormatResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1CustomformatId = os
  .route({ method: 'PUT', path: '/api/v1/customformat/{id}', tags: ['CustomFormat'] })
  .input(
    v.object({
      id: v.string(),
      name: v.optional(v.nullable(v.string())),
      includeCustomFormatWhenRenaming: v.optional(v.nullable(v.boolean())),
      specifications: v.optional(v.nullable(v.array(CustomFormatSpecificationSchemaSchema))),
    }),
  )
  .output(CustomFormatResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CustomformatId = os
  .route({ method: 'DELETE', path: '/api/v1/customformat/{id}', tags: ['CustomFormat'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CustomformatSchema = os
  .route({ method: 'GET', path: '/api/v1/customformat/schema', tags: ['CustomFormat'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WantedCutoff = os
  .route({ method: 'GET', path: '/api/v1/wanted/cutoff', tags: ['Cutoff'] })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      sortKey: v.optional(v.string()),
      sortDirection: v.optional(SortDirectionSchema),
      includeAuthor: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      monitored: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      ),
    }),
  )
  .output(BookResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WantedCutoffId = os
  .route({ method: 'GET', path: '/api/v1/wanted/cutoff/{id}', tags: ['Cutoff'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(BookResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Delayprofile = os
  .route({ method: 'GET', path: '/api/v1/delayprofile', tags: ['DelayProfile'] })
  .output(v.array(DelayProfileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Delayprofile = os
  .route({ method: 'POST', path: '/api/v1/delayprofile', tags: ['DelayProfile'] })
  .input(DelayProfileResourceSchema)
  .output(DelayProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DelayprofileId = os
  .route({ method: 'GET', path: '/api/v1/delayprofile/{id}', tags: ['DelayProfile'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(DelayProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DelayprofileId = os
  .route({ method: 'PUT', path: '/api/v1/delayprofile/{id}', tags: ['DelayProfile'] })
  .input(
    v.object({
      id: v.string(),
      enableUsenet: v.optional(v.boolean()),
      enableTorrent: v.optional(v.boolean()),
      preferredProtocol: v.optional(DownloadProtocolSchema),
      usenetDelay: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      torrentDelay: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      bypassIfHighestQuality: v.optional(v.boolean()),
      bypassIfAboveCustomFormatScore: v.optional(v.boolean()),
      minimumCustomFormatScore: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      order: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
    }),
  )
  .output(DelayProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DelayprofileId = os
  .route({ method: 'DELETE', path: '/api/v1/delayprofile/{id}', tags: ['DelayProfile'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DelayprofileReorderId = os
  .route({ method: 'PUT', path: '/api/v1/delayprofile/reorder/{id}', tags: ['DelayProfile'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      afterId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(DevelopmentConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ConfigDevelopmentId = os
  .route({ method: 'PUT', path: '/api/v1/config/development/{id}', tags: ['DevelopmentConfig'] })
  .input(
    v.object({
      id: v.string(),
      metadataSource: v.optional(v.nullable(v.string())),
      consoleLogLevel: v.optional(v.nullable(v.string())),
      logSql: v.optional(v.boolean()),
      logRotate: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      filterSentryEvents: v.optional(v.boolean()),
    }),
  )
  .output(DevelopmentConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Diskspace = os
  .route({ method: 'GET', path: '/api/v1/diskspace', tags: ['DiskSpace'] })
  .output(v.array(DiskSpaceResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Downloadclient = os
  .route({ method: 'GET', path: '/api/v1/downloadclient', tags: ['DownloadClient'] })
  .output(v.array(DownloadClientResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Downloadclient = os
  .route({ method: 'POST', path: '/api/v1/downloadclient', tags: ['DownloadClient'] })
  .input(
    v.object({
      forceSave: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      id: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      name: v.optional(v.nullable(v.string())),
      fields: v.optional(v.nullable(v.array(FieldSchema))),
      implementationName: v.optional(v.nullable(v.string())),
      implementation: v.optional(v.nullable(v.string())),
      configContract: v.optional(v.nullable(v.string())),
      infoLink: v.optional(v.nullable(v.string())),
      message: v.optional(ProviderMessageSchema),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      presets: v.optional(v.nullable(v.array(DownloadClientResourceSchema))),
      enable: v.optional(v.boolean()),
      protocol: v.optional(DownloadProtocolSchema),
      priority: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      removeCompletedDownloads: v.optional(v.boolean()),
      removeFailedDownloads: v.optional(v.boolean()),
    }),
  )
  .output(DownloadClientResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DownloadclientId = os
  .route({ method: 'GET', path: '/api/v1/downloadclient/{id}', tags: ['DownloadClient'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(DownloadClientResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DownloadclientId = os
  .route({ method: 'PUT', path: '/api/v1/downloadclient/{id}', tags: ['DownloadClient'] })
  .input(
    v.object({
      id: v.string(),
      forceSave: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      name: v.optional(v.nullable(v.string())),
      fields: v.optional(v.nullable(v.array(FieldSchema))),
      implementationName: v.optional(v.nullable(v.string())),
      implementation: v.optional(v.nullable(v.string())),
      configContract: v.optional(v.nullable(v.string())),
      infoLink: v.optional(v.nullable(v.string())),
      message: v.optional(ProviderMessageSchema),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      presets: v.optional(v.nullable(v.array(DownloadClientResourceSchema))),
      enable: v.optional(v.boolean()),
      protocol: v.optional(DownloadProtocolSchema),
      priority: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      removeCompletedDownloads: v.optional(v.boolean()),
      removeFailedDownloads: v.optional(v.boolean()),
    }),
  )
  .output(DownloadClientResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DownloadclientId = os
  .route({ method: 'DELETE', path: '/api/v1/downloadclient/{id}', tags: ['DownloadClient'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  .output(v.array(DownloadClientResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DownloadclientTest = os
  .route({ method: 'POST', path: '/api/v1/downloadclient/test', tags: ['DownloadClient'] })
  .input(
    v.object({
      forceTest: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      id: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      name: v.optional(v.nullable(v.string())),
      fields: v.optional(v.nullable(v.array(FieldSchema))),
      implementationName: v.optional(v.nullable(v.string())),
      implementation: v.optional(v.nullable(v.string())),
      configContract: v.optional(v.nullable(v.string())),
      infoLink: v.optional(v.nullable(v.string())),
      message: v.optional(ProviderMessageSchema),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      presets: v.optional(v.nullable(v.array(DownloadClientResourceSchema))),
      enable: v.optional(v.boolean()),
      protocol: v.optional(DownloadProtocolSchema),
      priority: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      removeCompletedDownloads: v.optional(v.boolean()),
      removeFailedDownloads: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DownloadclientTestall = os
  .route({ method: 'POST', path: '/api/v1/downloadclient/testall', tags: ['DownloadClient'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DownloadclientActionName = os
  .route({ method: 'POST', path: '/api/v1/downloadclient/action/{name}', tags: ['DownloadClient'] })
  .input(
    v.object({
      name: v.string(),
      id: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      fields: v.optional(v.nullable(v.array(FieldSchema))),
      implementationName: v.optional(v.nullable(v.string())),
      implementation: v.optional(v.nullable(v.string())),
      configContract: v.optional(v.nullable(v.string())),
      infoLink: v.optional(v.nullable(v.string())),
      message: v.optional(ProviderMessageSchema),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      presets: v.optional(v.nullable(v.array(DownloadClientResourceSchema))),
      enable: v.optional(v.boolean()),
      protocol: v.optional(DownloadProtocolSchema),
      priority: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      removeCompletedDownloads: v.optional(v.boolean()),
      removeFailedDownloads: v.optional(v.boolean()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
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
    v.object({
      id: v.string(),
      downloadClientWorkingFolders: v.optional(v.nullable(v.string())),
      enableCompletedDownloadHandling: v.optional(v.boolean()),
      autoRedownloadFailed: v.optional(v.boolean()),
      autoRedownloadFailedFromInteractiveSearch: v.optional(v.boolean()),
    }),
  )
  .output(DownloadClientConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Edition = os
  .route({ method: 'GET', path: '/api/v1/edition', tags: ['Edition'] })
  .input(
    v.object({
      bookId: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', items: { type: 'integer', format: 'int32' } }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
      ),
    }),
  )
  .output(v.array(EditionResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Filesystem = os
  .route({ method: 'GET', path: '/api/v1/filesystem', tags: ['FileSystem'] })
  .input(
    v.object({
      path: v.optional(v.string()),
      includeFiles: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      allowFoldersWithoutTrailingSlashes: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1FilesystemType = os
  .route({ method: 'GET', path: '/api/v1/filesystem/type', tags: ['FileSystem'] })
  .input(v.object({ path: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1FilesystemMediafiles = os
  .route({ method: 'GET', path: '/api/v1/filesystem/mediafiles', tags: ['FileSystem'] })
  .input(v.object({ path: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Health = os
  .route({ method: 'GET', path: '/api/v1/health', tags: ['Health'] })
  .output(v.array(HealthResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1History = os
  .route({ method: 'GET', path: '/api/v1/history', tags: ['History'] })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      sortKey: v.optional(v.string()),
      sortDirection: v.optional(SortDirectionSchema),
      includeAuthor: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
      includeBook: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
      eventType: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', items: { type: 'integer', format: 'int32' } }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
      ),
      bookId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      downloadId: v.optional(v.string()),
    }),
  )
  .output(HistoryResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1HistorySince = os
  .route({ method: 'GET', path: '/api/v1/history/since', tags: ['History'] })
  .input(
    v.object({
      date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      eventType: v.optional(EntityHistoryEventTypeSchema),
      includeAuthor: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      includeBook: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
    }),
  )
  .output(v.array(HistoryResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1HistoryAuthor = os
  .route({ method: 'GET', path: '/api/v1/history/author', tags: ['History'] })
  .input(
    v.object({
      authorId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      bookId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      eventType: v.optional(EntityHistoryEventTypeSchema),
      includeAuthor: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      includeBook: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
    }),
  )
  .output(v.array(HistoryResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1HistoryFailedId = os
  .route({ method: 'POST', path: '/api/v1/history/failed/{id}', tags: ['History'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(HostConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ConfigHostId = os
  .route({ method: 'PUT', path: '/api/v1/config/host/{id}', tags: ['HostConfig'] })
  .input(
    v.object({
      id: v.string(),
      bindAddress: v.optional(v.nullable(v.string())),
      port: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      sslPort: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      enableSsl: v.optional(v.boolean()),
      launchBrowser: v.optional(v.boolean()),
      authenticationMethod: v.optional(AuthenticationTypeSchema),
      authenticationRequired: v.optional(AuthenticationRequiredTypeSchema),
      analyticsEnabled: v.optional(v.boolean()),
      username: v.optional(v.nullable(v.string())),
      password: v.optional(v.nullable(v.string())),
      passwordConfirmation: v.optional(v.nullable(v.string())),
      logLevel: v.optional(v.nullable(v.string())),
      consoleLogLevel: v.optional(v.nullable(v.string())),
      branch: v.optional(v.nullable(v.string())),
      apiKey: v.optional(v.nullable(v.string())),
      sslCertPath: v.optional(v.nullable(v.string())),
      sslCertPassword: v.optional(v.nullable(v.string())),
      urlBase: v.optional(v.nullable(v.string())),
      instanceName: v.optional(v.nullable(v.string())),
      applicationUrl: v.optional(v.nullable(v.string())),
      updateAutomatically: v.optional(v.boolean()),
      updateMechanism: v.optional(UpdateMechanismSchema),
      updateScriptPath: v.optional(v.nullable(v.string())),
      proxyEnabled: v.optional(v.boolean()),
      proxyType: v.optional(ProxyTypeSchema),
      proxyHostname: v.optional(v.nullable(v.string())),
      proxyPort: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      proxyUsername: v.optional(v.nullable(v.string())),
      proxyPassword: v.optional(v.nullable(v.string())),
      proxyBypassFilter: v.optional(v.nullable(v.string())),
      proxyBypassLocalAddresses: v.optional(v.boolean()),
      certificateValidation: v.optional(CertificateValidationTypeSchema),
      backupFolder: v.optional(v.nullable(v.string())),
      backupInterval: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      backupRetention: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      trustCgnatIpAddresses: v.optional(v.boolean()),
    }),
  )
  .output(HostConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Importlist = os
  .route({ method: 'GET', path: '/api/v1/importlist', tags: ['ImportList'] })
  .output(v.array(ImportListResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Importlist = os
  .route({ method: 'POST', path: '/api/v1/importlist', tags: ['ImportList'] })
  .input(
    v.object({
      forceSave: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      id: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      name: v.optional(v.nullable(v.string())),
      fields: v.optional(v.nullable(v.array(FieldSchema))),
      implementationName: v.optional(v.nullable(v.string())),
      implementation: v.optional(v.nullable(v.string())),
      configContract: v.optional(v.nullable(v.string())),
      infoLink: v.optional(v.nullable(v.string())),
      message: v.optional(ProviderMessageSchema),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      presets: v.optional(v.nullable(v.array(ImportListResourceSchema))),
      enableAutomaticAdd: v.optional(v.boolean()),
      shouldMonitor: v.optional(ImportListMonitorTypeSchema),
      shouldMonitorExisting: v.optional(v.boolean()),
      shouldSearch: v.optional(v.boolean()),
      rootFolderPath: v.optional(v.nullable(v.string())),
      monitorNewItems: v.optional(NewItemMonitorTypesSchema),
      qualityProfileId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      metadataProfileId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      listType: v.optional(ImportListTypeSchema),
      listOrder: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      minRefreshInterval: v.optional(v.string()),
    }),
  )
  .output(ImportListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ImportlistId = os
  .route({ method: 'GET', path: '/api/v1/importlist/{id}', tags: ['ImportList'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ImportListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ImportlistId = os
  .route({ method: 'PUT', path: '/api/v1/importlist/{id}', tags: ['ImportList'] })
  .input(
    v.object({
      id: v.string(),
      forceSave: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      name: v.optional(v.nullable(v.string())),
      fields: v.optional(v.nullable(v.array(FieldSchema))),
      implementationName: v.optional(v.nullable(v.string())),
      implementation: v.optional(v.nullable(v.string())),
      configContract: v.optional(v.nullable(v.string())),
      infoLink: v.optional(v.nullable(v.string())),
      message: v.optional(ProviderMessageSchema),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      presets: v.optional(v.nullable(v.array(ImportListResourceSchema))),
      enableAutomaticAdd: v.optional(v.boolean()),
      shouldMonitor: v.optional(ImportListMonitorTypeSchema),
      shouldMonitorExisting: v.optional(v.boolean()),
      shouldSearch: v.optional(v.boolean()),
      rootFolderPath: v.optional(v.nullable(v.string())),
      monitorNewItems: v.optional(NewItemMonitorTypesSchema),
      qualityProfileId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      metadataProfileId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      listType: v.optional(ImportListTypeSchema),
      listOrder: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      minRefreshInterval: v.optional(v.string()),
    }),
  )
  .output(ImportListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ImportlistId = os
  .route({ method: 'DELETE', path: '/api/v1/importlist/{id}', tags: ['ImportList'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  .output(v.array(ImportListResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ImportlistTest = os
  .route({ method: 'POST', path: '/api/v1/importlist/test', tags: ['ImportList'] })
  .input(
    v.object({
      forceTest: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      id: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      name: v.optional(v.nullable(v.string())),
      fields: v.optional(v.nullable(v.array(FieldSchema))),
      implementationName: v.optional(v.nullable(v.string())),
      implementation: v.optional(v.nullable(v.string())),
      configContract: v.optional(v.nullable(v.string())),
      infoLink: v.optional(v.nullable(v.string())),
      message: v.optional(ProviderMessageSchema),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      presets: v.optional(v.nullable(v.array(ImportListResourceSchema))),
      enableAutomaticAdd: v.optional(v.boolean()),
      shouldMonitor: v.optional(ImportListMonitorTypeSchema),
      shouldMonitorExisting: v.optional(v.boolean()),
      shouldSearch: v.optional(v.boolean()),
      rootFolderPath: v.optional(v.nullable(v.string())),
      monitorNewItems: v.optional(NewItemMonitorTypesSchema),
      qualityProfileId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      metadataProfileId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      listType: v.optional(ImportListTypeSchema),
      listOrder: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      minRefreshInterval: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ImportlistTestall = os
  .route({ method: 'POST', path: '/api/v1/importlist/testall', tags: ['ImportList'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ImportlistActionName = os
  .route({ method: 'POST', path: '/api/v1/importlist/action/{name}', tags: ['ImportList'] })
  .input(
    v.object({
      name: v.string(),
      id: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      fields: v.optional(v.nullable(v.array(FieldSchema))),
      implementationName: v.optional(v.nullable(v.string())),
      implementation: v.optional(v.nullable(v.string())),
      configContract: v.optional(v.nullable(v.string())),
      infoLink: v.optional(v.nullable(v.string())),
      message: v.optional(ProviderMessageSchema),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      presets: v.optional(v.nullable(v.array(ImportListResourceSchema))),
      enableAutomaticAdd: v.optional(v.boolean()),
      shouldMonitor: v.optional(ImportListMonitorTypeSchema),
      shouldMonitorExisting: v.optional(v.boolean()),
      shouldSearch: v.optional(v.boolean()),
      rootFolderPath: v.optional(v.nullable(v.string())),
      monitorNewItems: v.optional(NewItemMonitorTypesSchema),
      qualityProfileId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      metadataProfileId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      listType: v.optional(ImportListTypeSchema),
      listOrder: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      minRefreshInterval: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Importlistexclusion = os
  .route({ method: 'GET', path: '/api/v1/importlistexclusion', tags: ['ImportListExclusion'] })
  .output(v.array(ImportListExclusionResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Importlistexclusion = os
  .route({ method: 'POST', path: '/api/v1/importlistexclusion', tags: ['ImportListExclusion'] })
  .input(ImportListExclusionResourceSchema)
  .output(ImportListExclusionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ImportlistexclusionId = os
  .route({ method: 'GET', path: '/api/v1/importlistexclusion/{id}', tags: ['ImportListExclusion'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ImportListExclusionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ImportlistexclusionId = os
  .route({ method: 'PUT', path: '/api/v1/importlistexclusion/{id}', tags: ['ImportListExclusion'] })
  .input(
    v.object({
      id: v.string(),
      foreignId: v.optional(v.nullable(v.string())),
      authorName: v.optional(v.nullable(v.string())),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Indexer = os
  .route({ method: 'GET', path: '/api/v1/indexer', tags: ['Indexer'] })
  .output(v.array(IndexerResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Indexer = os
  .route({ method: 'POST', path: '/api/v1/indexer', tags: ['Indexer'] })
  .input(
    v.object({
      forceSave: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      id: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      name: v.optional(v.nullable(v.string())),
      fields: v.optional(v.nullable(v.array(FieldSchema))),
      implementationName: v.optional(v.nullable(v.string())),
      implementation: v.optional(v.nullable(v.string())),
      configContract: v.optional(v.nullable(v.string())),
      infoLink: v.optional(v.nullable(v.string())),
      message: v.optional(ProviderMessageSchema),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      presets: v.optional(v.nullable(v.array(IndexerResourceSchema))),
      enableRss: v.optional(v.boolean()),
      enableAutomaticSearch: v.optional(v.boolean()),
      enableInteractiveSearch: v.optional(v.boolean()),
      supportsRss: v.optional(v.boolean()),
      supportsSearch: v.optional(v.boolean()),
      protocol: v.optional(DownloadProtocolSchema),
      priority: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      downloadClientId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  )
  .output(IndexerResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1IndexerId = os
  .route({ method: 'GET', path: '/api/v1/indexer/{id}', tags: ['Indexer'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(IndexerResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1IndexerId = os
  .route({ method: 'PUT', path: '/api/v1/indexer/{id}', tags: ['Indexer'] })
  .input(
    v.object({
      id: v.string(),
      forceSave: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      name: v.optional(v.nullable(v.string())),
      fields: v.optional(v.nullable(v.array(FieldSchema))),
      implementationName: v.optional(v.nullable(v.string())),
      implementation: v.optional(v.nullable(v.string())),
      configContract: v.optional(v.nullable(v.string())),
      infoLink: v.optional(v.nullable(v.string())),
      message: v.optional(ProviderMessageSchema),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      presets: v.optional(v.nullable(v.array(IndexerResourceSchema))),
      enableRss: v.optional(v.boolean()),
      enableAutomaticSearch: v.optional(v.boolean()),
      enableInteractiveSearch: v.optional(v.boolean()),
      supportsRss: v.optional(v.boolean()),
      supportsSearch: v.optional(v.boolean()),
      protocol: v.optional(DownloadProtocolSchema),
      priority: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      downloadClientId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  )
  .output(IndexerResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1IndexerId = os
  .route({ method: 'DELETE', path: '/api/v1/indexer/{id}', tags: ['Indexer'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  .output(v.array(IndexerResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IndexerTest = os
  .route({ method: 'POST', path: '/api/v1/indexer/test', tags: ['Indexer'] })
  .input(
    v.object({
      forceTest: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      id: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      name: v.optional(v.nullable(v.string())),
      fields: v.optional(v.nullable(v.array(FieldSchema))),
      implementationName: v.optional(v.nullable(v.string())),
      implementation: v.optional(v.nullable(v.string())),
      configContract: v.optional(v.nullable(v.string())),
      infoLink: v.optional(v.nullable(v.string())),
      message: v.optional(ProviderMessageSchema),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      presets: v.optional(v.nullable(v.array(IndexerResourceSchema))),
      enableRss: v.optional(v.boolean()),
      enableAutomaticSearch: v.optional(v.boolean()),
      enableInteractiveSearch: v.optional(v.boolean()),
      supportsRss: v.optional(v.boolean()),
      supportsSearch: v.optional(v.boolean()),
      protocol: v.optional(DownloadProtocolSchema),
      priority: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      downloadClientId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IndexerTestall = os
  .route({ method: 'POST', path: '/api/v1/indexer/testall', tags: ['Indexer'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1IndexerActionName = os
  .route({ method: 'POST', path: '/api/v1/indexer/action/{name}', tags: ['Indexer'] })
  .input(
    v.object({
      name: v.string(),
      id: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      fields: v.optional(v.nullable(v.array(FieldSchema))),
      implementationName: v.optional(v.nullable(v.string())),
      implementation: v.optional(v.nullable(v.string())),
      configContract: v.optional(v.nullable(v.string())),
      infoLink: v.optional(v.nullable(v.string())),
      message: v.optional(ProviderMessageSchema),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      presets: v.optional(v.nullable(v.array(IndexerResourceSchema))),
      enableRss: v.optional(v.boolean()),
      enableAutomaticSearch: v.optional(v.boolean()),
      enableInteractiveSearch: v.optional(v.boolean()),
      supportsRss: v.optional(v.boolean()),
      supportsSearch: v.optional(v.boolean()),
      protocol: v.optional(DownloadProtocolSchema),
      priority: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      downloadClientId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(IndexerConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ConfigIndexerId = os
  .route({ method: 'PUT', path: '/api/v1/config/indexer/{id}', tags: ['IndexerConfig'] })
  .input(
    v.object({
      id: v.string(),
      minimumAge: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      maximumSize: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      retention: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      rssSyncInterval: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  )
  .output(IndexerConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Indexerflag = os
  .route({ method: 'GET', path: '/api/v1/indexerflag', tags: ['IndexerFlag'] })
  .output(v.array(IndexerFlagResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Language = os
  .route({ method: 'GET', path: '/api/v1/language', tags: ['Language'] })
  .output(v.array(LanguageResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LanguageId = os
  .route({ method: 'GET', path: '/api/v1/language/{id}', tags: ['Language'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(LanguageResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Localization = os
  .route({ method: 'GET', path: '/api/v1/localization', tags: ['Localization'] })
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Log = os
  .route({ method: 'GET', path: '/api/v1/log', tags: ['Log'] })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      sortKey: v.optional(v.string()),
      sortDirection: v.optional(SortDirectionSchema),
      level: v.optional(v.string()),
    }),
  )
  .output(LogResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LogFile = os
  .route({ method: 'GET', path: '/api/v1/log/file', tags: ['LogFile'] })
  .output(v.array(LogFileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LogFileFilename = os
  .route({ method: 'GET', path: '/api/v1/log/file/{filename}', tags: ['LogFile'] })
  .input(v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Manualimport = os
  .route({ method: 'GET', path: '/api/v1/manualimport', tags: ['ManualImport'] })
  .input(
    v.object({
      folder: v.optional(v.string()),
      downloadId: v.optional(v.string()),
      authorId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      filterExistingFiles: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      ),
      replaceExistingFiles: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      ),
    }),
  )
  .output(v.array(ManualImportResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Manualimport = os
  .route({ method: 'POST', path: '/api/v1/manualimport', tags: ['ManualImport'] })
  .input(v.array(ManualImportUpdateResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MediacoverAuthorAuthorIdFilename = os
  .route({
    method: 'GET',
    path: '/api/v1/mediacover/author/{authorId}/{filename}',
    tags: ['MediaCover'],
  })
  .input(
    v.object({
      authorId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filename: v.pipe(v.string(), v.regex(/(.+)\.(jpg|png|gif)/)),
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
    v.object({
      bookId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filename: v.pipe(v.string(), v.regex(/(.+)\.(jpg|png|gif)/)),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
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
    v.object({
      id: v.string(),
      autoUnmonitorPreviouslyDownloadedBooks: v.optional(v.boolean()),
      recycleBin: v.optional(v.nullable(v.string())),
      recycleBinCleanupDays: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      downloadPropersAndRepacks: v.optional(ProperDownloadTypesSchema),
      createEmptyAuthorFolders: v.optional(v.boolean()),
      deleteEmptyFolders: v.optional(v.boolean()),
      fileDate: v.optional(FileDateTypeSchema),
      watchLibraryForChanges: v.optional(v.boolean()),
      rescanAfterRefresh: v.optional(RescanAfterRefreshTypeSchema),
      allowFingerprinting: v.optional(AllowFingerprintingSchema),
      setPermissionsLinux: v.optional(v.boolean()),
      chmodFolder: v.optional(v.nullable(v.string())),
      chownGroup: v.optional(v.nullable(v.string())),
      skipFreeSpaceCheckWhenImporting: v.optional(v.boolean()),
      minimumFreeSpaceWhenImporting: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      copyUsingHardlinks: v.optional(v.boolean()),
      importExtraFiles: v.optional(v.boolean()),
      extraFileExtensions: v.optional(v.nullable(v.string())),
    }),
  )
  .output(MediaManagementConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Metadata = os
  .route({ method: 'GET', path: '/api/v1/metadata', tags: ['Metadata'] })
  .output(v.array(MetadataResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Metadata = os
  .route({ method: 'POST', path: '/api/v1/metadata', tags: ['Metadata'] })
  .input(
    v.object({
      forceSave: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      id: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      name: v.optional(v.nullable(v.string())),
      fields: v.optional(v.nullable(v.array(FieldSchema))),
      implementationName: v.optional(v.nullable(v.string())),
      implementation: v.optional(v.nullable(v.string())),
      configContract: v.optional(v.nullable(v.string())),
      infoLink: v.optional(v.nullable(v.string())),
      message: v.optional(ProviderMessageSchema),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      presets: v.optional(v.nullable(v.array(MetadataResourceSchema))),
      enable: v.optional(v.boolean()),
    }),
  )
  .output(MetadataResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetadataId = os
  .route({ method: 'GET', path: '/api/v1/metadata/{id}', tags: ['Metadata'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(MetadataResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1MetadataId = os
  .route({ method: 'PUT', path: '/api/v1/metadata/{id}', tags: ['Metadata'] })
  .input(
    v.object({
      id: v.string(),
      forceSave: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      name: v.optional(v.nullable(v.string())),
      fields: v.optional(v.nullable(v.array(FieldSchema))),
      implementationName: v.optional(v.nullable(v.string())),
      implementation: v.optional(v.nullable(v.string())),
      configContract: v.optional(v.nullable(v.string())),
      infoLink: v.optional(v.nullable(v.string())),
      message: v.optional(ProviderMessageSchema),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      presets: v.optional(v.nullable(v.array(MetadataResourceSchema))),
      enable: v.optional(v.boolean()),
    }),
  )
  .output(MetadataResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1MetadataId = os
  .route({ method: 'DELETE', path: '/api/v1/metadata/{id}', tags: ['Metadata'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetadataSchema = os
  .route({ method: 'GET', path: '/api/v1/metadata/schema', tags: ['Metadata'] })
  .output(v.array(MetadataResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MetadataTest = os
  .route({ method: 'POST', path: '/api/v1/metadata/test', tags: ['Metadata'] })
  .input(
    v.object({
      forceTest: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      id: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      name: v.optional(v.nullable(v.string())),
      fields: v.optional(v.nullable(v.array(FieldSchema))),
      implementationName: v.optional(v.nullable(v.string())),
      implementation: v.optional(v.nullable(v.string())),
      configContract: v.optional(v.nullable(v.string())),
      infoLink: v.optional(v.nullable(v.string())),
      message: v.optional(ProviderMessageSchema),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      presets: v.optional(v.nullable(v.array(MetadataResourceSchema))),
      enable: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MetadataTestall = os
  .route({ method: 'POST', path: '/api/v1/metadata/testall', tags: ['Metadata'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MetadataActionName = os
  .route({ method: 'POST', path: '/api/v1/metadata/action/{name}', tags: ['Metadata'] })
  .input(
    v.object({
      name: v.string(),
      id: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      fields: v.optional(v.nullable(v.array(FieldSchema))),
      implementationName: v.optional(v.nullable(v.string())),
      implementation: v.optional(v.nullable(v.string())),
      configContract: v.optional(v.nullable(v.string())),
      infoLink: v.optional(v.nullable(v.string())),
      message: v.optional(ProviderMessageSchema),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      presets: v.optional(v.nullable(v.array(MetadataResourceSchema))),
      enable: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Metadataprofile = os
  .route({ method: 'GET', path: '/api/v1/metadataprofile', tags: ['MetadataProfile'] })
  .output(v.array(MetadataProfileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Metadataprofile = os
  .route({ method: 'POST', path: '/api/v1/metadataprofile', tags: ['MetadataProfile'] })
  .input(MetadataProfileResourceSchema)
  .output(MetadataProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetadataprofileId = os
  .route({ method: 'GET', path: '/api/v1/metadataprofile/{id}', tags: ['MetadataProfile'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(MetadataProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1MetadataprofileId = os
  .route({ method: 'PUT', path: '/api/v1/metadataprofile/{id}', tags: ['MetadataProfile'] })
  .input(
    v.object({
      id: v.string(),
      name: v.optional(v.nullable(v.string())),
      minPopularity: v.optional(v.number()),
      skipMissingDate: v.optional(v.boolean()),
      skipMissingIsbn: v.optional(v.boolean()),
      skipPartsAndSets: v.optional(v.boolean()),
      skipSeriesSecondary: v.optional(v.boolean()),
      allowedLanguages: v.optional(v.nullable(v.string())),
      minPages: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      ignored: v.optional(v.nullable(v.array(v.string()))),
    }),
  )
  .output(MetadataProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1MetadataprofileId = os
  .route({ method: 'DELETE', path: '/api/v1/metadataprofile/{id}', tags: ['MetadataProfile'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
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
    v.object({
      id: v.string(),
      writeAudioTags: v.optional(WriteAudioTagsTypeSchema),
      scrubAudioTags: v.optional(v.boolean()),
      writeBookTags: v.optional(WriteBookTagsTypeSchema),
      updateCovers: v.optional(v.boolean()),
      embedMetadata: v.optional(v.boolean()),
    }),
  )
  .output(MetadataProviderConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WantedMissing = os
  .route({ method: 'GET', path: '/api/v1/wanted/missing', tags: ['Missing'] })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      sortKey: v.optional(v.string()),
      sortDirection: v.optional(SortDirectionSchema),
      includeAuthor: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      monitored: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      ),
    }),
  )
  .output(BookResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WantedMissingId = os
  .route({ method: 'GET', path: '/api/v1/wanted/missing/{id}', tags: ['Missing'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(NamingConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ConfigNamingId = os
  .route({ method: 'PUT', path: '/api/v1/config/naming/{id}', tags: ['NamingConfig'] })
  .input(
    v.object({
      id: v.string(),
      renameBooks: v.optional(v.boolean()),
      replaceIllegalCharacters: v.optional(v.boolean()),
      colonReplacementFormat: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      standardBookFormat: v.optional(v.nullable(v.string())),
      authorFolderFormat: v.optional(v.nullable(v.string())),
      includeAuthorName: v.optional(v.boolean()),
      includeBookTitle: v.optional(v.boolean()),
      includeQuality: v.optional(v.boolean()),
      replaceSpaces: v.optional(v.boolean()),
      separator: v.optional(v.nullable(v.string())),
      numberStyle: v.optional(v.nullable(v.string())),
    }),
  )
  .output(NamingConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigNamingExamples = os
  .route({ method: 'GET', path: '/api/v1/config/naming/examples', tags: ['NamingConfig'] })
  .input(
    v.object({
      renameBooks: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
      replaceIllegalCharacters: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
      colonReplacementFormat: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      standardBookFormat: v.optional(v.string()),
      authorFolderFormat: v.optional(v.string()),
      includeAuthorName: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
      includeBookTitle: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
      includeQuality: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
      replaceSpaces: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
      separator: v.optional(v.string()),
      numberStyle: v.optional(v.string()),
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      resourceName: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Notification = os
  .route({ method: 'GET', path: '/api/v1/notification', tags: ['Notification'] })
  .output(v.array(NotificationResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Notification = os
  .route({ method: 'POST', path: '/api/v1/notification', tags: ['Notification'] })
  .input(
    v.object({
      forceSave: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      id: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      name: v.optional(v.nullable(v.string())),
      fields: v.optional(v.nullable(v.array(FieldSchema))),
      implementationName: v.optional(v.nullable(v.string())),
      implementation: v.optional(v.nullable(v.string())),
      configContract: v.optional(v.nullable(v.string())),
      infoLink: v.optional(v.nullable(v.string())),
      message: v.optional(ProviderMessageSchema),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      presets: v.optional(v.nullable(v.array(NotificationResourceSchema))),
      link: v.optional(v.nullable(v.string())),
      onGrab: v.optional(v.boolean()),
      onReleaseImport: v.optional(v.boolean()),
      onUpgrade: v.optional(v.boolean()),
      onRename: v.optional(v.boolean()),
      onAuthorAdded: v.optional(v.boolean()),
      onAuthorDelete: v.optional(v.boolean()),
      onBookDelete: v.optional(v.boolean()),
      onBookFileDelete: v.optional(v.boolean()),
      onBookFileDeleteForUpgrade: v.optional(v.boolean()),
      onHealthIssue: v.optional(v.boolean()),
      onDownloadFailure: v.optional(v.boolean()),
      onImportFailure: v.optional(v.boolean()),
      onBookRetag: v.optional(v.boolean()),
      onApplicationUpdate: v.optional(v.boolean()),
      supportsOnGrab: v.optional(v.boolean()),
      supportsOnReleaseImport: v.optional(v.boolean()),
      supportsOnUpgrade: v.optional(v.boolean()),
      supportsOnRename: v.optional(v.boolean()),
      supportsOnAuthorAdded: v.optional(v.boolean()),
      supportsOnAuthorDelete: v.optional(v.boolean()),
      supportsOnBookDelete: v.optional(v.boolean()),
      supportsOnBookFileDelete: v.optional(v.boolean()),
      supportsOnBookFileDeleteForUpgrade: v.optional(v.boolean()),
      supportsOnHealthIssue: v.optional(v.boolean()),
      includeHealthWarnings: v.optional(v.boolean()),
      supportsOnDownloadFailure: v.optional(v.boolean()),
      supportsOnImportFailure: v.optional(v.boolean()),
      supportsOnBookRetag: v.optional(v.boolean()),
      supportsOnApplicationUpdate: v.optional(v.boolean()),
      testCommand: v.optional(v.nullable(v.string())),
    }),
  )
  .output(NotificationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1NotificationId = os
  .route({ method: 'GET', path: '/api/v1/notification/{id}', tags: ['Notification'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(NotificationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1NotificationId = os
  .route({ method: 'PUT', path: '/api/v1/notification/{id}', tags: ['Notification'] })
  .input(
    v.object({
      id: v.string(),
      forceSave: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      name: v.optional(v.nullable(v.string())),
      fields: v.optional(v.nullable(v.array(FieldSchema))),
      implementationName: v.optional(v.nullable(v.string())),
      implementation: v.optional(v.nullable(v.string())),
      configContract: v.optional(v.nullable(v.string())),
      infoLink: v.optional(v.nullable(v.string())),
      message: v.optional(ProviderMessageSchema),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      presets: v.optional(v.nullable(v.array(NotificationResourceSchema))),
      link: v.optional(v.nullable(v.string())),
      onGrab: v.optional(v.boolean()),
      onReleaseImport: v.optional(v.boolean()),
      onUpgrade: v.optional(v.boolean()),
      onRename: v.optional(v.boolean()),
      onAuthorAdded: v.optional(v.boolean()),
      onAuthorDelete: v.optional(v.boolean()),
      onBookDelete: v.optional(v.boolean()),
      onBookFileDelete: v.optional(v.boolean()),
      onBookFileDeleteForUpgrade: v.optional(v.boolean()),
      onHealthIssue: v.optional(v.boolean()),
      onDownloadFailure: v.optional(v.boolean()),
      onImportFailure: v.optional(v.boolean()),
      onBookRetag: v.optional(v.boolean()),
      onApplicationUpdate: v.optional(v.boolean()),
      supportsOnGrab: v.optional(v.boolean()),
      supportsOnReleaseImport: v.optional(v.boolean()),
      supportsOnUpgrade: v.optional(v.boolean()),
      supportsOnRename: v.optional(v.boolean()),
      supportsOnAuthorAdded: v.optional(v.boolean()),
      supportsOnAuthorDelete: v.optional(v.boolean()),
      supportsOnBookDelete: v.optional(v.boolean()),
      supportsOnBookFileDelete: v.optional(v.boolean()),
      supportsOnBookFileDeleteForUpgrade: v.optional(v.boolean()),
      supportsOnHealthIssue: v.optional(v.boolean()),
      includeHealthWarnings: v.optional(v.boolean()),
      supportsOnDownloadFailure: v.optional(v.boolean()),
      supportsOnImportFailure: v.optional(v.boolean()),
      supportsOnBookRetag: v.optional(v.boolean()),
      supportsOnApplicationUpdate: v.optional(v.boolean()),
      testCommand: v.optional(v.nullable(v.string())),
    }),
  )
  .output(NotificationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1NotificationId = os
  .route({ method: 'DELETE', path: '/api/v1/notification/{id}', tags: ['Notification'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1NotificationSchema = os
  .route({ method: 'GET', path: '/api/v1/notification/schema', tags: ['Notification'] })
  .output(v.array(NotificationResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1NotificationTest = os
  .route({ method: 'POST', path: '/api/v1/notification/test', tags: ['Notification'] })
  .input(
    v.object({
      forceTest: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      id: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      name: v.optional(v.nullable(v.string())),
      fields: v.optional(v.nullable(v.array(FieldSchema))),
      implementationName: v.optional(v.nullable(v.string())),
      implementation: v.optional(v.nullable(v.string())),
      configContract: v.optional(v.nullable(v.string())),
      infoLink: v.optional(v.nullable(v.string())),
      message: v.optional(ProviderMessageSchema),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      presets: v.optional(v.nullable(v.array(NotificationResourceSchema))),
      link: v.optional(v.nullable(v.string())),
      onGrab: v.optional(v.boolean()),
      onReleaseImport: v.optional(v.boolean()),
      onUpgrade: v.optional(v.boolean()),
      onRename: v.optional(v.boolean()),
      onAuthorAdded: v.optional(v.boolean()),
      onAuthorDelete: v.optional(v.boolean()),
      onBookDelete: v.optional(v.boolean()),
      onBookFileDelete: v.optional(v.boolean()),
      onBookFileDeleteForUpgrade: v.optional(v.boolean()),
      onHealthIssue: v.optional(v.boolean()),
      onDownloadFailure: v.optional(v.boolean()),
      onImportFailure: v.optional(v.boolean()),
      onBookRetag: v.optional(v.boolean()),
      onApplicationUpdate: v.optional(v.boolean()),
      supportsOnGrab: v.optional(v.boolean()),
      supportsOnReleaseImport: v.optional(v.boolean()),
      supportsOnUpgrade: v.optional(v.boolean()),
      supportsOnRename: v.optional(v.boolean()),
      supportsOnAuthorAdded: v.optional(v.boolean()),
      supportsOnAuthorDelete: v.optional(v.boolean()),
      supportsOnBookDelete: v.optional(v.boolean()),
      supportsOnBookFileDelete: v.optional(v.boolean()),
      supportsOnBookFileDeleteForUpgrade: v.optional(v.boolean()),
      supportsOnHealthIssue: v.optional(v.boolean()),
      includeHealthWarnings: v.optional(v.boolean()),
      supportsOnDownloadFailure: v.optional(v.boolean()),
      supportsOnImportFailure: v.optional(v.boolean()),
      supportsOnBookRetag: v.optional(v.boolean()),
      supportsOnApplicationUpdate: v.optional(v.boolean()),
      testCommand: v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1NotificationTestall = os
  .route({ method: 'POST', path: '/api/v1/notification/testall', tags: ['Notification'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1NotificationActionName = os
  .route({ method: 'POST', path: '/api/v1/notification/action/{name}', tags: ['Notification'] })
  .input(
    v.object({
      name: v.string(),
      id: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      fields: v.optional(v.nullable(v.array(FieldSchema))),
      implementationName: v.optional(v.nullable(v.string())),
      implementation: v.optional(v.nullable(v.string())),
      configContract: v.optional(v.nullable(v.string())),
      infoLink: v.optional(v.nullable(v.string())),
      message: v.optional(ProviderMessageSchema),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      presets: v.optional(v.nullable(v.array(NotificationResourceSchema))),
      link: v.optional(v.nullable(v.string())),
      onGrab: v.optional(v.boolean()),
      onReleaseImport: v.optional(v.boolean()),
      onUpgrade: v.optional(v.boolean()),
      onRename: v.optional(v.boolean()),
      onAuthorAdded: v.optional(v.boolean()),
      onAuthorDelete: v.optional(v.boolean()),
      onBookDelete: v.optional(v.boolean()),
      onBookFileDelete: v.optional(v.boolean()),
      onBookFileDeleteForUpgrade: v.optional(v.boolean()),
      onHealthIssue: v.optional(v.boolean()),
      onDownloadFailure: v.optional(v.boolean()),
      onImportFailure: v.optional(v.boolean()),
      onBookRetag: v.optional(v.boolean()),
      onApplicationUpdate: v.optional(v.boolean()),
      supportsOnGrab: v.optional(v.boolean()),
      supportsOnReleaseImport: v.optional(v.boolean()),
      supportsOnUpgrade: v.optional(v.boolean()),
      supportsOnRename: v.optional(v.boolean()),
      supportsOnAuthorAdded: v.optional(v.boolean()),
      supportsOnAuthorDelete: v.optional(v.boolean()),
      supportsOnBookDelete: v.optional(v.boolean()),
      supportsOnBookFileDelete: v.optional(v.boolean()),
      supportsOnBookFileDeleteForUpgrade: v.optional(v.boolean()),
      supportsOnHealthIssue: v.optional(v.boolean()),
      includeHealthWarnings: v.optional(v.boolean()),
      supportsOnDownloadFailure: v.optional(v.boolean()),
      supportsOnImportFailure: v.optional(v.boolean()),
      supportsOnBookRetag: v.optional(v.boolean()),
      supportsOnApplicationUpdate: v.optional(v.boolean()),
      testCommand: v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Parse = os
  .route({ method: 'GET', path: '/api/v1/parse', tags: ['Parse'] })
  .input(v.object({ title: v.optional(v.string()) }))
  .output(ParseResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1QualitydefinitionId = os
  .route({ method: 'GET', path: '/api/v1/qualitydefinition/{id}', tags: ['QualityDefinition'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(QualityDefinitionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1QualitydefinitionId = os
  .route({ method: 'PUT', path: '/api/v1/qualitydefinition/{id}', tags: ['QualityDefinition'] })
  .input(
    v.object({
      id: v.string(),
      quality: v.optional(QualitySchema),
      title: v.optional(v.nullable(v.string())),
      weight: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      minSize: v.optional(v.nullable(v.number())),
      maxSize: v.optional(v.nullable(v.number())),
    }),
  )
  .output(QualityDefinitionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Qualitydefinition = os
  .route({ method: 'GET', path: '/api/v1/qualitydefinition', tags: ['QualityDefinition'] })
  .output(v.array(QualityDefinitionResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1QualitydefinitionUpdate = os
  .route({ method: 'PUT', path: '/api/v1/qualitydefinition/update', tags: ['QualityDefinition'] })
  .input(v.array(QualityDefinitionResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Qualityprofile = os
  .route({ method: 'GET', path: '/api/v1/qualityprofile', tags: ['QualityProfile'] })
  .output(v.array(QualityProfileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Qualityprofile = os
  .route({ method: 'POST', path: '/api/v1/qualityprofile', tags: ['QualityProfile'] })
  .input(QualityProfileResourceSchema)
  .output(QualityProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1QualityprofileId = os
  .route({ method: 'GET', path: '/api/v1/qualityprofile/{id}', tags: ['QualityProfile'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(QualityProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1QualityprofileId = os
  .route({ method: 'PUT', path: '/api/v1/qualityprofile/{id}', tags: ['QualityProfile'] })
  .input(
    v.object({
      id: v.string(),
      name: v.optional(v.nullable(v.string())),
      upgradeAllowed: v.optional(v.boolean()),
      cutoff: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      items: v.optional(v.nullable(v.array(QualityProfileQualityItemResourceSchema))),
      minFormatScore: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      cutoffFormatScore: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      formatItems: v.optional(v.nullable(v.array(ProfileFormatItemResourceSchema))),
    }),
  )
  .output(QualityProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1QualityprofileId = os
  .route({ method: 'DELETE', path: '/api/v1/qualityprofile/{id}', tags: ['QualityProfile'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      removeFromClient: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      ),
      blocklist: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      skipRedownload: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      changeCategory: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1QueueBulk = os
  .route({ method: 'DELETE', path: '/api/v1/queue/bulk', tags: ['Queue'] })
  .input(
    v.object({
      removeFromClient: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      ),
      blocklist: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      skipRedownload: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      changeCategory: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      ids: v.optional(
        v.nullable(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Queue = os
  .route({ method: 'GET', path: '/api/v1/queue', tags: ['Queue'] })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      sortKey: v.optional(v.string()),
      sortDirection: v.optional(SortDirectionSchema),
      includeUnknownAuthorItems: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      includeAuthor: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      includeBook: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
    }),
  )
  .output(QueueResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1QueueGrabId = os
  .route({ method: 'POST', path: '/api/v1/queue/grab/{id}', tags: ['QueueAction'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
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
    v.object({
      authorId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      bookIds: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', items: { type: 'integer', format: 'int32' } }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
      ),
      includeAuthor: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      includeBook: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      ),
    }),
  )
  .output(v.array(QueueResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1QueueStatus = os
  .route({ method: 'GET', path: '/api/v1/queue/status', tags: ['QueueStatus'] })
  .output(QueueStatusResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Release = os
  .route({ method: 'GET', path: '/api/v1/release', tags: ['Release'] })
  .input(
    v.object({
      bookId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      authorId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(ReleaseResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Release = os
  .route({ method: 'POST', path: '/api/v1/release', tags: ['Release'] })
  .input(ReleaseResourceSchema)
  .output(ReleaseResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Releaseprofile = os
  .route({ method: 'GET', path: '/api/v1/releaseprofile', tags: ['ReleaseProfile'] })
  .output(v.array(ReleaseProfileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Releaseprofile = os
  .route({ method: 'POST', path: '/api/v1/releaseprofile', tags: ['ReleaseProfile'] })
  .input(ReleaseProfileResourceSchema)
  .output(ReleaseProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReleaseprofileId = os
  .route({ method: 'GET', path: '/api/v1/releaseprofile/{id}', tags: ['ReleaseProfile'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ReleaseProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ReleaseprofileId = os
  .route({ method: 'PUT', path: '/api/v1/releaseprofile/{id}', tags: ['ReleaseProfile'] })
  .input(
    v.object({
      id: v.string(),
      enabled: v.optional(v.boolean()),
      required: v.optional(v.nullable(v.array(v.string()))),
      ignored: v.optional(v.nullable(v.array(v.string()))),
      indexerId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      tags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
    }),
  )
  .output(ReleaseProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ReleaseprofileId = os
  .route({ method: 'DELETE', path: '/api/v1/releaseprofile/{id}', tags: ['ReleaseProfile'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  .output(v.array(RemotePathMappingResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Remotepathmapping = os
  .route({ method: 'POST', path: '/api/v1/remotepathmapping', tags: ['RemotePathMapping'] })
  .input(RemotePathMappingResourceSchema)
  .output(RemotePathMappingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RemotepathmappingId = os
  .route({ method: 'GET', path: '/api/v1/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(RemotePathMappingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1RemotepathmappingId = os
  .route({ method: 'PUT', path: '/api/v1/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
  .input(
    v.object({
      id: v.string(),
      host: v.optional(v.nullable(v.string())),
      remotePath: v.optional(v.nullable(v.string())),
      localPath: v.optional(v.nullable(v.string())),
    }),
  )
  .output(RemotePathMappingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1RemotepathmappingId = os
  .route({ method: 'DELETE', path: '/api/v1/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Rename = os
  .route({ method: 'GET', path: '/api/v1/rename', tags: ['RenameBook'] })
  .input(
    v.object({
      authorId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      bookId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(RenameBookResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Retag = os
  .route({ method: 'GET', path: '/api/v1/retag', tags: ['RetagBook'] })
  .input(
    v.object({
      authorId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      bookId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(RetagBookResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Rootfolder = os
  .route({ method: 'GET', path: '/api/v1/rootfolder', tags: ['RootFolder'] })
  .output(v.array(RootFolderResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Rootfolder = os
  .route({ method: 'POST', path: '/api/v1/rootfolder', tags: ['RootFolder'] })
  .input(RootFolderResourceSchema)
  .output(RootFolderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RootfolderId = os
  .route({ method: 'GET', path: '/api/v1/rootfolder/{id}', tags: ['RootFolder'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(RootFolderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1RootfolderId = os
  .route({ method: 'PUT', path: '/api/v1/rootfolder/{id}', tags: ['RootFolder'] })
  .input(
    v.object({
      id: v.string(),
      name: v.optional(v.nullable(v.string())),
      path: v.optional(v.nullable(v.string())),
      defaultMetadataProfileId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      defaultQualityProfileId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      defaultMonitorOption: v.optional(MonitorTypesSchema),
      defaultNewItemMonitorOption: v.optional(NewItemMonitorTypesSchema),
      defaultTags: v.optional(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      ),
      isCalibreLibrary: v.optional(v.boolean()),
      host: v.optional(v.nullable(v.string())),
      port: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      urlBase: v.optional(v.nullable(v.string())),
      username: v.optional(v.nullable(v.string())),
      password: v.optional(v.nullable(v.string())),
      library: v.optional(v.nullable(v.string())),
      outputFormat: v.optional(v.nullable(v.string())),
      outputProfile: v.optional(v.nullable(v.string())),
      useSsl: v.optional(v.boolean()),
      accessible: v.optional(v.boolean()),
      freeSpace: v.optional(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
      totalSpace: v.optional(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
    }),
  )
  .output(RootFolderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1RootfolderId = os
  .route({ method: 'DELETE', path: '/api/v1/rootfolder/{id}', tags: ['RootFolder'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Search = os
  .route({ method: 'GET', path: '/api/v1/search', tags: ['Search'] })
  .input(v.object({ term: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Series = os
  .route({ method: 'GET', path: '/api/v1/series', tags: ['Series'] })
  .input(
    v.object({
      authorId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(SeriesResourceSchema))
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
  .output(v.array(TagResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Tag = os
  .route({ method: 'POST', path: '/api/v1/tag', tags: ['Tag'] })
  .input(TagResourceSchema)
  .output(TagResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TagId = os
  .route({ method: 'GET', path: '/api/v1/tag/{id}', tags: ['Tag'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(TagResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1TagId = os
  .route({ method: 'PUT', path: '/api/v1/tag/{id}', tags: ['Tag'] })
  .input(v.object({ id: v.string(), label: v.optional(v.nullable(v.string())) }))
  .output(TagResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TagId = os
  .route({ method: 'DELETE', path: '/api/v1/tag/{id}', tags: ['Tag'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TagDetail = os
  .route({ method: 'GET', path: '/api/v1/tag/detail', tags: ['TagDetails'] })
  .output(v.array(TagDetailsResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TagDetailId = os
  .route({ method: 'GET', path: '/api/v1/tag/detail/{id}', tags: ['TagDetails'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(TagDetailsResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SystemTask = os
  .route({ method: 'GET', path: '/api/v1/system/task', tags: ['Task'] })
  .output(v.array(TaskResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SystemTaskId = os
  .route({ method: 'GET', path: '/api/v1/system/task/{id}', tags: ['Task'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(TaskResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigUiId = os
  .route({ method: 'GET', path: '/api/v1/config/ui/{id}', tags: ['UiConfig'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(UiConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ConfigUiId = os
  .route({ method: 'PUT', path: '/api/v1/config/ui/{id}', tags: ['UiConfig'] })
  .input(
    v.object({
      id: v.string(),
      firstDayOfWeek: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      calendarWeekColumnHeader: v.optional(v.nullable(v.string())),
      shortDateFormat: v.optional(v.nullable(v.string())),
      longDateFormat: v.optional(v.nullable(v.string())),
      timeFormat: v.optional(v.nullable(v.string())),
      showRelativeDates: v.optional(v.boolean()),
      enableColorImpairedMode: v.optional(v.boolean()),
      uiLanguage: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      theme: v.optional(v.nullable(v.string())),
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
  .output(v.array(UpdateResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LogFileUpdate = os
  .route({ method: 'GET', path: '/api/v1/log/file/update', tags: ['UpdateLogFile'] })
  .output(v.array(LogFileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LogFileUpdateFilename = os
  .route({ method: 'GET', path: '/api/v1/log/file/update/{filename}', tags: ['UpdateLogFile'] })
  .input(v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
