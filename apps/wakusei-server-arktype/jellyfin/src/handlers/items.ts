import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'userId?': type('string.uuid'),
      'parentId?': type('string.uuid'),
      'includeItemTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(BaseItemKindSchema).array(),
      ),
      'mediaTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(MediaTypeSchema).array(),
      ),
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
    type({
      'userId?': type('string.uuid'),
      'parentId?': type('string.uuid'),
      'includeItemTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(BaseItemKindSchema).array(),
      ),
      'isAiring?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isSports?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isKids?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isNews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  .input(type({ itemId: type('string.uuid') }))
  .output(type(ImageInfoSchema).array())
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
    type({
      itemId: type('string.uuid'),
      imageType: ImageTypeSchema.describe('Enum ImageType.'),
      'maxWidth?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxHeight?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'quality?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fillWidth?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fillHeight?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tag?': type('string'),
      'format?': ImageFormatSchema,
      'percentPlayed?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'unplayedCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'blur?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'backgroundColor?': type('string'),
      'foregroundLayer?': type('string'),
      'imageIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({ itemId: type('string.uuid'), imageType: ImageTypeSchema.describe('Enum ImageType.') }),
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
    type({
      itemId: type('string.uuid'),
      imageType: ImageTypeSchema.describe('Enum ImageType.'),
      'imageIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      itemId: type('string.uuid'),
      imageType: ImageTypeSchema.describe('Enum ImageType.'),
      imageIndex: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxWidth?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxHeight?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'quality?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fillWidth?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fillHeight?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tag?': type('string'),
      'format?': ImageFormatSchema,
      'percentPlayed?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'unplayedCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'blur?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'backgroundColor?': type('string'),
      'foregroundLayer?': type('string'),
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
    type({
      itemId: type('string.uuid'),
      imageType: ImageTypeSchema.describe('Enum ImageType.'),
      imageIndex: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      itemId: type('string.uuid'),
      imageType: ImageTypeSchema.describe('Enum ImageType.'),
      imageIndex: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        itemId: type('string.uuid'),
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        maxWidth: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        maxHeight: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        tag: type('string'),
        format: ImageFormatSchema.describe('Enum ImageOutputFormat.'),
        percentPlayed: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        unplayedCount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'quality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'blur?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'backgroundColor?': type('string'),
        'foregroundLayer?': type('string'),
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
    type({
      itemId: type('string.uuid'),
      imageType: ImageTypeSchema.describe('Enum ImageType.'),
      imageIndex: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      newIndex: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      itemId: type('string.uuid'),
      'userId?': type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ItemFieldsSchema).array(),
      ),
      'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'imageTypeLimit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'enableImageTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ImageTypeSchema).array(),
      ),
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
  .input(type({ itemId: type('string.uuid') }))
  .output(type(ExternalIdInfoSchema).array())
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
    type({
      itemId: type('string.uuid'),
      'replaceAllImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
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
  .output(type(RemoteSearchResultSchema).array())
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
  .output(type(RemoteSearchResultSchema).array())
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
  .output(type(RemoteSearchResultSchema).array())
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
  .output(type(RemoteSearchResultSchema).array())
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
  .output(type(RemoteSearchResultSchema).array())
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
  .output(type(RemoteSearchResultSchema).array())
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
  .output(type(RemoteSearchResultSchema).array())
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
  .output(type(RemoteSearchResultSchema).array())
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
  .output(type(RemoteSearchResultSchema).array())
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
    type({
      itemId: type('string.uuid'),
      'metadataRefreshMode?': MetadataRefreshModeSchema,
      'imageRefreshMode?': MetadataRefreshModeSchema,
      'replaceAllMetadata?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'replaceAllImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'regenerateTrickplay?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      'userId?': type('string.uuid'),
      'maxOfficialRating?': type('string'),
      'hasThemeSong?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasThemeVideo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasSubtitles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasSpecialFeature?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasTrailer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjacentTo?': type('string.uuid'),
      'indexNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'parentIndexNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'hasParentalRating?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isHd?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is4K?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'locationTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(LocationTypeSchema).array(),
      ),
      'excludeLocationTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(LocationTypeSchema).array(),
      ),
      'isMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isUnaired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'minCommunityRating?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'minCriticRating?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'minPremiereDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'minDateLastSaved?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'minDateLastSavedForUser?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'maxPremiereDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'hasOverview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasImdbId?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasTmdbId?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasTvdbId?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isNews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isKids?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isSports?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'excludeItemIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'searchTerm?': type('string'),
      'sortOrder?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SortOrderSchema).array(),
      ),
      'parentId?': type('string.uuid'),
      'fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ItemFieldsSchema).array(),
      ),
      'excludeItemTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(BaseItemKindSchema).array(),
      ),
      'includeItemTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(BaseItemKindSchema).array(),
      ),
      'filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ItemFilterSchema).array(),
      ),
      'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'mediaTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(MediaTypeSchema).array(),
      ),
      'imageTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ImageTypeSchema).array(),
      ),
      'sortBy?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ItemSortBySchema).array(),
      ),
      'isPlayed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'genres?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'officialRatings?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'years?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'imageTypeLimit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'enableImageTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ImageTypeSchema).array(),
      ),
      'person?': type('string'),
      'personIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'personTypes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'studios?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'artists?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'excludeArtistIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'artistIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'albumArtistIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'contributingArtistIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'albums?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'albumIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'videoTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(VideoTypeSchema).array(),
      ),
      'minOfficialRating?': type('string'),
      'isLocked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isPlaceHolder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasOfficialRating?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'collapseBoxSetItems?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'minWidth?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minHeight?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxWidth?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxHeight?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'is3D?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'seriesStatus?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SeriesStatusSchema).array(),
      ),
      'nameStartsWithOrGreater?': type('string'),
      'nameStartsWith?': type('string'),
      'nameLessThan?': type('string'),
      'studioIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'genreIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'audioLanguages?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'subtitleLanguages?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'enableTotalRecordCount?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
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
  .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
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
  .input(type({ itemId: type('string.uuid') }))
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
  .input(type({ itemId: type('string.uuid') }))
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
  .input(type({ itemId: type('string.uuid'), 'contentType?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdMetadataEditor = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/MetadataEditor',
    tags: ['ItemUpdate'],
    summary: 'Gets metadata editor info for an item.',
    successDescription: 'Item metadata editor returned.',
  })
  .input(type({ itemId: type('string.uuid') }))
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
  .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
  .output(type(BaseItemDtoSchema).array())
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
    type({
      itemId: type('string.uuid'),
      'userId?': type('string.uuid'),
      'startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ItemFieldsSchema).array(),
      ),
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
  .input(type({ itemId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdFile = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/File',
    tags: ['Library'],
    summary: 'Get the original file of an item.',
    successDescription: 'File stream returned.',
  })
  .input(type({ itemId: type('string.uuid') }))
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
    type({
      itemId: type('string.uuid'),
      'excludeArtistIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'userId?': type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ItemFieldsSchema).array(),
      ),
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
    type({
      itemId: type('string.uuid'),
      'userId?': type('string.uuid'),
      'inheritFromParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sortBy?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ItemSortBySchema).array(),
      ),
      'sortOrder?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SortOrderSchema).array(),
      ),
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
    type({
      itemId: type('string.uuid'),
      'userId?': type('string.uuid'),
      'inheritFromParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sortBy?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ItemSortBySchema).array(),
      ),
      'sortOrder?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SortOrderSchema).array(),
      ),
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
    type({
      itemId: type('string.uuid'),
      'userId?': type('string.uuid'),
      'inheritFromParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sortBy?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ItemSortBySchema).array(),
      ),
      'sortOrder?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SortOrderSchema).array(),
      ),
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
  .input(
    type({
      'userId?': type('string.uuid'),
      'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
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
  .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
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
    type({
      itemId: type('string.uuid'),
      'userId?': type('string.uuid'),
      'maxStreamingBitrate?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'startTimeTicks?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'audioStreamIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'subtitleStreamIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxAudioChannels?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'mediaSourceId?': type('string'),
      'liveStreamId?': type('string'),
      'autoOpenLiveStream?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enableDirectPlay?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enableDirectStream?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enableTranscoding?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'allowVideoStreamCopy?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'allowAudioStreamCopy?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    type({
      itemId: type('string.uuid'),
      'type?': ImageTypeSchema,
      'startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'providerName?': type('string'),
      'includeAllLanguages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      itemId: type('string.uuid'),
      type: ImageTypeSchema.describe('Enum ImageType.'),
      'imageUrl?': type('string'),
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
  .input(type({ itemId: type('string.uuid') }))
  .output(type(ImageProviderInfoSchema).array())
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
    type({
      itemId: type('string.uuid'),
      language: type('string'),
      'isPerfectMatch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(RemoteSubtitleInfoSchema).array())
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
  .input(type({ itemId: type('string.uuid'), subtitleId: type('string') }))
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
    type({
      'userId?': type('string.uuid'),
      'mediaType?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(MediaTypeSchema).array(),
      ),
      'type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(BaseItemKindSchema).array(),
      ),
      'startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'enableTotalRecordCount?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
  .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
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
  .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
  .output(type(BaseItemDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdSpecialFeatures = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/SpecialFeatures',
    tags: ['Library'],
    summary: 'Gets special features for an item.',
    successDescription: 'Special features returned.',
  })
  .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
  .output(type(BaseItemDtoSchema).array())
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
    type({
      'userId?': type('string.uuid'),
      'parentId?': type('string.uuid'),
      'fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ItemFieldsSchema).array(),
      ),
      'includeItemTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(BaseItemKindSchema).array(),
      ),
      'isPlayed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'imageTypeLimit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'enableImageTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ImageTypeSchema).array(),
      ),
      'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'groupItems?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(BaseItemDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsRoot = os
  .route({
    method: 'GET',
    path: '/Items/Root',
    tags: ['Library'],
    summary: "Gets the root folder from a user's library.",
    successDescription: 'Root folder returned.',
  })
  .input(type({ 'userId?': type('string.uuid') }))
  .output(BaseItemDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
