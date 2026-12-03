import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Album: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          artistId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          albumIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          foreignAlbumId: Schema.optionalKey(Schema.String),
          includeAllArtistAlbums: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AlbumResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Album: t.procedure
    .input(Schema.toStandardSchemaV1(AlbumResourceSchema))
    .output(Schema.toStandardSchemaV1(AlbumResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AlbumId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(AlbumResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AlbumId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          title: Schema.optionalKey(Schema.NullOr(Schema.String)),
          disambiguation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
          artistId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          foreignAlbumId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          monitored: Schema.optionalKey(Schema.Boolean),
          anyReleaseOk: Schema.optionalKey(Schema.Boolean),
          profileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          duration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          albumType: Schema.optionalKey(Schema.NullOr(Schema.String)),
          secondaryTypes: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          mediumCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true }),
          ),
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
          releases: Schema.optionalKey(Schema.NullOr(Schema.Array(AlbumReleaseResourceSchema))),
          genres: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          media: Schema.optionalKey(Schema.NullOr(Schema.Array(MediumResourceSchema))),
          artist: Schema.optionalKey(ArtistResourceSchema),
          images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
          links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinksSchema))),
          lastSearchTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          statistics: Schema.optionalKey(AlbumStatisticsResourceSchema),
          addOptions: Schema.optionalKey(AddAlbumOptionsSchema),
          remoteCover: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlbumResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AlbumId: t.procedure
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
  putApiV1AlbumMonitor: t.procedure
    .input(Schema.toStandardSchemaV1(AlbumsMonitoredResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AlbumLookup: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ term: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AlbumResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Albumstudio: t.procedure
    .input(Schema.toStandardSchemaV1(AlbumStudioResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ArtistId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ArtistResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ArtistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          moveFiles: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.String,
          status: Schema.optionalKey(ArtistStatusTypeSchema),
          ended: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          artistName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          foreignArtistId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          mbId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          tadbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          discogsId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          allMusicId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
          artistType: Schema.optionalKey(Schema.NullOr(Schema.String)),
          disambiguation: Schema.optionalKey(Schema.NullOr(Schema.String)),
          links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinksSchema))),
          nextAlbum: Schema.optionalKey(AlbumResourceSchema),
          lastAlbum: Schema.optionalKey(AlbumResourceSchema),
          images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
          members: Schema.optionalKey(Schema.NullOr(Schema.Array(MemberSchema))),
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
          addOptions: Schema.optionalKey(AddArtistOptionsSchema),
          ratings: Schema.optionalKey(RatingsSchema),
          statistics: Schema.optionalKey(ArtistStatisticsResourceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArtistResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ArtistId: t.procedure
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
  getApiV1Artist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ mbId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArtistResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Artist: t.procedure
    .input(Schema.toStandardSchemaV1(ArtistResourceSchema))
    .output(Schema.toStandardSchemaV1(ArtistResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ArtistEditor: t.procedure
    .input(Schema.toStandardSchemaV1(ArtistEditorResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ArtistEditor: t.procedure
    .input(Schema.toStandardSchemaV1(ArtistEditorResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ArtistLookup: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ term: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ArtistResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AutotaggingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(AutoTaggingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AutotaggingId: t.procedure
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
  deleteApiV1AutotaggingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Autotagging: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AutoTaggingResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Autotagging: t.procedure
    .input(Schema.toStandardSchemaV1(AutoTaggingResourceSchema))
    .output(Schema.toStandardSchemaV1(AutoTaggingResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AutotaggingSchema: t.procedure.query(() => {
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
          includeArtist: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          tags: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AlbumResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CalendarId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(AlbumResourceSchema))
    .query(() => {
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
  putApiV1CustomformatBulk: t.procedure
    .input(Schema.toStandardSchemaV1(CustomFormatBulkResourceSchema))
    .output(Schema.toStandardSchemaV1(CustomFormatResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CustomformatBulk: t.procedure
    .input(Schema.toStandardSchemaV1(CustomFormatBulkResourceSchema))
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
          includeArtist: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          monitored: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlbumResourcePagingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WantedCutoffId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(AlbumResourceSchema))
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
  getApiV1Diskspace: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DiskSpaceResourceSchema)))
    .query(() => {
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
  deleteApiV1DownloadclientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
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
  getApiV1ConfigDownloadclient: t.procedure
    .output(Schema.toStandardSchemaV1(DownloadClientConfigResourceSchema))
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
          includeArtist: Schema.optionalKey(Schema.Boolean),
          includeAlbum: Schema.optionalKey(Schema.Boolean),
          includeTrack: Schema.optionalKey(Schema.Boolean),
          eventType: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          albumId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          downloadId: Schema.optionalKey(Schema.String),
          artistIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          quality: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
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
          includeArtist: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeAlbum: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeTrack: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HistoryResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistoryArtist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          artistId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          albumId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          eventType: Schema.optionalKey(EntityHistoryEventTypeSchema),
          includeArtist: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeAlbum: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeTrack: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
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
          logSizeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
  getApiV1ConfigHost: t.procedure
    .output(Schema.toStandardSchemaV1(HostConfigResourceSchema))
    .query(() => {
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
          artistName: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
  deleteApiV1IndexerId: t.procedure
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
  getApiV1ConfigIndexer: t.procedure
    .output(Schema.toStandardSchemaV1(IndexerConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Indexerflag: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(IndexerFlagResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LanguageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(LanguageResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Language: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LanguageResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Localization: t.procedure
    .output(Schema.toStandardSchemaV1(LocalizationResourceSchema))
    .query(() => {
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
          artistId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
  getApiV1MediacoverArtistArtistIdFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          artistId: Schema.Number.check(Schema.isInt32()),
          filename: Schema.String.check(Schema.isPattern(/(.+)\.(jpg|png|gif)/)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediacoverAlbumAlbumIdFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          albumId: Schema.Number.check(Schema.isInt32()),
          filename: Schema.String.check(Schema.isPattern(/(.+)\.(jpg|png|gif)/)),
        }),
      ),
    )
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
          autoUnmonitorPreviouslyDownloadedTracks: Schema.optionalKey(Schema.Boolean),
          recycleBin: Schema.optionalKey(Schema.NullOr(Schema.String)),
          recycleBinCleanupDays: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          downloadPropersAndRepacks: Schema.optionalKey(ProperDownloadTypesSchema),
          createEmptyArtistFolders: Schema.optionalKey(Schema.Boolean),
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
          enableMediaInfo: Schema.optionalKey(Schema.Boolean),
          useScriptImport: Schema.optionalKey(Schema.Boolean),
          scriptImportPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          importExtraFiles: Schema.optionalKey(Schema.Boolean),
          extraFileExtensions: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MediaManagementConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigMediamanagement: t.procedure
    .output(Schema.toStandardSchemaV1(MediaManagementConfigResourceSchema))
    .query(() => {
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
  deleteApiV1MetadataId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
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
          primaryAlbumTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ProfilePrimaryAlbumTypeItemResourceSchema)),
          ),
          secondaryAlbumTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ProfileSecondaryAlbumTypeItemResourceSchema)),
          ),
          releaseStatuses: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ProfileReleaseStatusItemResourceSchema)),
          ),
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
          metadataSource: Schema.optionalKey(Schema.NullOr(Schema.String)),
          writeAudioTags: Schema.optionalKey(WriteAudioTagsTypeSchema),
          scrubAudioTags: Schema.optionalKey(Schema.Boolean),
          embedCoverArt: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataProviderConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigMetadataprovider: t.procedure
    .output(Schema.toStandardSchemaV1(MetadataProviderConfigResourceSchema))
    .query(() => {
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
          includeArtist: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          monitored: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlbumResourcePagingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WantedMissingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(AlbumResourceSchema))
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
          renameTracks: Schema.optionalKey(Schema.Boolean),
          replaceIllegalCharacters: Schema.optionalKey(Schema.Boolean),
          colonReplacementFormat: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          standardTrackFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          multiDiscTrackFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          artistFolderFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          includeArtistName: Schema.optionalKey(Schema.Boolean),
          includeAlbumTitle: Schema.optionalKey(Schema.Boolean),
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
  getApiV1ConfigNaming: t.procedure
    .output(Schema.toStandardSchemaV1(NamingConfigResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigNamingExamples: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          renameTracks: Schema.optionalKey(Schema.Boolean),
          replaceIllegalCharacters: Schema.optionalKey(Schema.Boolean),
          colonReplacementFormat: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          standardTrackFormat: Schema.optionalKey(Schema.String),
          multiDiscTrackFormat: Schema.optionalKey(Schema.String),
          artistFolderFormat: Schema.optionalKey(Schema.String),
          includeArtistName: Schema.optionalKey(Schema.Boolean),
          includeAlbumTitle: Schema.optionalKey(Schema.Boolean),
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
          onReleaseImport: Schema.optionalKey(Schema.Boolean),
          onUpgrade: Schema.optionalKey(Schema.Boolean),
          onRename: Schema.optionalKey(Schema.Boolean),
          onArtistAdd: Schema.optionalKey(Schema.Boolean),
          onArtistDelete: Schema.optionalKey(Schema.Boolean),
          onAlbumDelete: Schema.optionalKey(Schema.Boolean),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          onHealthRestored: Schema.optionalKey(Schema.Boolean),
          onDownloadFailure: Schema.optionalKey(Schema.Boolean),
          onImportFailure: Schema.optionalKey(Schema.Boolean),
          onTrackRetag: Schema.optionalKey(Schema.Boolean),
          onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          supportsOnGrab: Schema.optionalKey(Schema.Boolean),
          supportsOnReleaseImport: Schema.optionalKey(Schema.Boolean),
          supportsOnUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnRename: Schema.optionalKey(Schema.Boolean),
          supportsOnArtistAdd: Schema.optionalKey(Schema.Boolean),
          supportsOnArtistDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnAlbumDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthRestored: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          supportsOnDownloadFailure: Schema.optionalKey(Schema.Boolean),
          supportsOnImportFailure: Schema.optionalKey(Schema.Boolean),
          supportsOnTrackRetag: Schema.optionalKey(Schema.Boolean),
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
          onArtistAdd: Schema.optionalKey(Schema.Boolean),
          onArtistDelete: Schema.optionalKey(Schema.Boolean),
          onAlbumDelete: Schema.optionalKey(Schema.Boolean),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          onHealthRestored: Schema.optionalKey(Schema.Boolean),
          onDownloadFailure: Schema.optionalKey(Schema.Boolean),
          onImportFailure: Schema.optionalKey(Schema.Boolean),
          onTrackRetag: Schema.optionalKey(Schema.Boolean),
          onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          supportsOnGrab: Schema.optionalKey(Schema.Boolean),
          supportsOnReleaseImport: Schema.optionalKey(Schema.Boolean),
          supportsOnUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnRename: Schema.optionalKey(Schema.Boolean),
          supportsOnArtistAdd: Schema.optionalKey(Schema.Boolean),
          supportsOnArtistDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnAlbumDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthRestored: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          supportsOnDownloadFailure: Schema.optionalKey(Schema.Boolean),
          supportsOnImportFailure: Schema.optionalKey(Schema.Boolean),
          supportsOnTrackRetag: Schema.optionalKey(Schema.Boolean),
          supportsOnApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationResourceSchema))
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
          onArtistAdd: Schema.optionalKey(Schema.Boolean),
          onArtistDelete: Schema.optionalKey(Schema.Boolean),
          onAlbumDelete: Schema.optionalKey(Schema.Boolean),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          onHealthRestored: Schema.optionalKey(Schema.Boolean),
          onDownloadFailure: Schema.optionalKey(Schema.Boolean),
          onImportFailure: Schema.optionalKey(Schema.Boolean),
          onTrackRetag: Schema.optionalKey(Schema.Boolean),
          onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          supportsOnGrab: Schema.optionalKey(Schema.Boolean),
          supportsOnReleaseImport: Schema.optionalKey(Schema.Boolean),
          supportsOnUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnRename: Schema.optionalKey(Schema.Boolean),
          supportsOnArtistAdd: Schema.optionalKey(Schema.Boolean),
          supportsOnArtistDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnAlbumDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthRestored: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          supportsOnDownloadFailure: Schema.optionalKey(Schema.Boolean),
          supportsOnImportFailure: Schema.optionalKey(Schema.Boolean),
          supportsOnTrackRetag: Schema.optionalKey(Schema.Boolean),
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
          onArtistAdd: Schema.optionalKey(Schema.Boolean),
          onArtistDelete: Schema.optionalKey(Schema.Boolean),
          onAlbumDelete: Schema.optionalKey(Schema.Boolean),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          onHealthRestored: Schema.optionalKey(Schema.Boolean),
          onDownloadFailure: Schema.optionalKey(Schema.Boolean),
          onImportFailure: Schema.optionalKey(Schema.Boolean),
          onTrackRetag: Schema.optionalKey(Schema.Boolean),
          onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          supportsOnGrab: Schema.optionalKey(Schema.Boolean),
          supportsOnReleaseImport: Schema.optionalKey(Schema.Boolean),
          supportsOnUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnRename: Schema.optionalKey(Schema.Boolean),
          supportsOnArtistAdd: Schema.optionalKey(Schema.Boolean),
          supportsOnArtistDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnAlbumDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
          supportsOnHealthRestored: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          supportsOnDownloadFailure: Schema.optionalKey(Schema.Boolean),
          supportsOnImportFailure: Schema.optionalKey(Schema.Boolean),
          supportsOnTrackRetag: Schema.optionalKey(Schema.Boolean),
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
          preferredSize: Schema.optionalKey(Schema.NullOr(Schema.Number)),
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
          includeUnknownArtistItems: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          includeArtist: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeAlbum: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          artistIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          protocol: Schema.optionalKey(DownloadProtocolSchema),
          quality: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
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
          artistId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          albumIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          includeArtist: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeAlbum: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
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
          albumId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          artistId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
  postApiV1ReleasePush: t.procedure
    .input(Schema.toStandardSchemaV1(ReleaseResourceSchema))
    .output(Schema.toStandardSchemaV1(ReleaseResourceSchema))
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
  getApiV1Rename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          artistId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          albumId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RenameTrackResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Retag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          artistId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          albumId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RetagTrackResourceSchema)))
    .query(() => {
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
  getApiV1Search: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ term: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(SearchResourceSchema)))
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
  getApiV1TagDetailId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(TagDetailsResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagDetail: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TagDetailsResourceSchema)))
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
  getApiV1Track: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          artistId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          albumId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          albumReleaseId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          trackIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TrackResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TrackId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(TrackResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TrackfileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(TrackFileResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TrackfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          artistId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          albumId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
          quality: Schema.optionalKey(QualityModelSchema),
          qualityWeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          customFormats: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CustomFormatResourceSchema)),
          ),
          customFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          indexerFlags: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          mediaInfo: Schema.optionalKey(MediaInfoResourceSchema),
          qualityCutoffNotMet: Schema.optionalKey(Schema.Boolean),
          audioTags: Schema.optionalKey(ParsedTrackInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrackFileResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TrackfileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Trackfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          artistId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          trackFileIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          albumId: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          unmapped: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TrackFileResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TrackfileEditor: t.procedure
    .input(Schema.toStandardSchemaV1(TrackFileListResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TrackfileBulk: t.procedure
    .input(Schema.toStandardSchemaV1(TrackFileListResourceSchema))
    .mutation(() => {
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
          expandAlbumByDefault: Schema.optionalKey(Schema.Boolean),
          expandSingleByDefault: Schema.optionalKey(Schema.Boolean),
          expandEPByDefault: Schema.optionalKey(Schema.Boolean),
          expandBroadcastByDefault: Schema.optionalKey(Schema.Boolean),
          expandOtherByDefault: Schema.optionalKey(Schema.Boolean),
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
