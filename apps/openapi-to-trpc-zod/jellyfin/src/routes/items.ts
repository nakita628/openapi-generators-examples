import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AlbumInfoRemoteSearchQuerySchema,
  AllThemeMediaResultSchema,
  ArtistInfoRemoteSearchQuerySchema,
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  BaseItemKindSchema,
  BookInfoRemoteSearchQuerySchema,
  BoxSetInfoRemoteSearchQuerySchema,
  ExternalIdInfoSchema,
  ImageFormatSchema,
  ImageInfoSchema,
  ImageProviderInfoSchema,
  ImageTypeSchema,
  ItemCountsSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  ItemSortBySchema,
  LocationTypeSchema,
  MediaTypeSchema,
  MetadataEditorInfoSchema,
  MetadataRefreshModeSchema,
  MovieInfoRemoteSearchQuerySchema,
  MusicVideoInfoRemoteSearchQuerySchema,
  PersonLookupInfoRemoteSearchQuerySchema,
  PlaybackInfoDtoSchema,
  PlaybackInfoResponseSchema,
  QueryFiltersLegacySchema,
  QueryFiltersSchema,
  RemoteImageResultSchema,
  RemoteSearchResultSchema,
  RemoteSubtitleInfoSchema,
  SeriesInfoRemoteSearchQuerySchema,
  SeriesStatusSchema,
  SortOrderSchema,
  ThemeMediaResultSchema,
  TrailerInfoRemoteSearchQuerySchema,
  VideoTypeSchema,
} from '../components'

const t = initTRPC.create()

