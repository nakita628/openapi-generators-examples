import { os } from '@orpc/server'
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

export const getItemsFilters = os
  .route({
    method: 'GET',
    path: '/Items/Filters',
    tags: ['Filter'],
    summary: 'Gets legacy query filters.',
    successDescription: 'Legacy filters retrieved.',
  })
  .input(
    z.object({
      userId: z.uuid().exactOptional(),
      parentId: z.uuid().exactOptional(),
      includeItemTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BaseItemKindSchema),
        )
        .exactOptional(),
      mediaTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MediaTypeSchema),
        )
        .exactOptional(),
    }),
  )
  .output(QueryFiltersLegacySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsFilters2 = os
  .route({
    method: 'GET',
    path: '/Items/Filters2',
    tags: ['Filter'],
    summary: 'Gets query filters.',
    successDescription: 'Filters retrieved.',
  })
  .input(
    z.object({
      userId: z.uuid().exactOptional(),
      parentId: z.uuid().exactOptional(),
      includeItemTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BaseItemKindSchema),
        )
        .exactOptional(),
      isAiring: z.stringbool().exactOptional(),
      isMovie: z.stringbool().exactOptional(),
      isSports: z.stringbool().exactOptional(),
      isKids: z.stringbool().exactOptional(),
      isNews: z.stringbool().exactOptional(),
      isSeries: z.stringbool().exactOptional(),
      recursive: z.stringbool().exactOptional(),
    }),
  )
  .output(QueryFiltersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdImages = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/Images',
    tags: ['Image'],
    summary: 'Get item image infos.',
    successDescription: 'Item images returned.',
  })
  .input(z.object({ itemId: z.uuid() }))
  .output(z.array(ImageInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdImagesImageType = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/Images/{imageType}',
    tags: ['Image'],
    summary: "Gets the item's image.",
    successDescription: 'Image stream returned.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
      maxWidth: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      maxHeight: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      width: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      height: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      quality: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      fillWidth: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      fillHeight: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      tag: z.string().exactOptional(),
      format: ImageFormatSchema.exactOptional(),
      percentPlayed: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      unplayedCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      blur: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      backgroundColor: z.string().exactOptional(),
      foregroundLayer: z.string().exactOptional(),
      imageIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsItemIdImagesImageType = os
  .route({
    method: 'POST',
    path: '/Items/{itemId}/Images/{imageType}',
    tags: ['Image'],
    summary: 'Set item image.',
    successStatus: 204,
    successDescription: 'Image saved.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteItemsItemIdImagesImageType = os
  .route({
    method: 'DELETE',
    path: '/Items/{itemId}/Images/{imageType}',
    tags: ['Image'],
    summary: "Delete an item's image.",
    successStatus: 204,
    successDescription: 'Image deleted.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
      imageIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdImagesImageTypeImageIndex = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/Images/{imageType}/{imageIndex}',
    tags: ['Image'],
    summary: "Gets the item's image.",
    successDescription: 'Image stream returned.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
      imageIndex: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      maxWidth: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      maxHeight: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      width: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      height: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      quality: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      fillWidth: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      fillHeight: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      tag: z.string().exactOptional(),
      format: ImageFormatSchema.exactOptional(),
      percentPlayed: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      unplayedCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      blur: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      backgroundColor: z.string().exactOptional(),
      foregroundLayer: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsItemIdImagesImageTypeImageIndex = os
  .route({
    method: 'POST',
    path: '/Items/{itemId}/Images/{imageType}/{imageIndex}',
    tags: ['Image'],
    summary: 'Set item image.',
    successStatus: 204,
    successDescription: 'Image saved.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
      imageIndex: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteItemsItemIdImagesImageTypeImageIndex = os
  .route({
    method: 'DELETE',
    path: '/Items/{itemId}/Images/{imageType}/{imageIndex}',
    tags: ['Image'],
    summary: "Delete an item's image.",
    successStatus: 204,
    successDescription: 'Image deleted.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
      imageIndex: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount =
  os
    .route({
      method: 'GET',
      path: '/Items/{itemId}/Images/{imageType}/{imageIndex}/{tag}/{format}/{maxWidth}/{maxHeight}/{percentPlayed}/{unplayedCount}',
      tags: ['Image'],
      summary: "Gets the item's image.",
      successDescription: 'Image stream returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        maxWidth: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        maxHeight: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        tag: z.string(),
        format: ImageFormatSchema.meta({ description: 'Enum ImageOutputFormat.' }),
        percentPlayed: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        unplayedCount: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        imageIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsItemIdImagesImageTypeImageIndexIndex = os
  .route({
    method: 'POST',
    path: '/Items/{itemId}/Images/{imageType}/{imageIndex}/Index',
    tags: ['Image'],
    summary: 'Updates the index for an item image.',
    successStatus: 204,
    successDescription: 'Image index updated.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
      imageIndex: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      newIndex: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdInstantMix = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/InstantMix',
    tags: ['InstantMix'],
    summary: 'Creates an instant playlist based on a given item.',
    successDescription: 'Instant playlist returned.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      userId: z.uuid().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
      enableImages: z.stringbool().exactOptional(),
      enableUserData: z.stringbool().exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ImageTypeSchema),
        )
        .exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdExternalIdInfos = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/ExternalIdInfos',
    tags: ['ItemLookup'],
    summary: "Get the item's external id info.",
    successDescription: 'External id info retrieved.',
  })
  .input(z.object({ itemId: z.uuid() }))
  .output(z.array(ExternalIdInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsRemoteSearchApplyItemId = os
  .route({
    method: 'POST',
    path: '/Items/RemoteSearch/Apply/{itemId}',
    tags: ['ItemLookup'],
    summary: 'Applies search criteria to an item and refreshes metadata.',
    successStatus: 204,
    successDescription: 'Item metadata refreshed.',
  })
  .input(
    z.object({ itemId: z.uuid(), replaceAllImages: z.stringbool().default(true).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsRemoteSearchBook = os
  .route({
    method: 'POST',
    path: '/Items/RemoteSearch/Book',
    tags: ['ItemLookup'],
    summary: 'Get book remote search.',
    successDescription: 'Book remote search executed.',
  })
  .input(BookInfoRemoteSearchQuerySchema)
  .output(z.array(RemoteSearchResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsRemoteSearchBoxSet = os
  .route({
    method: 'POST',
    path: '/Items/RemoteSearch/BoxSet',
    tags: ['ItemLookup'],
    summary: 'Get box set remote search.',
    successDescription: 'Box set remote search executed.',
  })
  .input(BoxSetInfoRemoteSearchQuerySchema)
  .output(z.array(RemoteSearchResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsRemoteSearchMovie = os
  .route({
    method: 'POST',
    path: '/Items/RemoteSearch/Movie',
    tags: ['ItemLookup'],
    summary: 'Get movie remote search.',
    successDescription: 'Movie remote search executed.',
  })
  .input(MovieInfoRemoteSearchQuerySchema)
  .output(z.array(RemoteSearchResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsRemoteSearchMusicAlbum = os
  .route({
    method: 'POST',
    path: '/Items/RemoteSearch/MusicAlbum',
    tags: ['ItemLookup'],
    summary: 'Get music album remote search.',
    successDescription: 'Music album remote search executed.',
  })
  .input(AlbumInfoRemoteSearchQuerySchema)
  .output(z.array(RemoteSearchResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsRemoteSearchMusicArtist = os
  .route({
    method: 'POST',
    path: '/Items/RemoteSearch/MusicArtist',
    tags: ['ItemLookup'],
    summary: 'Get music artist remote search.',
    successDescription: 'Music artist remote search executed.',
  })
  .input(ArtistInfoRemoteSearchQuerySchema)
  .output(z.array(RemoteSearchResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsRemoteSearchMusicVideo = os
  .route({
    method: 'POST',
    path: '/Items/RemoteSearch/MusicVideo',
    tags: ['ItemLookup'],
    summary: 'Get music video remote search.',
    successDescription: 'Music video remote search executed.',
  })
  .input(MusicVideoInfoRemoteSearchQuerySchema)
  .output(z.array(RemoteSearchResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsRemoteSearchPerson = os
  .route({
    method: 'POST',
    path: '/Items/RemoteSearch/Person',
    tags: ['ItemLookup'],
    summary: 'Get person remote search.',
    successDescription: 'Person remote search executed.',
  })
  .input(PersonLookupInfoRemoteSearchQuerySchema)
  .output(z.array(RemoteSearchResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsRemoteSearchSeries = os
  .route({
    method: 'POST',
    path: '/Items/RemoteSearch/Series',
    tags: ['ItemLookup'],
    summary: 'Get series remote search.',
    successDescription: 'Series remote search executed.',
  })
  .input(SeriesInfoRemoteSearchQuerySchema)
  .output(z.array(RemoteSearchResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsRemoteSearchTrailer = os
  .route({
    method: 'POST',
    path: '/Items/RemoteSearch/Trailer',
    tags: ['ItemLookup'],
    summary: 'Get trailer remote search.',
    successDescription: 'Trailer remote search executed.',
  })
  .input(TrailerInfoRemoteSearchQuerySchema)
  .output(z.array(RemoteSearchResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsItemIdRefresh = os
  .route({
    method: 'POST',
    path: '/Items/{itemId}/Refresh',
    tags: ['Library'],
    summary: 'Refreshes metadata for an item.',
    successStatus: 204,
    successDescription: 'Item metadata refresh queued.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      metadataRefreshMode: MetadataRefreshModeSchema.default('None').exactOptional(),
      imageRefreshMode: MetadataRefreshModeSchema.default('None').exactOptional(),
      replaceAllMetadata: z.stringbool().default(false).exactOptional(),
      replaceAllImages: z.stringbool().default(false).exactOptional(),
      regenerateTrickplay: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItems = os
  .route({
    method: 'GET',
    path: '/Items',
    tags: ['Library'],
    summary: 'Gets items based on a query.',
  })
  .input(
    z.object({
      userId: z.uuid().exactOptional(),
      maxOfficialRating: z.string().exactOptional(),
      hasThemeSong: z.stringbool().exactOptional(),
      hasThemeVideo: z.stringbool().exactOptional(),
      hasSubtitles: z.stringbool().exactOptional(),
      hasSpecialFeature: z.stringbool().exactOptional(),
      hasTrailer: z.stringbool().exactOptional(),
      adjacentTo: z.uuid().exactOptional(),
      indexNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      parentIndexNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      hasParentalRating: z.stringbool().exactOptional(),
      isHd: z.stringbool().exactOptional(),
      is4K: z.stringbool().exactOptional(),
      locationTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(LocationTypeSchema),
        )
        .exactOptional(),
      excludeLocationTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(LocationTypeSchema),
        )
        .exactOptional(),
      isMissing: z.stringbool().exactOptional(),
      isUnaired: z.stringbool().exactOptional(),
      minCommunityRating: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      minCriticRating: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      minPremiereDate: z.iso.datetime({ offset: true }).exactOptional(),
      minDateLastSaved: z.iso.datetime({ offset: true }).exactOptional(),
      minDateLastSavedForUser: z.iso.datetime({ offset: true }).exactOptional(),
      maxPremiereDate: z.iso.datetime({ offset: true }).exactOptional(),
      hasOverview: z.stringbool().exactOptional(),
      hasImdbId: z.stringbool().exactOptional(),
      hasTmdbId: z.stringbool().exactOptional(),
      hasTvdbId: z.stringbool().exactOptional(),
      isMovie: z.stringbool().exactOptional(),
      isSeries: z.stringbool().exactOptional(),
      isNews: z.stringbool().exactOptional(),
      isKids: z.stringbool().exactOptional(),
      isSports: z.stringbool().exactOptional(),
      excludeItemIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      recursive: z.stringbool().exactOptional(),
      searchTerm: z.string().exactOptional(),
      sortOrder: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SortOrderSchema),
        )
        .exactOptional(),
      parentId: z.uuid().exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
      excludeItemTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BaseItemKindSchema),
        )
        .exactOptional(),
      includeItemTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BaseItemKindSchema),
        )
        .exactOptional(),
      filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFilterSchema),
        )
        .exactOptional(),
      isFavorite: z.stringbool().exactOptional(),
      mediaTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MediaTypeSchema),
        )
        .exactOptional(),
      imageTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ImageTypeSchema),
        )
        .exactOptional(),
      sortBy: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemSortBySchema),
        )
        .exactOptional(),
      isPlayed: z.stringbool().exactOptional(),
      genres: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      officialRatings: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      years: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      enableUserData: z.stringbool().exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ImageTypeSchema),
        )
        .exactOptional(),
      person: z.string().exactOptional(),
      personIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      personTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      studios: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      artists: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      excludeArtistIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      artistIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      albumArtistIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      contributingArtistIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      albums: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      albumIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      videoTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(VideoTypeSchema),
        )
        .exactOptional(),
      minOfficialRating: z.string().exactOptional(),
      isLocked: z.stringbool().exactOptional(),
      isPlaceHolder: z.stringbool().exactOptional(),
      hasOfficialRating: z.stringbool().exactOptional(),
      collapseBoxSetItems: z.stringbool().exactOptional(),
      minWidth: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      minHeight: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      maxWidth: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      maxHeight: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      is3D: z.stringbool().exactOptional(),
      seriesStatus: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SeriesStatusSchema),
        )
        .exactOptional(),
      nameStartsWithOrGreater: z.string().exactOptional(),
      nameStartsWith: z.string().exactOptional(),
      nameLessThan: z.string().exactOptional(),
      studioIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      genreIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      audioLanguages: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      subtitleLanguages: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
      enableImages: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteItems = os
  .route({
    method: 'DELETE',
    path: '/Items',
    tags: ['Library'],
    summary: 'Deletes items from the library and filesystem.',
    successStatus: 204,
    successDescription: 'Items deleted.',
  })
  .input(
    z.object({
      ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemId = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}',
    tags: ['Library'],
    summary: "Gets an item from a user's library.",
    successDescription: 'Item returned.',
  })
  .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
  .output(BaseItemDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsItemId = os
  .route({
    method: 'POST',
    path: '/Items/{itemId}',
    tags: ['ItemUpdate'],
    summary: 'Updates an item.',
    successStatus: 204,
    successDescription: 'Item updated.',
  })
  .input(z.object({ itemId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteItemsItemId = os
  .route({
    method: 'DELETE',
    path: '/Items/{itemId}',
    tags: ['Library'],
    summary: 'Deletes an item from the library and filesystem.',
    successStatus: 204,
    successDescription: 'Item deleted.',
  })
  .input(z.object({ itemId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsItemIdContentType = os
  .route({
    method: 'POST',
    path: '/Items/{itemId}/ContentType',
    tags: ['ItemUpdate'],
    summary: "Updates an item's content type.",
    successStatus: 204,
    successDescription: 'Item content type updated.',
  })
  .input(z.object({ itemId: z.uuid(), contentType: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdMetadataEditor = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/MetadataEditor',
    tags: ['ItemUpdate'],
    summary: 'Gets metadata editor info for an item.',
    successDescription: 'Item metadata editor returned.',
  })
  .input(z.object({ itemId: z.uuid() }))
  .output(MetadataEditorInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdAncestors = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/Ancestors',
    tags: ['Library'],
    summary: 'Gets all parents of an item.',
    successDescription: 'Item parents returned.',
  })
  .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
  .output(z.array(BaseItemDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdCollections = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/Collections',
    tags: ['Library'],
    summary: 'Gets the collections that include the specified item.',
    successDescription: 'Collections returned.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      userId: z.uuid().exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdDownload = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/Download',
    tags: ['Library'],
    summary: 'Downloads item media.',
    successDescription: 'Media downloaded.',
  })
  .input(z.object({ itemId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdFile = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/File',
    tags: ['Library'],
    summary: 'Get the original file of an item.',
    successDescription: 'File stream returned.',
  })
  .input(z.object({ itemId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdSimilar = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/Similar',
    tags: ['Library'],
    summary: 'Gets similar items.',
    successDescription: 'Similar items returned.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      excludeArtistIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      userId: z.uuid().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdThemeMedia = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/ThemeMedia',
    tags: ['Library'],
    summary: 'Get theme songs and videos for an item.',
    successDescription: 'Theme songs and videos returned.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      userId: z.uuid().exactOptional(),
      inheritFromParent: z.stringbool().default(false).exactOptional(),
      sortBy: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemSortBySchema),
        )
        .exactOptional(),
      sortOrder: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SortOrderSchema),
        )
        .exactOptional(),
    }),
  )
  .output(AllThemeMediaResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdThemeSongs = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/ThemeSongs',
    tags: ['Library'],
    summary: 'Get theme songs for an item.',
    successDescription: 'Theme songs returned.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      userId: z.uuid().exactOptional(),
      inheritFromParent: z.stringbool().default(false).exactOptional(),
      sortBy: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemSortBySchema),
        )
        .exactOptional(),
      sortOrder: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SortOrderSchema),
        )
        .exactOptional(),
    }),
  )
  .output(ThemeMediaResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdThemeVideos = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/ThemeVideos',
    tags: ['Library'],
    summary: 'Get theme videos for an item.',
    successDescription: 'Theme videos returned.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      userId: z.uuid().exactOptional(),
      inheritFromParent: z.stringbool().default(false).exactOptional(),
      sortBy: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemSortBySchema),
        )
        .exactOptional(),
      sortOrder: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SortOrderSchema),
        )
        .exactOptional(),
    }),
  )
  .output(ThemeMediaResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsCounts = os
  .route({
    method: 'GET',
    path: '/Items/Counts',
    tags: ['Library'],
    summary: 'Get item counts.',
    successDescription: 'Item counts returned.',
  })
  .input(z.object({ userId: z.uuid().exactOptional(), isFavorite: z.stringbool().exactOptional() }))
  .output(ItemCountsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdPlaybackInfo = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/PlaybackInfo',
    tags: ['MediaInfo'],
    summary: 'Gets live playback media info for an item.',
    successDescription: 'Playback info returned.',
  })
  .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
  .output(PlaybackInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsItemIdPlaybackInfo = os
  .route({
    method: 'POST',
    path: '/Items/{itemId}/PlaybackInfo',
    tags: ['MediaInfo'],
    summary: 'Gets live playback media info for an item.',
    description:
      'For backwards compatibility parameters can be sent via Query or Body, with Query having higher precedence.\nQuery parameters are obsolete.',
    successDescription: 'Playback info returned.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      userId: z.uuid().exactOptional(),
      maxStreamingBitrate: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      startTimeTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      audioStreamIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      subtitleStreamIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      maxAudioChannels: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      mediaSourceId: z.string().exactOptional(),
      liveStreamId: z.string().exactOptional(),
      autoOpenLiveStream: z.stringbool().exactOptional(),
      enableDirectPlay: z.stringbool().exactOptional(),
      enableDirectStream: z.stringbool().exactOptional(),
      enableTranscoding: z.stringbool().exactOptional(),
      allowVideoStreamCopy: z.stringbool().exactOptional(),
      allowAudioStreamCopy: z.stringbool().exactOptional(),
    }),
  )
  .output(PlaybackInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdRemoteImages = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/RemoteImages',
    tags: ['RemoteImage'],
    summary: 'Gets available remote images for an item.',
    successDescription: 'Remote Images returned.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      type: ImageTypeSchema.exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      providerName: z.string().exactOptional(),
      includeAllLanguages: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(RemoteImageResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsItemIdRemoteImagesDownload = os
  .route({
    method: 'POST',
    path: '/Items/{itemId}/RemoteImages/Download',
    tags: ['RemoteImage'],
    summary: 'Downloads a remote image for an item.',
    successStatus: 204,
    successDescription: 'Remote image downloaded.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      type: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
      imageUrl: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdRemoteImagesProviders = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/RemoteImages/Providers',
    tags: ['RemoteImage'],
    summary: 'Gets available remote image providers for an item.',
    successDescription: 'Returned remote image providers.',
  })
  .input(z.object({ itemId: z.uuid() }))
  .output(z.array(ImageProviderInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdRemoteSearchSubtitlesLanguage = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/RemoteSearch/Subtitles/{language}',
    tags: ['Subtitle'],
    summary: 'Search remote subtitles.',
    successDescription: 'Subtitles retrieved.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      language: z.string(),
      isPerfectMatch: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(RemoteSubtitleInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsItemIdRemoteSearchSubtitlesSubtitleId = os
  .route({
    method: 'POST',
    path: '/Items/{itemId}/RemoteSearch/Subtitles/{subtitleId}',
    tags: ['Subtitle'],
    summary: 'Downloads a remote subtitle.',
    successStatus: 204,
    successDescription: 'Subtitle downloaded.',
  })
  .input(z.object({ itemId: z.uuid(), subtitleId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsSuggestions = os
  .route({
    method: 'GET',
    path: '/Items/Suggestions',
    tags: ['Suggestion'],
    summary: 'Gets suggestions.',
    successDescription: 'Suggestions returned.',
  })
  .input(
    z.object({
      userId: z.uuid().exactOptional(),
      mediaType: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MediaTypeSchema),
        )
        .exactOptional(),
      type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BaseItemKindSchema),
        )
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      enableTotalRecordCount: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdIntros = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/Intros',
    tags: ['Library'],
    summary: 'Gets intros to play before the main media item plays.',
    successDescription: 'Intros returned.',
  })
  .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdLocalTrailers = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/LocalTrailers',
    tags: ['Library'],
    summary: 'Gets local trailers for an item.',
    successDescription:
      "An Microsoft.AspNetCore.Mvc.OkResult containing the item's local trailers.",
  })
  .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
  .output(z.array(BaseItemDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdSpecialFeatures = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/SpecialFeatures',
    tags: ['Library'],
    summary: 'Gets special features for an item.',
    successDescription: 'Special features returned.',
  })
  .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
  .output(z.array(BaseItemDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsLatest = os
  .route({
    method: 'GET',
    path: '/Items/Latest',
    tags: ['Library'],
    summary: 'Gets latest media.',
    successDescription: 'Latest media returned.',
  })
  .input(
    z.object({
      userId: z.uuid().exactOptional(),
      parentId: z.uuid().exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
      includeItemTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BaseItemKindSchema),
        )
        .exactOptional(),
      isPlayed: z.stringbool().exactOptional(),
      enableImages: z.stringbool().exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ImageTypeSchema),
        )
        .exactOptional(),
      enableUserData: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      groupItems: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(z.array(BaseItemDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsRoot = os
  .route({
    method: 'GET',
    path: '/Items/Root',
    tags: ['Library'],
    summary: "Gets the root folder from a user's library.",
    successDescription: 'Root folder returned.',
  })
  .input(z.object({ userId: z.uuid().exactOptional() }))
  .output(BaseItemDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
