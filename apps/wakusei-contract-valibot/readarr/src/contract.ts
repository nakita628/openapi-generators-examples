import { oc } from '@orpc/contract'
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
  PingResourceSchema,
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
} from './components'

export const contract = {
  getApi: oc
    .route({ method: 'GET', path: '/api', tags: ['ApiInfo'] })
    .output(ApiInfoResourceSchema),
  getLogin: oc.route({ method: 'GET', path: '/login', tags: ['StaticResource'] }),
  postLogin: oc
    .route({ method: 'POST', path: '/login', tags: ['Authentication'] })
    .input(v.object({ returnUrl: v.optional(v.string()) })),
  getLogout: oc.route({ method: 'GET', path: '/logout', tags: ['Authentication'] }),
  getApiV1Author: oc
    .route({ method: 'GET', path: '/api/v1/author', tags: ['Author'] })
    .output(v.array(AuthorResourceSchema)),
  postApiV1Author: oc
    .route({ method: 'POST', path: '/api/v1/author', tags: ['Author'] })
    .input(AuthorResourceSchema)
    .output(AuthorResourceSchema),
  getApiV1AuthorId: oc
    .route({ method: 'GET', path: '/api/v1/author/{id}', tags: ['Author'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(AuthorResourceSchema),
  putApiV1AuthorId: oc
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
    .output(AuthorResourceSchema),
  deleteApiV1AuthorId: oc
    .route({ method: 'DELETE', path: '/api/v1/author/{id}', tags: ['Author'] })
    .input(
      v.object({
        id: v.pipe(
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
    ),
  putApiV1AuthorEditor: oc
    .route({ method: 'PUT', path: '/api/v1/author/editor', tags: ['AuthorEditor'] })
    .input(AuthorEditorResourceSchema),
  deleteApiV1AuthorEditor: oc
    .route({ method: 'DELETE', path: '/api/v1/author/editor', tags: ['AuthorEditor'] })
    .input(AuthorEditorResourceSchema),
  getApiV1AuthorLookup: oc
    .route({ method: 'GET', path: '/api/v1/author/lookup', tags: ['AuthorLookup'] })
    .input(v.object({ term: v.optional(v.string()) })),
  getApiV1SystemBackup: oc
    .route({ method: 'GET', path: '/api/v1/system/backup', tags: ['Backup'] })
    .output(v.array(BackupResourceSchema)),
  deleteApiV1SystemBackupId: oc
    .route({ method: 'DELETE', path: '/api/v1/system/backup/{id}', tags: ['Backup'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    ),
  postApiV1SystemBackupRestoreId: oc
    .route({ method: 'POST', path: '/api/v1/system/backup/restore/{id}', tags: ['Backup'] })
    .input(
      v.object({
        id: v.pipe(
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
    .output(BlocklistResourcePagingResourceSchema),
  deleteApiV1BlocklistId: oc
    .route({ method: 'DELETE', path: '/api/v1/blocklist/{id}', tags: ['Blocklist'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    ),
  deleteApiV1BlocklistBulk: oc
    .route({ method: 'DELETE', path: '/api/v1/blocklist/bulk', tags: ['Blocklist'] })
    .input(BlocklistBulkResourceSchema),
  getApiV1Book: oc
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
    .output(v.array(BookResourceSchema)),
  postApiV1Book: oc
    .route({ method: 'POST', path: '/api/v1/book', tags: ['Book'] })
    .input(BookResourceSchema)
    .output(BookResourceSchema),
  getApiV1BookIdOverview: oc
    .route({ method: 'GET', path: '/api/v1/book/{id}/overview', tags: ['Book'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    ),
  getApiV1BookId: oc
    .route({ method: 'GET', path: '/api/v1/book/{id}', tags: ['Book'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(BookResourceSchema),
  putApiV1BookId: oc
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
    .output(BookResourceSchema),
  deleteApiV1BookId: oc
    .route({ method: 'DELETE', path: '/api/v1/book/{id}', tags: ['Book'] })
    .input(
      v.object({
        id: v.pipe(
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
    ),
  putApiV1BookMonitor: oc
    .route({ method: 'PUT', path: '/api/v1/book/monitor', tags: ['Book'] })
    .input(BooksMonitoredResourceSchema),
  putApiV1BookEditor: oc
    .route({ method: 'PUT', path: '/api/v1/book/editor', tags: ['BookEditor'] })
    .input(BookEditorResourceSchema),
  deleteApiV1BookEditor: oc
    .route({ method: 'DELETE', path: '/api/v1/book/editor', tags: ['BookEditor'] })
    .input(BookEditorResourceSchema),
  getApiV1Bookfile: oc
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
    .output(v.array(BookFileResourceSchema)),
  getApiV1BookfileId: oc
    .route({ method: 'GET', path: '/api/v1/bookfile/{id}', tags: ['BookFile'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(BookFileResourceSchema),
  putApiV1BookfileId: oc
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
    .output(BookFileResourceSchema),
  deleteApiV1BookfileId: oc
    .route({ method: 'DELETE', path: '/api/v1/bookfile/{id}', tags: ['BookFile'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    ),
  putApiV1BookfileEditor: oc
    .route({ method: 'PUT', path: '/api/v1/bookfile/editor', tags: ['BookFile'] })
    .input(BookFileListResourceSchema),
  deleteApiV1BookfileBulk: oc
    .route({ method: 'DELETE', path: '/api/v1/bookfile/bulk', tags: ['BookFile'] })
    .input(BookFileListResourceSchema),
  getApiV1BookLookup: oc
    .route({ method: 'GET', path: '/api/v1/book/lookup', tags: ['BookLookup'] })
    .input(v.object({ term: v.optional(v.string()) })),
  postApiV1Bookshelf: oc
    .route({ method: 'POST', path: '/api/v1/bookshelf', tags: ['Bookshelf'] })
    .input(BookshelfResourceSchema),
  getApiV1Calendar: oc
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
    .output(v.array(BookResourceSchema)),
  getApiV1CalendarId: oc
    .route({ method: 'GET', path: '/api/v1/calendar/{id}', tags: ['Calendar'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(BookResourceSchema),
  getFeedV1CalendarReadarrIcs: oc
    .route({ method: 'GET', path: '/feed/v1/calendar/readarr.ics', tags: ['CalendarFeed'] })
    .input(
      v.object({
        pastDays: v.optional(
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
              '7',
            ),
            v.metadata({ default: 7 }),
          ),
        ),
        futureDays: v.optional(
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
              '28',
            ),
            v.metadata({ default: 28 }),
          ),
        ),
        tagList: v.optional(v.optional(v.string(), '')),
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
      }),
    ),
  getApiV1Command: oc
    .route({ method: 'GET', path: '/api/v1/command', tags: ['Command'] })
    .output(v.array(CommandResourceSchema)),
  postApiV1Command: oc
    .route({ method: 'POST', path: '/api/v1/command', tags: ['Command'] })
    .input(CommandResourceSchema)
    .output(CommandResourceSchema),
  getApiV1CommandId: oc
    .route({ method: 'GET', path: '/api/v1/command/{id}', tags: ['Command'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(CommandResourceSchema),
  deleteApiV1CommandId: oc
    .route({ method: 'DELETE', path: '/api/v1/command/{id}', tags: ['Command'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    ),
  getApiV1Customfilter: oc
    .route({ method: 'GET', path: '/api/v1/customfilter', tags: ['CustomFilter'] })
    .output(v.array(CustomFilterResourceSchema)),
  postApiV1Customfilter: oc
    .route({ method: 'POST', path: '/api/v1/customfilter', tags: ['CustomFilter'] })
    .input(CustomFilterResourceSchema)
    .output(CustomFilterResourceSchema),
  getApiV1CustomfilterId: oc
    .route({ method: 'GET', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(CustomFilterResourceSchema),
  putApiV1CustomfilterId: oc
    .route({ method: 'PUT', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
    .input(
      v.object({
        id: v.string(),
        type: v.optional(v.nullable(v.string())),
        label: v.optional(v.nullable(v.string())),
        filters: v.optional(v.nullable(v.array(v.record(v.string(), v.any())))),
      }),
    )
    .output(CustomFilterResourceSchema),
  deleteApiV1CustomfilterId: oc
    .route({ method: 'DELETE', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    ),
  getApiV1Customformat: oc
    .route({ method: 'GET', path: '/api/v1/customformat', tags: ['CustomFormat'] })
    .output(v.array(CustomFormatResourceSchema)),
  postApiV1Customformat: oc
    .route({ method: 'POST', path: '/api/v1/customformat', tags: ['CustomFormat'] })
    .input(CustomFormatResourceSchema)
    .output(CustomFormatResourceSchema),
  getApiV1CustomformatId: oc
    .route({ method: 'GET', path: '/api/v1/customformat/{id}', tags: ['CustomFormat'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(CustomFormatResourceSchema),
  putApiV1CustomformatId: oc
    .route({ method: 'PUT', path: '/api/v1/customformat/{id}', tags: ['CustomFormat'] })
    .input(
      v.object({
        id: v.string(),
        name: v.optional(v.nullable(v.string())),
        includeCustomFormatWhenRenaming: v.optional(v.nullable(v.boolean())),
        specifications: v.optional(v.nullable(v.array(CustomFormatSpecificationSchemaSchema))),
      }),
    )
    .output(CustomFormatResourceSchema),
  deleteApiV1CustomformatId: oc
    .route({ method: 'DELETE', path: '/api/v1/customformat/{id}', tags: ['CustomFormat'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    ),
  getApiV1CustomformatSchema: oc.route({
    method: 'GET',
    path: '/api/v1/customformat/schema',
    tags: ['CustomFormat'],
  }),
  getApiV1WantedCutoff: oc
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
    .output(BookResourcePagingResourceSchema),
  getApiV1WantedCutoffId: oc
    .route({ method: 'GET', path: '/api/v1/wanted/cutoff/{id}', tags: ['Cutoff'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(BookResourceSchema),
  getApiV1Delayprofile: oc
    .route({ method: 'GET', path: '/api/v1/delayprofile', tags: ['DelayProfile'] })
    .output(v.array(DelayProfileResourceSchema)),
  postApiV1Delayprofile: oc
    .route({ method: 'POST', path: '/api/v1/delayprofile', tags: ['DelayProfile'] })
    .input(DelayProfileResourceSchema)
    .output(DelayProfileResourceSchema),
  getApiV1DelayprofileId: oc
    .route({ method: 'GET', path: '/api/v1/delayprofile/{id}', tags: ['DelayProfile'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(DelayProfileResourceSchema),
  putApiV1DelayprofileId: oc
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
    .output(DelayProfileResourceSchema),
  deleteApiV1DelayprofileId: oc
    .route({ method: 'DELETE', path: '/api/v1/delayprofile/{id}', tags: ['DelayProfile'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    ),
  putApiV1DelayprofileReorderId: oc
    .route({ method: 'PUT', path: '/api/v1/delayprofile/reorder/{id}', tags: ['DelayProfile'] })
    .input(
      v.object({
        id: v.pipe(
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
    ),
  getApiV1ConfigDevelopment: oc
    .route({ method: 'GET', path: '/api/v1/config/development', tags: ['DevelopmentConfig'] })
    .output(DevelopmentConfigResourceSchema),
  getApiV1ConfigDevelopmentId: oc
    .route({ method: 'GET', path: '/api/v1/config/development/{id}', tags: ['DevelopmentConfig'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(DevelopmentConfigResourceSchema),
  putApiV1ConfigDevelopmentId: oc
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
    .output(DevelopmentConfigResourceSchema),
  getApiV1Diskspace: oc
    .route({ method: 'GET', path: '/api/v1/diskspace', tags: ['DiskSpace'] })
    .output(v.array(DiskSpaceResourceSchema)),
  getApiV1Downloadclient: oc
    .route({ method: 'GET', path: '/api/v1/downloadclient', tags: ['DownloadClient'] })
    .output(v.array(DownloadClientResourceSchema)),
  postApiV1Downloadclient: oc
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
    .output(DownloadClientResourceSchema),
  getApiV1DownloadclientId: oc
    .route({ method: 'GET', path: '/api/v1/downloadclient/{id}', tags: ['DownloadClient'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(DownloadClientResourceSchema),
  putApiV1DownloadclientId: oc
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
    .output(DownloadClientResourceSchema),
  deleteApiV1DownloadclientId: oc
    .route({ method: 'DELETE', path: '/api/v1/downloadclient/{id}', tags: ['DownloadClient'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    ),
  putApiV1DownloadclientBulk: oc
    .route({ method: 'PUT', path: '/api/v1/downloadclient/bulk', tags: ['DownloadClient'] })
    .input(DownloadClientBulkResourceSchema)
    .output(DownloadClientResourceSchema),
  deleteApiV1DownloadclientBulk: oc
    .route({ method: 'DELETE', path: '/api/v1/downloadclient/bulk', tags: ['DownloadClient'] })
    .input(DownloadClientBulkResourceSchema),
  getApiV1DownloadclientSchema: oc
    .route({ method: 'GET', path: '/api/v1/downloadclient/schema', tags: ['DownloadClient'] })
    .output(v.array(DownloadClientResourceSchema)),
  postApiV1DownloadclientTest: oc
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
    ),
  getApiV1ConfigDownloadclient: oc
    .route({ method: 'GET', path: '/api/v1/config/downloadclient', tags: ['DownloadClientConfig'] })
    .output(DownloadClientConfigResourceSchema),
  getApiV1ConfigDownloadclientId: oc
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
      v.object({
        id: v.string(),
        downloadClientWorkingFolders: v.optional(v.nullable(v.string())),
        enableCompletedDownloadHandling: v.optional(v.boolean()),
        autoRedownloadFailed: v.optional(v.boolean()),
        autoRedownloadFailedFromInteractiveSearch: v.optional(v.boolean()),
      }),
    )
    .output(DownloadClientConfigResourceSchema),
  getApiV1Edition: oc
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
    .output(v.array(EditionResourceSchema)),
  getApiV1Filesystem: oc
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
    ),
  getApiV1FilesystemType: oc
    .route({ method: 'GET', path: '/api/v1/filesystem/type', tags: ['FileSystem'] })
    .input(v.object({ path: v.optional(v.string()) })),
  getApiV1FilesystemMediafiles: oc
    .route({ method: 'GET', path: '/api/v1/filesystem/mediafiles', tags: ['FileSystem'] })
    .input(v.object({ path: v.optional(v.string()) })),
  getApiV1Health: oc
    .route({ method: 'GET', path: '/api/v1/health', tags: ['Health'] })
    .output(v.array(HealthResourceSchema)),
  getApiV1History: oc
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
    .output(HistoryResourcePagingResourceSchema),
  getApiV1HistorySince: oc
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
    .output(v.array(HistoryResourceSchema)),
  getApiV1HistoryAuthor: oc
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
    .output(v.array(HistoryResourceSchema)),
  postApiV1HistoryFailedId: oc
    .route({ method: 'POST', path: '/api/v1/history/failed/{id}', tags: ['History'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    ),
  getApiV1ConfigHost: oc
    .route({ method: 'GET', path: '/api/v1/config/host', tags: ['HostConfig'] })
    .output(HostConfigResourceSchema),
  getApiV1ConfigHostId: oc
    .route({ method: 'GET', path: '/api/v1/config/host/{id}', tags: ['HostConfig'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(HostConfigResourceSchema),
  putApiV1ConfigHostId: oc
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
    .output(HostConfigResourceSchema),
  getApiV1Importlist: oc
    .route({ method: 'GET', path: '/api/v1/importlist', tags: ['ImportList'] })
    .output(v.array(ImportListResourceSchema)),
  postApiV1Importlist: oc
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
    .output(ImportListResourceSchema),
  getApiV1ImportlistId: oc
    .route({ method: 'GET', path: '/api/v1/importlist/{id}', tags: ['ImportList'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(ImportListResourceSchema),
  putApiV1ImportlistId: oc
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
    .output(ImportListResourceSchema),
  deleteApiV1ImportlistId: oc
    .route({ method: 'DELETE', path: '/api/v1/importlist/{id}', tags: ['ImportList'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    ),
  putApiV1ImportlistBulk: oc
    .route({ method: 'PUT', path: '/api/v1/importlist/bulk', tags: ['ImportList'] })
    .input(ImportListBulkResourceSchema)
    .output(ImportListResourceSchema),
  deleteApiV1ImportlistBulk: oc
    .route({ method: 'DELETE', path: '/api/v1/importlist/bulk', tags: ['ImportList'] })
    .input(ImportListBulkResourceSchema),
  getApiV1ImportlistSchema: oc
    .route({ method: 'GET', path: '/api/v1/importlist/schema', tags: ['ImportList'] })
    .output(v.array(ImportListResourceSchema)),
  postApiV1ImportlistTest: oc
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
    ),
  postApiV1ImportlistTestall: oc.route({
    method: 'POST',
    path: '/api/v1/importlist/testall',
    tags: ['ImportList'],
  }),
  postApiV1ImportlistActionName: oc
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
    ),
  getApiV1Importlistexclusion: oc
    .route({ method: 'GET', path: '/api/v1/importlistexclusion', tags: ['ImportListExclusion'] })
    .output(v.array(ImportListExclusionResourceSchema)),
  postApiV1Importlistexclusion: oc
    .route({ method: 'POST', path: '/api/v1/importlistexclusion', tags: ['ImportListExclusion'] })
    .input(ImportListExclusionResourceSchema)
    .output(ImportListExclusionResourceSchema),
  getApiV1ImportlistexclusionId: oc
    .route({
      method: 'GET',
      path: '/api/v1/importlistexclusion/{id}',
      tags: ['ImportListExclusion'],
    })
    .input(
      v.object({
        id: v.pipe(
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
      v.object({
        id: v.string(),
        foreignId: v.optional(v.nullable(v.string())),
        authorName: v.optional(v.nullable(v.string())),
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
      v.object({
        id: v.pipe(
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
      }),
    ),
  getApiV1Indexer: oc
    .route({ method: 'GET', path: '/api/v1/indexer', tags: ['Indexer'] })
    .output(v.array(IndexerResourceSchema)),
  postApiV1Indexer: oc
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
    .output(IndexerResourceSchema),
  getApiV1IndexerId: oc
    .route({ method: 'GET', path: '/api/v1/indexer/{id}', tags: ['Indexer'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(IndexerResourceSchema),
  putApiV1IndexerId: oc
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
    .output(IndexerResourceSchema),
  deleteApiV1IndexerId: oc
    .route({ method: 'DELETE', path: '/api/v1/indexer/{id}', tags: ['Indexer'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    ),
  putApiV1IndexerBulk: oc
    .route({ method: 'PUT', path: '/api/v1/indexer/bulk', tags: ['Indexer'] })
    .input(IndexerBulkResourceSchema)
    .output(IndexerResourceSchema),
  deleteApiV1IndexerBulk: oc
    .route({ method: 'DELETE', path: '/api/v1/indexer/bulk', tags: ['Indexer'] })
    .input(IndexerBulkResourceSchema),
  getApiV1IndexerSchema: oc
    .route({ method: 'GET', path: '/api/v1/indexer/schema', tags: ['Indexer'] })
    .output(v.array(IndexerResourceSchema)),
  postApiV1IndexerTest: oc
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
    ),
  postApiV1IndexerTestall: oc.route({
    method: 'POST',
    path: '/api/v1/indexer/testall',
    tags: ['Indexer'],
  }),
  postApiV1IndexerActionName: oc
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
    ),
  getApiV1ConfigIndexer: oc
    .route({ method: 'GET', path: '/api/v1/config/indexer', tags: ['IndexerConfig'] })
    .output(IndexerConfigResourceSchema),
  getApiV1ConfigIndexerId: oc
    .route({ method: 'GET', path: '/api/v1/config/indexer/{id}', tags: ['IndexerConfig'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(IndexerConfigResourceSchema),
  putApiV1ConfigIndexerId: oc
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
    .output(IndexerConfigResourceSchema),
  getApiV1Indexerflag: oc
    .route({ method: 'GET', path: '/api/v1/indexerflag', tags: ['IndexerFlag'] })
    .output(v.array(IndexerFlagResourceSchema)),
  getApiV1Language: oc
    .route({ method: 'GET', path: '/api/v1/language', tags: ['Language'] })
    .output(v.array(LanguageResourceSchema)),
  getApiV1LanguageId: oc
    .route({ method: 'GET', path: '/api/v1/language/{id}', tags: ['Language'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(LanguageResourceSchema),
  getApiV1Localization: oc
    .route({ method: 'GET', path: '/api/v1/localization', tags: ['Localization'] })
    .output(v.string()),
  getApiV1Log: oc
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
    .output(LogResourcePagingResourceSchema),
  getApiV1LogFile: oc
    .route({ method: 'GET', path: '/api/v1/log/file', tags: ['LogFile'] })
    .output(v.array(LogFileResourceSchema)),
  getApiV1LogFileFilename: oc
    .route({ method: 'GET', path: '/api/v1/log/file/{filename}', tags: ['LogFile'] })
    .input(v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) })),
  getApiV1Manualimport: oc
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
    .output(v.array(ManualImportResourceSchema)),
  postApiV1Manualimport: oc
    .route({ method: 'POST', path: '/api/v1/manualimport', tags: ['ManualImport'] })
    .input(v.array(ManualImportUpdateResourceSchema)),
  getApiV1MediacoverAuthorAuthorIdFilename: oc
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
        filename: v.pipe(v.string(), v.regex(/(.+)\.(jpg|png|gif)/)),
      }),
    ),
  getApiV1MediacoverBookBookIdFilename: oc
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
        filename: v.pipe(v.string(), v.regex(/(.+)\.(jpg|png|gif)/)),
      }),
    ),
  getApiV1ConfigMediamanagement: oc
    .route({
      method: 'GET',
      path: '/api/v1/config/mediamanagement',
      tags: ['MediaManagementConfig'],
    })
    .output(MediaManagementConfigResourceSchema),
  getApiV1ConfigMediamanagementId: oc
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
    .output(MediaManagementConfigResourceSchema),
  getApiV1Metadata: oc
    .route({ method: 'GET', path: '/api/v1/metadata', tags: ['Metadata'] })
    .output(v.array(MetadataResourceSchema)),
  postApiV1Metadata: oc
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
    .output(MetadataResourceSchema),
  getApiV1MetadataId: oc
    .route({ method: 'GET', path: '/api/v1/metadata/{id}', tags: ['Metadata'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(MetadataResourceSchema),
  putApiV1MetadataId: oc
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
    .output(MetadataResourceSchema),
  deleteApiV1MetadataId: oc
    .route({ method: 'DELETE', path: '/api/v1/metadata/{id}', tags: ['Metadata'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    ),
  getApiV1MetadataSchema: oc
    .route({ method: 'GET', path: '/api/v1/metadata/schema', tags: ['Metadata'] })
    .output(v.array(MetadataResourceSchema)),
  postApiV1MetadataTest: oc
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
    ),
  postApiV1MetadataTestall: oc.route({
    method: 'POST',
    path: '/api/v1/metadata/testall',
    tags: ['Metadata'],
  }),
  postApiV1MetadataActionName: oc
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
    ),
  getApiV1Metadataprofile: oc
    .route({ method: 'GET', path: '/api/v1/metadataprofile', tags: ['MetadataProfile'] })
    .output(v.array(MetadataProfileResourceSchema)),
  postApiV1Metadataprofile: oc
    .route({ method: 'POST', path: '/api/v1/metadataprofile', tags: ['MetadataProfile'] })
    .input(MetadataProfileResourceSchema)
    .output(MetadataProfileResourceSchema),
  getApiV1MetadataprofileId: oc
    .route({ method: 'GET', path: '/api/v1/metadataprofile/{id}', tags: ['MetadataProfile'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(MetadataProfileResourceSchema),
  putApiV1MetadataprofileId: oc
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
    .output(MetadataProfileResourceSchema),
  deleteApiV1MetadataprofileId: oc
    .route({ method: 'DELETE', path: '/api/v1/metadataprofile/{id}', tags: ['MetadataProfile'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    ),
  getApiV1MetadataprofileSchema: oc
    .route({
      method: 'GET',
      path: '/api/v1/metadataprofile/schema',
      tags: ['MetadataProfileSchema'],
    })
    .output(MetadataProfileResourceSchema),
  getApiV1ConfigMetadataprovider: oc
    .route({
      method: 'GET',
      path: '/api/v1/config/metadataprovider',
      tags: ['MetadataProviderConfig'],
    })
    .output(MetadataProviderConfigResourceSchema),
  getApiV1ConfigMetadataproviderId: oc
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
      v.object({
        id: v.string(),
        writeAudioTags: v.optional(WriteAudioTagsTypeSchema),
        scrubAudioTags: v.optional(v.boolean()),
        writeBookTags: v.optional(WriteBookTagsTypeSchema),
        updateCovers: v.optional(v.boolean()),
        embedMetadata: v.optional(v.boolean()),
      }),
    )
    .output(MetadataProviderConfigResourceSchema),
  getApiV1WantedMissing: oc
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
    .output(BookResourcePagingResourceSchema),
  getApiV1WantedMissingId: oc
    .route({ method: 'GET', path: '/api/v1/wanted/missing/{id}', tags: ['Missing'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(BookResourceSchema),
  getApiV1ConfigNaming: oc
    .route({ method: 'GET', path: '/api/v1/config/naming', tags: ['NamingConfig'] })
    .output(NamingConfigResourceSchema),
  getApiV1ConfigNamingId: oc
    .route({ method: 'GET', path: '/api/v1/config/naming/{id}', tags: ['NamingConfig'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(NamingConfigResourceSchema),
  putApiV1ConfigNamingId: oc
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
    .output(NamingConfigResourceSchema),
  getApiV1ConfigNamingExamples: oc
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
    ),
  getApiV1Notification: oc
    .route({ method: 'GET', path: '/api/v1/notification', tags: ['Notification'] })
    .output(v.array(NotificationResourceSchema)),
  postApiV1Notification: oc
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
    .output(NotificationResourceSchema),
  getApiV1NotificationId: oc
    .route({ method: 'GET', path: '/api/v1/notification/{id}', tags: ['Notification'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(NotificationResourceSchema),
  putApiV1NotificationId: oc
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
    .output(NotificationResourceSchema),
  deleteApiV1NotificationId: oc
    .route({ method: 'DELETE', path: '/api/v1/notification/{id}', tags: ['Notification'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    ),
  getApiV1NotificationSchema: oc
    .route({ method: 'GET', path: '/api/v1/notification/schema', tags: ['Notification'] })
    .output(v.array(NotificationResourceSchema)),
  postApiV1NotificationTest: oc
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
    ),
  postApiV1NotificationTestall: oc.route({
    method: 'POST',
    path: '/api/v1/notification/testall',
    tags: ['Notification'],
  }),
  postApiV1NotificationActionName: oc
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
    ),
  getApiV1Parse: oc
    .route({ method: 'GET', path: '/api/v1/parse', tags: ['Parse'] })
    .input(v.object({ title: v.optional(v.string()) }))
    .output(ParseResourceSchema),
  getPing: oc.route({ method: 'GET', path: '/ping', tags: ['Ping'] }).output(PingResourceSchema),
  getApiV1QualitydefinitionId: oc
    .route({ method: 'GET', path: '/api/v1/qualitydefinition/{id}', tags: ['QualityDefinition'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(QualityDefinitionResourceSchema),
  putApiV1QualitydefinitionId: oc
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
    .output(QualityDefinitionResourceSchema),
  getApiV1Qualitydefinition: oc
    .route({ method: 'GET', path: '/api/v1/qualitydefinition', tags: ['QualityDefinition'] })
    .output(v.array(QualityDefinitionResourceSchema)),
  putApiV1QualitydefinitionUpdate: oc
    .route({ method: 'PUT', path: '/api/v1/qualitydefinition/update', tags: ['QualityDefinition'] })
    .input(v.array(QualityDefinitionResourceSchema)),
  getApiV1Qualityprofile: oc
    .route({ method: 'GET', path: '/api/v1/qualityprofile', tags: ['QualityProfile'] })
    .output(v.array(QualityProfileResourceSchema)),
  postApiV1Qualityprofile: oc
    .route({ method: 'POST', path: '/api/v1/qualityprofile', tags: ['QualityProfile'] })
    .input(QualityProfileResourceSchema)
    .output(QualityProfileResourceSchema),
  getApiV1QualityprofileId: oc
    .route({ method: 'GET', path: '/api/v1/qualityprofile/{id}', tags: ['QualityProfile'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(QualityProfileResourceSchema),
  putApiV1QualityprofileId: oc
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
    .output(QualityProfileResourceSchema),
  deleteApiV1QualityprofileId: oc
    .route({ method: 'DELETE', path: '/api/v1/qualityprofile/{id}', tags: ['QualityProfile'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    ),
  getApiV1QualityprofileSchema: oc
    .route({ method: 'GET', path: '/api/v1/qualityprofile/schema', tags: ['QualityProfileSchema'] })
    .output(QualityProfileResourceSchema),
  deleteApiV1QueueId: oc
    .route({ method: 'DELETE', path: '/api/v1/queue/{id}', tags: ['Queue'] })
    .input(
      v.object({
        id: v.pipe(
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
    ),
  deleteApiV1QueueBulk: oc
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
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
      }),
    ),
  getApiV1Queue: oc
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
    .output(QueueResourcePagingResourceSchema),
  postApiV1QueueGrabId: oc
    .route({ method: 'POST', path: '/api/v1/queue/grab/{id}', tags: ['QueueAction'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    ),
  postApiV1QueueGrabBulk: oc
    .route({ method: 'POST', path: '/api/v1/queue/grab/bulk', tags: ['QueueAction'] })
    .input(QueueBulkResourceSchema),
  getApiV1QueueDetails: oc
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
    .output(v.array(QueueResourceSchema)),
  getApiV1QueueStatus: oc
    .route({ method: 'GET', path: '/api/v1/queue/status', tags: ['QueueStatus'] })
    .output(QueueStatusResourceSchema),
  getApiV1Release: oc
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
    .output(v.array(ReleaseResourceSchema)),
  postApiV1Release: oc
    .route({ method: 'POST', path: '/api/v1/release', tags: ['Release'] })
    .input(ReleaseResourceSchema)
    .output(ReleaseResourceSchema),
  getApiV1Releaseprofile: oc
    .route({ method: 'GET', path: '/api/v1/releaseprofile', tags: ['ReleaseProfile'] })
    .output(v.array(ReleaseProfileResourceSchema)),
  postApiV1Releaseprofile: oc
    .route({ method: 'POST', path: '/api/v1/releaseprofile', tags: ['ReleaseProfile'] })
    .input(ReleaseProfileResourceSchema)
    .output(ReleaseProfileResourceSchema),
  getApiV1ReleaseprofileId: oc
    .route({ method: 'GET', path: '/api/v1/releaseprofile/{id}', tags: ['ReleaseProfile'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(ReleaseProfileResourceSchema),
  putApiV1ReleaseprofileId: oc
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
    .output(ReleaseProfileResourceSchema),
  deleteApiV1ReleaseprofileId: oc
    .route({ method: 'DELETE', path: '/api/v1/releaseprofile/{id}', tags: ['ReleaseProfile'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    ),
  postApiV1ReleasePush: oc
    .route({ method: 'POST', path: '/api/v1/release/push', tags: ['ReleasePush'] })
    .input(ReleaseResourceSchema)
    .output(ReleaseResourceSchema),
  getApiV1Remotepathmapping: oc
    .route({ method: 'GET', path: '/api/v1/remotepathmapping', tags: ['RemotePathMapping'] })
    .output(v.array(RemotePathMappingResourceSchema)),
  postApiV1Remotepathmapping: oc
    .route({ method: 'POST', path: '/api/v1/remotepathmapping', tags: ['RemotePathMapping'] })
    .input(RemotePathMappingResourceSchema)
    .output(RemotePathMappingResourceSchema),
  getApiV1RemotepathmappingId: oc
    .route({ method: 'GET', path: '/api/v1/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(RemotePathMappingResourceSchema),
  putApiV1RemotepathmappingId: oc
    .route({ method: 'PUT', path: '/api/v1/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
    .input(
      v.object({
        id: v.string(),
        host: v.optional(v.nullable(v.string())),
        remotePath: v.optional(v.nullable(v.string())),
        localPath: v.optional(v.nullable(v.string())),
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
      v.object({
        id: v.pipe(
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
      }),
    ),
  getApiV1Rename: oc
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
    .output(v.array(RenameBookResourceSchema)),
  getApiV1Retag: oc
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
    .output(v.array(RetagBookResourceSchema)),
  getApiV1Rootfolder: oc
    .route({ method: 'GET', path: '/api/v1/rootfolder', tags: ['RootFolder'] })
    .output(v.array(RootFolderResourceSchema)),
  postApiV1Rootfolder: oc
    .route({ method: 'POST', path: '/api/v1/rootfolder', tags: ['RootFolder'] })
    .input(RootFolderResourceSchema)
    .output(RootFolderResourceSchema),
  getApiV1RootfolderId: oc
    .route({ method: 'GET', path: '/api/v1/rootfolder/{id}', tags: ['RootFolder'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(RootFolderResourceSchema),
  putApiV1RootfolderId: oc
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
    .output(RootFolderResourceSchema),
  deleteApiV1RootfolderId: oc
    .route({ method: 'DELETE', path: '/api/v1/rootfolder/{id}', tags: ['RootFolder'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    ),
  getApiV1Search: oc
    .route({ method: 'GET', path: '/api/v1/search', tags: ['Search'] })
    .input(v.object({ term: v.optional(v.string()) })),
  getApiV1Series: oc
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
    .output(v.array(SeriesResourceSchema)),
  getContentPath: oc
    .route({ method: 'GET', path: '/content/{path}', tags: ['StaticResource'] })
    .input(v.object({ path: v.pipe(v.string(), v.regex(/^(?!\/*api\/).*/)) })),
  get: oc
    .route({ method: 'GET', path: '/', tags: ['StaticResource'] })
    .input(v.object({ path: v.string() })),
  getPath: oc
    .route({ method: 'GET', path: '/{path}', tags: ['StaticResource'] })
    .input(v.object({ path: v.pipe(v.string(), v.regex(/^(?!(api|feed)\/).*/)) })),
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
  getApiV1Tag: oc
    .route({ method: 'GET', path: '/api/v1/tag', tags: ['Tag'] })
    .output(v.array(TagResourceSchema)),
  postApiV1Tag: oc
    .route({ method: 'POST', path: '/api/v1/tag', tags: ['Tag'] })
    .input(TagResourceSchema)
    .output(TagResourceSchema),
  getApiV1TagId: oc
    .route({ method: 'GET', path: '/api/v1/tag/{id}', tags: ['Tag'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(TagResourceSchema),
  putApiV1TagId: oc
    .route({ method: 'PUT', path: '/api/v1/tag/{id}', tags: ['Tag'] })
    .input(v.object({ id: v.string(), label: v.optional(v.nullable(v.string())) }))
    .output(TagResourceSchema),
  deleteApiV1TagId: oc.route({ method: 'DELETE', path: '/api/v1/tag/{id}', tags: ['Tag'] }).input(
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
  ),
  getApiV1TagDetail: oc
    .route({ method: 'GET', path: '/api/v1/tag/detail', tags: ['TagDetails'] })
    .output(v.array(TagDetailsResourceSchema)),
  getApiV1TagDetailId: oc
    .route({ method: 'GET', path: '/api/v1/tag/detail/{id}', tags: ['TagDetails'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(TagDetailsResourceSchema),
  getApiV1SystemTask: oc
    .route({ method: 'GET', path: '/api/v1/system/task', tags: ['Task'] })
    .output(v.array(TaskResourceSchema)),
  getApiV1SystemTaskId: oc
    .route({ method: 'GET', path: '/api/v1/system/task/{id}', tags: ['Task'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(TaskResourceSchema),
  getApiV1ConfigUiId: oc
    .route({ method: 'GET', path: '/api/v1/config/ui/{id}', tags: ['UiConfig'] })
    .input(
      v.object({
        id: v.pipe(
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
      }),
    )
    .output(UiConfigResourceSchema),
  putApiV1ConfigUiId: oc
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
    .output(UiConfigResourceSchema),
  getApiV1ConfigUi: oc
    .route({ method: 'GET', path: '/api/v1/config/ui', tags: ['UiConfig'] })
    .output(UiConfigResourceSchema),
  getApiV1Update: oc
    .route({ method: 'GET', path: '/api/v1/update', tags: ['Update'] })
    .output(v.array(UpdateResourceSchema)),
  getApiV1LogFileUpdate: oc
    .route({ method: 'GET', path: '/api/v1/log/file/update', tags: ['UpdateLogFile'] })
    .output(v.array(LogFileResourceSchema)),
  getApiV1LogFileUpdateFilename: oc
    .route({ method: 'GET', path: '/api/v1/log/file/update/{filename}', tags: ['UpdateLogFile'] })
    .input(v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) })),
}
