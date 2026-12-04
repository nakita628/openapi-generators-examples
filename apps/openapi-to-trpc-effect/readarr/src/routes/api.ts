import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
  getApi: t.procedure.output(Schema.toStandardSchemaV1(ApiInfoResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Author: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AuthorResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Author: t.procedure
    .input(Schema.toStandardSchemaV1(AuthorResourceSchema))
    .output(Schema.toStandardSchemaV1(AuthorResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AuthorId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(AuthorResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AuthorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          moveFiles: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.String,
          authorMetadataId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          status: Schema.optionalKey(AuthorStatusTypeSchema),
          ended: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          authorNameLastFirst: Schema.optionalKey(Schema.NullOr(Schema.String)),
          foreignAuthorId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          titleSlug: Schema.optionalKey(Schema.NullOr(Schema.String)),
          overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
          disambiguation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinksSchema))),
          nextBook: Schema.optionalKey(BookSchema),
          lastBook: Schema.optionalKey(BookSchema),
          images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
          remotePoster: Schema.optionalKey(Schema.NullOr(Schema.String)),
          path: Schema.optionalKey(Schema.NullOr(Schema.String)),
          qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          metadataProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          monitored: Schema.optionalKey(Schema.Boolean),
          monitorNewItems: Schema.optionalKey(NewItemMonitorTypesSchema),
          rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          folder: Schema.optionalKey(Schema.NullOr(Schema.String)),
          genres: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          cleanName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sortNameLastFirst: Schema.optionalKey(Schema.NullOr(Schema.String)),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          added: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          addOptions: Schema.optionalKey(AddAuthorOptionsSchema),
          ratings: Schema.optionalKey(RatingsSchema),
          statistics: Schema.optionalKey(AuthorStatisticsResourceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthorResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AuthorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          deleteFiles: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addImportListExclusion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AuthorEditor: t.procedure
    .input(Schema.toStandardSchemaV1(AuthorEditorResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AuthorEditor: t.procedure
    .input(Schema.toStandardSchemaV1(AuthorEditorResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AuthorLookup: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ term: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemBackup: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(BackupResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SystemBackupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SystemBackupRestoreId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SystemBackupRestoreUpload: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Blocklist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          sortKey: Schema.optionalKey(Schema.String),
          sortDirection: Schema.optionalKey(SortDirectionSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlocklistResourcePagingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BlocklistId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BlocklistBulk: t.procedure
    .input(Schema.toStandardSchemaV1(BlocklistBulkResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Book: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          bookIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          titleSlug: Schema.optionalKey(Schema.String),
          includeAllAuthorBooks: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BookResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Book: t.procedure
    .input(Schema.toStandardSchemaV1(BookResourceSchema))
    .output(Schema.toStandardSchemaV1(BookResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BookIdOverview: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(BookResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          title: Schema.optionalKey(Schema.NullOr(Schema.String)),
          authorTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
          seriesTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
          disambiguation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
          authorId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          foreignBookId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          foreignEditionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          titleSlug: Schema.optionalKey(Schema.NullOr(Schema.String)),
          monitored: Schema.optionalKey(Schema.Boolean),
          anyEditionOk: Schema.optionalKey(Schema.Boolean),
          ratings: Schema.optionalKey(RatingsSchema),
          releaseDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          pageCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          genres: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          author: Schema.optionalKey(AuthorResourceSchema),
          images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
          links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinksSchema))),
          statistics: Schema.optionalKey(BookStatisticsResourceSchema),
          added: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          addOptions: Schema.optionalKey(AddBookOptionsSchema),
          remoteCover: Schema.optionalKey(Schema.NullOr(Schema.String)),
          lastSearchTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          editions: Schema.optionalKey(Schema.NullOr(Schema.Array(EditionResourceSchema))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          deleteFiles: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addImportListExclusion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BookMonitor: t.procedure
    .input(Schema.toStandardSchemaV1(BooksMonitoredResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BookEditor: t.procedure
    .input(Schema.toStandardSchemaV1(BookEditorResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BookEditor: t.procedure
    .input(Schema.toStandardSchemaV1(BookEditorResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Bookfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          bookFileIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          bookId: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          unmapped: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BookFileResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BookfileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(BookFileResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BookfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          authorId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          bookId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          path: Schema.optionalKey(Schema.NullOr(Schema.String)),
          size: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          dateAdded: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          quality: Schema.optionalKey(QualityModelSchema),
          qualityWeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          indexerFlags: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          mediaInfo: Schema.optionalKey(MediaInfoResourceSchema),
          qualityCutoffNotMet: Schema.optionalKey(Schema.Boolean),
          audioTags: Schema.optionalKey(ParsedTrackInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookFileResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BookfileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BookfileEditor: t.procedure
    .input(Schema.toStandardSchemaV1(BookFileListResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BookfileBulk: t.procedure
    .input(Schema.toStandardSchemaV1(BookFileListResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BookLookup: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ term: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Bookshelf: t.procedure
    .input(Schema.toStandardSchemaV1(BookshelfResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Calendar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          unmonitored: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeAuthor: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BookResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CalendarId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(BookResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Command: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CommandResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Command: t.procedure
    .input(Schema.toStandardSchemaV1(CommandResourceSchema))
    .output(Schema.toStandardSchemaV1(CommandResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CommandId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(CommandResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CommandId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Customfilter: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomFilterResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Customfilter: t.procedure
    .input(Schema.toStandardSchemaV1(CustomFilterResourceSchema))
    .output(Schema.toStandardSchemaV1(CustomFilterResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomfilterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(CustomFilterResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomfilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          label: Schema.optionalKey(Schema.NullOr(Schema.String)),
          filters: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Record(Schema.String, Schema.Unknown))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomFilterResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CustomfilterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Customformat: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomFormatResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Customformat: t.procedure
    .input(Schema.toStandardSchemaV1(CustomFormatResourceSchema))
    .output(Schema.toStandardSchemaV1(CustomFormatResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomformatId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(CustomFormatResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomformatId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          includeCustomFormatWhenRenaming: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          specifications: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CustomFormatSpecificationSchemaSchema)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomFormatResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CustomformatId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomformatSchema: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1WantedCutoff: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          sortKey: Schema.optionalKey(Schema.String),
          sortDirection: Schema.optionalKey(SortDirectionSchema),
          includeAuthor: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          monitored: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookResourcePagingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WantedCutoffId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(BookResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Delayprofile: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DelayProfileResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Delayprofile: t.procedure
    .input(Schema.toStandardSchemaV1(DelayProfileResourceSchema))
    .output(Schema.toStandardSchemaV1(DelayProfileResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DelayprofileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(DelayProfileResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DelayprofileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          enableUsenet: Schema.optionalKey(Schema.Boolean),
          enableTorrent: Schema.optionalKey(Schema.Boolean),
          preferredProtocol: Schema.optionalKey(DownloadProtocolSchema),
          usenetDelay: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          torrentDelay: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          bypassIfHighestQuality: Schema.optionalKey(Schema.Boolean),
          bypassIfAboveCustomFormatScore: Schema.optionalKey(Schema.Boolean),
          minimumCustomFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DelayProfileResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DelayprofileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DelayprofileReorderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          afterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigDevelopment: t.procedure
    .output(Schema.toStandardSchemaV1(DevelopmentConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigDevelopmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(DevelopmentConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigDevelopmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          metadataSource: Schema.optionalKey(Schema.NullOr(Schema.String)),
          consoleLogLevel: Schema.optionalKey(Schema.NullOr(Schema.String)),
          logSql: Schema.optionalKey(Schema.Boolean),
          logRotate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          filterSentryEvents: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DevelopmentConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Diskspace: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DiskSpaceResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Downloadclient: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DownloadClientResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Downloadclient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadClientResourceSchema))),
          enable: Schema.optionalKey(Schema.Boolean),
          protocol: Schema.optionalKey(DownloadProtocolSchema),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          removeCompletedDownloads: Schema.optionalKey(Schema.Boolean),
          removeFailedDownloads: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DownloadClientResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DownloadclientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(DownloadClientResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DownloadclientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadClientResourceSchema))),
          enable: Schema.optionalKey(Schema.Boolean),
          protocol: Schema.optionalKey(DownloadProtocolSchema),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          removeCompletedDownloads: Schema.optionalKey(Schema.Boolean),
          removeFailedDownloads: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DownloadClientResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DownloadclientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DownloadclientBulk: t.procedure
    .input(Schema.toStandardSchemaV1(DownloadClientBulkResourceSchema))
    .output(Schema.toStandardSchemaV1(DownloadClientResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DownloadclientBulk: t.procedure
    .input(Schema.toStandardSchemaV1(DownloadClientBulkResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DownloadclientSchema: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DownloadClientResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DownloadclientTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceTest: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadClientResourceSchema))),
          enable: Schema.optionalKey(Schema.Boolean),
          protocol: Schema.optionalKey(DownloadProtocolSchema),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          removeCompletedDownloads: Schema.optionalKey(Schema.Boolean),
          removeFailedDownloads: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DownloadclientTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1DownloadclientActionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadClientResourceSchema))),
          enable: Schema.optionalKey(Schema.Boolean),
          protocol: Schema.optionalKey(DownloadProtocolSchema),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          removeCompletedDownloads: Schema.optionalKey(Schema.Boolean),
          removeFailedDownloads: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigDownloadclient: t.procedure
    .output(Schema.toStandardSchemaV1(DownloadClientConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigDownloadclientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(DownloadClientConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigDownloadclientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          downloadClientWorkingFolders: Schema.optionalKey(Schema.NullOr(Schema.String)),
          enableCompletedDownloadHandling: Schema.optionalKey(Schema.Boolean),
          autoRedownloadFailed: Schema.optionalKey(Schema.Boolean),
          autoRedownloadFailedFromInteractiveSearch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DownloadClientConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Edition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookId: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EditionResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Filesystem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.optionalKey(Schema.String),
          includeFiles: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          allowFoldersWithoutTrailingSlashes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FilesystemType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FilesystemMediafiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Health: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(HealthResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1History: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          sortKey: Schema.optionalKey(Schema.String),
          sortDirection: Schema.optionalKey(SortDirectionSchema),
          includeAuthor: Schema.optionalKey(Schema.Boolean),
          includeBook: Schema.optionalKey(Schema.Boolean),
          eventType: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          bookId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          downloadId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryResourcePagingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistorySince: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          eventType: Schema.optionalKey(EntityHistoryEventTypeSchema),
          includeAuthor: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeBook: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HistoryResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistoryAuthor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          bookId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          eventType: Schema.optionalKey(EntityHistoryEventTypeSchema),
          includeAuthor: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeBook: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HistoryResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1HistoryFailedId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigHost: t.procedure
    .output(Schema.toStandardSchemaV1(HostConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigHostId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(HostConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigHostId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          bindAddress: Schema.optionalKey(Schema.NullOr(Schema.String)),
          port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sslPort: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          enableSsl: Schema.optionalKey(Schema.Boolean),
          launchBrowser: Schema.optionalKey(Schema.Boolean),
          authenticationMethod: Schema.optionalKey(AuthenticationTypeSchema),
          authenticationRequired: Schema.optionalKey(AuthenticationRequiredTypeSchema),
          analyticsEnabled: Schema.optionalKey(Schema.Boolean),
          username: Schema.optionalKey(Schema.NullOr(Schema.String)),
          password: Schema.optionalKey(Schema.NullOr(Schema.String)),
          passwordConfirmation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          logLevel: Schema.optionalKey(Schema.NullOr(Schema.String)),
          consoleLogLevel: Schema.optionalKey(Schema.NullOr(Schema.String)),
          branch: Schema.optionalKey(Schema.NullOr(Schema.String)),
          apiKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sslCertPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sslCertPassword: Schema.optionalKey(Schema.NullOr(Schema.String)),
          urlBase: Schema.optionalKey(Schema.NullOr(Schema.String)),
          instanceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          applicationUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
          updateAutomatically: Schema.optionalKey(Schema.Boolean),
          updateMechanism: Schema.optionalKey(UpdateMechanismSchema),
          updateScriptPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          proxyEnabled: Schema.optionalKey(Schema.Boolean),
          proxyType: Schema.optionalKey(ProxyTypeSchema),
          proxyHostname: Schema.optionalKey(Schema.NullOr(Schema.String)),
          proxyPort: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          proxyUsername: Schema.optionalKey(Schema.NullOr(Schema.String)),
          proxyPassword: Schema.optionalKey(Schema.NullOr(Schema.String)),
          proxyBypassFilter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          proxyBypassLocalAddresses: Schema.optionalKey(Schema.Boolean),
          certificateValidation: Schema.optionalKey(CertificateValidationTypeSchema),
          backupFolder: Schema.optionalKey(Schema.NullOr(Schema.String)),
          backupInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          backupRetention: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          trustCgnatIpAddresses: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HostConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Importlist: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ImportListResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Importlist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(ImportListResourceSchema))),
          enableAutomaticAdd: Schema.optionalKey(Schema.Boolean),
          shouldMonitor: Schema.optionalKey(ImportListMonitorTypeSchema),
          shouldMonitorExisting: Schema.optionalKey(Schema.Boolean),
          shouldSearch: Schema.optionalKey(Schema.Boolean),
          rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          monitorNewItems: Schema.optionalKey(NewItemMonitorTypesSchema),
          qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          metadataProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          listType: Schema.optionalKey(ImportListTypeSchema),
          listOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minRefreshInterval: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportListResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ImportlistId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ImportListResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ImportlistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(ImportListResourceSchema))),
          enableAutomaticAdd: Schema.optionalKey(Schema.Boolean),
          shouldMonitor: Schema.optionalKey(ImportListMonitorTypeSchema),
          shouldMonitorExisting: Schema.optionalKey(Schema.Boolean),
          shouldSearch: Schema.optionalKey(Schema.Boolean),
          rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          monitorNewItems: Schema.optionalKey(NewItemMonitorTypesSchema),
          qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          metadataProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          listType: Schema.optionalKey(ImportListTypeSchema),
          listOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minRefreshInterval: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportListResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ImportlistId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ImportlistBulk: t.procedure
    .input(Schema.toStandardSchemaV1(ImportListBulkResourceSchema))
    .output(Schema.toStandardSchemaV1(ImportListResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ImportlistBulk: t.procedure
    .input(Schema.toStandardSchemaV1(ImportListBulkResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ImportlistSchema: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ImportListResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ImportlistTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceTest: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(ImportListResourceSchema))),
          enableAutomaticAdd: Schema.optionalKey(Schema.Boolean),
          shouldMonitor: Schema.optionalKey(ImportListMonitorTypeSchema),
          shouldMonitorExisting: Schema.optionalKey(Schema.Boolean),
          shouldSearch: Schema.optionalKey(Schema.Boolean),
          rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          monitorNewItems: Schema.optionalKey(NewItemMonitorTypesSchema),
          qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          metadataProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          listType: Schema.optionalKey(ImportListTypeSchema),
          listOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minRefreshInterval: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ImportlistTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ImportlistActionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(ImportListResourceSchema))),
          enableAutomaticAdd: Schema.optionalKey(Schema.Boolean),
          shouldMonitor: Schema.optionalKey(ImportListMonitorTypeSchema),
          shouldMonitorExisting: Schema.optionalKey(Schema.Boolean),
          shouldSearch: Schema.optionalKey(Schema.Boolean),
          rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          monitorNewItems: Schema.optionalKey(NewItemMonitorTypesSchema),
          qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          metadataProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          listType: Schema.optionalKey(ImportListTypeSchema),
          listOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minRefreshInterval: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Importlistexclusion: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ImportListExclusionResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Importlistexclusion: t.procedure
    .input(Schema.toStandardSchemaV1(ImportListExclusionResourceSchema))
    .output(Schema.toStandardSchemaV1(ImportListExclusionResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ImportlistexclusionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ImportListExclusionResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ImportlistexclusionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          foreignId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportListExclusionResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ImportlistexclusionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Indexer: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(IndexerResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Indexer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(IndexerResourceSchema))),
          enableRss: Schema.optionalKey(Schema.Boolean),
          enableAutomaticSearch: Schema.optionalKey(Schema.Boolean),
          enableInteractiveSearch: Schema.optionalKey(Schema.Boolean),
          supportsRss: Schema.optionalKey(Schema.Boolean),
          supportsSearch: Schema.optionalKey(Schema.Boolean),
          protocol: Schema.optionalKey(DownloadProtocolSchema),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          downloadClientId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndexerResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(IndexerResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1IndexerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(IndexerResourceSchema))),
          enableRss: Schema.optionalKey(Schema.Boolean),
          enableAutomaticSearch: Schema.optionalKey(Schema.Boolean),
          enableInteractiveSearch: Schema.optionalKey(Schema.Boolean),
          supportsRss: Schema.optionalKey(Schema.Boolean),
          supportsSearch: Schema.optionalKey(Schema.Boolean),
          protocol: Schema.optionalKey(DownloadProtocolSchema),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          downloadClientId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndexerResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1IndexerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1IndexerBulk: t.procedure
    .input(Schema.toStandardSchemaV1(IndexerBulkResourceSchema))
    .output(Schema.toStandardSchemaV1(IndexerResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1IndexerBulk: t.procedure
    .input(Schema.toStandardSchemaV1(IndexerBulkResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerSchema: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(IndexerResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1IndexerTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceTest: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(IndexerResourceSchema))),
          enableRss: Schema.optionalKey(Schema.Boolean),
          enableAutomaticSearch: Schema.optionalKey(Schema.Boolean),
          enableInteractiveSearch: Schema.optionalKey(Schema.Boolean),
          supportsRss: Schema.optionalKey(Schema.Boolean),
          supportsSearch: Schema.optionalKey(Schema.Boolean),
          protocol: Schema.optionalKey(DownloadProtocolSchema),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          downloadClientId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1IndexerTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1IndexerActionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(IndexerResourceSchema))),
          enableRss: Schema.optionalKey(Schema.Boolean),
          enableAutomaticSearch: Schema.optionalKey(Schema.Boolean),
          enableInteractiveSearch: Schema.optionalKey(Schema.Boolean),
          supportsRss: Schema.optionalKey(Schema.Boolean),
          supportsSearch: Schema.optionalKey(Schema.Boolean),
          protocol: Schema.optionalKey(DownloadProtocolSchema),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          downloadClientId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigIndexer: t.procedure
    .output(Schema.toStandardSchemaV1(IndexerConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigIndexerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(IndexerConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigIndexerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          minimumAge: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maximumSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          retention: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rssSyncInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndexerConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Indexerflag: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(IndexerFlagResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Language: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LanguageResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LanguageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(LanguageResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Localization: t.procedure.output(Schema.toStandardSchemaV1(Schema.String)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Log: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          sortKey: Schema.optionalKey(Schema.String),
          sortDirection: Schema.optionalKey(SortDirectionSchema),
          level: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogResourcePagingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LogFile: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LogFileResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LogFileFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ filename: Schema.String.check(Schema.isPattern(/[-.a-zA-Z0-9]+?\.txt/)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Manualimport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String),
          downloadId: Schema.optionalKey(Schema.String),
          authorId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          filterExistingFiles: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          replaceExistingFiles: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ManualImportResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Manualimport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(ManualImportUpdateResourceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediacoverAuthorAuthorIdFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorId: Schema.Number.check(Schema.isInt32()),
          filename: Schema.String.check(Schema.isPattern(/(.+)\.(jpg|png|gif)/)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediacoverBookBookIdFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookId: Schema.Number.check(Schema.isInt32()),
          filename: Schema.String.check(Schema.isPattern(/(.+)\.(jpg|png|gif)/)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigMediamanagement: t.procedure
    .output(Schema.toStandardSchemaV1(MediaManagementConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigMediamanagementId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(MediaManagementConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigMediamanagementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          autoUnmonitorPreviouslyDownloadedBooks: Schema.optionalKey(Schema.Boolean),
          recycleBin: Schema.optionalKey(Schema.NullOr(Schema.String)),
          recycleBinCleanupDays: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          downloadPropersAndRepacks: Schema.optionalKey(ProperDownloadTypesSchema),
          createEmptyAuthorFolders: Schema.optionalKey(Schema.Boolean),
          deleteEmptyFolders: Schema.optionalKey(Schema.Boolean),
          fileDate: Schema.optionalKey(FileDateTypeSchema),
          watchLibraryForChanges: Schema.optionalKey(Schema.Boolean),
          rescanAfterRefresh: Schema.optionalKey(RescanAfterRefreshTypeSchema),
          allowFingerprinting: Schema.optionalKey(AllowFingerprintingSchema),
          setPermissionsLinux: Schema.optionalKey(Schema.Boolean),
          chmodFolder: Schema.optionalKey(Schema.NullOr(Schema.String)),
          chownGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
          skipFreeSpaceCheckWhenImporting: Schema.optionalKey(Schema.Boolean),
          minimumFreeSpaceWhenImporting: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          copyUsingHardlinks: Schema.optionalKey(Schema.Boolean),
          importExtraFiles: Schema.optionalKey(Schema.Boolean),
          extraFileExtensions: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MediaManagementConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Metadata: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(MetadataResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Metadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(MetadataResourceSchema))),
          enable: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetadataId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(MetadataResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MetadataId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(MetadataResourceSchema))),
          enable: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MetadataId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetadataSchema: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(MetadataResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MetadataTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceTest: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(MetadataResourceSchema))),
          enable: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MetadataTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1MetadataActionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(MetadataResourceSchema))),
          enable: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Metadataprofile: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(MetadataProfileResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Metadataprofile: t.procedure
    .input(Schema.toStandardSchemaV1(MetadataProfileResourceSchema))
    .output(Schema.toStandardSchemaV1(MetadataProfileResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetadataprofileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(MetadataProfileResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MetadataprofileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          minPopularity: Schema.optionalKey(Schema.Number),
          skipMissingDate: Schema.optionalKey(Schema.Boolean),
          skipMissingIsbn: Schema.optionalKey(Schema.Boolean),
          skipPartsAndSets: Schema.optionalKey(Schema.Boolean),
          skipSeriesSecondary: Schema.optionalKey(Schema.Boolean),
          allowedLanguages: Schema.optionalKey(Schema.NullOr(Schema.String)),
          minPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ignored: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataProfileResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MetadataprofileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetadataprofileSchema: t.procedure
    .output(Schema.toStandardSchemaV1(MetadataProfileResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigMetadataprovider: t.procedure
    .output(Schema.toStandardSchemaV1(MetadataProviderConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigMetadataproviderId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(MetadataProviderConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigMetadataproviderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          writeAudioTags: Schema.optionalKey(WriteAudioTagsTypeSchema),
          scrubAudioTags: Schema.optionalKey(Schema.Boolean),
          writeBookTags: Schema.optionalKey(WriteBookTagsTypeSchema),
          updateCovers: Schema.optionalKey(Schema.Boolean),
          embedMetadata: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataProviderConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WantedMissing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          sortKey: Schema.optionalKey(Schema.String),
          sortDirection: Schema.optionalKey(SortDirectionSchema),
          includeAuthor: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          monitored: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookResourcePagingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WantedMissingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(BookResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigNaming: t.procedure
    .output(Schema.toStandardSchemaV1(NamingConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigNamingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(NamingConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigNamingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          renameBooks: Schema.optionalKey(Schema.Boolean),
          replaceIllegalCharacters: Schema.optionalKey(Schema.Boolean),
          colonReplacementFormat: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          standardBookFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          authorFolderFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          includeAuthorName: Schema.optionalKey(Schema.Boolean),
          includeBookTitle: Schema.optionalKey(Schema.Boolean),
          includeQuality: Schema.optionalKey(Schema.Boolean),
          replaceSpaces: Schema.optionalKey(Schema.Boolean),
          separator: Schema.optionalKey(Schema.NullOr(Schema.String)),
          numberStyle: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NamingConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigNamingExamples: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          renameBooks: Schema.optionalKey(Schema.Boolean),
          replaceIllegalCharacters: Schema.optionalKey(Schema.Boolean),
          colonReplacementFormat: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          standardBookFormat: Schema.optionalKey(Schema.String),
          authorFolderFormat: Schema.optionalKey(Schema.String),
          includeAuthorName: Schema.optionalKey(Schema.Boolean),
          includeBookTitle: Schema.optionalKey(Schema.Boolean),
          includeQuality: Schema.optionalKey(Schema.Boolean),
          replaceSpaces: Schema.optionalKey(Schema.Boolean),
          separator: Schema.optionalKey(Schema.String),
          numberStyle: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          resourceName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Notification: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(NotificationResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Notification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(NotificationResourceSchema))),
          link: Schema.optionalKey(Schema.NullOr(Schema.String)),
          onGrab: Schema.optionalKey(Schema.Boolean),
          onReleaseImport: Schema.optionalKey(Schema.Boolean),
          onUpgrade: Schema.optionalKey(Schema.Boolean),
          onRename: Schema.optionalKey(Schema.Boolean),
          onAuthorAdded: Schema.optionalKey(Schema.Boolean),
          onAuthorDelete: Schema.optionalKey(Schema.Boolean),
          onBookDelete: Schema.optionalKey(Schema.Boolean),
          onBookFileDelete: Schema.optionalKey(Schema.Boolean),
          onBookFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          onDownloadFailure: Schema.optionalKey(Schema.Boolean),
          onImportFailure: Schema.optionalKey(Schema.Boolean),
          onBookRetag: Schema.optionalKey(Schema.Boolean),
          onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          supportsOnGrab: Schema.optionalKey(Schema.Boolean),
          supportsOnReleaseImport: Schema.optionalKey(Schema.Boolean),
          supportsOnUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnRename: Schema.optionalKey(Schema.Boolean),
          supportsOnAuthorAdded: Schema.optionalKey(Schema.Boolean),
          supportsOnAuthorDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnBookDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnBookFileDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnBookFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          supportsOnDownloadFailure: Schema.optionalKey(Schema.Boolean),
          supportsOnImportFailure: Schema.optionalKey(Schema.Boolean),
          supportsOnBookRetag: Schema.optionalKey(Schema.Boolean),
          supportsOnApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(NotificationResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1NotificationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(NotificationResourceSchema))),
          link: Schema.optionalKey(Schema.NullOr(Schema.String)),
          onGrab: Schema.optionalKey(Schema.Boolean),
          onReleaseImport: Schema.optionalKey(Schema.Boolean),
          onUpgrade: Schema.optionalKey(Schema.Boolean),
          onRename: Schema.optionalKey(Schema.Boolean),
          onAuthorAdded: Schema.optionalKey(Schema.Boolean),
          onAuthorDelete: Schema.optionalKey(Schema.Boolean),
          onBookDelete: Schema.optionalKey(Schema.Boolean),
          onBookFileDelete: Schema.optionalKey(Schema.Boolean),
          onBookFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          onDownloadFailure: Schema.optionalKey(Schema.Boolean),
          onImportFailure: Schema.optionalKey(Schema.Boolean),
          onBookRetag: Schema.optionalKey(Schema.Boolean),
          onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          supportsOnGrab: Schema.optionalKey(Schema.Boolean),
          supportsOnReleaseImport: Schema.optionalKey(Schema.Boolean),
          supportsOnUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnRename: Schema.optionalKey(Schema.Boolean),
          supportsOnAuthorAdded: Schema.optionalKey(Schema.Boolean),
          supportsOnAuthorDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnBookDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnBookFileDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnBookFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          supportsOnDownloadFailure: Schema.optionalKey(Schema.Boolean),
          supportsOnImportFailure: Schema.optionalKey(Schema.Boolean),
          supportsOnBookRetag: Schema.optionalKey(Schema.Boolean),
          supportsOnApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NotificationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationSchema: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(NotificationResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceTest: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(NotificationResourceSchema))),
          link: Schema.optionalKey(Schema.NullOr(Schema.String)),
          onGrab: Schema.optionalKey(Schema.Boolean),
          onReleaseImport: Schema.optionalKey(Schema.Boolean),
          onUpgrade: Schema.optionalKey(Schema.Boolean),
          onRename: Schema.optionalKey(Schema.Boolean),
          onAuthorAdded: Schema.optionalKey(Schema.Boolean),
          onAuthorDelete: Schema.optionalKey(Schema.Boolean),
          onBookDelete: Schema.optionalKey(Schema.Boolean),
          onBookFileDelete: Schema.optionalKey(Schema.Boolean),
          onBookFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          onDownloadFailure: Schema.optionalKey(Schema.Boolean),
          onImportFailure: Schema.optionalKey(Schema.Boolean),
          onBookRetag: Schema.optionalKey(Schema.Boolean),
          onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          supportsOnGrab: Schema.optionalKey(Schema.Boolean),
          supportsOnReleaseImport: Schema.optionalKey(Schema.Boolean),
          supportsOnUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnRename: Schema.optionalKey(Schema.Boolean),
          supportsOnAuthorAdded: Schema.optionalKey(Schema.Boolean),
          supportsOnAuthorDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnBookDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnBookFileDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnBookFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          supportsOnDownloadFailure: Schema.optionalKey(Schema.Boolean),
          supportsOnImportFailure: Schema.optionalKey(Schema.Boolean),
          supportsOnBookRetag: Schema.optionalKey(Schema.Boolean),
          supportsOnApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1NotificationActionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
          implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
          infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(ProviderMessageSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          presets: Schema.optionalKey(Schema.NullOr(Schema.Array(NotificationResourceSchema))),
          link: Schema.optionalKey(Schema.NullOr(Schema.String)),
          onGrab: Schema.optionalKey(Schema.Boolean),
          onReleaseImport: Schema.optionalKey(Schema.Boolean),
          onUpgrade: Schema.optionalKey(Schema.Boolean),
          onRename: Schema.optionalKey(Schema.Boolean),
          onAuthorAdded: Schema.optionalKey(Schema.Boolean),
          onAuthorDelete: Schema.optionalKey(Schema.Boolean),
          onBookDelete: Schema.optionalKey(Schema.Boolean),
          onBookFileDelete: Schema.optionalKey(Schema.Boolean),
          onBookFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          onDownloadFailure: Schema.optionalKey(Schema.Boolean),
          onImportFailure: Schema.optionalKey(Schema.Boolean),
          onBookRetag: Schema.optionalKey(Schema.Boolean),
          onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          supportsOnGrab: Schema.optionalKey(Schema.Boolean),
          supportsOnReleaseImport: Schema.optionalKey(Schema.Boolean),
          supportsOnUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnRename: Schema.optionalKey(Schema.Boolean),
          supportsOnAuthorAdded: Schema.optionalKey(Schema.Boolean),
          supportsOnAuthorDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnBookDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnBookFileDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnBookFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          supportsOnDownloadFailure: Schema.optionalKey(Schema.Boolean),
          supportsOnImportFailure: Schema.optionalKey(Schema.Boolean),
          supportsOnBookRetag: Schema.optionalKey(Schema.Boolean),
          supportsOnApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Parse: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ title: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(ParseResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QualitydefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(QualityDefinitionResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1QualitydefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          quality: Schema.optionalKey(QualitySchema),
          title: Schema.optionalKey(Schema.NullOr(Schema.String)),
          weight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minSize: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          maxSize: Schema.optionalKey(Schema.NullOr(Schema.Number)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QualityDefinitionResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Qualitydefinition: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(QualityDefinitionResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1QualitydefinitionUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(QualityDefinitionResourceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Qualityprofile: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(QualityProfileResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Qualityprofile: t.procedure
    .input(Schema.toStandardSchemaV1(QualityProfileResourceSchema))
    .output(Schema.toStandardSchemaV1(QualityProfileResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QualityprofileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(QualityProfileResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1QualityprofileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          upgradeAllowed: Schema.optionalKey(Schema.Boolean),
          cutoff: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          items: Schema.optionalKey(
            Schema.NullOr(Schema.Array(QualityProfileQualityItemResourceSchema)),
          ),
          minFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          cutoffFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          formatItems: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ProfileFormatItemResourceSchema)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QualityProfileResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1QualityprofileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QualityprofileSchema: t.procedure
    .output(Schema.toStandardSchemaV1(QualityProfileResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1QueueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          removeFromClient: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          blocklist: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          skipRedownload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          changeCategory: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1QueueBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          removeFromClient: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          blocklist: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          skipRedownload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          changeCategory: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Queue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          sortKey: Schema.optionalKey(Schema.String),
          sortDirection: Schema.optionalKey(SortDirectionSchema),
          includeUnknownAuthorItems: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          includeAuthor: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeBook: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueueResourcePagingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1QueueGrabId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1QueueGrabBulk: t.procedure
    .input(Schema.toStandardSchemaV1(QueueBulkResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QueueDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          bookIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          includeAuthor: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeBook: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(QueueResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QueueStatus: t.procedure
    .output(Schema.toStandardSchemaV1(QueueStatusResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Release: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          authorId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReleaseResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Release: t.procedure
    .input(Schema.toStandardSchemaV1(ReleaseResourceSchema))
    .output(Schema.toStandardSchemaV1(ReleaseResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Releaseprofile: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ReleaseProfileResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Releaseprofile: t.procedure
    .input(Schema.toStandardSchemaV1(ReleaseProfileResourceSchema))
    .output(Schema.toStandardSchemaV1(ReleaseProfileResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReleaseprofileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ReleaseProfileResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ReleaseprofileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean),
          required: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          ignored: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          indexerId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReleaseProfileResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ReleaseprofileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReleasePush: t.procedure
    .input(Schema.toStandardSchemaV1(ReleaseResourceSchema))
    .output(Schema.toStandardSchemaV1(ReleaseResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Remotepathmapping: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(RemotePathMappingResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Remotepathmapping: t.procedure
    .input(Schema.toStandardSchemaV1(RemotePathMappingResourceSchema))
    .output(Schema.toStandardSchemaV1(RemotePathMappingResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RemotepathmappingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(RemotePathMappingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RemotepathmappingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          host: Schema.optionalKey(Schema.NullOr(Schema.String)),
          remotePath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          localPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemotePathMappingResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RemotepathmappingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Rename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          bookId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RenameBookResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Retag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          bookId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RetagBookResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Rootfolder: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(RootFolderResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Rootfolder: t.procedure
    .input(Schema.toStandardSchemaV1(RootFolderResourceSchema))
    .output(Schema.toStandardSchemaV1(RootFolderResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RootfolderId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(RootFolderResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RootfolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          path: Schema.optionalKey(Schema.NullOr(Schema.String)),
          defaultMetadataProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          defaultQualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          defaultMonitorOption: Schema.optionalKey(MonitorTypesSchema),
          defaultNewItemMonitorOption: Schema.optionalKey(NewItemMonitorTypesSchema),
          defaultTags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          isCalibreLibrary: Schema.optionalKey(Schema.Boolean),
          host: Schema.optionalKey(Schema.NullOr(Schema.String)),
          port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          urlBase: Schema.optionalKey(Schema.NullOr(Schema.String)),
          username: Schema.optionalKey(Schema.NullOr(Schema.String)),
          password: Schema.optionalKey(Schema.NullOr(Schema.String)),
          library: Schema.optionalKey(Schema.NullOr(Schema.String)),
          outputFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          outputProfile: Schema.optionalKey(Schema.NullOr(Schema.String)),
          useSsl: Schema.optionalKey(Schema.Boolean),
          accessible: Schema.optionalKey(Schema.Boolean),
          freeSpace: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          totalSpace: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RootFolderResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RootfolderId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Search: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ term: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Series: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SeriesResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemStatus: t.procedure
    .output(Schema.toStandardSchemaV1(SystemResourceSchema))
    .query(() => {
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
  getApiV1Tag: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TagResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Tag: t.procedure
    .input(Schema.toStandardSchemaV1(TagResourceSchema))
    .output(Schema.toStandardSchemaV1(TagResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(TagResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          label: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagDetail: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TagDetailsResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagDetailId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(TagDetailsResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemTask: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TaskResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemTaskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(TaskResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigUiId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(UiConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigUiId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          firstDayOfWeek: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          calendarWeekColumnHeader: Schema.optionalKey(Schema.NullOr(Schema.String)),
          shortDateFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          longDateFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          timeFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          showRelativeDates: Schema.optionalKey(Schema.Boolean),
          enableColorImpairedMode: Schema.optionalKey(Schema.Boolean),
          uiLanguage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          theme: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UiConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigUi: t.procedure
    .output(Schema.toStandardSchemaV1(UiConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Update: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(UpdateResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LogFileUpdate: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LogFileResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LogFileUpdateFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ filename: Schema.String.check(Schema.isPattern(/[-.a-zA-Z0-9]+?\.txt/)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