export const ItemsRouter = t.router({
  getItemsFilters: t.procedure
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        parentId: z.uuid().exactOptional(),
        includeItemTypes: z.array(BaseItemKindSchema).exactOptional(),
        mediaTypes: z.array(MediaTypeSchema).exactOptional(),
      }),
    )
    .output(QueryFiltersLegacySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsFilters2: t.procedure
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        parentId: z.uuid().exactOptional(),
        includeItemTypes: z.array(BaseItemKindSchema).exactOptional(),
        isAiring: z.boolean().exactOptional(),
        isMovie: z.boolean().exactOptional(),
        isSports: z.boolean().exactOptional(),
        isKids: z.boolean().exactOptional(),
        isNews: z.boolean().exactOptional(),
        isSeries: z.boolean().exactOptional(),
        recursive: z.boolean().exactOptional(),
      }),
    )
    .output(QueryFiltersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImages: t.procedure
    .input(z.object({ itemId: z.uuid() }))
    .output(z.array(ImageInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImagesImageType: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        maxWidth: z.int32().exactOptional(),
        maxHeight: z.int32().exactOptional(),
        width: z.int32().exactOptional(),
        height: z.int32().exactOptional(),
        quality: z.int32().exactOptional(),
        fillWidth: z.int32().exactOptional(),
        fillHeight: z.int32().exactOptional(),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        percentPlayed: z.number().exactOptional(),
        unplayedCount: z.int32().exactOptional(),
        blur: z.int32().exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
        imageIndex: z.int32().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdImagesImageType: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemIdImagesImageType: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headItemsItemIdImagesImageType: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        maxWidth: z.int32().exactOptional(),
        maxHeight: z.int32().exactOptional(),
        width: z.int32().exactOptional(),
        height: z.int32().exactOptional(),
        quality: z.int32().exactOptional(),
        fillWidth: z.int32().exactOptional(),
        fillHeight: z.int32().exactOptional(),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        percentPlayed: z.number().exactOptional(),
        unplayedCount: z.int32().exactOptional(),
        blur: z.int32().exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
        imageIndex: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.int32(),
        maxWidth: z.int32().exactOptional(),
        maxHeight: z.int32().exactOptional(),
        width: z.int32().exactOptional(),
        height: z.int32().exactOptional(),
        quality: z.int32().exactOptional(),
        fillWidth: z.int32().exactOptional(),
        fillHeight: z.int32().exactOptional(),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        percentPlayed: z.number().exactOptional(),
        unplayedCount: z.int32().exactOptional(),
        blur: z.int32().exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.int32(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.int32(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.int32(),
        maxWidth: z.int32().exactOptional(),
        maxHeight: z.int32().exactOptional(),
        width: z.int32().exactOptional(),
        height: z.int32().exactOptional(),
        quality: z.int32().exactOptional(),
        fillWidth: z.int32().exactOptional(),
        fillHeight: z.int32().exactOptional(),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        percentPlayed: z.number().exactOptional(),
        unplayedCount: z.int32().exactOptional(),
        blur: z.int32().exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount:
    t.procedure
      .input(
        z.object({
          itemId: z.uuid(),
          imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
          maxWidth: z.int32(),
          maxHeight: z.int32(),
          width: z.int32().exactOptional(),
          height: z.int32().exactOptional(),
          quality: z.int32().exactOptional(),
          fillWidth: z.int32().exactOptional(),
          fillHeight: z.int32().exactOptional(),
          tag: z.string(),
          format: ImageFormatSchema.meta({ description: 'Enum ImageOutputFormat.' }),
          percentPlayed: z.number(),
          unplayedCount: z.int32(),
          blur: z.int32().exactOptional(),
          backgroundColor: z.string().exactOptional(),
          foregroundLayer: z.string().exactOptional(),
          imageIndex: z.int32(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  headItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount:
    t.procedure
      .input(
        z.object({
          itemId: z.uuid(),
          imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
          maxWidth: z.int32(),
          maxHeight: z.int32(),
          width: z.int32().exactOptional(),
          height: z.int32().exactOptional(),
          quality: z.int32().exactOptional(),
          fillWidth: z.int32().exactOptional(),
          fillHeight: z.int32().exactOptional(),
          tag: z.string(),
          format: ImageFormatSchema.meta({ description: 'Enum ImageOutputFormat.' }),
          percentPlayed: z.number(),
          unplayedCount: z.int32(),
          blur: z.int32().exactOptional(),
          backgroundColor: z.string().exactOptional(),
          foregroundLayer: z.string().exactOptional(),
          imageIndex: z.int32(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postItemsItemIdImagesImageTypeImageIndexIndex: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.int32(),
        newIndex: z.int32(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdInstantMix: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        userId: z.uuid().exactOptional(),
        limit: z.int32().exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
        enableImages: z.boolean().exactOptional(),
        enableUserData: z.boolean().exactOptional(),
        imageTypeLimit: z.int32().exactOptional(),
        enableImageTypes: z.array(ImageTypeSchema).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdExternalIdInfos: t.procedure
    .input(z.object({ itemId: z.uuid() }))
    .output(z.array(ExternalIdInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchApplyItemId: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        replaceAllImages: z.boolean().default(true).exactOptional(),
        body: RemoteSearchResultSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchBook: t.procedure
    .input(BookInfoRemoteSearchQuerySchema)
    .output(z.array(RemoteSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchBoxSet: t.procedure
    .input(BoxSetInfoRemoteSearchQuerySchema)
    .output(z.array(RemoteSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchMovie: t.procedure
    .input(MovieInfoRemoteSearchQuerySchema)
    .output(z.array(RemoteSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchMusicAlbum: t.procedure
    .input(AlbumInfoRemoteSearchQuerySchema)
    .output(z.array(RemoteSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchMusicArtist: t.procedure
    .input(ArtistInfoRemoteSearchQuerySchema)
    .output(z.array(RemoteSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchMusicVideo: t.procedure
    .input(MusicVideoInfoRemoteSearchQuerySchema)
    .output(z.array(RemoteSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchPerson: t.procedure
    .input(PersonLookupInfoRemoteSearchQuerySchema)
    .output(z.array(RemoteSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchSeries: t.procedure
    .input(SeriesInfoRemoteSearchQuerySchema)
    .output(z.array(RemoteSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchTrailer: t.procedure
    .input(TrailerInfoRemoteSearchQuerySchema)
    .output(z.array(RemoteSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdRefresh: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        metadataRefreshMode: MetadataRefreshModeSchema.default('None').exactOptional(),
        imageRefreshMode: MetadataRefreshModeSchema.default('None').exactOptional(),
        replaceAllMetadata: z.boolean().default(false).exactOptional(),
        replaceAllImages: z.boolean().default(false).exactOptional(),
        regenerateTrickplay: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItems: t.procedure
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        maxOfficialRating: z.string().exactOptional(),
        hasThemeSong: z.boolean().exactOptional(),
        hasThemeVideo: z.boolean().exactOptional(),
        hasSubtitles: z.boolean().exactOptional(),
        hasSpecialFeature: z.boolean().exactOptional(),
        hasTrailer: z.boolean().exactOptional(),
        adjacentTo: z.uuid().exactOptional(),
        indexNumber: z.int32().exactOptional(),
        parentIndexNumber: z.int32().exactOptional(),
        hasParentalRating: z.boolean().exactOptional(),
        isHd: z.boolean().exactOptional(),
        is4K: z.boolean().exactOptional(),
        locationTypes: z.array(LocationTypeSchema).exactOptional(),
        excludeLocationTypes: z.array(LocationTypeSchema).exactOptional(),
        isMissing: z.boolean().exactOptional(),
        isUnaired: z.boolean().exactOptional(),
        minCommunityRating: z.number().exactOptional(),
        minCriticRating: z.number().exactOptional(),
        minPremiereDate: z.iso.datetime({ offset: true }).exactOptional(),
        minDateLastSaved: z.iso.datetime({ offset: true }).exactOptional(),
        minDateLastSavedForUser: z.iso.datetime({ offset: true }).exactOptional(),
        maxPremiereDate: z.iso.datetime({ offset: true }).exactOptional(),
        hasOverview: z.boolean().exactOptional(),
        hasImdbId: z.boolean().exactOptional(),
        hasTmdbId: z.boolean().exactOptional(),
        hasTvdbId: z.boolean().exactOptional(),
        isMovie: z.boolean().exactOptional(),
        isSeries: z.boolean().exactOptional(),
        isNews: z.boolean().exactOptional(),
        isKids: z.boolean().exactOptional(),
        isSports: z.boolean().exactOptional(),
        excludeItemIds: z.array(z.uuid()).exactOptional(),
        startIndex: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        recursive: z.boolean().exactOptional(),
        searchTerm: z.string().exactOptional(),
        sortOrder: z.array(SortOrderSchema).exactOptional(),
        parentId: z.uuid().exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
        excludeItemTypes: z.array(BaseItemKindSchema).exactOptional(),
        includeItemTypes: z.array(BaseItemKindSchema).exactOptional(),
        filters: z.array(ItemFilterSchema).exactOptional(),
        isFavorite: z.boolean().exactOptional(),
        mediaTypes: z.array(MediaTypeSchema).exactOptional(),
        imageTypes: z.array(ImageTypeSchema).exactOptional(),
        sortBy: z.array(ItemSortBySchema).exactOptional(),
        isPlayed: z.boolean().exactOptional(),
        genres: z.array(z.string()).exactOptional(),
        officialRatings: z.array(z.string()).exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        years: z.array(z.int32()).exactOptional(),
        enableUserData: z.boolean().exactOptional(),
        imageTypeLimit: z.int32().exactOptional(),
        enableImageTypes: z.array(ImageTypeSchema).exactOptional(),
        person: z.string().exactOptional(),
        personIds: z.array(z.uuid()).exactOptional(),
        personTypes: z.array(z.string()).exactOptional(),
        studios: z.array(z.string()).exactOptional(),
        artists: z.array(z.string()).exactOptional(),
        excludeArtistIds: z.array(z.uuid()).exactOptional(),
        artistIds: z.array(z.uuid()).exactOptional(),
        albumArtistIds: z.array(z.uuid()).exactOptional(),
        contributingArtistIds: z.array(z.uuid()).exactOptional(),
        albums: z.array(z.string()).exactOptional(),
        albumIds: z.array(z.uuid()).exactOptional(),
        ids: z.array(z.uuid()).exactOptional(),
        videoTypes: z.array(VideoTypeSchema).exactOptional(),
        minOfficialRating: z.string().exactOptional(),
        isLocked: z.boolean().exactOptional(),
        isPlaceHolder: z.boolean().exactOptional(),
        hasOfficialRating: z.boolean().exactOptional(),
        collapseBoxSetItems: z.boolean().exactOptional(),
        minWidth: z.int32().exactOptional(),
        minHeight: z.int32().exactOptional(),
        maxWidth: z.int32().exactOptional(),
        maxHeight: z.int32().exactOptional(),
        is3D: z.boolean().exactOptional(),
        seriesStatus: z.array(SeriesStatusSchema).exactOptional(),
        nameStartsWithOrGreater: z.string().exactOptional(),
        nameStartsWith: z.string().exactOptional(),
        nameLessThan: z.string().exactOptional(),
        studioIds: z.array(z.uuid()).exactOptional(),
        genreIds: z.array(z.uuid()).exactOptional(),
        audioLanguages: z.array(z.string()).exactOptional(),
        subtitleLanguages: z.array(z.string()).exactOptional(),
        enableTotalRecordCount: z.boolean().default(true).exactOptional(),
        enableImages: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItems: t.procedure
    .input(z.object({ ids: z.array(z.uuid()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemId: t.procedure
    .input(z.object({ userId: z.uuid().exactOptional(), itemId: z.uuid() }))
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemId: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        body: BaseItemDtoSchema.meta({
          description:
            'This is strictly used as a data transfer object from the api layer.\nThis holds information about a BaseItem in a format that is convenient for the client.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemId: t.procedure.input(z.object({ itemId: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postItemsItemIdContentType: t.procedure
    .input(z.object({ itemId: z.uuid(), contentType: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdMetadataEditor: t.procedure
    .input(z.object({ itemId: z.uuid() }))
    .output(MetadataEditorInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdAncestors: t.procedure
    .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
    .output(z.array(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdCollections: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        userId: z.uuid().exactOptional(),
        startIndex: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdDownload: t.procedure.input(z.object({ itemId: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getItemsItemIdFile: t.procedure.input(z.object({ itemId: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getItemsItemIdSimilar: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        excludeArtistIds: z.array(z.uuid()).exactOptional(),
        userId: z.uuid().exactOptional(),
        limit: z.int32().exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdThemeMedia: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        userId: z.uuid().exactOptional(),
        inheritFromParent: z.boolean().default(false).exactOptional(),
        sortBy: z.array(ItemSortBySchema).exactOptional(),
        sortOrder: z.array(SortOrderSchema).exactOptional(),
      }),
    )
    .output(AllThemeMediaResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdThemeSongs: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        userId: z.uuid().exactOptional(),
        inheritFromParent: z.boolean().default(false).exactOptional(),
        sortBy: z.array(ItemSortBySchema).exactOptional(),
        sortOrder: z.array(SortOrderSchema).exactOptional(),
      }),
    )
    .output(ThemeMediaResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdThemeVideos: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        userId: z.uuid().exactOptional(),
        inheritFromParent: z.boolean().default(false).exactOptional(),
        sortBy: z.array(ItemSortBySchema).exactOptional(),
        sortOrder: z.array(SortOrderSchema).exactOptional(),
      }),
    )
    .output(ThemeMediaResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsCounts: t.procedure
    .input(z.object({ userId: z.uuid().exactOptional(), isFavorite: z.boolean().exactOptional() }))
    .output(ItemCountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdPlaybackInfo: t.procedure
    .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
    .output(PlaybackInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdPlaybackInfo: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        userId: z.uuid().exactOptional(),
        maxStreamingBitrate: z.int32().exactOptional(),
        startTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        audioStreamIndex: z.int32().exactOptional(),
        subtitleStreamIndex: z.int32().exactOptional(),
        maxAudioChannels: z.int32().exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        liveStreamId: z.string().exactOptional(),
        autoOpenLiveStream: z.boolean().exactOptional(),
        enableDirectPlay: z.boolean().exactOptional(),
        enableDirectStream: z.boolean().exactOptional(),
        enableTranscoding: z.boolean().exactOptional(),
        allowVideoStreamCopy: z.boolean().exactOptional(),
        allowAudioStreamCopy: z.boolean().exactOptional(),
        body: PlaybackInfoDtoSchema.meta({ description: 'Playback info dto.' }),
      }),
    )
    .output(PlaybackInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdRemoteImages: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        type: ImageTypeSchema.exactOptional(),
        startIndex: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        providerName: z.string().exactOptional(),
        includeAllLanguages: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(RemoteImageResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdRemoteImagesDownload: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        type: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageUrl: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdRemoteImagesProviders: t.procedure
    .input(z.object({ itemId: z.uuid() }))
    .output(z.array(ImageProviderInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdRemoteSearchSubtitlesLanguage: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        language: z.string(),
        isPerfectMatch: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(RemoteSubtitleInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdRemoteSearchSubtitlesSubtitleId: t.procedure
    .input(z.object({ itemId: z.uuid(), subtitleId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsSuggestions: t.procedure
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        mediaType: z.array(MediaTypeSchema).exactOptional(),
        type: z.array(BaseItemKindSchema).exactOptional(),
        startIndex: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        enableTotalRecordCount: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdIntros: t.procedure
    .input(z.object({ userId: z.uuid().exactOptional(), itemId: z.uuid() }))
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdLocalTrailers: t.procedure
    .input(z.object({ userId: z.uuid().exactOptional(), itemId: z.uuid() }))
    .output(z.array(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdSpecialFeatures: t.procedure
    .input(z.object({ userId: z.uuid().exactOptional(), itemId: z.uuid() }))
    .output(z.array(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsLatest: t.procedure
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        parentId: z.uuid().exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
        includeItemTypes: z.array(BaseItemKindSchema).exactOptional(),
        isPlayed: z.boolean().exactOptional(),
        enableImages: z.boolean().exactOptional(),
        imageTypeLimit: z.int32().exactOptional(),
        enableImageTypes: z.array(ImageTypeSchema).exactOptional(),
        enableUserData: z.boolean().exactOptional(),
        limit: z.int32().default(20).exactOptional(),
        groupItems: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsRoot: t.procedure
    .input(z.object({ userId: z.uuid().exactOptional() }))
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
