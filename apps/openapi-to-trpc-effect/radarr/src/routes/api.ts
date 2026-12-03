import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV3Alttitle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movieId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          movieMetadataId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AlternativeTitleResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AlttitleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(AlternativeTitleResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi: t.procedure.output(Schema.toStandardSchemaV1(ApiInfoResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Autotagging: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AutoTaggingResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Autotagging: t.procedure
    .input(Schema.toStandardSchemaV1(AutoTaggingResourceSchema))
    .output(Schema.toStandardSchemaV1(AutoTaggingResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AutotaggingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(AutoTaggingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3AutotaggingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          removeTagsAutomatically: Schema.optionalKey(Schema.Boolean),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          specifications: Schema.optionalKey(
            Schema.NullOr(Schema.Array(AutoTaggingSpecificationSchemaSchema)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutoTaggingResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AutotaggingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AutotaggingSchema: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AutoTaggingSpecificationSchemaSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3SystemBackup: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(BackupResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3SystemBackupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3SystemBackupRestoreId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(BackupRestoreResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3SystemBackupRestoreUpload: t.procedure
    .output(Schema.toStandardSchemaV1(BackupRestoreResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Blocklist: t.procedure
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
          movieIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          protocols: Schema.optionalKey(Schema.Array(DownloadProtocolSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlocklistResourcePagingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3BlocklistMovie: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ movieId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BlocklistResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3BlocklistId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3BlocklistBulk: t.procedure
    .input(Schema.toStandardSchemaV1(BlocklistBulkResourceSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Calendar: t.procedure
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
          tags: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MovieResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Collection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tmdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CollectionResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3Collection: t.procedure
    .input(Schema.toStandardSchemaV1(CollectionUpdateResourceSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(CollectionResourceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3CollectionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(CollectionResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3CollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          title: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sortTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
          tmdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
          overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
          monitored: Schema.optionalKey(Schema.Boolean),
          rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          searchOnAdd: Schema.optionalKey(Schema.Boolean),
          minimumAvailability: Schema.optionalKey(MovieStatusTypeSchema),
          movies: Schema.optionalKey(Schema.NullOr(Schema.Array(CollectionMovieResourceSchema))),
          missingMovies: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Command: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CommandResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Command: t.procedure
    .input(Schema.toStandardSchemaV1(CommandResourceSchema))
    .output(Schema.toStandardSchemaV1(CommandResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3CommandId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(CommandResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3CommandId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Credit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movieId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          movieMetadataId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CreditResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3CreditId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(CreditResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Customfilter: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomFilterResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Customfilter: t.procedure
    .input(Schema.toStandardSchemaV1(CustomFilterResourceSchema))
    .output(Schema.toStandardSchemaV1(CustomFilterResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3CustomfilterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(CustomFilterResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3CustomfilterId: t.procedure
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
  deleteApiV3CustomfilterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Customformat: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomFormatResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Customformat: t.procedure
    .input(Schema.toStandardSchemaV1(CustomFormatResourceSchema))
    .output(Schema.toStandardSchemaV1(CustomFormatResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3CustomformatId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(CustomFormatResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3CustomformatId: t.procedure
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
  deleteApiV3CustomformatId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3CustomformatBulk: t.procedure
    .input(Schema.toStandardSchemaV1(CustomFormatBulkResourceSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomFormatResourceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3CustomformatBulk: t.procedure
    .input(Schema.toStandardSchemaV1(CustomFormatBulkResourceSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3CustomformatSchema: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomFormatSpecificationSchemaSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3WantedCutoff: t.procedure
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
          monitored: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MovieResourcePagingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Delayprofile: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DelayProfileResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Delayprofile: t.procedure
    .input(Schema.toStandardSchemaV1(DelayProfileResourceSchema))
    .output(Schema.toStandardSchemaV1(DelayProfileResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3DelayprofileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(DelayProfileResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3DelayprofileId: t.procedure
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
  deleteApiV3DelayprofileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3DelayprofileReorderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          after: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DelayProfileResourceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Diskspace: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DiskSpaceResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Downloadclient: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DownloadClientResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Downloadclient: t.procedure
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
  getApiV3DownloadclientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(DownloadClientResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3DownloadclientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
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
  deleteApiV3DownloadclientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3DownloadclientBulk: t.procedure
    .input(Schema.toStandardSchemaV1(DownloadClientBulkResourceSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(DownloadClientResourceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3DownloadclientBulk: t.procedure
    .input(Schema.toStandardSchemaV1(DownloadClientBulkResourceSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3DownloadclientSchema: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DownloadClientResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3DownloadclientTest: t.procedure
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
  postApiV3DownloadclientTestall: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ProviderTestAllResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3DownloadclientActionName: t.procedure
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
  getApiV3ConfigDownloadclient: t.procedure
    .output(Schema.toStandardSchemaV1(DownloadClientConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigDownloadclientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(DownloadClientConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigDownloadclientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          downloadClientWorkingFolders: Schema.optionalKey(Schema.NullOr(Schema.String)),
          enableCompletedDownloadHandling: Schema.optionalKey(Schema.Boolean),
          checkForFinishedDownloadInterval: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()),
          ),
          autoRedownloadFailed: Schema.optionalKey(Schema.Boolean),
          autoRedownloadFailedFromInteractiveSearch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DownloadClientConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Extrafile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ movieId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExtraFileResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Filesystem: t.procedure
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
    .output(Schema.toStandardSchemaV1(FileSystemResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3FilesystemType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(FileSystemTypeResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3FilesystemMediafiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(FileSystemMediaFileResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Health: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(HealthResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3History: t.procedure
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
          includeMovie: Schema.optionalKey(Schema.Boolean),
          eventType: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          downloadId: Schema.optionalKey(Schema.String),
          movieIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          languages: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          quality: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryResourcePagingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3HistorySince: t.procedure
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
          eventType: Schema.optionalKey(MovieHistoryEventTypeSchema),
          includeMovie: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HistoryResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3HistoryMovie: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movieId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          eventType: Schema.optionalKey(MovieHistoryEventTypeSchema),
          includeMovie: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HistoryResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3HistoryFailedId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigHost: t.procedure
    .output(Schema.toStandardSchemaV1(HostConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigHostId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(HostConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigHostId: t.procedure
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
          allowedHosts: Schema.optionalKey(Schema.NullOr(Schema.String)),
          analyticsEnabled: Schema.optionalKey(Schema.Boolean),
          username: Schema.optionalKey(Schema.NullOr(Schema.String)),
          password: Schema.optionalKey(Schema.NullOr(Schema.String)),
          passwordConfirmation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          oidcAuthority: Schema.optionalKey(Schema.NullOr(Schema.String)),
          oidcClientId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          oidcClientSecret: Schema.optionalKey(Schema.NullOr(Schema.String)),
          oidcUserIdentifier: Schema.optionalKey(Schema.NullOr(Schema.String)),
          oidcScopes: Schema.optionalKey(Schema.NullOr(Schema.String)),
          logLevel: Schema.optionalKey(Schema.NullOr(Schema.String)),
          logSizeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          consoleLogLevel: Schema.optionalKey(Schema.NullOr(Schema.String)),
          branch: Schema.optionalKey(Schema.NullOr(Schema.String)),
          apiKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sslCertPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sslKeyPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sslCertPassword: Schema.optionalKey(Schema.NullOr(Schema.String)),
          urlBase: Schema.optionalKey(Schema.NullOr(Schema.String)),
          trustedNetworks: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
  getApiV3Importlist: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ImportListResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Importlist: t.procedure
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
          enabled: Schema.optionalKey(Schema.Boolean),
          enableAuto: Schema.optionalKey(Schema.Boolean),
          monitor: Schema.optionalKey(MonitorTypesSchema),
          rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          searchOnAdd: Schema.optionalKey(Schema.Boolean),
          minimumAvailability: Schema.optionalKey(MovieStatusTypeSchema),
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
  getApiV3ImportlistId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ImportListResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ImportlistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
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
          enabled: Schema.optionalKey(Schema.Boolean),
          enableAuto: Schema.optionalKey(Schema.Boolean),
          monitor: Schema.optionalKey(MonitorTypesSchema),
          rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          searchOnAdd: Schema.optionalKey(Schema.Boolean),
          minimumAvailability: Schema.optionalKey(MovieStatusTypeSchema),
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
  deleteApiV3ImportlistId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ImportlistBulk: t.procedure
    .input(Schema.toStandardSchemaV1(ImportListBulkResourceSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(ImportListResourceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3ImportlistBulk: t.procedure
    .input(Schema.toStandardSchemaV1(ImportListBulkResourceSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ImportlistSchema: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ImportListResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3ImportlistTest: t.procedure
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
          enabled: Schema.optionalKey(Schema.Boolean),
          enableAuto: Schema.optionalKey(Schema.Boolean),
          monitor: Schema.optionalKey(MonitorTypesSchema),
          rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          searchOnAdd: Schema.optionalKey(Schema.Boolean),
          minimumAvailability: Schema.optionalKey(MovieStatusTypeSchema),
          listType: Schema.optionalKey(ImportListTypeSchema),
          listOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minRefreshInterval: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3ImportlistTestall: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ProviderTestAllResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3ImportlistActionName: t.procedure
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
          enabled: Schema.optionalKey(Schema.Boolean),
          enableAuto: Schema.optionalKey(Schema.Boolean),
          monitor: Schema.optionalKey(MonitorTypesSchema),
          rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          searchOnAdd: Schema.optionalKey(Schema.Boolean),
          minimumAvailability: Schema.optionalKey(MovieStatusTypeSchema),
          listType: Schema.optionalKey(ImportListTypeSchema),
          listOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minRefreshInterval: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigImportlist: t.procedure
    .output(Schema.toStandardSchemaV1(ImportListConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigImportlistId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ImportListConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigImportlistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          listSyncLevel: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportListConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Exclusions: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ImportListExclusionResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Exclusions: t.procedure
    .input(Schema.toStandardSchemaV1(ImportListExclusionResourceSchema))
    .output(Schema.toStandardSchemaV1(ImportListExclusionResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ExclusionsPaged: t.procedure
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
    .output(Schema.toStandardSchemaV1(ImportListExclusionResourcePagingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ExclusionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ImportListExclusionResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ExclusionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          presets: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImportListExclusionResourceSchema)),
          ),
          tmdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          movieTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
          movieYear: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportListExclusionResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3ExclusionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3ExclusionsBulk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(ImportListExclusionResourceSchema)))
    .output(Schema.toStandardSchemaV1(Schema.Array(ImportListExclusionResourceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3ExclusionsBulk: t.procedure
    .input(Schema.toStandardSchemaV1(ImportListExclusionBulkResourceSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ImportlistMovie: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeRecommendations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          includeTrending: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includePopular: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ImportListMoviesResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3ImportlistMovie: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(MovieResourceSchema)))
    .output(Schema.toStandardSchemaV1(Schema.Array(MovieResourceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Indexer: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(IndexerResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Indexer: t.procedure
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
  getApiV3IndexerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(IndexerResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3IndexerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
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
  deleteApiV3IndexerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3IndexerBulk: t.procedure
    .input(Schema.toStandardSchemaV1(IndexerBulkResourceSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(IndexerResourceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3IndexerBulk: t.procedure
    .input(Schema.toStandardSchemaV1(IndexerBulkResourceSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3IndexerSchema: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(IndexerResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3IndexerTest: t.procedure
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
  postApiV3IndexerTestall: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ProviderTestAllResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3IndexerActionName: t.procedure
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
  getApiV3ConfigIndexer: t.procedure
    .output(Schema.toStandardSchemaV1(IndexerConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigIndexerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(IndexerConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigIndexerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          minimumAge: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maximumSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          retention: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rssSyncInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          preferIndexerFlags: Schema.optionalKey(Schema.Boolean),
          availabilityDelay: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          allowHardcodedSubs: Schema.optionalKey(Schema.Boolean),
          whitelistedHardcodedSubs: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndexerConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Indexerflag: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(IndexerFlagResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Language: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LanguageResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3LanguageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(LanguageResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Localization: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3LocalizationLanguage: t.procedure
    .output(Schema.toStandardSchemaV1(LocalizationLanguageResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Log: t.procedure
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
  getApiV3LogFile: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LogFileResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3LogFileFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ filename: Schema.String.check(Schema.isPattern(/[-.a-zA-Z0-9]+?\.txt/)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Manualimport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String),
          downloadId: Schema.optionalKey(Schema.String),
          movieId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          filterExistingFiles: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ManualImportResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Manualimport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(ManualImportReprocessResourceSchema)))
    .output(Schema.toStandardSchemaV1(Schema.Array(ManualImportReprocessResourceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MediacoverMovieIdFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movieId: Schema.Number.check(Schema.isInt32()),
          filename: Schema.String.check(Schema.isPattern(/(.+)\.(jpg|png|gif)/)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigMediamanagement: t.procedure
    .output(Schema.toStandardSchemaV1(MediaManagementConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigMediamanagementId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(MediaManagementConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigMediamanagementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          autoUnmonitorPreviouslyDownloadedMovies: Schema.optionalKey(Schema.Boolean),
          recycleBin: Schema.optionalKey(Schema.NullOr(Schema.String)),
          recycleBinCleanupDays: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          downloadPropersAndRepacks: Schema.optionalKey(ProperDownloadTypesSchema),
          createEmptyMovieFolders: Schema.optionalKey(Schema.Boolean),
          deleteEmptyFolders: Schema.optionalKey(Schema.Boolean),
          fileDate: Schema.optionalKey(FileDateTypeSchema),
          rescanAfterRefresh: Schema.optionalKey(RescanAfterRefreshTypeSchema),
          autoRenameFolders: Schema.optionalKey(Schema.Boolean),
          pathsDefaultStatic: Schema.optionalKey(Schema.Boolean),
          setPermissionsLinux: Schema.optionalKey(Schema.Boolean),
          chmodFolder: Schema.optionalKey(Schema.NullOr(Schema.String)),
          chownGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
          skipFreeSpaceCheckWhenImporting: Schema.optionalKey(Schema.Boolean),
          minimumFreeSpaceWhenImporting: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          copyUsingHardlinks: Schema.optionalKey(Schema.Boolean),
          useScriptImport: Schema.optionalKey(Schema.Boolean),
          scriptImportPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          importExtraFiles: Schema.optionalKey(Schema.Boolean),
          extraFileExtensions: Schema.optionalKey(Schema.NullOr(Schema.String)),
          enableMediaInfo: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MediaManagementConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Metadata: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(MetadataResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Metadata: t.procedure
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
  getApiV3MetadataId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(MetadataResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3MetadataId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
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
  deleteApiV3MetadataId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MetadataSchema: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(MetadataResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3MetadataTest: t.procedure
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
  postApiV3MetadataTestall: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ProviderTestAllResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3MetadataActionName: t.procedure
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
  getApiV3ConfigMetadata: t.procedure
    .output(Schema.toStandardSchemaV1(MetadataConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigMetadataId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(MetadataConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigMetadataId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          certificationCountry: Schema.optionalKey(TMDbCountryCodeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3WantedMissing: t.procedure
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
          monitored: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MovieResourcePagingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Movie: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tmdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          excludeLocalCovers: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          languageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MovieResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Movie: t.procedure
    .input(Schema.toStandardSchemaV1(MovieResourceSchema))
    .output(Schema.toStandardSchemaV1(MovieResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MovieId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(MovieResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3MovieId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          moveFiles: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.String,
          title: Schema.optionalKey(Schema.NullOr(Schema.String)),
          originalTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
          originalLanguage: Schema.optionalKey(LanguageSchema),
          alternateTitles: Schema.optionalKey(
            Schema.NullOr(Schema.Array(AlternativeTitleResourceSchema)),
          ),
          secondaryYear: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          secondaryYearSourceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sortTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sizeOnDisk: Schema.optionalKey(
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
          status: Schema.optionalKey(MovieStatusTypeSchema),
          overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
          inCinemas: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          physicalRelease: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          digitalRelease: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          releaseDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          physicalReleaseNote: Schema.optionalKey(Schema.NullOr(Schema.String)),
          images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
          website: Schema.optionalKey(Schema.NullOr(Schema.String)),
          remotePoster: Schema.optionalKey(Schema.NullOr(Schema.String)),
          year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          youTubeTrailerId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          studio: Schema.optionalKey(Schema.NullOr(Schema.String)),
          path: Schema.optionalKey(Schema.NullOr(Schema.String)),
          qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          hasFile: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          movieFileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          monitored: Schema.optionalKey(Schema.Boolean),
          minimumAvailability: Schema.optionalKey(MovieStatusTypeSchema),
          isAvailable: Schema.optionalKey(Schema.Boolean),
          folderName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          runtime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          cleanTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
          imdbId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          tmdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          titleSlug: Schema.optionalKey(Schema.NullOr(Schema.String)),
          rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          folder: Schema.optionalKey(Schema.NullOr(Schema.String)),
          certification: Schema.optionalKey(Schema.NullOr(Schema.String)),
          genres: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          keywords: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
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
          addOptions: Schema.optionalKey(AddMovieOptionsSchema),
          ratings: Schema.optionalKey(RatingsSchema),
          movieFile: Schema.optionalKey(MovieFileResourceSchema),
          collection: Schema.optionalKey(MovieCollectionResourceSchema),
          popularity: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          lastSearchTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          statistics: Schema.optionalKey(MovieStatisticsResourceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MovieResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3MovieId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          deleteFiles: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addImportExclusion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3MovieEditor: t.procedure
    .input(Schema.toStandardSchemaV1(MovieEditorResourceSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(MovieResourceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3MovieEditor: t.procedure
    .input(Schema.toStandardSchemaV1(MovieEditorResourceSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Moviefile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movieId: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          movieFileIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MovieFileResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MoviefileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(MovieFileResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3MoviefileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          movieId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          relativePath: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
          sceneName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          releaseGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
          edition: Schema.optionalKey(Schema.NullOr(Schema.String)),
          languages: Schema.optionalKey(Schema.NullOr(Schema.Array(LanguageSchema))),
          quality: Schema.optionalKey(QualityModelSchema),
          customFormats: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CustomFormatResourceSchema)),
          ),
          customFormatScore: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())),
          ),
          indexerFlags: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          mediaInfo: Schema.optionalKey(MediaInfoResourceSchema),
          originalFilePath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          qualityCutoffNotMet: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MovieFileResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3MoviefileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3MoviefileEditor: t.procedure
    .input(Schema.toStandardSchemaV1(MovieFileListResourceSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(MovieFileResourceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3MoviefileBulk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(MovieFileResourceSchema)))
    .output(Schema.toStandardSchemaV1(Schema.Array(MovieFileResourceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3MoviefileBulk: t.procedure
    .input(Schema.toStandardSchemaV1(MovieFileListResourceSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MovieIdFolder: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(MovieFolderResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3MovieImport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(MovieResourceSchema)))
    .output(Schema.toStandardSchemaV1(Schema.Array(MovieResourceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MovieLookupTmdb: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tmdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MovieResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MovieLookupImdb: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ imdbId: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(MovieResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MovieLookup: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ term: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(MovieResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigNaming: t.procedure
    .output(Schema.toStandardSchemaV1(NamingConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigNamingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(NamingConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigNamingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          renameMovies: Schema.optionalKey(Schema.Boolean),
          replaceIllegalCharacters: Schema.optionalKey(Schema.Boolean),
          colonReplacementFormat: Schema.optionalKey(ColonReplacementFormatSchema),
          standardMovieFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          movieFolderFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NamingConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigNamingExamples: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          renameMovies: Schema.optionalKey(Schema.Boolean),
          replaceIllegalCharacters: Schema.optionalKey(Schema.Boolean),
          colonReplacementFormat: Schema.optionalKey(ColonReplacementFormatSchema),
          standardMovieFormat: Schema.optionalKey(Schema.String),
          movieFolderFormat: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          resourceName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NamingExampleResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Notification: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(NotificationResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Notification: t.procedure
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
          onDownload: Schema.optionalKey(Schema.Boolean),
          onUpgrade: Schema.optionalKey(Schema.Boolean),
          onRename: Schema.optionalKey(Schema.Boolean),
          onMovieAdded: Schema.optionalKey(Schema.Boolean),
          onMovieDelete: Schema.optionalKey(Schema.Boolean),
          onMovieFileDelete: Schema.optionalKey(Schema.Boolean),
          onMovieFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          onHealthRestored: Schema.optionalKey(Schema.Boolean),
          onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          onManualInteractionRequired: Schema.optionalKey(Schema.Boolean),
          supportsOnGrab: Schema.optionalKey(Schema.Boolean),
          supportsOnDownload: Schema.optionalKey(Schema.Boolean),
          supportsOnUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnRename: Schema.optionalKey(Schema.Boolean),
          supportsOnMovieAdded: Schema.optionalKey(Schema.Boolean),
          supportsOnMovieDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnMovieFileDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnMovieFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthRestored: Schema.optionalKey(Schema.Boolean),
          supportsOnApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          supportsOnManualInteractionRequired: Schema.optionalKey(Schema.Boolean),
          testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3NotificationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(NotificationResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3NotificationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          forceSave: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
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
          onDownload: Schema.optionalKey(Schema.Boolean),
          onUpgrade: Schema.optionalKey(Schema.Boolean),
          onRename: Schema.optionalKey(Schema.Boolean),
          onMovieAdded: Schema.optionalKey(Schema.Boolean),
          onMovieDelete: Schema.optionalKey(Schema.Boolean),
          onMovieFileDelete: Schema.optionalKey(Schema.Boolean),
          onMovieFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          onHealthRestored: Schema.optionalKey(Schema.Boolean),
          onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          onManualInteractionRequired: Schema.optionalKey(Schema.Boolean),
          supportsOnGrab: Schema.optionalKey(Schema.Boolean),
          supportsOnDownload: Schema.optionalKey(Schema.Boolean),
          supportsOnUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnRename: Schema.optionalKey(Schema.Boolean),
          supportsOnMovieAdded: Schema.optionalKey(Schema.Boolean),
          supportsOnMovieDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnMovieFileDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnMovieFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthRestored: Schema.optionalKey(Schema.Boolean),
          supportsOnApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          supportsOnManualInteractionRequired: Schema.optionalKey(Schema.Boolean),
          testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3NotificationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3NotificationSchema: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(NotificationResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3NotificationTest: t.procedure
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
          onDownload: Schema.optionalKey(Schema.Boolean),
          onUpgrade: Schema.optionalKey(Schema.Boolean),
          onRename: Schema.optionalKey(Schema.Boolean),
          onMovieAdded: Schema.optionalKey(Schema.Boolean),
          onMovieDelete: Schema.optionalKey(Schema.Boolean),
          onMovieFileDelete: Schema.optionalKey(Schema.Boolean),
          onMovieFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          onHealthRestored: Schema.optionalKey(Schema.Boolean),
          onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          onManualInteractionRequired: Schema.optionalKey(Schema.Boolean),
          supportsOnGrab: Schema.optionalKey(Schema.Boolean),
          supportsOnDownload: Schema.optionalKey(Schema.Boolean),
          supportsOnUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnRename: Schema.optionalKey(Schema.Boolean),
          supportsOnMovieAdded: Schema.optionalKey(Schema.Boolean),
          supportsOnMovieDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnMovieFileDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnMovieFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthRestored: Schema.optionalKey(Schema.Boolean),
          supportsOnApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          supportsOnManualInteractionRequired: Schema.optionalKey(Schema.Boolean),
          testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3NotificationTestall: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ProviderTestAllResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3NotificationActionName: t.procedure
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
          onDownload: Schema.optionalKey(Schema.Boolean),
          onUpgrade: Schema.optionalKey(Schema.Boolean),
          onRename: Schema.optionalKey(Schema.Boolean),
          onMovieAdded: Schema.optionalKey(Schema.Boolean),
          onMovieDelete: Schema.optionalKey(Schema.Boolean),
          onMovieFileDelete: Schema.optionalKey(Schema.Boolean),
          onMovieFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          onHealthRestored: Schema.optionalKey(Schema.Boolean),
          onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          onManualInteractionRequired: Schema.optionalKey(Schema.Boolean),
          supportsOnGrab: Schema.optionalKey(Schema.Boolean),
          supportsOnDownload: Schema.optionalKey(Schema.Boolean),
          supportsOnUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnRename: Schema.optionalKey(Schema.Boolean),
          supportsOnMovieAdded: Schema.optionalKey(Schema.Boolean),
          supportsOnMovieDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnMovieFileDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnMovieFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthRestored: Schema.optionalKey(Schema.Boolean),
          supportsOnApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          supportsOnManualInteractionRequired: Schema.optionalKey(Schema.Boolean),
          testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Parse: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ title: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(ParseResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3QualitydefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(QualityDefinitionResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3QualitydefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          quality: Schema.optionalKey(QualitySchema),
          title: Schema.optionalKey(Schema.NullOr(Schema.String)),
          weight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minSize: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          maxSize: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          preferredSize: Schema.optionalKey(Schema.NullOr(Schema.Number)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QualityDefinitionResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Qualitydefinition: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(QualityDefinitionResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3QualitydefinitionUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(QualityDefinitionResourceSchema)))
    .output(Schema.toStandardSchemaV1(Schema.Array(QualityDefinitionResourceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3QualitydefinitionLimits: t.procedure
    .output(Schema.toStandardSchemaV1(QualityDefinitionLimitsResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Qualityprofile: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(QualityProfileResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Qualityprofile: t.procedure
    .input(Schema.toStandardSchemaV1(QualityProfileResourceSchema))
    .output(Schema.toStandardSchemaV1(QualityProfileResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3QualityprofileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(QualityProfileResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3QualityprofileId: t.procedure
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
          minUpgradeFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          formatItems: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ProfileFormatItemResourceSchema)),
          ),
          language: Schema.optionalKey(LanguageSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QualityProfileResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3QualityprofileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3QualityprofileSchema: t.procedure
    .output(Schema.toStandardSchemaV1(QualityProfileResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3QueueId: t.procedure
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
  deleteApiV3QueueBulk: t.procedure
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
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Queue: t.procedure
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
          includeUnknownMovieItems: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          includeMovie: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          movieIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          protocol: Schema.optionalKey(DownloadProtocolSchema),
          languages: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          quality: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          status: Schema.optionalKey(Schema.Array(QueueStatusSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueueResourcePagingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3QueueGrabId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3QueueGrabBulk: t.procedure
    .input(Schema.toStandardSchemaV1(QueueBulkResourceSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3QueueDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movieId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          includeMovie: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(QueueResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3QueueStatus: t.procedure
    .output(Schema.toStandardSchemaV1(QueueStatusResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Release: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ movieId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReleaseResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Release: t.procedure
    .input(Schema.toStandardSchemaV1(ReleaseResourceSchema))
    .output(Schema.toStandardSchemaV1(ReleaseResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Releaseprofile: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ReleaseProfileResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Releaseprofile: t.procedure
    .input(Schema.toStandardSchemaV1(ReleaseProfileResourceSchema))
    .output(Schema.toStandardSchemaV1(ReleaseProfileResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ReleaseprofileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ReleaseProfileResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ReleaseprofileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          enabled: Schema.optionalKey(Schema.Boolean),
          required: Schema.optionalKey(Schema.Unknown),
          ignored: Schema.optionalKey(Schema.Unknown),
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
  deleteApiV3ReleaseprofileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3ReleasePush: t.procedure
    .input(Schema.toStandardSchemaV1(ReleaseResourceSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(ReleaseResourceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Remotepathmapping: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(RemotePathMappingResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Remotepathmapping: t.procedure
    .input(Schema.toStandardSchemaV1(RemotePathMappingResourceSchema))
    .output(Schema.toStandardSchemaV1(RemotePathMappingResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3RemotepathmappingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(RemotePathMappingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3RemotepathmappingId: t.procedure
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
  deleteApiV3RemotepathmappingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Rename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movieId: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RenameMovieResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Rootfolder: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(RootFolderResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Rootfolder: t.procedure
    .input(Schema.toStandardSchemaV1(RootFolderResourceSchema))
    .output(Schema.toStandardSchemaV1(RootFolderResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3RootfolderId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(RootFolderResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3RootfolderId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3SystemStatus: t.procedure
    .output(Schema.toStandardSchemaV1(SystemResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3SystemRoutes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3SystemRoutesDuplicate: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Array(Schema.String))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3SystemShutdown: t.procedure
    .output(Schema.toStandardSchemaV1(SystemShutdownResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3SystemRestart: t.procedure
    .output(Schema.toStandardSchemaV1(SystemRestartResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Tag: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TagResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Tag: t.procedure
    .input(Schema.toStandardSchemaV1(TagResourceSchema))
    .output(Schema.toStandardSchemaV1(TagResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3TagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(TagResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3TagId: t.procedure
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
  deleteApiV3TagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3TagDetail: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TagDetailsResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3TagDetailId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(TagDetailsResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3SystemTask: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TaskResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3SystemTaskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(TaskResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigUiId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(UiConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigUiId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          firstDayOfWeek: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          calendarWeekColumnHeader: Schema.optionalKey(Schema.NullOr(Schema.String)),
          movieRuntimeFormat: Schema.optionalKey(MovieRuntimeFormatTypeSchema),
          shortDateFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          longDateFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          timeFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          showRelativeDates: Schema.optionalKey(Schema.Boolean),
          enableColorImpairedMode: Schema.optionalKey(Schema.Boolean),
          movieInfoLanguage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          uiLanguage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          theme: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UiConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigUi: t.procedure
    .output(Schema.toStandardSchemaV1(UiConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Update: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(UpdateResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3LogFileUpdate: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LogFileResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3LogFileUpdateFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ filename: Schema.String.check(Schema.isPattern(/[-.a-zA-Z0-9]+?\.txt/)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
