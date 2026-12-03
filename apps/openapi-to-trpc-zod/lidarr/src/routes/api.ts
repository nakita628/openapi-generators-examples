import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        artistId: z.int32().exactOptional(),
        albumIds: z.array(z.int32()).exactOptional(),
        foreignAlbumId: z.string().exactOptional(),
        includeAllArtistAlbums: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(AlbumResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Album: t.procedure
    .input(AlbumResourceSchema)
    .output(AlbumResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AlbumId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(AlbumResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AlbumId: t.procedure
    .input(
      z.object({
        id: z.string(),
        title: z.string().nullable().exactOptional(),
        disambiguation: z.string().nullable().exactOptional(),
        overview: z.string().nullable().exactOptional(),
        artistId: z.int32().exactOptional(),
        foreignAlbumId: z.string().nullable().exactOptional(),
        monitored: z.boolean().exactOptional(),
        anyReleaseOk: z.boolean().exactOptional(),
        profileId: z.int32().exactOptional(),
        duration: z.int32().exactOptional(),
        albumType: z.string().nullable().exactOptional(),
        secondaryTypes: z.array(z.string()).nullable().exactOptional(),
        mediumCount: z.int32().meta({ readOnly: true }).exactOptional(),
        ratings: RatingsSchema.exactOptional(),
        releaseDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        releases: z.array(AlbumReleaseResourceSchema).nullable().exactOptional(),
        genres: z.array(z.string()).nullable().exactOptional(),
        media: z.array(MediumResourceSchema).nullable().exactOptional(),
        artist: ArtistResourceSchema.exactOptional(),
        images: z.array(MediaCoverSchema).nullable().exactOptional(),
        links: z.array(LinksSchema).nullable().exactOptional(),
        lastSearchTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        statistics: AlbumStatisticsResourceSchema.exactOptional(),
        addOptions: AddAlbumOptionsSchema.exactOptional(),
        remoteCover: z.string().nullable().exactOptional(),
      }),
    )
    .output(AlbumResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AlbumId: t.procedure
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
  putApiV1AlbumMonitor: t.procedure.input(AlbumsMonitoredResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AlbumLookup: t.procedure
    .input(z.object({ term: z.string().exactOptional() }))
    .output(z.array(AlbumResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Albumstudio: t.procedure.input(AlbumStudioResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ArtistId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ArtistResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ArtistId: t.procedure
    .input(
      z.object({
        moveFiles: z.boolean().default(false).exactOptional(),
        id: z.string(),
        status: ArtistStatusTypeSchema.exactOptional(),
        ended: z.boolean().meta({ readOnly: true }).exactOptional(),
        artistName: z.string().nullable().exactOptional(),
        foreignArtistId: z.string().nullable().exactOptional(),
        mbId: z.string().nullable().exactOptional(),
        tadbId: z.int32().exactOptional(),
        discogsId: z.int32().exactOptional(),
        allMusicId: z.string().nullable().exactOptional(),
        overview: z.string().nullable().exactOptional(),
        artistType: z.string().nullable().exactOptional(),
        disambiguation: z.string().nullable().exactOptional(),
        links: z.array(LinksSchema).nullable().exactOptional(),
        nextAlbum: AlbumResourceSchema.exactOptional(),
        lastAlbum: AlbumResourceSchema.exactOptional(),
        images: z.array(MediaCoverSchema).nullable().exactOptional(),
        members: z.array(MemberSchema).nullable().exactOptional(),
        remotePoster: z.string().nullable().exactOptional(),
        path: z.string().nullable().exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        metadataProfileId: z.int32().exactOptional(),
        monitored: z.boolean().exactOptional(),
        monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        folder: z.string().nullable().exactOptional(),
        genres: z.array(z.string()).nullable().exactOptional(),
        cleanName: z.string().nullable().exactOptional(),
        sortName: z.string().nullable().exactOptional(),
        tags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        added: z.iso.datetime({ offset: true }).exactOptional(),
        addOptions: AddArtistOptionsSchema.exactOptional(),
        ratings: RatingsSchema.exactOptional(),
        statistics: ArtistStatisticsResourceSchema.exactOptional(),
      }),
    )
    .output(ArtistResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ArtistId: t.procedure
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
  getApiV1Artist: t.procedure
    .input(z.object({ mbId: z.uuid().exactOptional() }))
    .output(z.array(ArtistResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Artist: t.procedure
    .input(ArtistResourceSchema)
    .output(ArtistResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ArtistEditor: t.procedure.input(ArtistEditorResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1ArtistEditor: t.procedure.input(ArtistEditorResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ArtistLookup: t.procedure
    .input(z.object({ term: z.string().exactOptional() }))
    .output(z.array(ArtistResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AutotaggingId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(AutoTaggingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AutotaggingId: t.procedure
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
  deleteApiV1AutotaggingId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Autotagging: t.procedure.output(z.array(AutoTaggingResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Autotagging: t.procedure
    .input(AutoTaggingResourceSchema)
    .output(AutoTaggingResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AutotaggingSchema: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SystemBackup: t.procedure.output(z.array(BackupResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1SystemBackupId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SystemBackupRestoreId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SystemBackupRestoreUpload: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Blocklist: t.procedure
    .input(
      z.object({
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().default(10).exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
      }),
    )
    .output(BlocklistResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BlocklistId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1BlocklistBulk: t.procedure.input(BlocklistBulkResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Calendar: t.procedure
    .input(
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        unmonitored: z.boolean().default(false).exactOptional(),
        includeArtist: z.boolean().default(false).exactOptional(),
        tags: z.string().default('').exactOptional(),
      }),
    )
    .output(z.array(AlbumResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CalendarId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(AlbumResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CommandId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(CommandResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CommandId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Command: t.procedure.output(z.array(CommandResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Command: t.procedure
    .input(CommandResourceSchema)
    .output(CommandResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomfilterId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(CustomFilterResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomfilterId: t.procedure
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
  deleteApiV1CustomfilterId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Customfilter: t.procedure.output(z.array(CustomFilterResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Customfilter: t.procedure
    .input(CustomFilterResourceSchema)
    .output(CustomFilterResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomformatId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(CustomFormatResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomformatId: t.procedure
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
  deleteApiV1CustomformatId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Customformat: t.procedure.output(z.array(CustomFormatResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Customformat: t.procedure
    .input(CustomFormatResourceSchema)
    .output(CustomFormatResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomformatBulk: t.procedure
    .input(CustomFormatBulkResourceSchema)
    .output(CustomFormatResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CustomformatBulk: t.procedure.input(CustomFormatBulkResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CustomformatSchema: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1WantedCutoff: t.procedure
    .input(
      z.object({
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().default(10).exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
        includeArtist: z.boolean().default(false).exactOptional(),
        monitored: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(AlbumResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WantedCutoffId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(AlbumResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Delayprofile: t.procedure.output(z.array(DelayProfileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Delayprofile: t.procedure
    .input(DelayProfileResourceSchema)
    .output(DelayProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DelayprofileId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(DelayProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DelayprofileId: t.procedure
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
  deleteApiV1DelayprofileId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1DelayprofileReorderId: t.procedure
    .input(z.object({ id: z.int32(), afterId: z.int32().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Diskspace: t.procedure.output(z.array(DiskSpaceResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DownloadclientId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(DownloadClientResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DownloadclientId: t.procedure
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
  deleteApiV1DownloadclientId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Downloadclient: t.procedure.output(z.array(DownloadClientResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Downloadclient: t.procedure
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
    .output(z.array(DownloadClientResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DownloadclientTest: t.procedure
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
  postApiV1DownloadclientTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1DownloadclientActionName: t.procedure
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
  getApiV1ConfigDownloadclientId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(DownloadClientConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigDownloadclientId: t.procedure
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
  getApiV1ConfigDownloadclient: t.procedure.output(DownloadClientConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Filesystem: t.procedure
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
  getApiV1FilesystemType: t.procedure
    .input(z.object({ path: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FilesystemMediafiles: t.procedure
    .input(z.object({ path: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Health: t.procedure.output(z.array(HealthResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1History: t.procedure
    .input(
      z.object({
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().default(10).exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
        includeArtist: z.boolean().exactOptional(),
        includeAlbum: z.boolean().exactOptional(),
        includeTrack: z.boolean().exactOptional(),
        eventType: z.array(z.int32()).exactOptional(),
        albumId: z.int32().exactOptional(),
        downloadId: z.string().exactOptional(),
        artistIds: z.array(z.int32()).exactOptional(),
        quality: z.array(z.int32()).exactOptional(),
      }),
    )
    .output(HistoryResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistorySince: t.procedure
    .input(
      z.object({
        date: z.iso.datetime({ offset: true }).exactOptional(),
        eventType: EntityHistoryEventTypeSchema.exactOptional(),
        includeArtist: z.boolean().default(false).exactOptional(),
        includeAlbum: z.boolean().default(false).exactOptional(),
        includeTrack: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(HistoryResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistoryArtist: t.procedure
    .input(
      z.object({
        artistId: z.int32().exactOptional(),
        albumId: z.int32().exactOptional(),
        eventType: EntityHistoryEventTypeSchema.exactOptional(),
        includeArtist: z.boolean().default(false).exactOptional(),
        includeAlbum: z.boolean().default(false).exactOptional(),
        includeTrack: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(HistoryResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1HistoryFailedId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigHostId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(HostConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigHostId: t.procedure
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
        analyticsEnabled: z.boolean().exactOptional(),
        username: z.string().nullable().exactOptional(),
        password: z.string().nullable().exactOptional(),
        passwordConfirmation: z.string().nullable().exactOptional(),
        logLevel: z.string().nullable().exactOptional(),
        logSizeLimit: z.int32().exactOptional(),
        consoleLogLevel: z.string().nullable().exactOptional(),
        branch: z.string().nullable().exactOptional(),
        apiKey: z.string().nullable().exactOptional(),
        sslCertPath: z.string().nullable().exactOptional(),
        sslCertPassword: z.string().nullable().exactOptional(),
        urlBase: z.string().nullable().exactOptional(),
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
  getApiV1ConfigHost: t.procedure.output(HostConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ImportlistId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ImportListResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ImportlistId: t.procedure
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
        shouldMonitor: ImportListMonitorTypeSchema.exactOptional(),
        shouldMonitorExisting: z.boolean().exactOptional(),
        shouldSearch: z.boolean().exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        metadataProfileId: z.int32().exactOptional(),
        listType: ImportListTypeSchema.exactOptional(),
        listOrder: z.int32().exactOptional(),
        minRefreshInterval: z.string().exactOptional(),
      }),
    )
    .output(ImportListResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ImportlistId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Importlist: t.procedure.output(z.array(ImportListResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Importlist: t.procedure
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
        shouldMonitor: ImportListMonitorTypeSchema.exactOptional(),
        shouldMonitorExisting: z.boolean().exactOptional(),
        shouldSearch: z.boolean().exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        metadataProfileId: z.int32().exactOptional(),
        listType: ImportListTypeSchema.exactOptional(),
        listOrder: z.int32().exactOptional(),
        minRefreshInterval: z.string().exactOptional(),
      }),
    )
    .output(ImportListResourceSchema)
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
  getApiV1ImportlistSchema: t.procedure.output(z.array(ImportListResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ImportlistTest: t.procedure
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
        shouldMonitor: ImportListMonitorTypeSchema.exactOptional(),
        shouldMonitorExisting: z.boolean().exactOptional(),
        shouldSearch: z.boolean().exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        metadataProfileId: z.int32().exactOptional(),
        listType: ImportListTypeSchema.exactOptional(),
        listOrder: z.int32().exactOptional(),
        minRefreshInterval: z.string().exactOptional(),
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
        shouldMonitor: ImportListMonitorTypeSchema.exactOptional(),
        shouldMonitorExisting: z.boolean().exactOptional(),
        shouldSearch: z.boolean().exactOptional(),
        rootFolderPath: z.string().nullable().exactOptional(),
        monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
        qualityProfileId: z.int32().exactOptional(),
        metadataProfileId: z.int32().exactOptional(),
        listType: ImportListTypeSchema.exactOptional(),
        listOrder: z.int32().exactOptional(),
        minRefreshInterval: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ImportlistexclusionId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ImportListExclusionResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ImportlistexclusionId: t.procedure
    .input(
      z.object({
        id: z.string(),
        foreignId: z.string().nullable().exactOptional(),
        artistName: z.string().nullable().exactOptional(),
      }),
    )
    .output(ImportListExclusionResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ImportlistexclusionId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Importlistexclusion: t.procedure
    .output(z.array(ImportListExclusionResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Importlistexclusion: t.procedure
    .input(ImportListExclusionResourceSchema)
    .output(ImportListExclusionResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(IndexerResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1IndexerId: t.procedure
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
        downloadClientId: z.int32().exactOptional(),
      }),
    )
    .output(IndexerResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1IndexerId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Indexer: t.procedure.output(z.array(IndexerResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Indexer: t.procedure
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
        downloadClientId: z.int32().exactOptional(),
      }),
    )
    .output(IndexerResourceSchema)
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
  getApiV1IndexerSchema: t.procedure.output(z.array(IndexerResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1IndexerTest: t.procedure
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
        downloadClientId: z.int32().exactOptional(),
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
        downloadClientId: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigIndexerId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(IndexerConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigIndexerId: t.procedure
    .input(
      z.object({
        id: z.string(),
        minimumAge: z.int32().exactOptional(),
        maximumSize: z.int32().exactOptional(),
        retention: z.int32().exactOptional(),
        rssSyncInterval: z.int32().exactOptional(),
      }),
    )
    .output(IndexerConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigIndexer: t.procedure.output(IndexerConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Indexerflag: t.procedure.output(z.array(IndexerFlagResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LanguageId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(LanguageResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Language: t.procedure.output(z.array(LanguageResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Localization: t.procedure.output(LocalizationResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Log: t.procedure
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
  getApiV1LogFile: t.procedure.output(z.array(LogFileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LogFileFilename: t.procedure
    .input(z.object({ filename: z.string().regex(/[-.a-zA-Z0-9]+?\.txt/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Manualimport: t.procedure
    .input(
      z.object({
        folder: z.string().exactOptional(),
        downloadId: z.string().exactOptional(),
        artistId: z.int32().exactOptional(),
        filterExistingFiles: z.boolean().default(true).exactOptional(),
        replaceExistingFiles: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(ManualImportResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Manualimport: t.procedure
    .input(z.array(ManualImportUpdateResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediacoverArtistArtistIdFilename: t.procedure
    .input(z.object({ artistId: z.int32(), filename: z.string().regex(/(.+)\.(jpg|png|gif)/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediacoverAlbumAlbumIdFilename: t.procedure
    .input(z.object({ albumId: z.int32(), filename: z.string().regex(/(.+)\.(jpg|png|gif)/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigMediamanagementId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(MediaManagementConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigMediamanagementId: t.procedure
    .input(
      z.object({
        id: z.string(),
        autoUnmonitorPreviouslyDownloadedTracks: z.boolean().exactOptional(),
        recycleBin: z.string().nullable().exactOptional(),
        recycleBinCleanupDays: z.int32().exactOptional(),
        downloadPropersAndRepacks: ProperDownloadTypesSchema.exactOptional(),
        createEmptyArtistFolders: z.boolean().exactOptional(),
        deleteEmptyFolders: z.boolean().exactOptional(),
        fileDate: FileDateTypeSchema.exactOptional(),
        watchLibraryForChanges: z.boolean().exactOptional(),
        rescanAfterRefresh: RescanAfterRefreshTypeSchema.exactOptional(),
        allowFingerprinting: AllowFingerprintingSchema.exactOptional(),
        setPermissionsLinux: z.boolean().exactOptional(),
        chmodFolder: z.string().nullable().exactOptional(),
        chownGroup: z.string().nullable().exactOptional(),
        skipFreeSpaceCheckWhenImporting: z.boolean().exactOptional(),
        minimumFreeSpaceWhenImporting: z.int32().exactOptional(),
        copyUsingHardlinks: z.boolean().exactOptional(),
        enableMediaInfo: z.boolean().exactOptional(),
        useScriptImport: z.boolean().exactOptional(),
        scriptImportPath: z.string().nullable().exactOptional(),
        importExtraFiles: z.boolean().exactOptional(),
        extraFileExtensions: z.string().nullable().exactOptional(),
      }),
    )
    .output(MediaManagementConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigMediamanagement: t.procedure
    .output(MediaManagementConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetadataId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(MetadataResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MetadataId: t.procedure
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
  deleteApiV1MetadataId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Metadata: t.procedure.output(z.array(MetadataResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Metadata: t.procedure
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
  getApiV1MetadataSchema: t.procedure.output(z.array(MetadataResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1MetadataTest: t.procedure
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
  postApiV1MetadataTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1MetadataActionName: t.procedure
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
  getApiV1Metadataprofile: t.procedure.output(z.array(MetadataProfileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Metadataprofile: t.procedure
    .input(MetadataProfileResourceSchema)
    .output(MetadataProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetadataprofileId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(MetadataProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MetadataprofileId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        primaryAlbumTypes: z
          .array(ProfilePrimaryAlbumTypeItemResourceSchema)
          .nullable()
          .exactOptional(),
        secondaryAlbumTypes: z
          .array(ProfileSecondaryAlbumTypeItemResourceSchema)
          .nullable()
          .exactOptional(),
        releaseStatuses: z.array(ProfileReleaseStatusItemResourceSchema).nullable().exactOptional(),
      }),
    )
    .output(MetadataProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MetadataprofileId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1MetadataprofileSchema: t.procedure.output(MetadataProfileResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigMetadataproviderId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(MetadataProviderConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigMetadataproviderId: t.procedure
    .input(
      z.object({
        id: z.string(),
        metadataSource: z.string().nullable().exactOptional(),
        writeAudioTags: WriteAudioTagsTypeSchema.exactOptional(),
        scrubAudioTags: z.boolean().exactOptional(),
        embedCoverArt: z.boolean().exactOptional(),
      }),
    )
    .output(MetadataProviderConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigMetadataprovider: t.procedure
    .output(MetadataProviderConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WantedMissing: t.procedure
    .input(
      z.object({
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().default(10).exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
        includeArtist: z.boolean().default(false).exactOptional(),
        monitored: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(AlbumResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WantedMissingId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(AlbumResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigNamingId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(NamingConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigNamingId: t.procedure
    .input(
      z.object({
        id: z.string(),
        renameTracks: z.boolean().exactOptional(),
        replaceIllegalCharacters: z.boolean().exactOptional(),
        colonReplacementFormat: z.int32().exactOptional(),
        standardTrackFormat: z.string().nullable().exactOptional(),
        multiDiscTrackFormat: z.string().nullable().exactOptional(),
        artistFolderFormat: z.string().nullable().exactOptional(),
        includeArtistName: z.boolean().exactOptional(),
        includeAlbumTitle: z.boolean().exactOptional(),
        includeQuality: z.boolean().exactOptional(),
        replaceSpaces: z.boolean().exactOptional(),
        separator: z.string().nullable().exactOptional(),
        numberStyle: z.string().nullable().exactOptional(),
      }),
    )
    .output(NamingConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigNaming: t.procedure.output(NamingConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigNamingExamples: t.procedure
    .input(
      z.object({
        renameTracks: z.boolean().exactOptional(),
        replaceIllegalCharacters: z.boolean().exactOptional(),
        colonReplacementFormat: z.int32().exactOptional(),
        standardTrackFormat: z.string().exactOptional(),
        multiDiscTrackFormat: z.string().exactOptional(),
        artistFolderFormat: z.string().exactOptional(),
        includeArtistName: z.boolean().exactOptional(),
        includeAlbumTitle: z.boolean().exactOptional(),
        includeQuality: z.boolean().exactOptional(),
        replaceSpaces: z.boolean().exactOptional(),
        separator: z.string().exactOptional(),
        numberStyle: z.string().exactOptional(),
        id: z.int32().exactOptional(),
        resourceName: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(NotificationResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1NotificationId: t.procedure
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
        onReleaseImport: z.boolean().exactOptional(),
        onUpgrade: z.boolean().exactOptional(),
        onRename: z.boolean().exactOptional(),
        onArtistAdd: z.boolean().exactOptional(),
        onArtistDelete: z.boolean().exactOptional(),
        onAlbumDelete: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onDownloadFailure: z.boolean().exactOptional(),
        onImportFailure: z.boolean().exactOptional(),
        onTrackRetag: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        supportsOnReleaseImport: z.boolean().exactOptional(),
        supportsOnUpgrade: z.boolean().exactOptional(),
        supportsOnRename: z.boolean().exactOptional(),
        supportsOnArtistAdd: z.boolean().exactOptional(),
        supportsOnArtistDelete: z.boolean().exactOptional(),
        supportsOnAlbumDelete: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        supportsOnDownloadFailure: z.boolean().exactOptional(),
        supportsOnImportFailure: z.boolean().exactOptional(),
        supportsOnTrackRetag: z.boolean().exactOptional(),
        supportsOnApplicationUpdate: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
      }),
    )
    .output(NotificationResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NotificationId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Notification: t.procedure.output(z.array(NotificationResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Notification: t.procedure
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
        onReleaseImport: z.boolean().exactOptional(),
        onUpgrade: z.boolean().exactOptional(),
        onRename: z.boolean().exactOptional(),
        onArtistAdd: z.boolean().exactOptional(),
        onArtistDelete: z.boolean().exactOptional(),
        onAlbumDelete: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onDownloadFailure: z.boolean().exactOptional(),
        onImportFailure: z.boolean().exactOptional(),
        onTrackRetag: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        supportsOnReleaseImport: z.boolean().exactOptional(),
        supportsOnUpgrade: z.boolean().exactOptional(),
        supportsOnRename: z.boolean().exactOptional(),
        supportsOnArtistAdd: z.boolean().exactOptional(),
        supportsOnArtistDelete: z.boolean().exactOptional(),
        supportsOnAlbumDelete: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        supportsOnDownloadFailure: z.boolean().exactOptional(),
        supportsOnImportFailure: z.boolean().exactOptional(),
        supportsOnTrackRetag: z.boolean().exactOptional(),
        supportsOnApplicationUpdate: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
      }),
    )
    .output(NotificationResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationSchema: t.procedure.output(z.array(NotificationResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1NotificationTest: t.procedure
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
        onReleaseImport: z.boolean().exactOptional(),
        onUpgrade: z.boolean().exactOptional(),
        onRename: z.boolean().exactOptional(),
        onArtistAdd: z.boolean().exactOptional(),
        onArtistDelete: z.boolean().exactOptional(),
        onAlbumDelete: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onDownloadFailure: z.boolean().exactOptional(),
        onImportFailure: z.boolean().exactOptional(),
        onTrackRetag: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        supportsOnReleaseImport: z.boolean().exactOptional(),
        supportsOnUpgrade: z.boolean().exactOptional(),
        supportsOnRename: z.boolean().exactOptional(),
        supportsOnArtistAdd: z.boolean().exactOptional(),
        supportsOnArtistDelete: z.boolean().exactOptional(),
        supportsOnAlbumDelete: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        supportsOnDownloadFailure: z.boolean().exactOptional(),
        supportsOnImportFailure: z.boolean().exactOptional(),
        supportsOnTrackRetag: z.boolean().exactOptional(),
        supportsOnApplicationUpdate: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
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
        onReleaseImport: z.boolean().exactOptional(),
        onUpgrade: z.boolean().exactOptional(),
        onRename: z.boolean().exactOptional(),
        onArtistAdd: z.boolean().exactOptional(),
        onArtistDelete: z.boolean().exactOptional(),
        onAlbumDelete: z.boolean().exactOptional(),
        onHealthIssue: z.boolean().exactOptional(),
        onHealthRestored: z.boolean().exactOptional(),
        onDownloadFailure: z.boolean().exactOptional(),
        onImportFailure: z.boolean().exactOptional(),
        onTrackRetag: z.boolean().exactOptional(),
        onApplicationUpdate: z.boolean().exactOptional(),
        supportsOnGrab: z.boolean().exactOptional(),
        supportsOnReleaseImport: z.boolean().exactOptional(),
        supportsOnUpgrade: z.boolean().exactOptional(),
        supportsOnRename: z.boolean().exactOptional(),
        supportsOnArtistAdd: z.boolean().exactOptional(),
        supportsOnArtistDelete: z.boolean().exactOptional(),
        supportsOnAlbumDelete: z.boolean().exactOptional(),
        supportsOnHealthIssue: z.boolean().exactOptional(),
        supportsOnHealthRestored: z.boolean().exactOptional(),
        includeHealthWarnings: z.boolean().exactOptional(),
        supportsOnDownloadFailure: z.boolean().exactOptional(),
        supportsOnImportFailure: z.boolean().exactOptional(),
        supportsOnTrackRetag: z.boolean().exactOptional(),
        supportsOnApplicationUpdate: z.boolean().exactOptional(),
        testCommand: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Parse: t.procedure
    .input(z.object({ title: z.string().exactOptional() }))
    .output(ParseResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QualitydefinitionId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(QualityDefinitionResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1QualitydefinitionId: t.procedure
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
  getApiV1Qualitydefinition: t.procedure
    .output(z.array(QualityDefinitionResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1QualitydefinitionUpdate: t.procedure
    .input(z.array(QualityDefinitionResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Qualityprofile: t.procedure.output(z.array(QualityProfileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Qualityprofile: t.procedure
    .input(QualityProfileResourceSchema)
    .output(QualityProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QualityprofileId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(QualityProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1QualityprofileId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        upgradeAllowed: z.boolean().exactOptional(),
        cutoff: z.int32().exactOptional(),
        items: z.array(QualityProfileQualityItemResourceSchema).nullable().exactOptional(),
        minFormatScore: z.int32().exactOptional(),
        cutoffFormatScore: z.int32().exactOptional(),
        formatItems: z.array(ProfileFormatItemResourceSchema).nullable().exactOptional(),
      }),
    )
    .output(QualityProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1QualityprofileId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1QualityprofileSchema: t.procedure.output(QualityProfileResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1QueueId: t.procedure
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
  deleteApiV1QueueBulk: t.procedure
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
  getApiV1Queue: t.procedure
    .input(
      z.object({
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().default(10).exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
        includeUnknownArtistItems: z.boolean().default(false).exactOptional(),
        includeArtist: z.boolean().default(false).exactOptional(),
        includeAlbum: z.boolean().default(false).exactOptional(),
        artistIds: z.array(z.int32()).exactOptional(),
        protocol: DownloadProtocolSchema.exactOptional(),
        quality: z.array(z.int32()).exactOptional(),
      }),
    )
    .output(QueueResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1QueueGrabId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1QueueGrabBulk: t.procedure.input(QueueBulkResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1QueueDetails: t.procedure
    .input(
      z.object({
        artistId: z.int32().exactOptional(),
        albumIds: z.array(z.int32()).exactOptional(),
        includeArtist: z.boolean().default(false).exactOptional(),
        includeAlbum: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(QueueResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QueueStatus: t.procedure.output(QueueStatusResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Release: t.procedure
    .input(z.object({ albumId: z.int32().exactOptional(), artistId: z.int32().exactOptional() }))
    .output(z.array(ReleaseResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Release: t.procedure
    .input(ReleaseResourceSchema)
    .output(ReleaseResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReleaseprofileId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ReleaseProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ReleaseprofileId: t.procedure
    .input(
      z.object({
        id: z.string(),
        enabled: z.boolean().exactOptional(),
        required: z.array(z.string()).nullable().exactOptional(),
        ignored: z.array(z.string()).nullable().exactOptional(),
        indexerId: z.int32().exactOptional(),
        tags: z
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
  deleteApiV1ReleaseprofileId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Releaseprofile: t.procedure.output(z.array(ReleaseProfileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Releaseprofile: t.procedure
    .input(ReleaseProfileResourceSchema)
    .output(ReleaseProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReleasePush: t.procedure
    .input(ReleaseResourceSchema)
    .output(ReleaseResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RemotepathmappingId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(RemotePathMappingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RemotepathmappingId: t.procedure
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
  deleteApiV1RemotepathmappingId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Remotepathmapping: t.procedure
    .output(z.array(RemotePathMappingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Remotepathmapping: t.procedure
    .input(RemotePathMappingResourceSchema)
    .output(RemotePathMappingResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Rename: t.procedure
    .input(z.object({ artistId: z.int32().exactOptional(), albumId: z.int32().exactOptional() }))
    .output(z.array(RenameTrackResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Retag: t.procedure
    .input(z.object({ artistId: z.int32().exactOptional(), albumId: z.int32().exactOptional() }))
    .output(z.array(RetagTrackResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RootfolderId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(RootFolderResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RootfolderId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        path: z.string().nullable().exactOptional(),
        defaultMetadataProfileId: z.int32().exactOptional(),
        defaultQualityProfileId: z.int32().exactOptional(),
        defaultMonitorOption: MonitorTypesSchema.exactOptional(),
        defaultNewItemMonitorOption: NewItemMonitorTypesSchema.exactOptional(),
        defaultTags: z
          .array(z.int32())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        accessible: z.boolean().exactOptional(),
        freeSpace: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .exactOptional(),
        totalSpace: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .exactOptional(),
      }),
    )
    .output(RootFolderResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RootfolderId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Rootfolder: t.procedure.output(z.array(RootFolderResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Rootfolder: t.procedure
    .input(RootFolderResourceSchema)
    .output(RootFolderResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Search: t.procedure
    .input(z.object({ term: z.string().exactOptional() }))
    .output(z.array(SearchResourceSchema))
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
  getApiV1TagId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(TagResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TagId: t.procedure
    .input(z.object({ id: z.string(), label: z.string().nullable().exactOptional() }))
    .output(TagResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Tag: t.procedure.output(z.array(TagResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Tag: t.procedure
    .input(TagResourceSchema)
    .output(TagResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagDetailId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(TagDetailsResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagDetail: t.procedure.output(z.array(TagDetailsResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SystemTask: t.procedure.output(z.array(TaskResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SystemTaskId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(TaskResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Track: t.procedure
    .input(
      z.object({
        artistId: z.int32().exactOptional(),
        albumId: z.int32().exactOptional(),
        albumReleaseId: z.int32().exactOptional(),
        trackIds: z.array(z.int32()).exactOptional(),
      }),
    )
    .output(z.array(TrackResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TrackId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(TrackResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TrackfileId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(TrackFileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TrackfileId: t.procedure
    .input(
      z.object({
        id: z.string(),
        artistId: z.int32().exactOptional(),
        albumId: z.int32().exactOptional(),
        path: z.string().nullable().exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        dateAdded: z.iso.datetime({ offset: true }).exactOptional(),
        sceneName: z.string().nullable().exactOptional(),
        releaseGroup: z.string().nullable().exactOptional(),
        quality: QualityModelSchema.exactOptional(),
        qualityWeight: z.int32().exactOptional(),
        customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
        customFormatScore: z.int32().exactOptional(),
        indexerFlags: z.int32().nullable().exactOptional(),
        mediaInfo: MediaInfoResourceSchema.exactOptional(),
        qualityCutoffNotMet: z.boolean().exactOptional(),
        audioTags: ParsedTrackInfoSchema.exactOptional(),
      }),
    )
    .output(TrackFileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TrackfileId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Trackfile: t.procedure
    .input(
      z.object({
        artistId: z.int32().exactOptional(),
        trackFileIds: z.array(z.int32()).exactOptional(),
        albumId: z.array(z.int32()).exactOptional(),
        unmapped: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(TrackFileResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TrackfileEditor: t.procedure.input(TrackFileListResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1TrackfileBulk: t.procedure.input(TrackFileListResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigUiId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(UiConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigUiId: t.procedure
    .input(
      z.object({
        id: z.string(),
        firstDayOfWeek: z.int32().exactOptional(),
        calendarWeekColumnHeader: z.string().nullable().exactOptional(),
        shortDateFormat: z.string().nullable().exactOptional(),
        longDateFormat: z.string().nullable().exactOptional(),
        timeFormat: z.string().nullable().exactOptional(),
        showRelativeDates: z.boolean().exactOptional(),
        enableColorImpairedMode: z.boolean().exactOptional(),
        uiLanguage: z.int32().exactOptional(),
        expandAlbumByDefault: z.boolean().exactOptional(),
        expandSingleByDefault: z.boolean().exactOptional(),
        expandEPByDefault: z.boolean().exactOptional(),
        expandBroadcastByDefault: z.boolean().exactOptional(),
        expandOtherByDefault: z.boolean().exactOptional(),
        theme: z.string().nullable().exactOptional(),
      }),
    )
    .output(UiConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigUi: t.procedure.output(UiConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Update: t.procedure.output(z.array(UpdateResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LogFileUpdate: t.procedure.output(z.array(LogFileResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LogFileUpdateFilename: t.procedure
    .input(z.object({ filename: z.string().regex(/[-.a-zA-Z0-9]+?\.txt/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
