import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  BaseItemKindSchema,
  ImageFormatSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  ItemSortBySchema,
  MediaTypeSchema,
  SortOrderSchema,
} from '../components'

export const getArtists = os
  .route({
    method: 'GET',
    path: '/Artists',
    tags: ['Artist'],
    summary: 'Gets all artists from a given item, folder, or the entire library.',
    deprecated: true,
    successDescription: 'Artists returned.',
  })
  .input(
    z.object({
      minCommunityRating: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      searchTerm: z.string().exactOptional(),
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
      genres: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      genreIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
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
      studioIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      userId: z.uuid().exactOptional(),
      nameStartsWithOrGreater: z.string().exactOptional(),
      nameStartsWith: z.string().exactOptional(),
      nameLessThan: z.string().exactOptional(),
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
      enableImages: z.stringbool().default(true).exactOptional(),
      enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArtistsName = os
  .route({
    method: 'GET',
    path: '/Artists/{name}',
    tags: ['Artist'],
    summary: 'Gets an artist by name.',
    deprecated: true,
    successDescription: 'Artist returned.',
  })
  .input(z.object({ name: z.string(), userId: z.uuid().exactOptional() }))
  .output(BaseItemDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArtistsAlbumArtists = os
  .route({
    method: 'GET',
    path: '/Artists/AlbumArtists',
    tags: ['Artist'],
    summary: 'Gets all album artists from a given item, folder, or the entire library.',
    deprecated: true,
    successDescription: 'Album artists returned.',
  })
  .input(
    z.object({
      minCommunityRating: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      searchTerm: z.string().exactOptional(),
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
      genres: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      genreIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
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
      studioIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      userId: z.uuid().exactOptional(),
      nameStartsWithOrGreater: z.string().exactOptional(),
      nameStartsWith: z.string().exactOptional(),
      nameLessThan: z.string().exactOptional(),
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
      enableImages: z.stringbool().default(true).exactOptional(),
      enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArtistsNameImagesImageTypeImageIndex = os
  .route({
    method: 'GET',
    path: '/Artists/{name}/Images/{imageType}/{imageIndex}',
    tags: ['Image'],
    summary: 'Get artist image by name.',
    successDescription: 'Image stream returned.',
  })
  .input(
    z.object({
      name: z.string(),
      imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
      imageIndex: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      tag: z.string().exactOptional(),
      format: ImageFormatSchema.exactOptional(),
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

export const getArtistsItemIdInstantMix = os
  .route({
    method: 'GET',
    path: '/Artists/{itemId}/InstantMix',
    tags: ['InstantMix'],
    summary: 'Creates an instant playlist based on a given artist.',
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

export const getArtistsItemIdSimilar = os
  .route({
    method: 'GET',
    path: '/Artists/{itemId}/Similar',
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
