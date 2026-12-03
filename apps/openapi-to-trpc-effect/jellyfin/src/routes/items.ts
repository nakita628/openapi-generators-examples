import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          parentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          includeItemTypes: Schema.optionalKey(Schema.Array(BaseItemKindSchema)),
          mediaTypes: Schema.optionalKey(Schema.Array(MediaTypeSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueryFiltersLegacySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsFilters2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          parentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          includeItemTypes: Schema.optionalKey(Schema.Array(BaseItemKindSchema)),
          isAiring: Schema.optionalKey(Schema.Boolean),
          isMovie: Schema.optionalKey(Schema.Boolean),
          isSports: Schema.optionalKey(Schema.Boolean),
          isKids: Schema.optionalKey(Schema.Boolean),
          isNews: Schema.optionalKey(Schema.Boolean),
          isSeries: Schema.optionalKey(Schema.Boolean),
          recursive: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueryFiltersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ImageInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImagesImageType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          imageType: ImageTypeSchema.annotate({ description: 'Enum ImageType.' }),
          maxWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          quality: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fillWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fillHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tag: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(ImageFormatSchema),
          percentPlayed: Schema.optionalKey(Schema.Number),
          unplayedCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          blur: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          backgroundColor: Schema.optionalKey(Schema.String),
          foregroundLayer: Schema.optionalKey(Schema.String),
          imageIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdImagesImageType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          imageType: ImageTypeSchema.annotate({ description: 'Enum ImageType.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemIdImagesImageType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          imageType: ImageTypeSchema.annotate({ description: 'Enum ImageType.' }),
          imageIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headItemsItemIdImagesImageType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          imageType: ImageTypeSchema.annotate({ description: 'Enum ImageType.' }),
          maxWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          quality: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fillWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fillHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tag: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(ImageFormatSchema),
          percentPlayed: Schema.optionalKey(Schema.Number),
          unplayedCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          blur: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          backgroundColor: Schema.optionalKey(Schema.String),
          foregroundLayer: Schema.optionalKey(Schema.String),
          imageIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          imageType: ImageTypeSchema.annotate({ description: 'Enum ImageType.' }),
          imageIndex: Schema.Number.check(Schema.isInt32()),
          maxWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          quality: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fillWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fillHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tag: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(ImageFormatSchema),
          percentPlayed: Schema.optionalKey(Schema.Number),
          unplayedCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          blur: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          backgroundColor: Schema.optionalKey(Schema.String),
          foregroundLayer: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          imageType: ImageTypeSchema.annotate({ description: 'Enum ImageType.' }),
          imageIndex: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          imageType: ImageTypeSchema.annotate({ description: 'Enum ImageType.' }),
          imageIndex: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          imageType: ImageTypeSchema.annotate({ description: 'Enum ImageType.' }),
          imageIndex: Schema.Number.check(Schema.isInt32()),
          maxWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          quality: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fillWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fillHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tag: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(ImageFormatSchema),
          percentPlayed: Schema.optionalKey(Schema.Number),
          unplayedCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          blur: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          backgroundColor: Schema.optionalKey(Schema.String),
          foregroundLayer: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            itemId: Schema.String.check(Schema.isUUID()),
            imageType: ImageTypeSchema.annotate({ description: 'Enum ImageType.' }),
            maxWidth: Schema.Number.check(Schema.isInt32()),
            maxHeight: Schema.Number.check(Schema.isInt32()),
            width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            quality: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            fillWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            fillHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            tag: Schema.String,
            format: ImageFormatSchema.annotate({ description: 'Enum ImageOutputFormat.' }),
            percentPlayed: Schema.Number,
            unplayedCount: Schema.Number.check(Schema.isInt32()),
            blur: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            backgroundColor: Schema.optionalKey(Schema.String),
            foregroundLayer: Schema.optionalKey(Schema.String),
            imageIndex: Schema.Number.check(Schema.isInt32()),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  headItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            itemId: Schema.String.check(Schema.isUUID()),
            imageType: ImageTypeSchema.annotate({ description: 'Enum ImageType.' }),
            maxWidth: Schema.Number.check(Schema.isInt32()),
            maxHeight: Schema.Number.check(Schema.isInt32()),
            width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            quality: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            fillWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            fillHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            tag: Schema.String,
            format: ImageFormatSchema.annotate({ description: 'Enum ImageOutputFormat.' }),
            percentPlayed: Schema.Number,
            unplayedCount: Schema.Number.check(Schema.isInt32()),
            blur: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            backgroundColor: Schema.optionalKey(Schema.String),
            foregroundLayer: Schema.optionalKey(Schema.String),
            imageIndex: Schema.Number.check(Schema.isInt32()),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postItemsItemIdImagesImageTypeImageIndexIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          imageType: ImageTypeSchema.annotate({ description: 'Enum ImageType.' }),
          imageIndex: Schema.Number.check(Schema.isInt32()),
          newIndex: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdInstantMix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fields: Schema.optionalKey(Schema.Array(ItemFieldsSchema)),
          enableImages: Schema.optionalKey(Schema.Boolean),
          enableUserData: Schema.optionalKey(Schema.Boolean),
          imageTypeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          enableImageTypes: Schema.optionalKey(Schema.Array(ImageTypeSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdExternalIdInfos: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExternalIdInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchApplyItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          replaceAllImages: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          body: RemoteSearchResultSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchBook: t.procedure
    .input(Schema.toStandardSchemaV1(BookInfoRemoteSearchQuerySchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(RemoteSearchResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchBoxSet: t.procedure
    .input(Schema.toStandardSchemaV1(BoxSetInfoRemoteSearchQuerySchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(RemoteSearchResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchMovie: t.procedure
    .input(Schema.toStandardSchemaV1(MovieInfoRemoteSearchQuerySchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(RemoteSearchResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchMusicAlbum: t.procedure
    .input(Schema.toStandardSchemaV1(AlbumInfoRemoteSearchQuerySchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(RemoteSearchResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchMusicArtist: t.procedure
    .input(Schema.toStandardSchemaV1(ArtistInfoRemoteSearchQuerySchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(RemoteSearchResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchMusicVideo: t.procedure
    .input(Schema.toStandardSchemaV1(MusicVideoInfoRemoteSearchQuerySchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(RemoteSearchResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchPerson: t.procedure
    .input(Schema.toStandardSchemaV1(PersonLookupInfoRemoteSearchQuerySchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(RemoteSearchResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchSeries: t.procedure
    .input(Schema.toStandardSchemaV1(SeriesInfoRemoteSearchQuerySchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(RemoteSearchResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchTrailer: t.procedure
    .input(Schema.toStandardSchemaV1(TrailerInfoRemoteSearchQuerySchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(RemoteSearchResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdRefresh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          metadataRefreshMode: MetadataRefreshModeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('None')),
          ),
          imageRefreshMode: MetadataRefreshModeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('None')),
          ),
          replaceAllMetadata: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          replaceAllImages: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          regenerateTrickplay: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          maxOfficialRating: Schema.optionalKey(Schema.String),
          hasThemeSong: Schema.optionalKey(Schema.Boolean),
          hasThemeVideo: Schema.optionalKey(Schema.Boolean),
          hasSubtitles: Schema.optionalKey(Schema.Boolean),
          hasSpecialFeature: Schema.optionalKey(Schema.Boolean),
          hasTrailer: Schema.optionalKey(Schema.Boolean),
          adjacentTo: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          indexNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          parentIndexNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          hasParentalRating: Schema.optionalKey(Schema.Boolean),
          isHd: Schema.optionalKey(Schema.Boolean),
          is4K: Schema.optionalKey(Schema.Boolean),
          locationTypes: Schema.optionalKey(Schema.Array(LocationTypeSchema)),
          excludeLocationTypes: Schema.optionalKey(Schema.Array(LocationTypeSchema)),
          isMissing: Schema.optionalKey(Schema.Boolean),
          isUnaired: Schema.optionalKey(Schema.Boolean),
          minCommunityRating: Schema.optionalKey(Schema.Number),
          minCriticRating: Schema.optionalKey(Schema.Number),
          minPremiereDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          minDateLastSaved: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          minDateLastSavedForUser: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          maxPremiereDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          hasOverview: Schema.optionalKey(Schema.Boolean),
          hasImdbId: Schema.optionalKey(Schema.Boolean),
          hasTmdbId: Schema.optionalKey(Schema.Boolean),
          hasTvdbId: Schema.optionalKey(Schema.Boolean),
          isMovie: Schema.optionalKey(Schema.Boolean),
          isSeries: Schema.optionalKey(Schema.Boolean),
          isNews: Schema.optionalKey(Schema.Boolean),
          isKids: Schema.optionalKey(Schema.Boolean),
          isSports: Schema.optionalKey(Schema.Boolean),
          excludeItemIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          recursive: Schema.optionalKey(Schema.Boolean),
          searchTerm: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.Array(SortOrderSchema)),
          parentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          fields: Schema.optionalKey(Schema.Array(ItemFieldsSchema)),
          excludeItemTypes: Schema.optionalKey(Schema.Array(BaseItemKindSchema)),
          includeItemTypes: Schema.optionalKey(Schema.Array(BaseItemKindSchema)),
          filters: Schema.optionalKey(Schema.Array(ItemFilterSchema)),
          isFavorite: Schema.optionalKey(Schema.Boolean),
          mediaTypes: Schema.optionalKey(Schema.Array(MediaTypeSchema)),
          imageTypes: Schema.optionalKey(Schema.Array(ImageTypeSchema)),
          sortBy: Schema.optionalKey(Schema.Array(ItemSortBySchema)),
          isPlayed: Schema.optionalKey(Schema.Boolean),
          genres: Schema.optionalKey(Schema.Array(Schema.String)),
          officialRatings: Schema.optionalKey(Schema.Array(Schema.String)),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          years: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          enableUserData: Schema.optionalKey(Schema.Boolean),
          imageTypeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          enableImageTypes: Schema.optionalKey(Schema.Array(ImageTypeSchema)),
          person: Schema.optionalKey(Schema.String),
          personIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          personTypes: Schema.optionalKey(Schema.Array(Schema.String)),
          studios: Schema.optionalKey(Schema.Array(Schema.String)),
          artists: Schema.optionalKey(Schema.Array(Schema.String)),
          excludeArtistIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          artistIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          albumArtistIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          contributingArtistIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          albums: Schema.optionalKey(Schema.Array(Schema.String)),
          albumIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          ids: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          videoTypes: Schema.optionalKey(Schema.Array(VideoTypeSchema)),
          minOfficialRating: Schema.optionalKey(Schema.String),
          isLocked: Schema.optionalKey(Schema.Boolean),
          isPlaceHolder: Schema.optionalKey(Schema.Boolean),
          hasOfficialRating: Schema.optionalKey(Schema.Boolean),
          collapseBoxSetItems: Schema.optionalKey(Schema.Boolean),
          minWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          is3D: Schema.optionalKey(Schema.Boolean),
          seriesStatus: Schema.optionalKey(Schema.Array(SeriesStatusSchema)),
          nameStartsWithOrGreater: Schema.optionalKey(Schema.String),
          nameStartsWith: Schema.optionalKey(Schema.String),
          nameLessThan: Schema.optionalKey(Schema.String),
          studioIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          genreIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          audioLanguages: Schema.optionalKey(Schema.Array(Schema.String)),
          subtitleLanguages: Schema.optionalKey(Schema.Array(Schema.String)),
          enableTotalRecordCount: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          enableImages: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          itemId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          body: BaseItemDtoSchema.annotate({
            description:
              'This is strictly used as a data transfer object from the api layer.\nThis holds information about a BaseItem in a format that is convenient for the client.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdContentType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          contentType: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdMetadataEditor: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(MetadataEditorInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdAncestors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BaseItemDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fields: Schema.optionalKey(Schema.Array(ItemFieldsSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdSimilar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          excludeArtistIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fields: Schema.optionalKey(Schema.Array(ItemFieldsSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdThemeMedia: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          inheritFromParent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sortBy: Schema.optionalKey(Schema.Array(ItemSortBySchema)),
          sortOrder: Schema.optionalKey(Schema.Array(SortOrderSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AllThemeMediaResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdThemeSongs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          inheritFromParent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sortBy: Schema.optionalKey(Schema.Array(ItemSortBySchema)),
          sortOrder: Schema.optionalKey(Schema.Array(SortOrderSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThemeMediaResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdThemeVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          inheritFromParent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sortBy: Schema.optionalKey(Schema.Array(ItemSortBySchema)),
          sortOrder: Schema.optionalKey(Schema.Array(SortOrderSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThemeMediaResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsCounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          isFavorite: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItemCountsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdPlaybackInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlaybackInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdPlaybackInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          maxStreamingBitrate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          startTimeTicks: Schema.optionalKey(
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
          audioStreamIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          subtitleStreamIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxAudioChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          mediaSourceId: Schema.optionalKey(Schema.String),
          liveStreamId: Schema.optionalKey(Schema.String),
          autoOpenLiveStream: Schema.optionalKey(Schema.Boolean),
          enableDirectPlay: Schema.optionalKey(Schema.Boolean),
          enableDirectStream: Schema.optionalKey(Schema.Boolean),
          enableTranscoding: Schema.optionalKey(Schema.Boolean),
          allowVideoStreamCopy: Schema.optionalKey(Schema.Boolean),
          allowAudioStreamCopy: Schema.optionalKey(Schema.Boolean),
          body: PlaybackInfoDtoSchema.annotate({ description: 'Playback info dto.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlaybackInfoResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdRemoteImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          type: Schema.optionalKey(ImageTypeSchema),
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          providerName: Schema.optionalKey(Schema.String),
          includeAllLanguages: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoteImageResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdRemoteImagesDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          type: ImageTypeSchema.annotate({ description: 'Enum ImageType.' }),
          imageUrl: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdRemoteImagesProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ImageProviderInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdRemoteSearchSubtitlesLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          language: Schema.String,
          isPerfectMatch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RemoteSubtitleInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdRemoteSearchSubtitlesSubtitleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()), subtitleId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsSuggestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          mediaType: Schema.optionalKey(Schema.Array(MediaTypeSchema)),
          type: Schema.optionalKey(Schema.Array(BaseItemKindSchema)),
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          enableTotalRecordCount: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdIntros: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          itemId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdLocalTrailers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          itemId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BaseItemDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdSpecialFeatures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          itemId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BaseItemDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          parentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          fields: Schema.optionalKey(Schema.Array(ItemFieldsSchema)),
          includeItemTypes: Schema.optionalKey(Schema.Array(BaseItemKindSchema)),
          isPlayed: Schema.optionalKey(Schema.Boolean),
          enableImages: Schema.optionalKey(Schema.Boolean),
          imageTypeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          enableImageTypes: Schema.optionalKey(Schema.Array(ImageTypeSchema)),
          enableUserData: Schema.optionalKey(Schema.Boolean),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          groupItems: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BaseItemDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsRoot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
