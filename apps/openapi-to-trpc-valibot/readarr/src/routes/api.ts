import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApi: t.procedure.output(ApiInfoResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Author: t.procedure.output(v.array(AuthorResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Author: t.procedure
    .input(AuthorResourceSchema)
    .output(AuthorResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AuthorId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(AuthorResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AuthorId: t.procedure
    .input(
      v.object({
        moveFiles: v.optional(v.boolean(), false),
        id: v.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AuthorId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        deleteFiles: v.optional(v.boolean(), false),
        addImportListExclusion: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AuthorEditor: t.procedure.input(AuthorEditorResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1AuthorEditor: t.procedure.input(AuthorEditorResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AuthorLookup: t.procedure.input(v.partial(v.object({ term: v.string() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SystemBackup: t.procedure.output(v.array(BackupResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1SystemBackupId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SystemBackupRestoreId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SystemBackupRestoreUpload: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Blocklist: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        sortKey: v.optional(v.string()),
        sortDirection: v.optional(SortDirectionSchema),
      }),
    )
    .output(BlocklistResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BlocklistId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BlocklistBulk: t.procedure.input(BlocklistBulkResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Book: t.procedure
    .input(
      v.object({
        authorId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        bookIds: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        titleSlug: v.optional(v.string()),
        includeAllAuthorBooks: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(BookResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Book: t.procedure
    .input(BookResourceSchema)
    .output(BookResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BookIdOverview: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BookId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(BookResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BookId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BookId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        deleteFiles: v.optional(v.boolean(), false),
        addImportListExclusion: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BookMonitor: t.procedure.input(BooksMonitoredResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1BookEditor: t.procedure.input(BookEditorResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1BookEditor: t.procedure.input(BookEditorResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Bookfile: t.procedure
    .input(
      v.partial(
        v.object({
          authorId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          bookFileIds: v.array(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          bookId: v.array(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          unmapped: v.boolean(),
        }),
      ),
    )
    .output(v.array(BookFileResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BookfileId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(BookFileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BookfileId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BookfileId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BookfileEditor: t.procedure.input(BookFileListResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1BookfileBulk: t.procedure.input(BookFileListResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1BookLookup: t.procedure.input(v.partial(v.object({ term: v.string() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Bookshelf: t.procedure.input(BookshelfResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Calendar: t.procedure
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
        unmonitored: v.optional(v.boolean(), false),
        includeAuthor: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(BookResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CalendarId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(BookResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Command: t.procedure.output(v.array(CommandResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Command: t.procedure
    .input(CommandResourceSchema)
    .output(CommandResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CommandId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(CommandResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CommandId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Customfilter: t.procedure.output(v.array(CustomFilterResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Customfilter: t.procedure
    .input(CustomFilterResourceSchema)
    .output(CustomFilterResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomfilterId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(CustomFilterResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomfilterId: t.procedure
    .input(
      v.object({
        id: v.string(),
        type: v.optional(v.nullable(v.string())),
        label: v.optional(v.nullable(v.string())),
        filters: v.optional(v.nullable(v.array(v.record(v.string(), v.any())))),
      }),
    )
    .output(CustomFilterResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CustomfilterId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Customformat: t.procedure.output(v.array(CustomFormatResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Customformat: t.procedure
    .input(CustomFormatResourceSchema)
    .output(CustomFormatResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomformatId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(CustomFormatResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomformatId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.optional(v.nullable(v.string())),
        includeCustomFormatWhenRenaming: v.optional(v.nullable(v.boolean())),
        specifications: v.optional(v.nullable(v.array(CustomFormatSpecificationSchemaSchema))),
      }),
    )
    .output(CustomFormatResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CustomformatId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomformatSchema: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1WantedCutoff: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        sortKey: v.optional(v.string()),
        sortDirection: v.optional(SortDirectionSchema),
        includeAuthor: v.optional(v.boolean(), false),
        monitored: v.optional(v.boolean(), true),
      }),
    )
    .output(BookResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WantedCutoffId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(BookResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Delayprofile: t.procedure.output(v.array(DelayProfileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Delayprofile: t.procedure
    .input(DelayProfileResourceSchema)
    .output(DelayProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DelayprofileId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(DelayProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DelayprofileId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DelayprofileId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DelayprofileReorderId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        afterId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigDevelopment: t.procedure.output(DevelopmentConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigDevelopmentId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(DevelopmentConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigDevelopmentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Diskspace: t.procedure.output(v.array(DiskSpaceResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Downloadclient: t.procedure.output(v.array(DownloadClientResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Downloadclient: t.procedure
    .input(
      v.object({
        forceSave: v.optional(v.boolean(), false),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DownloadclientId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(DownloadClientResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DownloadclientId: t.procedure
    .input(
      v.object({
        forceSave: v.optional(v.boolean(), false),
        id: v.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DownloadclientId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DownloadclientBulk: t.procedure
    .input(DownloadClientBulkResourceSchema)
    .output(DownloadClientResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DownloadclientBulk: t.procedure
    .input(DownloadClientBulkResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DownloadclientSchema: t.procedure
    .output(v.array(DownloadClientResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DownloadclientTest: t.procedure
    .input(
      v.object({
        forceTest: v.optional(v.boolean(), false),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DownloadclientTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1DownloadclientActionName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigDownloadclient: t.procedure.output(DownloadClientConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigDownloadclientId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(DownloadClientConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigDownloadclientId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Edition: t.procedure
    .input(
      v.partial(
        v.object({
          bookId: v.array(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        }),
      ),
    )
    .output(v.array(EditionResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Filesystem: t.procedure
    .input(
      v.object({
        path: v.optional(v.string()),
        includeFiles: v.optional(v.boolean(), false),
        allowFoldersWithoutTrailingSlashes: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FilesystemType: t.procedure.input(v.partial(v.object({ path: v.string() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1FilesystemMediafiles: t.procedure
    .input(v.partial(v.object({ path: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Health: t.procedure.output(v.array(HealthResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1History: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        sortKey: v.optional(v.string()),
        sortDirection: v.optional(SortDirectionSchema),
        includeAuthor: v.optional(v.boolean()),
        includeBook: v.optional(v.boolean()),
        eventType: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        bookId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        downloadId: v.optional(v.string()),
      }),
    )
    .output(HistoryResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistorySince: t.procedure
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
        includeAuthor: v.optional(v.boolean(), false),
        includeBook: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(HistoryResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistoryAuthor: t.procedure
    .input(
      v.object({
        authorId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        bookId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        eventType: v.optional(EntityHistoryEventTypeSchema),
        includeAuthor: v.optional(v.boolean(), false),
        includeBook: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(HistoryResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1HistoryFailedId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigHost: t.procedure.output(HostConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigHostId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(HostConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigHostId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Importlist: t.procedure.output(v.array(ImportListResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Importlist: t.procedure
    .input(
      v.object({
        forceSave: v.optional(v.boolean(), false),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ImportlistId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ImportListResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ImportlistId: t.procedure
    .input(
      v.object({
        forceSave: v.optional(v.boolean(), false),
        id: v.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ImportlistId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ImportlistBulk: t.procedure
    .input(ImportListBulkResourceSchema)
    .output(ImportListResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ImportlistBulk: t.procedure.input(ImportListBulkResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ImportlistSchema: t.procedure.output(v.array(ImportListResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ImportlistTest: t.procedure
    .input(
      v.object({
        forceTest: v.optional(v.boolean(), false),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ImportlistTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ImportlistActionName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Importlistexclusion: t.procedure
    .output(v.array(ImportListExclusionResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Importlistexclusion: t.procedure
    .input(ImportListExclusionResourceSchema)
    .output(ImportListExclusionResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ImportlistexclusionId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ImportListExclusionResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ImportlistexclusionId: t.procedure
    .input(
      v.object({
        id: v.string(),
        foreignId: v.optional(v.nullable(v.string())),
        authorName: v.optional(v.nullable(v.string())),
      }),
    )
    .output(ImportListExclusionResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ImportlistexclusionId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Indexer: t.procedure.output(v.array(IndexerResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Indexer: t.procedure
    .input(
      v.object({
        forceSave: v.optional(v.boolean(), false),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(IndexerResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1IndexerId: t.procedure
    .input(
      v.object({
        forceSave: v.optional(v.boolean(), false),
        id: v.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1IndexerId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1IndexerBulk: t.procedure
    .input(IndexerBulkResourceSchema)
    .output(IndexerResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1IndexerBulk: t.procedure.input(IndexerBulkResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1IndexerSchema: t.procedure.output(v.array(IndexerResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1IndexerTest: t.procedure
    .input(
      v.object({
        forceTest: v.optional(v.boolean(), false),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1IndexerTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1IndexerActionName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigIndexer: t.procedure.output(IndexerConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigIndexerId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(IndexerConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigIndexerId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Indexerflag: t.procedure.output(v.array(IndexerFlagResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Language: t.procedure.output(v.array(LanguageResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LanguageId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(LanguageResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Localization: t.procedure.output(v.string()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Log: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        sortKey: v.optional(v.string()),
        sortDirection: v.optional(SortDirectionSchema),
        level: v.optional(v.string()),
      }),
    )
    .output(LogResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LogFile: t.procedure.output(v.array(LogFileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LogFileFilename: t.procedure
    .input(v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Manualimport: t.procedure
    .input(
      v.object({
        folder: v.optional(v.string()),
        downloadId: v.optional(v.string()),
        authorId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        filterExistingFiles: v.optional(v.boolean(), true),
        replaceExistingFiles: v.optional(v.boolean(), true),
      }),
    )
    .output(v.array(ManualImportResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Manualimport: t.procedure
    .input(v.array(ManualImportUpdateResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediacoverAuthorAuthorIdFilename: t.procedure
    .input(
      v.object({
        authorId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        filename: v.pipe(v.string(), v.regex(/(.+)\.(jpg|png|gif)/)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediacoverBookBookIdFilename: t.procedure
    .input(
      v.object({
        bookId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        filename: v.pipe(v.string(), v.regex(/(.+)\.(jpg|png|gif)/)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigMediamanagement: t.procedure
    .output(MediaManagementConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigMediamanagementId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(MediaManagementConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigMediamanagementId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Metadata: t.procedure.output(v.array(MetadataResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Metadata: t.procedure
    .input(
      v.object({
        forceSave: v.optional(v.boolean(), false),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetadataId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(MetadataResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MetadataId: t.procedure
    .input(
      v.object({
        forceSave: v.optional(v.boolean(), false),
        id: v.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MetadataId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetadataSchema: t.procedure.output(v.array(MetadataResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1MetadataTest: t.procedure
    .input(
      v.object({
        forceTest: v.optional(v.boolean(), false),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MetadataTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1MetadataActionName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Metadataprofile: t.procedure.output(v.array(MetadataProfileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Metadataprofile: t.procedure
    .input(MetadataProfileResourceSchema)
    .output(MetadataProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetadataprofileId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(MetadataProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MetadataprofileId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MetadataprofileId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetadataprofileSchema: t.procedure.output(MetadataProfileResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigMetadataprovider: t.procedure
    .output(MetadataProviderConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigMetadataproviderId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(MetadataProviderConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigMetadataproviderId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WantedMissing: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        sortKey: v.optional(v.string()),
        sortDirection: v.optional(SortDirectionSchema),
        includeAuthor: v.optional(v.boolean(), false),
        monitored: v.optional(v.boolean(), true),
      }),
    )
    .output(BookResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WantedMissingId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(BookResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigNaming: t.procedure.output(NamingConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigNamingId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(NamingConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigNamingId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigNamingExamples: t.procedure
    .input(
      v.partial(
        v.object({
          renameBooks: v.boolean(),
          replaceIllegalCharacters: v.boolean(),
          colonReplacementFormat: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          standardBookFormat: v.string(),
          authorFolderFormat: v.string(),
          includeAuthorName: v.boolean(),
          includeBookTitle: v.boolean(),
          includeQuality: v.boolean(),
          replaceSpaces: v.boolean(),
          separator: v.string(),
          numberStyle: v.string(),
          id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          resourceName: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Notification: t.procedure.output(v.array(NotificationResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Notification: t.procedure
    .input(
      v.object({
        forceSave: v.optional(v.boolean(), false),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(NotificationResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1NotificationId: t.procedure
    .input(
      v.object({
        forceSave: v.optional(v.boolean(), false),
        id: v.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NotificationId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationSchema: t.procedure.output(v.array(NotificationResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1NotificationTest: t.procedure
    .input(
      v.object({
        forceTest: v.optional(v.boolean(), false),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1NotificationActionName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Parse: t.procedure
    .input(v.partial(v.object({ title: v.string() })))
    .output(ParseResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QualitydefinitionId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(QualityDefinitionResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1QualitydefinitionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Qualitydefinition: t.procedure
    .output(v.array(QualityDefinitionResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1QualitydefinitionUpdate: t.procedure
    .input(v.array(QualityDefinitionResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Qualityprofile: t.procedure.output(v.array(QualityProfileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Qualityprofile: t.procedure
    .input(QualityProfileResourceSchema)
    .output(QualityProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QualityprofileId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(QualityProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1QualityprofileId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1QualityprofileId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QualityprofileSchema: t.procedure.output(QualityProfileResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1QueueId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        removeFromClient: v.optional(v.boolean(), true),
        blocklist: v.optional(v.boolean(), false),
        skipRedownload: v.optional(v.boolean(), false),
        changeCategory: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1QueueBulk: t.procedure
    .input(
      v.object({
        removeFromClient: v.optional(v.boolean(), true),
        blocklist: v.optional(v.boolean(), false),
        skipRedownload: v.optional(v.boolean(), false),
        changeCategory: v.optional(v.boolean(), false),
        ids: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Queue: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        sortKey: v.optional(v.string()),
        sortDirection: v.optional(SortDirectionSchema),
        includeUnknownAuthorItems: v.optional(v.boolean(), false),
        includeAuthor: v.optional(v.boolean(), false),
        includeBook: v.optional(v.boolean(), false),
      }),
    )
    .output(QueueResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1QueueGrabId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1QueueGrabBulk: t.procedure.input(QueueBulkResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1QueueDetails: t.procedure
    .input(
      v.object({
        authorId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        bookIds: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        includeAuthor: v.optional(v.boolean(), false),
        includeBook: v.optional(v.boolean(), true),
      }),
    )
    .output(v.array(QueueResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QueueStatus: t.procedure.output(QueueStatusResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Release: t.procedure
    .input(
      v.partial(
        v.object({
          bookId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          authorId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(ReleaseResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Release: t.procedure
    .input(ReleaseResourceSchema)
    .output(ReleaseResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Releaseprofile: t.procedure.output(v.array(ReleaseProfileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Releaseprofile: t.procedure
    .input(ReleaseProfileResourceSchema)
    .output(ReleaseProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReleaseprofileId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ReleaseProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ReleaseprofileId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ReleaseprofileId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReleasePush: t.procedure
    .input(ReleaseResourceSchema)
    .output(ReleaseResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Remotepathmapping: t.procedure
    .output(v.array(RemotePathMappingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Remotepathmapping: t.procedure
    .input(RemotePathMappingResourceSchema)
    .output(RemotePathMappingResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RemotepathmappingId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(RemotePathMappingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RemotepathmappingId: t.procedure
    .input(
      v.object({
        id: v.string(),
        host: v.optional(v.nullable(v.string())),
        remotePath: v.optional(v.nullable(v.string())),
        localPath: v.optional(v.nullable(v.string())),
      }),
    )
    .output(RemotePathMappingResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RemotepathmappingId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Rename: t.procedure
    .input(
      v.partial(
        v.object({
          authorId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          bookId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.array(RenameBookResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Retag: t.procedure
    .input(
      v.partial(
        v.object({
          authorId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          bookId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.array(RetagBookResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Rootfolder: t.procedure.output(v.array(RootFolderResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Rootfolder: t.procedure
    .input(RootFolderResourceSchema)
    .output(RootFolderResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RootfolderId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(RootFolderResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RootfolderId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RootfolderId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Search: t.procedure.input(v.partial(v.object({ term: v.string() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Series: t.procedure
    .input(
      v.partial(
        v.object({
          authorId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(SeriesResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemStatus: t.procedure.output(SystemResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SystemRoutes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SystemRoutesDuplicate: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SystemShutdown: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SystemRestart: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Tag: t.procedure.output(v.array(TagResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Tag: t.procedure
    .input(TagResourceSchema)
    .output(TagResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(TagResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TagId: t.procedure
    .input(v.object({ id: v.string(), label: v.optional(v.nullable(v.string())) }))
    .output(TagResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagDetail: t.procedure.output(v.array(TagDetailsResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1TagDetailId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(TagDetailsResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemTask: t.procedure.output(v.array(TaskResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SystemTaskId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(TaskResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigUiId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(UiConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigUiId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigUi: t.procedure.output(UiConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Update: t.procedure.output(v.array(UpdateResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LogFileUpdate: t.procedure.output(v.array(LogFileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LogFileUpdateFilename: t.procedure
    .input(v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
