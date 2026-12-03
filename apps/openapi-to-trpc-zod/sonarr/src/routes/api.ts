import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getApi: t.procedure.output(ApiInfoResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Autotagging: t.procedure.output(z.array(AutoTaggingResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Autotagging: t.procedure
    .input(AutoTaggingResourceSchema)
    .output(AutoTaggingResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AutotaggingId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(AutoTaggingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3AutotaggingId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AutotaggingId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3AutotaggingSchema: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3SystemBackup: t.procedure.output(z.array(BackupResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV3SystemBackupId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3SystemBackupRestoreId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3SystemBackupRestoreUpload: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Blocklist: t.procedure
    .input(
      z.object({
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().default(10).exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
        seriesIds: z.array(z.int32()).exactOptional(),
        protocols: z.array(DownloadProtocolSchema).exactOptional(),
      }),
    )
    .output(BlocklistResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3BlocklistId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV3BlocklistBulk: t.procedure.input(BlocklistBulkResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Calendar: t.procedure
    .input(
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        unmonitored: z.boolean().default(false).exactOptional(),
        includeSeries: z.boolean().default(false).exactOptional(),
        includeEpisodeFile: z.boolean().default(false).exactOptional(),
        includeEpisodeImages: z.boolean().default(false).exactOptional(),
        tags: z.string().default('').exactOptional(),
      }),
    )
    .output(z.array(EpisodeResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3CalendarId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(EpisodeResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Command: t.procedure.output(z.array(CommandResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Command: t.procedure
    .input(CommandResourceSchema)
    .output(CommandResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3CommandId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(CommandResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3CommandId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Customfilter: t.procedure.output(z.array(CustomFilterResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Customfilter: t.procedure
    .input(CustomFilterResourceSchema)
    .output(CustomFilterResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3CustomfilterId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(CustomFilterResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3CustomfilterId: t.procedure
    .input(
      z.object({
        id: z.string(),
        type: z.string().nullable().exactOptional(),
        label: z.string().nullable().exactOptional(),
        filters: z.array(z.record(z.string(), z.any())).nullable().exactOptional(),
      }),
    )
    .output(CustomFilterResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3CustomfilterId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Customformat: t.procedure.output(z.array(CustomFormatResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Customformat: t.procedure
    .input(CustomFormatResourceSchema)
    .output(CustomFormatResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3CustomformatId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(CustomFormatResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3CustomformatId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        includeCustomFormatWhenRenaming: z.boolean().nullable().exactOptional(),
        specifications: z.array(CustomFormatSpecificationSchemaSchema).nullable().exactOptional(),
      }),
    )
    .output(CustomFormatResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3CustomformatId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV3CustomformatBulk: t.procedure
    .input(CustomFormatBulkResourceSchema)
    .output(CustomFormatResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3CustomformatBulk: t.procedure.input(CustomFormatBulkResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3CustomformatSchema: t.procedure
    .output(z.array(CustomFormatSpecificationSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3WantedCutoff: t.procedure
    .input(
      z.object({
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().default(10).exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
        includeSeries: z.boolean().default(false).exactOptional(),
        includeEpisodeFile: z.boolean().default(false).exactOptional(),
        includeImages: z.boolean().default(false).exactOptional(),
        monitored: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(EpisodeResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3WantedCutoffId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(EpisodeResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Delayprofile: t.procedure.output(z.array(DelayProfileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Delayprofile: t.procedure
    .input(DelayProfileResourceSchema)
    .output(DelayProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3DelayprofileId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(DelayProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3DelayprofileId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3DelayprofileId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV3DelayprofileReorderId: t.procedure
    .input(z.object({ id: z.int32(), after: z.int32().exactOptional() }))
    .output(z.array(DelayProfileResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Diskspace: t.procedure.output(z.array(DiskSpaceResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Downloadclient: t.procedure.output(z.array(DownloadClientResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Downloadclient: t.procedure
    .input(
      z.object({
        forceSave: z.boolean().default(false).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3DownloadclientId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(DownloadClientResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3DownloadclientId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        forceSave: z.boolean().default(false).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3DownloadclientId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV3DownloadclientBulk: t.procedure
    .input(DownloadClientBulkResourceSchema)
    .output(DownloadClientResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3DownloadclientBulk: t.procedure
    .input(DownloadClientBulkResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3DownloadclientSchema: t.procedure
    .output(z.array(DownloadClientResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3DownloadclientTest: t.procedure
    .input(
      z.object({
        forceTest: z.boolean().default(false).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3DownloadclientTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3DownloadclientActionName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigDownloadclient: t.procedure.output(DownloadClientConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3ConfigDownloadclientId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(DownloadClientConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigDownloadclientId: t.procedure
    .input(
      z.object({
        id: z.string(),
        downloadClientWorkingFolders: z.string().nullable().exactOptional(),
        enableCompletedDownloadHandling: z.boolean().exactOptional(),
        autoRedownloadFailed: z.boolean().exactOptional(),
        autoRedownloadFailedFromInteractiveSearch: z.boolean().exactOptional(),
      }),
    )
    .output(DownloadClientConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Episode: t.procedure
    .input(
      z.object({
        seriesId: z.int32().exactOptional(),
        seasonNumber: z.int32().exactOptional(),
        episodeIds: z.array(z.int32()).exactOptional(),
        episodeFileId: z.int32().exactOptional(),
        includeSeries: z.boolean().default(false).exactOptional(),
        includeEpisodeFile: z.boolean().default(false).exactOptional(),
        includeImages: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(EpisodeResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3EpisodeId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(EpisodeResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3EpisodeId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        seriesId: z.int32().exactOptional(),
        tvdbId: z.int32().exactOptional(),
        episodeFileId: z.int32().exactOptional(),
        seasonNumber: z.int32().exactOptional(),
        episodeNumber: z.int32().exactOptional(),
        title: z.string().nullable().exactOptional(),
        airDate: z.string().nullable().exactOptional(),
        airDateUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        lastSearchTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        runtime: z.int32().exactOptional(),
        finaleType: z.string().nullable().exactOptional(),
        overview: z.string().nullable().exactOptional(),
        episodeFile: EpisodeFileResourceSchema.exactOptional(),
        hasFile: z.boolean().exactOptional(),
        monitored: z.boolean().exactOptional(),
        absoluteEpisodeNumber: z.int32().nullable().exactOptional(),
        sceneAbsoluteEpisodeNumber: z.int32().nullable().exactOptional(),
        sceneEpisodeNumber: z.int32().nullable().exactOptional(),
        sceneSeasonNumber: z.int32().nullable().exactOptional(),
        unverifiedSceneNumbering: z.boolean().exactOptional(),
        series: SeriesResourceSchema.exactOptional(),
        images: z.array(MediaCoverSchema).nullable().exactOptional(),
      }),
    )
    .output(EpisodeResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3EpisodeMonitor: t.procedure
    .input(
      z.object({
        includeImages: z.boolean().default(false).exactOptional(),
        episodeIds: z.array(z.int32()).nullable().exactOptional(),
        monitored: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Episodefile: t.procedure
    .input(
      z.object({
        seriesId: z.int32().exactOptional(),
        episodeFileIds: z.array(z.int32()).exactOptional(),
      }),
    )
    .output(z.array(EpisodeFileResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3EpisodefileId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(EpisodeFileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3EpisodefileId: t.procedure
    .input(
      z.object({
        id: z.string(),
        seriesId: z.int32().exactOptional(),
        seasonNumber: z.int32().exactOptional(),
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
        languages: z.array(LanguageSchema).nullable().exactOptional(),
        quality: QualityModelSchema.exactOptional(),
        customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
        customFormatScore: z.int32().exactOptional(),
        indexerFlags: z.int32().nullable().exactOptional(),
        releaseType: ReleaseTypeSchema.exactOptional(),
        mediaInfo: MediaInfoResourceSchema.exactOptional(),
        qualityCutoffNotMet: z.boolean().exactOptional(),
      }),
    )
    .output(EpisodeFileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3EpisodefileId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV3EpisodefileEditor: t.procedure.input(EpisodeFileListResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV3EpisodefileBulk: t.procedure.input(z.array(EpisodeFileResourceSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV3EpisodefileBulk: t.procedure.input(EpisodeFileListResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Filesystem: t.procedure
    .input(
      z.object({
        path: z.string().exactOptional(),
        includeFiles: z.boolean().default(false).exactOptional(),
        allowFoldersWithoutTrailingSlashes: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3FilesystemType: t.procedure
    .input(z.object({ path: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3FilesystemMediafiles: t.procedure
    .input(z.object({ path: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Health: t.procedure.output(z.array(HealthResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3History: t.procedure
    .input(
      z.object({
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().default(10).exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
        includeSeries: z.boolean().exactOptional(),
        includeEpisode: z.boolean().exactOptional(),
        eventType: z.array(z.int32()).exactOptional(),
        episodeId: z.int32().exactOptional(),
        downloadId: z.string().exactOptional(),
        seriesIds: z.array(z.int32()).exactOptional(),
        languages: z.array(z.int32()).exactOptional(),
        quality: z.array(z.int32()).exactOptional(),
      }),
    )
    .output(HistoryResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3HistorySince: t.procedure
    .input(
      z.object({
        date: z.iso.datetime({ offset: true }).exactOptional(),
        eventType: EpisodeHistoryEventTypeSchema.exactOptional(),
        includeSeries: z.boolean().default(false).exactOptional(),
        includeEpisode: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(HistoryResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3HistorySeries: t.procedure
    .input(
      z.object({
        seriesId: z.int32().exactOptional(),
        seasonNumber: z.int32().exactOptional(),
        eventType: EpisodeHistoryEventTypeSchema.exactOptional(),
        includeSeries: z.boolean().default(false).exactOptional(),
        includeEpisode: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(HistoryResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3HistoryFailedId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3ConfigHost: t.procedure.output(HostConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3ConfigHostId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(HostConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigHostId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Importlist: t.procedure.output(z.array(ImportListResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Importlist: t.procedure
    .input(
      z.object({
        forceSave: z.boolean().default(false).exactOptional(),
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
        enableAutomaticAdd: z.boolean().exactOptional(),
        searchForMissingEpisodes: z.boolean().exactOptional(),
        shouldMonitor: MonitorTypesSchema.exactOptional(),
        monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        seriesType: SeriesTypesSchema.exactOptional(),
        language: LanguageSchema.exactOptional(),
        seasonFolder: z.boolean().exactOptional(),
        listType: ImportListTypeSchema.exactOptional(),
        listOrder: z.int32().exactOptional(),
        minRefreshInterval: z.string().exactOptional(),
        tagExisting: TagExistingTypeSchema.exactOptional(),
      }),
    )
    .output(ImportListResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ImportlistId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ImportListResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ImportlistId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        forceSave: z.boolean().default(false).exactOptional(),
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
        enableAutomaticAdd: z.boolean().exactOptional(),
        searchForMissingEpisodes: z.boolean().exactOptional(),
        shouldMonitor: MonitorTypesSchema.exactOptional(),
        monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        seriesType: SeriesTypesSchema.exactOptional(),
        language: LanguageSchema.exactOptional(),
        seasonFolder: z.boolean().exactOptional(),
        listType: ImportListTypeSchema.exactOptional(),
        listOrder: z.int32().exactOptional(),
        minRefreshInterval: z.string().exactOptional(),
        tagExisting: TagExistingTypeSchema.exactOptional(),
      }),
    )
    .output(ImportListResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3ImportlistId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV3ImportlistBulk: t.procedure
    .input(ImportListBulkResourceSchema)
    .output(ImportListResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3ImportlistBulk: t.procedure.input(ImportListBulkResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3ImportlistSchema: t.procedure.output(z.array(ImportListResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3ImportlistTest: t.procedure
    .input(
      z.object({
        forceTest: z.boolean().default(false).exactOptional(),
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
        enableAutomaticAdd: z.boolean().exactOptional(),
        searchForMissingEpisodes: z.boolean().exactOptional(),
        shouldMonitor: MonitorTypesSchema.exactOptional(),
        monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        seriesType: SeriesTypesSchema.exactOptional(),
        language: LanguageSchema.exactOptional(),
        seasonFolder: z.boolean().exactOptional(),
        listType: ImportListTypeSchema.exactOptional(),
        listOrder: z.int32().exactOptional(),
        minRefreshInterval: z.string().exactOptional(),
        tagExisting: TagExistingTypeSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3ImportlistTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3ImportlistActionName: t.procedure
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
        enableAutomaticAdd: z.boolean().exactOptional(),
        searchForMissingEpisodes: z.boolean().exactOptional(),
        shouldMonitor: MonitorTypesSchema.exactOptional(),
        monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        seriesType: SeriesTypesSchema.exactOptional(),
        language: LanguageSchema.exactOptional(),
        seasonFolder: z.boolean().exactOptional(),
        listType: ImportListTypeSchema.exactOptional(),
        listOrder: z.int32().exactOptional(),
        minRefreshInterval: z.string().exactOptional(),
        tagExisting: TagExistingTypeSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigImportlist: t.procedure.output(ImportListConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3ConfigImportlistId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ImportListConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigImportlistId: t.procedure
    .input(
      z.object({
        id: z.string(),
        listSyncLevel: ListSyncLevelTypeSchema.exactOptional(),
        listSyncTag: z.int32().exactOptional(),
      }),
    )
    .output(ImportListConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Importlistexclusion: t.procedure
    .output(z.array(ImportListExclusionResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Importlistexclusion: t.procedure
    .input(ImportListExclusionResourceSchema)
    .output(ImportListExclusionResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ImportlistexclusionPaged: t.procedure
    .input(
      z.object({
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().default(10).exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
      }),
    )
    .output(ImportListExclusionResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ImportlistexclusionId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ImportListExclusionResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ImportlistexclusionId: t.procedure
    .input(
      z.object({
        id: z.string(),
        tvdbId: z.int32().exactOptional(),
        title: z.string().nullable().exactOptional(),
      }),
    )
    .output(ImportListExclusionResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3ImportlistexclusionId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV3ImportlistexclusionBulk: t.procedure
    .input(ImportListExclusionBulkResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Indexer: t.procedure.output(z.array(IndexerResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Indexer: t.procedure
    .input(
      z.object({
        forceSave: z.boolean().default(false).exactOptional(),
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
        seasonSearchMaximumSingleEpisodeAge: z.int32().exactOptional(),
        downloadClientId: z.int32().exactOptional(),
      }),
    )
    .output(IndexerResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3IndexerId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(IndexerResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3IndexerId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        forceSave: z.boolean().default(false).exactOptional(),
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
        seasonSearchMaximumSingleEpisodeAge: z.int32().exactOptional(),
        downloadClientId: z.int32().exactOptional(),
      }),
    )
    .output(IndexerResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3IndexerId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV3IndexerBulk: t.procedure
    .input(IndexerBulkResourceSchema)
    .output(IndexerResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3IndexerBulk: t.procedure.input(IndexerBulkResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3IndexerSchema: t.procedure.output(z.array(IndexerResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3IndexerTest: t.procedure
    .input(
      z.object({
        forceTest: z.boolean().default(false).exactOptional(),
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
        seasonSearchMaximumSingleEpisodeAge: z.int32().exactOptional(),
        downloadClientId: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3IndexerTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3IndexerActionName: t.procedure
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
        seasonSearchMaximumSingleEpisodeAge: z.int32().exactOptional(),
        downloadClientId: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigIndexer: t.procedure.output(IndexerConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3ConfigIndexerId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(IndexerConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigIndexerId: t.procedure
    .input(
      z.object({
        id: z.string(),
        minimumAge: z.int32().exactOptional(),
        retention: z.int32().exactOptional(),
        maximumSize: z.int32().exactOptional(),
        rssSyncInterval: z.int32().exactOptional(),
      }),
    )
    .output(IndexerConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Indexerflag: t.procedure.output(z.array(IndexerFlagResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Language: t.procedure.output(z.array(LanguageResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3LanguageId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(LanguageResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Languageprofile: t.procedure.output(z.array(LanguageProfileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Languageprofile: t.procedure
    .input(LanguageProfileResourceSchema)
    .output(LanguageProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3LanguageprofileId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(LanguageProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3LanguageprofileId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        upgradeAllowed: z.boolean().exactOptional(),
        cutoff: LanguageSchema.exactOptional(),
        languages: z.array(LanguageProfileItemResourceSchema).nullable().exactOptional(),
      }),
    )
    .output(LanguageProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3LanguageprofileId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3LanguageprofileSchema: t.procedure.output(LanguageProfileResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Localization: t.procedure.output(LocalizationResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3LocalizationLanguage: t.procedure.output(LocalizationLanguageResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3LocalizationId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(LocalizationResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Log: t.procedure
    .input(
      z.object({
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().default(10).exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
        level: z.string().exactOptional(),
      }),
    )
    .output(LogResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3LogFile: t.procedure.output(z.array(LogFileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3LogFileFilename: t.procedure
    .input(z.object({ filename: z.string().regex(/[-.a-zA-Z0-9]+?\.txt/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Manualimport: t.procedure
    .input(
      z.object({
        folder: z.string().exactOptional(),
        downloadId: z.string().exactOptional(),
        seriesId: z.int32().exactOptional(),
        seasonNumber: z.int32().exactOptional(),
        filterExistingFiles: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(ManualImportResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Manualimport: t.procedure
    .input(z.array(ManualImportReprocessResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MediacoverSeriesIdFilename: t.procedure
    .input(z.object({ seriesId: z.int32(), filename: z.string().regex(/(.+)\.(jpg|png|gif)/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigMediamanagement: t.procedure
    .output(MediaManagementConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigMediamanagementId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(MediaManagementConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigMediamanagementId: t.procedure
    .input(
      z.object({
        id: z.string(),
        autoUnmonitorPreviouslyDownloadedEpisodes: z.boolean().exactOptional(),
        recycleBin: z.string().nullable().exactOptional(),
        recycleBinCleanupDays: z.int32().exactOptional(),
        downloadPropersAndRepacks: ProperDownloadTypesSchema.exactOptional(),
        createEmptySeriesFolders: z.boolean().exactOptional(),
        deleteEmptyFolders: z.boolean().exactOptional(),
        fileDate: FileDateTypeSchema.exactOptional(),
        rescanAfterRefresh: RescanAfterRefreshTypeSchema.exactOptional(),
        setPermissionsLinux: z.boolean().exactOptional(),
        chmodFolder: z.string().nullable().exactOptional(),
        chownGroup: z.string().nullable().exactOptional(),
        episodeTitleRequired: EpisodeTitleRequiredTypeSchema.exactOptional(),
        skipFreeSpaceCheckWhenGrabbing: z.boolean().exactOptional(),
        skipFreeSpaceCheckWhenImporting: z.boolean().exactOptional(),
        minimumFreeSpaceWhenImporting: z.int32().exactOptional(),
        copyUsingHardlinks: z.boolean().exactOptional(),
        useScriptImport: z.boolean().exactOptional(),
        scriptImportPath: z.string().nullable().exactOptional(),
        importExtraFiles: z.boolean().exactOptional(),
        extraFileExtensions: z.string().nullable().exactOptional(),
        enableMediaInfo: z.boolean().exactOptional(),
        userRejectedExtensions: z.string().nullable().exactOptional(),
        seasonPackUpgrade: SeasonPackUpgradeTypeSchema.exactOptional(),
        seasonPackUpgradeThreshold: z.number().exactOptional(),
      }),
    )
    .output(MediaManagementConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Metadata: t.procedure.output(z.array(MetadataResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Metadata: t.procedure
    .input(
      z.object({
        forceSave: z.boolean().default(false).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MetadataId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(MetadataResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3MetadataId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        forceSave: z.boolean().default(false).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3MetadataId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3MetadataSchema: t.procedure.output(z.array(MetadataResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3MetadataTest: t.procedure
    .input(
      z.object({
        forceTest: z.boolean().default(false).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3MetadataTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3MetadataActionName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3WantedMissing: t.procedure
    .input(
      z.object({
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().default(10).exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
        includeSeries: z.boolean().default(false).exactOptional(),
        includeImages: z.boolean().default(false).exactOptional(),
        monitored: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(EpisodeResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3WantedMissingId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(EpisodeResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigNaming: t.procedure.output(NamingConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3ConfigNamingId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(NamingConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigNamingId: t.procedure
    .input(
      z.object({
        id: z.string(),
        renameEpisodes: z.boolean().exactOptional(),
        replaceIllegalCharacters: z.boolean().exactOptional(),
        colonReplacementFormat: z.int32().exactOptional(),
        customColonReplacementFormat: z.string().nullable().exactOptional(),
        multiEpisodeStyle: z.int32().exactOptional(),
        standardEpisodeFormat: z.string().nullable().exactOptional(),
        dailyEpisodeFormat: z.string().nullable().exactOptional(),
        animeEpisodeFormat: z.string().nullable().exactOptional(),
        seriesFolderFormat: z.string().nullable().exactOptional(),
        seasonFolderFormat: z.string().nullable().exactOptional(),
        specialsFolderFormat: z.string().nullable().exactOptional(),
      }),
    )
    .output(NamingConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigNamingExamples: t.procedure
    .input(
      z.object({
        renameEpisodes: z.boolean().exactOptional(),
        replaceIllegalCharacters: z.boolean().exactOptional(),
        colonReplacementFormat: z.int32().exactOptional(),
        customColonReplacementFormat: z.string().exactOptional(),
        multiEpisodeStyle: z.int32().exactOptional(),
        standardEpisodeFormat: z.string().exactOptional(),
        dailyEpisodeFormat: z.string().exactOptional(),
        animeEpisodeFormat: z.string().exactOptional(),
        seriesFolderFormat: z.string().exactOptional(),
        seasonFolderFormat: z.string().exactOptional(),
        specialsFolderFormat: z.string().exactOptional(),
        id: z.int32().exactOptional(),
        resourceName: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Notification: t.procedure.output(z.array(NotificationResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Notification: t.procedure
    .input(
      z.object({
        forceSave: z.boolean().default(false).exactOptional(),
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
        onImportComplete: z.boolean().exactOptional(),
        onRename: z.boolean().exactOptional(),
        onSeriesAdd: z.boolean().exactOptional(),
        onSeriesDelete: z.boolean().exactOptional(),
        onEpisodeFileDelete: z.boolean().exactOptional(),
        onEpisodeFileDeleteForUpgrade: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        onManualInteractionRequired: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        supportsOnDownload: z.boolean().exactOptional(),
        supportsOnUpgrade: z.boolean().exactOptional(),
        supportsOnImportComplete: z.boolean().exactOptional(),
        supportsOnRename: z.boolean().exactOptional(),
        supportsOnSeriesAdd: z.boolean().exactOptional(),
        supportsOnSeriesDelete: z.boolean().exactOptional(),
        supportsOnEpisodeFileDelete: z.boolean().exactOptional(),
        supportsOnEpisodeFileDeleteForUpgrade: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        supportsOnApplicationUpdate: z.boolean().exactOptional(),
        supportsOnManualInteractionRequired: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
      }),
    )
    .output(NotificationResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3NotificationId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(NotificationResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3NotificationId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        forceSave: z.boolean().default(false).exactOptional(),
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
        onImportComplete: z.boolean().exactOptional(),
        onRename: z.boolean().exactOptional(),
        onSeriesAdd: z.boolean().exactOptional(),
        onSeriesDelete: z.boolean().exactOptional(),
        onEpisodeFileDelete: z.boolean().exactOptional(),
        onEpisodeFileDeleteForUpgrade: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        onManualInteractionRequired: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        supportsOnDownload: z.boolean().exactOptional(),
        supportsOnUpgrade: z.boolean().exactOptional(),
        supportsOnImportComplete: z.boolean().exactOptional(),
        supportsOnRename: z.boolean().exactOptional(),
        supportsOnSeriesAdd: z.boolean().exactOptional(),
        supportsOnSeriesDelete: z.boolean().exactOptional(),
        supportsOnEpisodeFileDelete: z.boolean().exactOptional(),
        supportsOnEpisodeFileDeleteForUpgrade: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        supportsOnApplicationUpdate: z.boolean().exactOptional(),
        supportsOnManualInteractionRequired: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
      }),
    )
    .output(NotificationResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3NotificationId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3NotificationSchema: t.procedure.output(z.array(NotificationResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3NotificationTest: t.procedure
    .input(
      z.object({
        forceTest: z.boolean().default(false).exactOptional(),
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
        onImportComplete: z.boolean().exactOptional(),
        onRename: z.boolean().exactOptional(),
        onSeriesAdd: z.boolean().exactOptional(),
        onSeriesDelete: z.boolean().exactOptional(),
        onEpisodeFileDelete: z.boolean().exactOptional(),
        onEpisodeFileDeleteForUpgrade: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        onManualInteractionRequired: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        supportsOnDownload: z.boolean().exactOptional(),
        supportsOnUpgrade: z.boolean().exactOptional(),
        supportsOnImportComplete: z.boolean().exactOptional(),
        supportsOnRename: z.boolean().exactOptional(),
        supportsOnSeriesAdd: z.boolean().exactOptional(),
        supportsOnSeriesDelete: z.boolean().exactOptional(),
        supportsOnEpisodeFileDelete: z.boolean().exactOptional(),
        supportsOnEpisodeFileDeleteForUpgrade: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        supportsOnApplicationUpdate: z.boolean().exactOptional(),
        supportsOnManualInteractionRequired: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3NotificationTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3NotificationActionName: t.procedure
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
        onImportComplete: z.boolean().exactOptional(),
        onRename: z.boolean().exactOptional(),
        onSeriesAdd: z.boolean().exactOptional(),
        onSeriesDelete: z.boolean().exactOptional(),
        onEpisodeFileDelete: z.boolean().exactOptional(),
        onEpisodeFileDeleteForUpgrade: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        onManualInteractionRequired: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        supportsOnDownload: z.boolean().exactOptional(),
        supportsOnUpgrade: z.boolean().exactOptional(),
        supportsOnImportComplete: z.boolean().exactOptional(),
        supportsOnRename: z.boolean().exactOptional(),
        supportsOnSeriesAdd: z.boolean().exactOptional(),
        supportsOnSeriesDelete: z.boolean().exactOptional(),
        supportsOnEpisodeFileDelete: z.boolean().exactOptional(),
        supportsOnEpisodeFileDeleteForUpgrade: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        supportsOnApplicationUpdate: z.boolean().exactOptional(),
        supportsOnManualInteractionRequired: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Parse: t.procedure
    .input(z.object({ title: z.string().exactOptional(), path: z.string().exactOptional() }))
    .output(ParseResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3QualitydefinitionId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(QualityDefinitionResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3QualitydefinitionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Qualitydefinition: t.procedure
    .output(z.array(QualityDefinitionResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3QualitydefinitionUpdate: t.procedure
    .input(z.array(QualityDefinitionResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3QualitydefinitionLimits: t.procedure
    .output(QualityDefinitionLimitsResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Qualityprofile: t.procedure.output(z.array(QualityProfileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Qualityprofile: t.procedure
    .input(QualityProfileResourceSchema)
    .output(QualityProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3QualityprofileId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(QualityProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3QualityprofileId: t.procedure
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
      }),
    )
    .output(QualityProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3QualityprofileId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3QualityprofileSchema: t.procedure.output(QualityProfileResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV3QueueId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        removeFromClient: z.boolean().default(true).exactOptional(),
        blocklist: z.boolean().default(false).exactOptional(),
        skipRedownload: z.boolean().default(false).exactOptional(),
        changeCategory: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3QueueBulk: t.procedure
    .input(
      z.object({
        removeFromClient: z.boolean().default(true).exactOptional(),
        blocklist: z.boolean().default(false).exactOptional(),
        skipRedownload: z.boolean().default(false).exactOptional(),
        changeCategory: z.boolean().default(false).exactOptional(),
        ids: z.array(z.int32()).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Queue: t.procedure
    .input(
      z.object({
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().default(10).exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
        includeUnknownSeriesItems: z.boolean().default(false).exactOptional(),
        includeSeries: z.boolean().default(false).exactOptional(),
        includeEpisode: z.boolean().default(false).exactOptional(),
        seriesIds: z.array(z.int32()).exactOptional(),
        protocol: DownloadProtocolSchema.exactOptional(),
        languages: z.array(z.int32()).exactOptional(),
        quality: z.array(z.int32()).exactOptional(),
        status: z.array(QueueStatusSchema).exactOptional(),
      }),
    )
    .output(QueueResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3QueueGrabId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3QueueGrabBulk: t.procedure.input(QueueBulkResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3QueueDetails: t.procedure
    .input(
      z.object({
        seriesId: z.int32().exactOptional(),
        episodeIds: z.array(z.int32()).exactOptional(),
        includeSeries: z.boolean().default(false).exactOptional(),
        includeEpisode: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(QueueResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3QueueStatus: t.procedure.output(QueueStatusResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Release: t.procedure
    .input(
      z.object({
        seriesId: z.int32().exactOptional(),
        episodeId: z.int32().exactOptional(),
        seasonNumber: z.int32().exactOptional(),
      }),
    )
    .output(z.array(ReleaseResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Release: t.procedure.input(ReleaseResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Releaseprofile: t.procedure.output(z.array(ReleaseProfileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Releaseprofile: t.procedure
    .input(ReleaseProfileResourceSchema)
    .output(ReleaseProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ReleaseprofileId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ReleaseProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ReleaseprofileId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        enabled: z.boolean().exactOptional(),
        required: z.any().exactOptional(),
        ignored: z.any().exactOptional(),
        airDateRestriction: z.boolean().exactOptional(),
        airDateGracePeriod: z.int32().exactOptional(),
        allowSeasonPackWithoutAllEpisodesAired: z.boolean().exactOptional(),
        indexerId: z.int32().exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        excludedTags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
      }),
    )
    .output(ReleaseProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3ReleaseprofileId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3ReleasePush: t.procedure
    .input(ReleaseResourceSchema)
    .output(z.array(ReleaseResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Remotepathmapping: t.procedure
    .output(z.array(RemotePathMappingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Remotepathmapping: t.procedure
    .input(RemotePathMappingResourceSchema)
    .output(RemotePathMappingResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3RemotepathmappingId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(RemotePathMappingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3RemotepathmappingId: t.procedure
    .input(
      z.object({
        id: z.string(),
        host: z.string().nullable().exactOptional(),
        remotePath: z.string().nullable().exactOptional(),
        localPath: z.string().nullable().exactOptional(),
      }),
    )
    .output(RemotePathMappingResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3RemotepathmappingId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Rename: t.procedure
    .input(
      z.object({ seriesId: z.int32().exactOptional(), seasonNumber: z.int32().exactOptional() }),
    )
    .output(z.array(RenameEpisodeResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3RenameBulk: t.procedure
    .input(z.object({ seriesIds: z.array(z.int32()).exactOptional() }))
    .output(z.array(RenameEpisodeResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Rootfolder: t.procedure.output(z.array(RootFolderResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Rootfolder: t.procedure
    .input(RootFolderResourceSchema)
    .output(RootFolderResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3RootfolderId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(RootFolderResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3RootfolderId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Seasonpass: t.procedure.input(SeasonPassResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Series: t.procedure
    .input(
      z.object({
        tvdbId: z.int32().exactOptional(),
        includeSeasonImages: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(SeriesResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Series: t.procedure
    .input(SeriesResourceSchema)
    .output(SeriesResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3SeriesId: t.procedure
    .input(
      z.object({ id: z.int32(), includeSeasonImages: z.boolean().default(false).exactOptional() }),
    )
    .output(SeriesResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3SeriesId: t.procedure
    .input(
      z.object({
        moveFiles: z.boolean().default(false).exactOptional(),
        id: z.string(),
        title: z.string().nullable().exactOptional(),
        alternateTitles: z.array(AlternateTitleResourceSchema).nullable().exactOptional(),
        sortTitle: z.string().nullable().exactOptional(),
        status: SeriesStatusTypeSchema.exactOptional(),
        ended: z.boolean().meta({ readOnly: true }).exactOptional(),
        profileName: z.string().nullable().exactOptional(),
        overview: z.string().nullable().exactOptional(),
        nextAiring: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        previousAiring: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        network: z.string().nullable().exactOptional(),
        airTime: z.string().nullable().exactOptional(),
        images: z.array(MediaCoverSchema).nullable().exactOptional(),
        language: LanguageSchema.exactOptional(),
        originalLanguage: LanguageSchema.exactOptional(),
        remotePoster: z.string().nullable().exactOptional(),
        seasonType: z.string().nullable().exactOptional(),
        seasons: z.array(SeasonResourceSchema).nullable().exactOptional(),
        seasonTypes: z.array(SeasonTypeResourceSchema).nullable().exactOptional(),
        translations: z.array(SeriesTranslationResourceSchema).nullable().exactOptional(),
        year: z.int32().exactOptional(),
        path: z.string().nullable().exactOptional(),
        pendingPath: z.string().nullable().exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        seasonFolder: z.boolean().exactOptional(),
        monitored: z.boolean().exactOptional(),
        monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
        useSceneNumbering: z.boolean().exactOptional(),
        runtime: z.int32().exactOptional(),
        tvdbId: z.int32().exactOptional(),
        tvRageId: z.int32().exactOptional(),
        tvMazeId: z.int32().exactOptional(),
        tmdbId: z.int32().exactOptional(),
        firstAired: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        lastAired: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        seriesType: SeriesTypesSchema.exactOptional(),
        cleanTitle: z.string().nullable().exactOptional(),
        originalTitle: z.string().nullable().exactOptional(),
        cleanOriginalTitle: z.string().nullable().exactOptional(),
        imdbId: z.string().nullable().exactOptional(),
        titleSlug: z.string().nullable().exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        folder: z.string().nullable().exactOptional(),
        folders: z.array(SeriesFolderResourceSchema).nullable().exactOptional(),
        certification: z.string().nullable().exactOptional(),
        genres: z.array(z.string()).nullable().exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        added: z.iso.datetime({ offset: true }).exactOptional(),
        addOptions: AddSeriesOptionsSchema.exactOptional(),
        ratings: RatingsSchema.exactOptional(),
        statistics: SeriesStatisticsResourceSchema.exactOptional(),
        episodesChanged: z.boolean().nullable().exactOptional(),
        languageProfileId: z.int32().meta({ deprecated: true, readOnly: true }).exactOptional(),
      }),
    )
    .output(SeriesResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3SeriesId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        deleteFiles: z.boolean().default(false).exactOptional(),
        addImportListExclusion: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3SeriesEditor: t.procedure.input(SeriesEditorResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV3SeriesEditor: t.procedure.input(SeriesEditorResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3SeriesIdFolder: t.procedure.input(z.object({ id: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3SeriesImport: t.procedure.input(z.array(SeriesResourceSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3SeriesLookup: t.procedure
    .input(z.object({ term: z.string().exactOptional(), language: z.int32().exactOptional() }))
    .output(z.array(SeriesResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3SystemStatus: t.procedure.output(SystemResourceSchema).query(() => {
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
  getApiV3Tag: t.procedure.output(z.array(TagResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Tag: t.procedure
    .input(TagResourceSchema)
    .output(TagResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3TagId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(TagResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3TagId: t.procedure
    .input(z.object({ id: z.string(), label: z.string().nullable().exactOptional() }))
    .output(TagResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3TagId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3TagDetail: t.procedure.output(z.array(TagDetailsResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3TagDetailId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(TagDetailsResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3SystemTask: t.procedure.output(z.array(TaskResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3SystemTaskId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(TaskResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigUiId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(UiConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigUiId: t.procedure
    .input(
      z.object({
        id: z.string(),
        firstDayOfWeek: z.int32().exactOptional(),
        calendarWeekColumnHeader: z.string().nullable().exactOptional(),
        shortDateFormat: z.string().nullable().exactOptional(),
        longDateFormat: z.string().nullable().exactOptional(),
        timeFormat: z.string().nullable().exactOptional(),
        timeZone: z.string().nullable().exactOptional(),
        showRelativeDates: z.boolean().exactOptional(),
        enableColorImpairedMode: z.boolean().exactOptional(),
        theme: z.string().nullable().exactOptional(),
        uiLanguage: z.int32().exactOptional(),
      }),
    )
    .output(UiConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigUi: t.procedure.output(UiConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Update: t.procedure.output(z.array(UpdateResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3LogFileUpdate: t.procedure.output(z.array(LogFileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3LogFileUpdateFilename: t.procedure
    .input(z.object({ filename: z.string().regex(/[-.a-zA-Z0-9]+?\.txt/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
