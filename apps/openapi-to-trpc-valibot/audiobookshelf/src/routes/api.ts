import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ id: AuthorIdSchema, include: v.optional(v.string()) }))
    .output(AuthorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAuthorsId: t.procedure.input(v.object({ id: AuthorIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiAuthorsId: t.procedure
    .input(
      v.object({
        id: AuthorIdSchema,
        name: v.optional(AuthorNameSchema),
        description: v.optional(AuthorDescriptionSchema),
        imagePath: v.optional(AuthorImagePathSchema),
        asin: v.optional(AuthorAsinSchema),
      }),
    )
    .output(v.union([AuthorSchema, AuthorUpdatedSchema, AuthorMergedSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthorsIdImage: t.procedure
    .input(
      v.object({
        id: AuthorIdSchema,
        token: v.optional(v.string()),
        ts: v.optional(v.pipe(v.number(), v.integer())),
        width: v.optional(ImageWidthSchema),
        height: v.optional(ImageHeightSchema),
        format: v.optional(ImageFormatSchema),
        raw: v.optional(ImageRawSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthorsIdImage: t.procedure
    .input(
      v.object({
        id: AuthorIdSchema,
        token: v.optional(v.string()),
        ts: v.optional(v.pipe(v.number(), v.integer())),
        body: ImageUrlSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAuthorsIdImage: t.procedure
    .input(
      v.object({
        id: AuthorIdSchema,
        token: v.optional(v.string()),
        ts: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAuthorsIdImage: t.procedure
    .input(
      v.object({
        id: AuthorIdSchema,
        token: v.optional(v.string()),
        ts: v.optional(v.pipe(v.number(), v.integer())),
        width: v.optional(ImageWidthSchema),
        height: v.optional(ImageHeightSchema),
        format: v.optional(ImageFormatSchema),
        raw: v.optional(ImageRawSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthorsIdMatch: t.procedure
    .input(
      v.object({
        id: AuthorIdSchema,
        q: v.optional(AuthorSearchNameSchema),
        asin: v.optional(AuthorAsinSchema),
        region: v.optional(RegionSchema),
      }),
    )
    .output(v.union([AuthorSchema, AuthorUpdatedSchema]))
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
    .input(v.partial(v.object({ ereaderDevices: v.array(EreaderDeviceObjectSchema) })))
    .output(v.partial(v.object({ ereaderDevices: v.array(EreaderDeviceObjectSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmailsSendEbookToDevice: t.procedure
    .input(
      v.partial(v.object({ libraryItemId: LibraryItemIdSchema, deviceName: EreaderNameSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraries: t.procedure
    .output(v.partial(v.object({ libraries: v.array(LibrarySchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraries: t.procedure
    .input(
      v.object({
        name: LibraryNameSchema,
        folders: LibraryFoldersSchema,
        displayOrder: v.optional(LibraryDisplayOrderSchema),
        icon: v.optional(LibraryIconSchema),
        mediaType: v.optional(LibraryMediaTypeSchema),
        provider: v.optional(LibraryProviderSchema),
        settings: v.optional(LibrarySettingsSchema),
      }),
    )
    .output(LibrarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrariesId: t.procedure
    .input(
      v.object({
        id: LibraryIdSchema,
        include: v.optional(v.string()),
        minified: v.optional(
          v.pipe(v.pipe(v.number(), v.integer(), v.minValue(0)), v.metadata({ examples: [1] })),
        ),
      }),
    )
    .output(LibrarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLibrariesId: t.procedure
    .input(v.object({ id: LibraryIdSchema }))
    .output(LibrarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLibrariesId: t.procedure
    .input(
      v.object({
        id: LibraryIdSchema,
        name: v.optional(LibraryNameSchema),
        folders: v.optional(LibraryFoldersSchema),
        displayOrder: v.optional(LibraryDisplayOrderSchema),
        icon: v.optional(LibraryIconSchema),
        mediaType: v.optional(LibraryMediaTypeSchema),
        provider: v.optional(LibraryProviderSchema),
        settings: v.optional(LibrarySettingsSchema),
      }),
    )
    .output(LibrarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrariesIdAuthors: t.procedure
    .input(v.object({ id: LibraryIdSchema }))
    .output(v.partial(v.object({ authors: v.array(AuthorExpandedSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrariesIdItems: t.procedure
    .input(
      v.object({
        id: LibraryIdSchema,
        limit: v.optional(v.pipe(v.number(), v.integer()), 0),
        page: v.optional(v.pipe(v.number(), v.integer()), 0),
        sort: v.optional(v.string(), 'name'),
        desc: v.optional(v.pipe(v.number(), v.integer()), 0),
        filter: v.optional(v.string()),
        include: v.optional(v.string()),
        minified: v.optional(
          v.pipe(v.pipe(v.number(), v.integer(), v.minValue(0)), v.metadata({ examples: [1] })),
        ),
        collapseSeries: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(
      v.partial(
        v.object({
          results: v.array(LibraryItemBaseSchema),
          total: TotalSchema,
          limit: LimitSchema,
          page: PageSchema,
          sortBy: SortBySchema,
          sortDesc: SortDescSchema,
          filterBy: FilterBySchema,
          mediaType: MediaTypeSchema,
          minified: MinifiedSchema,
          collapseSeries: CollapseSeriesSchema,
          include: LibraryIncludeSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLibrariesIdIssues: t.procedure
    .input(v.object({ id: LibraryIdSchema }))
    .output(v.pipe(v.string(), v.metadata({ examples: ['Issues deleted.'] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrariesIdSeries: t.procedure
    .input(
      v.object({
        id: LibraryIdSchema,
        limit: v.optional(v.pipe(v.number(), v.integer()), 0),
        page: v.optional(v.pipe(v.number(), v.integer()), 0),
        sort: v.optional(
          v.picklist([
            'name',
            'numBooks',
            'totalDuration',
            'addedAt',
            'lastBookAdded',
            'lastBookUpdated',
          ]),
          'name',
        ),
        desc: v.optional(v.pipe(v.number(), v.integer()), 0),
        filter: v.optional(v.string()),
        include: v.optional(v.string()),
        minified: v.optional(
          v.pipe(v.pipe(v.number(), v.integer(), v.minValue(0)), v.metadata({ examples: [1] })),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          results: v.array(SeriesBooksSchema),
          total: TotalSchema,
          limit: LimitSchema,
          page: PageSchema,
          sortBy: SortBySchema,
          sortDesc: SortDescSchema,
          filterBy: FilterBySchema,
          minified: MinifiedSchema,
          include: LibraryIncludeSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrariesIdSeriesSeriesId: t.procedure
    .input(
      v.object({
        id: LibraryIdSchema,
        seriesId: SeriesIdSchema,
        limit: v.optional(v.pipe(v.number(), v.integer()), 0),
        page: v.optional(v.pipe(v.number(), v.integer()), 0),
        sort: v.optional(
          v.picklist([
            'name',
            'numBooks',
            'totalDuration',
            'addedAt',
            'lastBookAdded',
            'lastBookUpdated',
          ]),
          'name',
        ),
        desc: v.optional(v.pipe(v.number(), v.integer()), 0),
        filter: v.optional(v.string()),
        minified: v.optional(
          v.pipe(v.pipe(v.number(), v.integer(), v.minValue(0)), v.metadata({ examples: [1] })),
        ),
        include: v.optional(v.string()),
      }),
    )
    .output(SeriesWithProgressAndRSSSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotifications: t.procedure
    .output(
      v.partial(
        v.object({
          data: v.partial(v.object({ events: v.array(NotificationEventSchema) })),
          settings: NotificationSettingsSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNotifications: t.procedure
    .input(
      v.object({
        libraryId: v.optional(LibraryIdNullableSchema),
        eventName: NotificationEventNameSchema,
        urls: UrlsSchema,
        titleTemplate: TitleTemplateSchema,
        bodyTemplate: BodyTemplateSchema,
        enabled: v.optional(EnabledSchema),
        type: v.optional(NotificationTypeSchema),
      }),
    )
    .output(v.partial(v.object({ settings: NotificationSettingsSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiNotifications: t.procedure
    .input(
      v.partial(
        v.object({
          appriseApiUrl: AppriseApiUrlSchema,
          maxFailedAttempts: MaxFailedAttemptsSchema,
          maxNotificationQueue: MaxNotificationQueueSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationdata: t.procedure
    .output(v.partial(v.object({ events: v.array(NotificationEventSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsTest: t.procedure
    .input(v.partial(v.object({ fail: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNotificationsId: t.procedure
    .input(v.object({ id: NotificationIdSchema }))
    .output(v.partial(v.object({ settings: NotificationSettingsSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiNotificationsId: t.procedure
    .input(
      v.object({
        id: NotificationIdSchema,
        libraryId: v.optional(LibraryIdSchema),
        eventName: v.optional(NotificationEventNameSchema),
        urls: v.optional(UrlsSchema),
        titleTemplate: v.optional(TitleTemplateSchema),
        bodyTemplate: v.optional(BodyTemplateSchema),
        enabled: v.optional(EnabledSchema),
        type: v.optional(NotificationTypeSchema),
      }),
    )
    .output(v.partial(v.object({ settings: NotificationSettingsSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsIdTest: t.procedure.input(v.object({ id: NotificationIdSchema })).query(() => {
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
      v.partial(
        v.object({ rssFeed: v.pipe(v.string(), v.description('The RSS feed URL of the podcast')) }),
      ),
    )
    .output(v.partial(v.object({ podcast: PodcastSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPodcastsOpmlParse: t.procedure
    .input(v.partial(v.object({ opmlText: v.string() })))
    .output(
      v.partial(
        v.object({
          feeds: v.array(v.partial(v.object({ title: v.string(), feedUrl: v.string() }))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPodcastsOpmlCreate: t.procedure
    .input(
      v.partial(
        v.object({
          feeds: v.array(v.string()),
          libraryId: LibraryIdSchema,
          folderId: FolderIdSchema,
          autoDownloadEpisodes: AutoDownloadEpisodesSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastsIdChecknew: t.procedure
    .input(v.object({ id: PodcastIdSchema, limit: v.optional(v.pipe(v.number(), v.integer())) }))
    .output(v.partial(v.object({ episodes: v.array(PodcastEpisodeSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastsIdClearQueue: t.procedure.input(v.object({ id: PodcastIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPodcastsIdDownloads: t.procedure
    .input(v.object({ id: PodcastIdSchema }))
    .output(v.partial(v.object({ downloads: v.array(PodcastEpisodeSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastsIdSearchEpisode: t.procedure
    .input(v.object({ id: PodcastIdSchema, title: v.string() }))
    .output(v.partial(v.object({ episodes: v.array(PodcastEpisodeSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPodcastsIdDownloadEpisodes: t.procedure
    .input(v.object({ id: PodcastIdSchema, body: v.array(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPodcastsIdMatchEpisodes: t.procedure
    .input(v.object({ id: PodcastIdSchema, override: v.optional(v.string()) }))
    .output(v.partial(v.object({ numEpisodesUpdated: v.pipe(v.number(), v.integer()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastsIdEpisodeEpisodeId: t.procedure
    .input(v.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema }))
    .output(PodcastEpisodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPodcastsIdEpisodeEpisodeId: t.procedure
    .input(
      v.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema, hard: v.optional(v.string()) }),
    )
    .output(PodcastSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPodcastsIdEpisodeEpisodeId: t.procedure
    .input(v.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema, body: v.object({}) }))
    .output(PodcastSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesId: t.procedure
    .input(
      v.object({
        id: SeriesIdSchema,
        include: v.optional(
          v.pipe(
            v.picklist(['progress', 'rssfeed', 'progress,rssfeed', 'rssfeed,progress']),
            v.description('A comma separated list of what to include with the series.'),
            v.metadata({ examples: ['progress,rssfeed'] }),
          ),
        ),
      }),
    )
    .output(SeriesWithProgressAndRSSSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSeriesId: t.procedure
    .input(
      v.object({
        id: SeriesIdSchema,
        name: v.optional(SeriesNameSchema),
        description: v.optional(SeriesDescriptionSchema),
      }),
    )
    .output(SeriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
