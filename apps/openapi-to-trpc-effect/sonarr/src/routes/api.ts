import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AddSeriesOptionsSchema,
  AlternateTitleResourceSchema,
  ApiInfoResourceSchema,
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
  EpisodeFileListResourceSchema,
  EpisodeFileResourceSchema,
  EpisodeHistoryEventTypeSchema,
  EpisodeResourcePagingResourceSchema,
  EpisodeResourceSchema,
  EpisodeTitleRequiredTypeSchema,
  FieldSchema,
  FileDateTypeSchema,
  HealthResourceSchema,
  HistoryResourcePagingResourceSchema,
  HistoryResourceSchema,
  HostConfigResourceSchema,
  ImportListBulkResourceSchema,
  ImportListConfigResourceSchema,
  ImportListExclusionBulkResourceSchema,
  ImportListExclusionResourcePagingResourceSchema,
  ImportListExclusionResourceSchema,
  ImportListResourceSchema,
  ImportListTypeSchema,
  IndexerBulkResourceSchema,
  IndexerConfigResourceSchema,
  IndexerFlagResourceSchema,
  IndexerResourceSchema,
  LanguageProfileItemResourceSchema,
  LanguageProfileResourceSchema,
  LanguageResourceSchema,
  LanguageSchema,
  ListSyncLevelTypeSchema,
  LocalizationLanguageResourceSchema,
  LocalizationResourceSchema,
  LogFileResourceSchema,
  LogResourcePagingResourceSchema,
  ManualImportReprocessResourceSchema,
  ManualImportResourceSchema,
  MediaCoverSchema,
  MediaInfoResourceSchema,
  MediaManagementConfigResourceSchema,
  MetadataResourceSchema,
  MonitorTypesSchema,
  NamingConfigResourceSchema,
  NewItemMonitorTypesSchema,
  NotificationResourceSchema,
  ParseResourceSchema,
  ProfileFormatItemResourceSchema,
  ProperDownloadTypesSchema,
  ProviderMessageSchema,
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
  ReleaseTypeSchema,
  RemotePathMappingResourceSchema,
  RenameEpisodeResourceSchema,
  RescanAfterRefreshTypeSchema,
  RootFolderResourceSchema,
  SeasonPackUpgradeTypeSchema,
  SeasonPassResourceSchema,
  SeasonResourceSchema,
  SeasonTypeResourceSchema,
  SeriesEditorResourceSchema,
  SeriesFolderResourceSchema,
  SeriesResourceSchema,
  SeriesStatisticsResourceSchema,
  SeriesStatusTypeSchema,
  SeriesTranslationResourceSchema,
  SeriesTypesSchema,
  SortDirectionSchema,
  SystemResourceSchema,
  TagDetailsResourceSchema,
  TagExistingTypeSchema,
  TagResourceSchema,
  TaskResourceSchema,
  UiConfigResourceSchema,
  UpdateMechanismSchema,
  UpdateResourceSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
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
  getApiV3AutotaggingSchema: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3SystemBackup: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(BackupResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3SystemBackupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3SystemBackupRestoreId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3SystemBackupRestoreUpload: t.procedure.mutation(() => {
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
          seriesIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          protocols: Schema.optionalKey(Schema.Array(DownloadProtocolSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlocklistResourcePagingResourceSchema))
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
          includeSeries: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeEpisodeFile: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          includeEpisodeImages: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          tags: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EpisodeResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3CalendarId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(EpisodeResourceSchema))
    .query(() => {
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
    .output(Schema.toStandardSchemaV1(CustomFormatResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3CustomformatBulk: t.procedure
    .input(Schema.toStandardSchemaV1(CustomFormatBulkResourceSchema))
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
          includeSeries: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeEpisodeFile: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          includeImages: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          monitored: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EpisodeResourcePagingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3WantedCutoffId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(EpisodeResourceSchema))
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3DownloadclientBulk: t.procedure
    .input(Schema.toStandardSchemaV1(DownloadClientBulkResourceSchema))
    .output(Schema.toStandardSchemaV1(DownloadClientResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3DownloadclientBulk: t.procedure
    .input(Schema.toStandardSchemaV1(DownloadClientBulkResourceSchema))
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
  postApiV3DownloadclientTestall: t.procedure.mutation(() => {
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
          autoRedownloadFailed: Schema.optionalKey(Schema.Boolean),
          autoRedownloadFailedFromInteractiveSearch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DownloadClientConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Episode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          seasonNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          episodeIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          episodeFileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          includeSeries: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeEpisodeFile: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          includeImages: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EpisodeResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3EpisodeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(EpisodeResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3EpisodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tvdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          episodeFileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          seasonNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          episodeNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          title: Schema.optionalKey(Schema.NullOr(Schema.String)),
          airDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
          airDateUtc: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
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
          runtime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          finaleType: Schema.optionalKey(Schema.NullOr(Schema.String)),
          overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
          episodeFile: Schema.optionalKey(EpisodeFileResourceSchema),
          hasFile: Schema.optionalKey(Schema.Boolean),
          monitored: Schema.optionalKey(Schema.Boolean),
          absoluteEpisodeNumber: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())),
          ),
          sceneAbsoluteEpisodeNumber: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())),
          ),
          sceneEpisodeNumber: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())),
          ),
          sceneSeasonNumber: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())),
          ),
          unverifiedSceneNumbering: Schema.optionalKey(Schema.Boolean),
          series: Schema.optionalKey(SeriesResourceSchema),
          images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EpisodeResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3EpisodeMonitor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeImages: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          episodeIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          ),
          monitored: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Episodefile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          episodeFileIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EpisodeFileResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3EpisodefileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(EpisodeFileResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3EpisodefileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          seasonNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
          languages: Schema.optionalKey(Schema.NullOr(Schema.Array(LanguageSchema))),
          quality: Schema.optionalKey(QualityModelSchema),
          customFormats: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CustomFormatResourceSchema)),
          ),
          customFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          indexerFlags: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          releaseType: Schema.optionalKey(ReleaseTypeSchema),
          mediaInfo: Schema.optionalKey(MediaInfoResourceSchema),
          qualityCutoffNotMet: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EpisodeFileResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3EpisodefileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3EpisodefileEditor: t.procedure
    .input(Schema.toStandardSchemaV1(EpisodeFileListResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3EpisodefileBulk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(EpisodeFileResourceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3EpisodefileBulk: t.procedure
    .input(Schema.toStandardSchemaV1(EpisodeFileListResourceSchema))
    .mutation(() => {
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3FilesystemType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3FilesystemMediafiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })))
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
          includeSeries: Schema.optionalKey(Schema.Boolean),
          includeEpisode: Schema.optionalKey(Schema.Boolean),
          eventType: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          episodeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          downloadId: Schema.optionalKey(Schema.String),
          seriesIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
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
          eventType: Schema.optionalKey(EpisodeHistoryEventTypeSchema),
          includeSeries: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeEpisode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HistoryResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3HistorySeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          seasonNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          eventType: Schema.optionalKey(EpisodeHistoryEventTypeSchema),
          includeSeries: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeEpisode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HistoryResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3HistoryFailedId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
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
          enableAutomaticAdd: Schema.optionalKey(Schema.Boolean),
          searchForMissingEpisodes: Schema.optionalKey(Schema.Boolean),
          shouldMonitor: Schema.optionalKey(MonitorTypesSchema),
          monitorNewItems: Schema.optionalKey(NewItemMonitorTypesSchema),
          rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          seriesType: Schema.optionalKey(SeriesTypesSchema),
          language: Schema.optionalKey(LanguageSchema),
          seasonFolder: Schema.optionalKey(Schema.Boolean),
          listType: Schema.optionalKey(ImportListTypeSchema),
          listOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minRefreshInterval: Schema.optionalKey(Schema.String),
          tagExisting: Schema.optionalKey(TagExistingTypeSchema),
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
          enableAutomaticAdd: Schema.optionalKey(Schema.Boolean),
          searchForMissingEpisodes: Schema.optionalKey(Schema.Boolean),
          shouldMonitor: Schema.optionalKey(MonitorTypesSchema),
          monitorNewItems: Schema.optionalKey(NewItemMonitorTypesSchema),
          rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          seriesType: Schema.optionalKey(SeriesTypesSchema),
          language: Schema.optionalKey(LanguageSchema),
          seasonFolder: Schema.optionalKey(Schema.Boolean),
          listType: Schema.optionalKey(ImportListTypeSchema),
          listOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minRefreshInterval: Schema.optionalKey(Schema.String),
          tagExisting: Schema.optionalKey(TagExistingTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportListResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3ImportlistId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ImportlistBulk: t.procedure
    .input(Schema.toStandardSchemaV1(ImportListBulkResourceSchema))
    .output(Schema.toStandardSchemaV1(ImportListResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3ImportlistBulk: t.procedure
    .input(Schema.toStandardSchemaV1(ImportListBulkResourceSchema))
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
          enableAutomaticAdd: Schema.optionalKey(Schema.Boolean),
          searchForMissingEpisodes: Schema.optionalKey(Schema.Boolean),
          shouldMonitor: Schema.optionalKey(MonitorTypesSchema),
          monitorNewItems: Schema.optionalKey(NewItemMonitorTypesSchema),
          rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          seriesType: Schema.optionalKey(SeriesTypesSchema),
          language: Schema.optionalKey(LanguageSchema),
          seasonFolder: Schema.optionalKey(Schema.Boolean),
          listType: Schema.optionalKey(ImportListTypeSchema),
          listOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minRefreshInterval: Schema.optionalKey(Schema.String),
          tagExisting: Schema.optionalKey(TagExistingTypeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3ImportlistTestall: t.procedure.mutation(() => {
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
          enableAutomaticAdd: Schema.optionalKey(Schema.Boolean),
          searchForMissingEpisodes: Schema.optionalKey(Schema.Boolean),
          shouldMonitor: Schema.optionalKey(MonitorTypesSchema),
          monitorNewItems: Schema.optionalKey(NewItemMonitorTypesSchema),
          rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          seriesType: Schema.optionalKey(SeriesTypesSchema),
          language: Schema.optionalKey(LanguageSchema),
          seasonFolder: Schema.optionalKey(Schema.Boolean),
          listType: Schema.optionalKey(ImportListTypeSchema),
          listOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minRefreshInterval: Schema.optionalKey(Schema.String),
          tagExisting: Schema.optionalKey(TagExistingTypeSchema),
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
          listSyncLevel: Schema.optionalKey(ListSyncLevelTypeSchema),
          listSyncTag: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportListConfigResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Importlistexclusion: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ImportListExclusionResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Importlistexclusion: t.procedure
    .input(Schema.toStandardSchemaV1(ImportListExclusionResourceSchema))
    .output(Schema.toStandardSchemaV1(ImportListExclusionResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ImportlistexclusionPaged: t.procedure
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
  getApiV3ImportlistexclusionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ImportListExclusionResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ImportlistexclusionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          tvdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          title: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportListExclusionResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3ImportlistexclusionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3ImportlistexclusionBulk: t.procedure
    .input(Schema.toStandardSchemaV1(ImportListExclusionBulkResourceSchema))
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
          seasonSearchMaximumSingleEpisodeAge: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()),
          ),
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
          seasonSearchMaximumSingleEpisodeAge: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()),
          ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3IndexerBulk: t.procedure
    .input(Schema.toStandardSchemaV1(IndexerBulkResourceSchema))
    .output(Schema.toStandardSchemaV1(IndexerResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3IndexerBulk: t.procedure
    .input(Schema.toStandardSchemaV1(IndexerBulkResourceSchema))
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
          seasonSearchMaximumSingleEpisodeAge: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()),
          ),
          downloadClientId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3IndexerTestall: t.procedure.mutation(() => {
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
          seasonSearchMaximumSingleEpisodeAge: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()),
          ),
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
          retention: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maximumSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rssSyncInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
  getApiV3Languageprofile: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LanguageProfileResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Languageprofile: t.procedure
    .input(Schema.toStandardSchemaV1(LanguageProfileResourceSchema))
    .output(Schema.toStandardSchemaV1(LanguageProfileResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3LanguageprofileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(LanguageProfileResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3LanguageprofileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          upgradeAllowed: Schema.optionalKey(Schema.Boolean),
          cutoff: Schema.optionalKey(LanguageSchema),
          languages: Schema.optionalKey(
            Schema.NullOr(Schema.Array(LanguageProfileItemResourceSchema)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LanguageProfileResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3LanguageprofileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3LanguageprofileSchema: t.procedure
    .output(Schema.toStandardSchemaV1(LanguageProfileResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Localization: t.procedure
    .output(Schema.toStandardSchemaV1(LocalizationResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3LocalizationLanguage: t.procedure
    .output(Schema.toStandardSchemaV1(LocalizationLanguageResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3LocalizationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(LocalizationResourceSchema))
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
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          seasonNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MediacoverSeriesIdFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.Number.check(Schema.isInt32()),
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
          autoUnmonitorPreviouslyDownloadedEpisodes: Schema.optionalKey(Schema.Boolean),
          recycleBin: Schema.optionalKey(Schema.NullOr(Schema.String)),
          recycleBinCleanupDays: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          downloadPropersAndRepacks: Schema.optionalKey(ProperDownloadTypesSchema),
          createEmptySeriesFolders: Schema.optionalKey(Schema.Boolean),
          deleteEmptyFolders: Schema.optionalKey(Schema.Boolean),
          fileDate: Schema.optionalKey(FileDateTypeSchema),
          rescanAfterRefresh: Schema.optionalKey(RescanAfterRefreshTypeSchema),
          setPermissionsLinux: Schema.optionalKey(Schema.Boolean),
          chmodFolder: Schema.optionalKey(Schema.NullOr(Schema.String)),
          chownGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
          episodeTitleRequired: Schema.optionalKey(EpisodeTitleRequiredTypeSchema),
          skipFreeSpaceCheckWhenGrabbing: Schema.optionalKey(Schema.Boolean),
          skipFreeSpaceCheckWhenImporting: Schema.optionalKey(Schema.Boolean),
          minimumFreeSpaceWhenImporting: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          copyUsingHardlinks: Schema.optionalKey(Schema.Boolean),
          useScriptImport: Schema.optionalKey(Schema.Boolean),
          scriptImportPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          importExtraFiles: Schema.optionalKey(Schema.Boolean),
          extraFileExtensions: Schema.optionalKey(Schema.NullOr(Schema.String)),
          enableMediaInfo: Schema.optionalKey(Schema.Boolean),
          userRejectedExtensions: Schema.optionalKey(Schema.NullOr(Schema.String)),
          seasonPackUpgrade: Schema.optionalKey(SeasonPackUpgradeTypeSchema),
          seasonPackUpgradeThreshold: Schema.optionalKey(Schema.Number),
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
  postApiV3MetadataTestall: t.procedure.mutation(() => {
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
          includeSeries: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeImages: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          monitored: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EpisodeResourcePagingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3WantedMissingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(EpisodeResourceSchema))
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
          renameEpisodes: Schema.optionalKey(Schema.Boolean),
          replaceIllegalCharacters: Schema.optionalKey(Schema.Boolean),
          colonReplacementFormat: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          customColonReplacementFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          multiEpisodeStyle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          standardEpisodeFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          dailyEpisodeFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          animeEpisodeFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          seriesFolderFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          seasonFolderFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          specialsFolderFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
          renameEpisodes: Schema.optionalKey(Schema.Boolean),
          replaceIllegalCharacters: Schema.optionalKey(Schema.Boolean),
          colonReplacementFormat: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          customColonReplacementFormat: Schema.optionalKey(Schema.String),
          multiEpisodeStyle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          standardEpisodeFormat: Schema.optionalKey(Schema.String),
          dailyEpisodeFormat: Schema.optionalKey(Schema.String),
          animeEpisodeFormat: Schema.optionalKey(Schema.String),
          seriesFolderFormat: Schema.optionalKey(Schema.String),
          seasonFolderFormat: Schema.optionalKey(Schema.String),
          specialsFolderFormat: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          resourceName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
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
          onImportComplete: Schema.optionalKey(Schema.Boolean),
          onRename: Schema.optionalKey(Schema.Boolean),
          onSeriesAdd: Schema.optionalKey(Schema.Boolean),
          onSeriesDelete: Schema.optionalKey(Schema.Boolean),
          onEpisodeFileDelete: Schema.optionalKey(Schema.Boolean),
          onEpisodeFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          onHealthRestored: Schema.optionalKey(Schema.Boolean),
          onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          onManualInteractionRequired: Schema.optionalKey(Schema.Boolean),
          supportsOnGrab: Schema.optionalKey(Schema.Boolean),
          supportsOnDownload: Schema.optionalKey(Schema.Boolean),
          supportsOnUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnImportComplete: Schema.optionalKey(Schema.Boolean),
          supportsOnRename: Schema.optionalKey(Schema.Boolean),
          supportsOnSeriesAdd: Schema.optionalKey(Schema.Boolean),
          supportsOnSeriesDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnEpisodeFileDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnEpisodeFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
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
          onImportComplete: Schema.optionalKey(Schema.Boolean),
          onRename: Schema.optionalKey(Schema.Boolean),
          onSeriesAdd: Schema.optionalKey(Schema.Boolean),
          onSeriesDelete: Schema.optionalKey(Schema.Boolean),
          onEpisodeFileDelete: Schema.optionalKey(Schema.Boolean),
          onEpisodeFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          onHealthRestored: Schema.optionalKey(Schema.Boolean),
          onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          onManualInteractionRequired: Schema.optionalKey(Schema.Boolean),
          supportsOnGrab: Schema.optionalKey(Schema.Boolean),
          supportsOnDownload: Schema.optionalKey(Schema.Boolean),
          supportsOnUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnImportComplete: Schema.optionalKey(Schema.Boolean),
          supportsOnRename: Schema.optionalKey(Schema.Boolean),
          supportsOnSeriesAdd: Schema.optionalKey(Schema.Boolean),
          supportsOnSeriesDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnEpisodeFileDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnEpisodeFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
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
          onImportComplete: Schema.optionalKey(Schema.Boolean),
          onRename: Schema.optionalKey(Schema.Boolean),
          onSeriesAdd: Schema.optionalKey(Schema.Boolean),
          onSeriesDelete: Schema.optionalKey(Schema.Boolean),
          onEpisodeFileDelete: Schema.optionalKey(Schema.Boolean),
          onEpisodeFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          onHealthRestored: Schema.optionalKey(Schema.Boolean),
          onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          onManualInteractionRequired: Schema.optionalKey(Schema.Boolean),
          supportsOnGrab: Schema.optionalKey(Schema.Boolean),
          supportsOnDownload: Schema.optionalKey(Schema.Boolean),
          supportsOnUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnImportComplete: Schema.optionalKey(Schema.Boolean),
          supportsOnRename: Schema.optionalKey(Schema.Boolean),
          supportsOnSeriesAdd: Schema.optionalKey(Schema.Boolean),
          supportsOnSeriesDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnEpisodeFileDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnEpisodeFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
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
  postApiV3NotificationTestall: t.procedure.mutation(() => {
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
          onImportComplete: Schema.optionalKey(Schema.Boolean),
          onRename: Schema.optionalKey(Schema.Boolean),
          onSeriesAdd: Schema.optionalKey(Schema.Boolean),
          onSeriesDelete: Schema.optionalKey(Schema.Boolean),
          onEpisodeFileDelete: Schema.optionalKey(Schema.Boolean),
          onEpisodeFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
          onHealthIssue: Schema.optionalKey(Schema.Boolean),
          includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
          onHealthRestored: Schema.optionalKey(Schema.Boolean),
          onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
          onManualInteractionRequired: Schema.optionalKey(Schema.Boolean),
          supportsOnGrab: Schema.optionalKey(Schema.Boolean),
          supportsOnDownload: Schema.optionalKey(Schema.Boolean),
          supportsOnUpgrade: Schema.optionalKey(Schema.Boolean),
          supportsOnImportComplete: Schema.optionalKey(Schema.Boolean),
          supportsOnRename: Schema.optionalKey(Schema.Boolean),
          supportsOnSeriesAdd: Schema.optionalKey(Schema.Boolean),
          supportsOnSeriesDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnEpisodeFileDelete: Schema.optionalKey(Schema.Boolean),
          supportsOnEpisodeFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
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
          includeUnknownSeriesItems: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          includeSeries: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeEpisode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          seriesIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3QueueGrabBulk: t.procedure
    .input(Schema.toStandardSchemaV1(QueueBulkResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3QueueDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          episodeIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          includeSeries: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeEpisode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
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
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          episodeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          seasonNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReleaseResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Release: t.procedure
    .input(Schema.toStandardSchemaV1(ReleaseResourceSchema))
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
          airDateRestriction: Schema.optionalKey(Schema.Boolean),
          airDateGracePeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          allowSeasonPackWithoutAllEpisodesAired: Schema.optionalKey(Schema.Boolean),
          indexerId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique()),
            ),
          ),
          excludedTags: Schema.optionalKey(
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
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          seasonNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RenameEpisodeResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3RenameBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RenameEpisodeResourceSchema)))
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
  postApiV3Seasonpass: t.procedure
    .input(Schema.toStandardSchemaV1(SeasonPassResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Series: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tvdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          includeSeasonImages: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SeriesResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Series: t.procedure
    .input(Schema.toStandardSchemaV1(SeriesResourceSchema))
    .output(Schema.toStandardSchemaV1(SeriesResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3SeriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          includeSeasonImages: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3SeriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          moveFiles: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.String,
          title: Schema.optionalKey(Schema.NullOr(Schema.String)),
          alternateTitles: Schema.optionalKey(
            Schema.NullOr(Schema.Array(AlternateTitleResourceSchema)),
          ),
          sortTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
          status: Schema.optionalKey(SeriesStatusTypeSchema),
          ended: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          profileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
          nextAiring: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          previousAiring: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          network: Schema.optionalKey(Schema.NullOr(Schema.String)),
          airTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
          images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
          language: Schema.optionalKey(LanguageSchema),
          originalLanguage: Schema.optionalKey(LanguageSchema),
          remotePoster: Schema.optionalKey(Schema.NullOr(Schema.String)),
          seasonType: Schema.optionalKey(Schema.NullOr(Schema.String)),
          seasons: Schema.optionalKey(Schema.NullOr(Schema.Array(SeasonResourceSchema))),
          seasonTypes: Schema.optionalKey(Schema.NullOr(Schema.Array(SeasonTypeResourceSchema))),
          translations: Schema.optionalKey(
            Schema.NullOr(Schema.Array(SeriesTranslationResourceSchema)),
          ),
          year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          path: Schema.optionalKey(Schema.NullOr(Schema.String)),
          pendingPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          seasonFolder: Schema.optionalKey(Schema.Boolean),
          monitored: Schema.optionalKey(Schema.Boolean),
          monitorNewItems: Schema.optionalKey(NewItemMonitorTypesSchema),
          useSceneNumbering: Schema.optionalKey(Schema.Boolean),
          runtime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tvdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tvRageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tvMazeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tmdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          firstAired: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          lastAired: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          seriesType: Schema.optionalKey(SeriesTypesSchema),
          cleanTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
          originalTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
          cleanOriginalTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
          imdbId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          titleSlug: Schema.optionalKey(Schema.NullOr(Schema.String)),
          rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          folder: Schema.optionalKey(Schema.NullOr(Schema.String)),
          folders: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesFolderResourceSchema))),
          certification: Schema.optionalKey(Schema.NullOr(Schema.String)),
          genres: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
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
          addOptions: Schema.optionalKey(AddSeriesOptionsSchema),
          ratings: Schema.optionalKey(RatingsSchema),
          statistics: Schema.optionalKey(SeriesStatisticsResourceSchema),
          episodesChanged: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          languageProfileId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              jsonSchemaDeprecated: true,
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3SeriesId: t.procedure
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
  putApiV3SeriesEditor: t.procedure
    .input(Schema.toStandardSchemaV1(SeriesEditorResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3SeriesEditor: t.procedure
    .input(Schema.toStandardSchemaV1(SeriesEditorResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3SeriesIdFolder: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3SeriesImport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(SeriesResourceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3SeriesLookup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          term: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SeriesResourceSchema)))
    .query(() => {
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
  getApiV3SystemRoutesDuplicate: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3SystemShutdown: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3SystemRestart: t.procedure.mutation(() => {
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
          shortDateFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          longDateFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          timeFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          timeZone: Schema.optionalKey(Schema.NullOr(Schema.String)),
          showRelativeDates: Schema.optionalKey(Schema.Boolean),
          enableColorImpairedMode: Schema.optionalKey(Schema.Boolean),
          theme: Schema.optionalKey(Schema.NullOr(Schema.String)),
          uiLanguage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
