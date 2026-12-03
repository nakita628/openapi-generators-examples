import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AppriseApiUrlSchema,
  AuthorAsinSchema,
  AuthorDescriptionSchema,
  AuthorExpandedSchema,
  AuthorIdSchema,
  AuthorImagePathSchema,
  AuthorMergedSchema,
  AuthorNameSchema,
  AuthorSchema,
  AuthorSearchNameSchema,
  AuthorUpdatedSchema,
  AutoDownloadEpisodesSchema,
  BodyTemplateSchema,
  CollapseSeriesSchema,
  EmailSettingsSchema,
  EnabledSchema,
  EreaderDeviceObjectSchema,
  EreaderNameSchema,
  FilterBySchema,
  FolderIdSchema,
  ImageFormatSchema,
  ImageHeightSchema,
  ImageRawSchema,
  ImageUrlSchema,
  ImageWidthSchema,
  LibraryDisplayOrderSchema,
  LibraryFoldersSchema,
  LibraryIconSchema,
  LibraryIdNullableSchema,
  LibraryIdSchema,
  LibraryIncludeSchema,
  LibraryItemBaseSchema,
  LibraryItemIdSchema,
  LibraryMediaTypeSchema,
  LibraryNameSchema,
  LibraryProviderSchema,
  LibrarySchema,
  LibrarySettingsSchema,
  LimitSchema,
  MaxFailedAttemptsSchema,
  MaxNotificationQueueSchema,
  MediaTypeSchema,
  MinifiedSchema,
  NotificationEventNameSchema,
  NotificationEventSchema,
  NotificationIdSchema,
  NotificationSettingsSchema,
  NotificationTypeSchema,
  PageSchema,
  PodcastEpisodeSchema,
  PodcastIdSchema,
  PodcastSchema,
  RegionSchema,
  SeriesBooksSchema,
  SeriesDescriptionSchema,
  SeriesIdSchema,
  SeriesNameSchema,
  SeriesSchema,
  SeriesWithProgressAndRSSSchema,
  SortBySchema,
  SortDescSchema,
  TitleTemplateSchema,
  TotalSchema,
  UrlsSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAuthorsId: t.procedure
    .input(z.object({ id: AuthorIdSchema, include: z.string().exactOptional() }))
    .output(AuthorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAuthorsId: t.procedure.input(z.object({ id: AuthorIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiAuthorsId: t.procedure
    .input(
      z.object({
        id: AuthorIdSchema,
        name: AuthorNameSchema.exactOptional(),
        description: AuthorDescriptionSchema.exactOptional(),
        imagePath: AuthorImagePathSchema.exactOptional(),
        asin: AuthorAsinSchema.exactOptional(),
      }),
    )
    .output(z.xor([AuthorSchema, AuthorUpdatedSchema, AuthorMergedSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthorsIdImage: t.procedure
    .input(
      z.object({
        id: AuthorIdSchema,
        token: z.string().exactOptional(),
        ts: z.int().exactOptional(),
        width: ImageWidthSchema.exactOptional(),
        height: ImageHeightSchema.exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        raw: ImageRawSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthorsIdImage: t.procedure
    .input(
      z.object({
        id: AuthorIdSchema,
        token: z.string().exactOptional(),
        ts: z.int().exactOptional(),
        body: ImageUrlSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAuthorsIdImage: t.procedure
    .input(
      z.object({
        id: AuthorIdSchema,
        token: z.string().exactOptional(),
        ts: z.int().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAuthorsIdImage: t.procedure
    .input(
      z.object({
        id: AuthorIdSchema,
        token: z.string().exactOptional(),
        ts: z.int().exactOptional(),
        width: ImageWidthSchema.exactOptional(),
        height: ImageHeightSchema.exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        raw: ImageRawSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthorsIdMatch: t.procedure
    .input(
      z.object({
        id: AuthorIdSchema,
        q: AuthorSearchNameSchema.exactOptional(),
        asin: AuthorAsinSchema.exactOptional(),
        region: RegionSchema.exactOptional(),
      }),
    )
    .output(z.xor([AuthorSchema, AuthorUpdatedSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEmailsSettings: t.procedure.output(EmailSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiEmailsSettings: t.procedure
    .input(EmailSettingsSchema)
    .output(EmailSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmailsTest: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiEmailsEreaderDevices: t.procedure
    .input(z.object({ ereaderDevices: z.array(EreaderDeviceObjectSchema).exactOptional() }))
    .output(z.object({ ereaderDevices: z.array(EreaderDeviceObjectSchema).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmailsSendEbookToDevice: t.procedure
    .input(
      z.object({
        libraryItemId: LibraryItemIdSchema.exactOptional(),
        deviceName: EreaderNameSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraries: t.procedure
    .output(z.object({ libraries: z.array(LibrarySchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraries: t.procedure
    .input(
      z.object({
        name: LibraryNameSchema,
        folders: LibraryFoldersSchema,
        displayOrder: LibraryDisplayOrderSchema.exactOptional(),
        icon: LibraryIconSchema.exactOptional(),
        mediaType: LibraryMediaTypeSchema.exactOptional(),
        provider: LibraryProviderSchema.exactOptional(),
        settings: LibrarySettingsSchema.exactOptional(),
      }),
    )
    .output(LibrarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrariesId: t.procedure
    .input(
      z.object({
        id: LibraryIdSchema,
        include: z.string().exactOptional(),
        minified: z
          .int()
          .min(0)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(LibrarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLibrariesId: t.procedure
    .input(z.object({ id: LibraryIdSchema }))
    .output(LibrarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLibrariesId: t.procedure
    .input(
      z.object({
        id: LibraryIdSchema,
        name: LibraryNameSchema.exactOptional(),
        folders: LibraryFoldersSchema.exactOptional(),
        displayOrder: LibraryDisplayOrderSchema.exactOptional(),
        icon: LibraryIconSchema.exactOptional(),
        mediaType: LibraryMediaTypeSchema.exactOptional(),
        provider: LibraryProviderSchema.exactOptional(),
        settings: LibrarySettingsSchema.exactOptional(),
      }),
    )
    .output(LibrarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrariesIdAuthors: t.procedure
    .input(z.object({ id: LibraryIdSchema }))
    .output(z.object({ authors: z.array(AuthorExpandedSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrariesIdItems: t.procedure
    .input(
      z.object({
        id: LibraryIdSchema,
        limit: z.int().default(0).exactOptional(),
        page: z.int().default(0).exactOptional(),
        sort: z.string().default('name').exactOptional(),
        desc: z.int().default(0).exactOptional(),
        filter: z.string().exactOptional(),
        include: z.string().exactOptional(),
        minified: z
          .int()
          .min(0)
          .meta({ examples: [1] })
          .exactOptional(),
        collapseSeries: z.int().default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z.array(LibraryItemBaseSchema).exactOptional(),
        total: TotalSchema.exactOptional(),
        limit: LimitSchema.exactOptional(),
        page: PageSchema.exactOptional(),
        sortBy: SortBySchema.exactOptional(),
        sortDesc: SortDescSchema.exactOptional(),
        filterBy: FilterBySchema.exactOptional(),
        mediaType: MediaTypeSchema.exactOptional(),
        minified: MinifiedSchema.exactOptional(),
        collapseSeries: CollapseSeriesSchema.exactOptional(),
        include: LibraryIncludeSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLibrariesIdIssues: t.procedure
    .input(z.object({ id: LibraryIdSchema }))
    .output(z.string().meta({ examples: ['Issues deleted.'] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrariesIdSeries: t.procedure
    .input(
      z.object({
        id: LibraryIdSchema,
        limit: z.int().default(0).exactOptional(),
        page: z.int().default(0).exactOptional(),
        sort: z
          .enum([
            'name',
            'numBooks',
            'totalDuration',
            'addedAt',
            'lastBookAdded',
            'lastBookUpdated',
          ])
          .default('name')
          .exactOptional(),
        desc: z.int().default(0).exactOptional(),
        filter: z.string().exactOptional(),
        include: z.string().exactOptional(),
        minified: z
          .int()
          .min(0)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z.array(SeriesBooksSchema).exactOptional(),
        total: TotalSchema.exactOptional(),
        limit: LimitSchema.exactOptional(),
        page: PageSchema.exactOptional(),
        sortBy: SortBySchema.exactOptional(),
        sortDesc: SortDescSchema.exactOptional(),
        filterBy: FilterBySchema.exactOptional(),
        minified: MinifiedSchema.exactOptional(),
        include: LibraryIncludeSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrariesIdSeriesSeriesId: t.procedure
    .input(
      z.object({
        id: LibraryIdSchema,
        seriesId: SeriesIdSchema,
        limit: z.int().default(0).exactOptional(),
        page: z.int().default(0).exactOptional(),
        sort: z
          .enum([
            'name',
            'numBooks',
            'totalDuration',
            'addedAt',
            'lastBookAdded',
            'lastBookUpdated',
          ])
          .default('name')
          .exactOptional(),
        desc: z.int().default(0).exactOptional(),
        filter: z.string().exactOptional(),
        minified: z
          .int()
          .min(0)
          .meta({ examples: [1] })
          .exactOptional(),
        include: z.string().exactOptional(),
      }),
    )
    .output(SeriesWithProgressAndRSSSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotifications: t.procedure
    .output(
      z.object({
        data: z
          .object({ events: z.array(NotificationEventSchema).exactOptional() })
          .exactOptional(),
        settings: NotificationSettingsSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNotifications: t.procedure
    .input(
      z.object({
        libraryId: LibraryIdNullableSchema.exactOptional(),
        eventName: NotificationEventNameSchema,
        urls: UrlsSchema,
        titleTemplate: TitleTemplateSchema,
        bodyTemplate: BodyTemplateSchema,
        enabled: EnabledSchema.exactOptional(),
        type: NotificationTypeSchema.exactOptional(),
      }),
    )
    .output(z.object({ settings: NotificationSettingsSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiNotifications: t.procedure
    .input(
      z.object({
        appriseApiUrl: AppriseApiUrlSchema.exactOptional(),
        maxFailedAttempts: MaxFailedAttemptsSchema.exactOptional(),
        maxNotificationQueue: MaxNotificationQueueSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationdata: t.procedure
    .output(z.object({ events: z.array(NotificationEventSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsTest: t.procedure
    .input(z.object({ fail: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNotificationsId: t.procedure
    .input(z.object({ id: NotificationIdSchema }))
    .output(z.object({ settings: NotificationSettingsSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiNotificationsId: t.procedure
    .input(
      z.object({
        id: NotificationIdSchema,
        libraryId: LibraryIdSchema.exactOptional(),
        eventName: NotificationEventNameSchema.exactOptional(),
        urls: UrlsSchema.exactOptional(),
        titleTemplate: TitleTemplateSchema.exactOptional(),
        bodyTemplate: BodyTemplateSchema.exactOptional(),
        enabled: EnabledSchema.exactOptional(),
        type: NotificationTypeSchema.exactOptional(),
      }),
    )
    .output(z.object({ settings: NotificationSettingsSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsIdTest: t.procedure.input(z.object({ id: NotificationIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPodcasts: t.procedure
    .input(PodcastSchema)
    .output(PodcastSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPodcastsFeed: t.procedure
    .input(
      z.object({
        rssFeed: z
          .string()
          .meta({ description: 'The RSS feed URL of the podcast' })
          .exactOptional(),
      }),
    )
    .output(z.object({ podcast: PodcastSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPodcastsOpmlParse: t.procedure
    .input(z.object({ opmlText: z.string().exactOptional() }))
    .output(
      z.object({
        feeds: z
          .array(
            z.object({ title: z.string().exactOptional(), feedUrl: z.string().exactOptional() }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPodcastsOpmlCreate: t.procedure
    .input(
      z.object({
        feeds: z.array(z.string()).exactOptional(),
        libraryId: LibraryIdSchema.exactOptional(),
        folderId: FolderIdSchema.exactOptional(),
        autoDownloadEpisodes: AutoDownloadEpisodesSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastsIdChecknew: t.procedure
    .input(z.object({ id: PodcastIdSchema, limit: z.int().exactOptional() }))
    .output(z.object({ episodes: z.array(PodcastEpisodeSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastsIdClearQueue: t.procedure.input(z.object({ id: PodcastIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPodcastsIdDownloads: t.procedure
    .input(z.object({ id: PodcastIdSchema }))
    .output(z.object({ downloads: z.array(PodcastEpisodeSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastsIdSearchEpisode: t.procedure
    .input(z.object({ id: PodcastIdSchema, title: z.string() }))
    .output(z.object({ episodes: z.array(PodcastEpisodeSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPodcastsIdDownloadEpisodes: t.procedure
    .input(z.object({ id: PodcastIdSchema, body: z.array(z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPodcastsIdMatchEpisodes: t.procedure
    .input(z.object({ id: PodcastIdSchema, override: z.string().exactOptional() }))
    .output(z.object({ numEpisodesUpdated: z.int().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastsIdEpisodeEpisodeId: t.procedure
    .input(z.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema }))
    .output(PodcastEpisodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPodcastsIdEpisodeEpisodeId: t.procedure
    .input(
      z.object({
        id: PodcastIdSchema,
        episodeId: PodcastIdSchema,
        hard: z.string().exactOptional(),
      }),
    )
    .output(PodcastSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPodcastsIdEpisodeEpisodeId: t.procedure
    .input(z.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema, body: z.object({}) }))
    .output(PodcastSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesId: t.procedure
    .input(
      z.object({
        id: SeriesIdSchema,
        include: z
          .enum(['progress', 'rssfeed', 'progress,rssfeed', 'rssfeed,progress'])
          .meta({
            description: 'A comma separated list of what to include with the series.',
            examples: ['progress,rssfeed'],
          })
          .exactOptional(),
      }),
    )
    .output(SeriesWithProgressAndRSSSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSeriesId: t.procedure
    .input(
      z.object({
        id: SeriesIdSchema,
        name: SeriesNameSchema.exactOptional(),
        description: SeriesDescriptionSchema.exactOptional(),
      }),
    )
    .output(SeriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
